import { useCallback, useRef, useState } from "react";
import useWebSocket from "react-use-websocket";

// ----------------------
// Server endpoint constants
// ----------------------
const STT_URL = "wss://trackwayapi-1077544180164.asia-south1.run.app/ws/transcribe"; // Speech-to-text WebSocket
const AGENT_URL = "wss://trackwayapi-1077544180164.asia-south1.run.app/ws/agent";     // AI Agent WebSocket

// Noise threshold for detecting if the user starts speaking over the agent's audio
const VOICE_THRESHOLD = 0.01;

// ----------------------
// Types
// ----------------------
export type ChatMessage = { role: "user" | "agent"; text: string };
export type Persona = { name: string; gender: string } | null;

// ----------------------
// Hook
// ----------------------
export function useAgentChatLogic() {
  // UI-facing states
  const [chat, setChat] = useState<ChatMessage[]>([]);
  const [transcript, setTranscript] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [persona, setPersona] = useState<Persona>(null);
  const [pythonCode, setPythonCode] = useState<string | null>(null);
  const [errors, setErrors] = useState<string[]>([]);

  
  // ✅ Premium-related states
  const [isPremium, setIsPremium] = useState(false);
  const premiumCodeRef = useRef<number | null>(null);

  // Audio/WebSocket refs
  const audioContextRef = useRef<AudioContext | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);

  // State for real-time voice handling
  const latestPartialTranscriptRef = useRef("");
  const agentAudioSourceRef = useRef<AudioBufferSourceNode | null>(null);
  const agentSpeakingRef = useRef(false);

  // ----------------------
  // STT (Speech-to-Text) WebSocket
  // ----------------------
  const { sendJsonMessage: sendSTTJson, sendMessage: sendSTTMessage, readyState: sttReady } = useWebSocket(STT_URL, {
    onOpen: () => console.log("[STT WS] Connected"),
    onClose: () => console.log("[STT WS] Disconnected"),
    onError: (err) => pushError(`STT WS error: ${err}`),
    onMessage: async (event) => {
      try {
        const data = JSON.parse(event.data);
        if (data.type === "transcript") {
          if (data.final) {
            handleFinalTranscript(data.text);
          } else {
            handlePartialTranscript(data.text);
          }
        }
      } catch (e) {
        pushError(`STT WS parse error: ${String(e)}`);
      }
    },
    shouldReconnect: () => true,
  });

  // ----------------------
  // Agent WebSocket
  // ----------------------
  const { sendJsonMessage: sendAgentJson } = useWebSocket(AGENT_URL, {
    onOpen: () => {
      console.log("[Agent WS] Connected");
      // ✅ Send premium code if set
      if (premiumCodeRef.current) {
        sendAgentJson({ type: "ref-code", message: premiumCodeRef.current });
      }
    },
    onClose: () => console.log("[Agent WS] Disconnected"),
    onError: (err) => pushError(`Agent WS error: ${err}`),
    onMessage: async (event) => {
      if (typeof event.data === "string") {
        try {
          const data = JSON.parse(event.data);

          if (data.type === "ref-ok") {
            setIsPremium(true);
          } else if (data.type === "ref-err") {
            pushError("Invalid premium code.");
            setIsPremium(false);
          } else {
            handleAgentMessage(data);
          }
        } catch (err) {
          pushError(`Agent WS parse error: ${String(err)}`);
        }
      } else {
        handleAgentAudio(event.data);
      }
    },
    shouldReconnect: () => true,
    // @ts-ignore
    binaryType: "arraybuffer",
  });

  // ----------------------
  // Premium Helpers
  // ----------------------
  const setPremiumCode = (code: number) => {
    premiumCodeRef.current = code;
    sendAgentJson({ type: "ref-code", message: code });
  };

  const checkPremium = () => isPremium;

  const clearPremiumCode = () => {
    premiumCodeRef.current = null;
    setIsPremium(false);
  };

  // ----------------------
  // Error handler
  // ----------------------
  const pushError = (msg: string) => {
    console.error(msg);
    setErrors((prev) => [...prev, msg]);
  };

  // ----------------------
  // STT Handlers
  // ----------------------
  const handleFinalTranscript = async (text: string) => {
    const trimmedText = text.trim();
    latestPartialTranscriptRef.current = "";

    if (trimmedText.length > 0) {
      // Add user message to chat
      setChat((prev) => [...prev, { role: "user", text: trimmedText }]);
      setTranscript("");

      // Send to agent
      sendAgentJson({ type: "user_message", message: trimmedText });
    } else {
      setTranscript("");
    }

    // Restart STT listening after short delay
    sendSTTJson({ type: "stop" });
    await new Promise((r) => setTimeout(r, 100));
    sendSTTJson({ type: "start" });
  };

  const handlePartialTranscript = (text: string) => {
    const trimmedPartial = text.trim();
    latestPartialTranscriptRef.current = trimmedPartial;
    setTranscript(text);
  };

  // ----------------------
  // Agent Message Handler
  // ----------------------
  const handleAgentMessage = (data: any) => {
    if (data.type === "persona") {
      setPersona({ name: data.persona?.name || "", gender: data.persona?.gender || "" });
    } else if (data.type === "agent") {
      setChat((prev) => [...prev, { role: "agent", text: data.message }]);
      agentSpeakingRef.current = true;
    } else if (data.type === "skidl") {
      console.log("[Agent WS] Received SKiDL code:", data.code);
    } else if (data.type === "python") {
      setPythonCode(data.code || "");
    }
  };

  // ----------------------
  // Agent Audio Handler
  // ----------------------
  const handleAgentAudio = async (audioEvent: Blob | ArrayBuffer) => {
    let audioData: ArrayBuffer;
    if (audioEvent instanceof Blob) {
      audioData = await audioEvent.arrayBuffer();
    } else if (audioEvent instanceof ArrayBuffer) {
      audioData = audioEvent;
    } else {
      pushError("Agent WS received unknown audio format");
      return;
    }
    playAgentAudio(audioData);
  };

  // ----------------------
  // Audio utils
  // ----------------------
  const floatTo16BitPCM = (float32Array: Float32Array) => {
    const buffer = new ArrayBuffer(float32Array.length * 2);
    const view = new DataView(buffer);
    for (let i = 0; i < float32Array.length; i++) {
      let s = Math.max(-1, Math.min(1, float32Array[i]));
      view.setInt16(i * 2, s < 0 ? s * 0x8000 : s * 0x7fff, true);
    }
    return buffer;
  };

  const playAgentAudio = async (arrayBuffer: ArrayBuffer) => {
    try {
      if (!audioContextRef.current) {
        audioContextRef.current = new AudioContext();
      }
      const audioCtx = audioContextRef.current;
      const audioBuffer = await audioCtx.decodeAudioData(arrayBuffer.slice(0));
      const source = audioCtx.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(audioCtx.destination);

      // Stop any previous agent audio
      if (agentAudioSourceRef.current) {
        try {
          agentAudioSourceRef.current.stop();
        } catch {}
        agentAudioSourceRef.current.disconnect();
        agentAudioSourceRef.current = null;
      }

      source.start(0);
      agentAudioSourceRef.current = source;
      agentSpeakingRef.current = true;

      source.onended = () => {
        if (agentAudioSourceRef.current === source) {
          agentAudioSourceRef.current.disconnect();
          agentAudioSourceRef.current = null;
          agentSpeakingRef.current = false;
        }
      };
    } catch (err) {
      pushError(`Error playing agent audio: ${String(err)}`);
      agentSpeakingRef.current = false;
    }
  };

  // ----------------------
  // Recording control
  // ----------------------
  const startRecording = useCallback(async () => {
    if (sttReady !== WebSocket.OPEN) {
      pushError("STT WebSocket not ready.");
      return;
    }
    sendSTTJson({ type: "start" });
    setTranscript("");
    setIsRecording(true);

    try {
      audioContextRef.current = new AudioContext({ sampleRate: 16000 });
      mediaStreamRef.current = await navigator.mediaDevices.getUserMedia({ audio: true });
      const source = audioContextRef.current.createMediaStreamSource(mediaStreamRef.current);

      processorRef.current = audioContextRef.current.createScriptProcessor(4096, 1, 1);

      processorRef.current.onaudioprocess = (event) => {
        const float32Data = event.inputBuffer.getChannelData(0);
        const rms = Math.sqrt(float32Data.reduce((acc, val) => acc + val * val, 0) / float32Data.length);

        // If user starts speaking while agent is speaking → stop agent audio
        if (agentSpeakingRef.current && rms > VOICE_THRESHOLD && latestPartialTranscriptRef.current.trim().length > 0) {
          stopAgentAudio();
        }

        const pcm16Buffer = floatTo16BitPCM(float32Data);
        sendSTTMessage(pcm16Buffer);
      };

      source.connect(processorRef.current);
      processorRef.current.connect(audioContextRef.current.destination);
    } catch (err) {
      pushError(`Failed to start recording: ${String(err)}`);
    }
  }, [sttReady, sendSTTJson, sendSTTMessage]);

  const stopRecording = useCallback(() => {
    sendSTTJson({ type: "stop" });
    setIsRecording(false);
    setTranscript("");
    cleanupAudio();
  }, [sendSTTJson]);

  const stopAgentAudio = () => {
    if (agentAudioSourceRef.current) {
      try {
        agentAudioSourceRef.current.stop();
      } catch {}
      agentAudioSourceRef.current.disconnect();
      agentAudioSourceRef.current = null;
    }
    agentSpeakingRef.current = false;
    setChat((prev) => {
      if (prev.length === 0) return prev;
      if (prev[prev.length - 1].role === "agent") {
        return prev.slice(0, prev.length - 1);
      }
      return prev;
    });
  };

  const cleanupAudio = () => {
    processorRef.current?.disconnect();
    audioContextRef.current?.close();
    mediaStreamRef.current?.getTracks().forEach((t) => t.stop());

    processorRef.current = null;
    audioContextRef.current = null;
    mediaStreamRef.current = null;
    stopAgentAudio();
  };

  // ----------------------
  // Helper getters for UI
  // ----------------------
  const getPythonCode = useCallback(() => pythonCode, [pythonCode]);
  const hasPythonCode = useCallback(() => !!pythonCode?.trim(), [pythonCode]);
  const getAgentName = useCallback(() => persona?.name || null, [persona]);
  const hasAgentName = useCallback(() => !!persona?.name?.trim(), [persona]);
  const getErrors = useCallback(() => errors, [errors]);
  const clearErrors = useCallback(() => setErrors([]), []);

  // ----------------------
  // Return public API for UI
  // ----------------------
  return {
    chat,
    transcript,
    isRecording,
    persona,
    errors,
    isPremium,           // ✅ reactive premium state
    startRecording,
    stopRecording,
    getPythonCode,
    hasPythonCode,
    getAgentName,
    hasAgentName,
    getErrors,
    clearErrors,
    setPremiumCode,      // ✅ set code and send
    checkPremium,        // ✅ returns boolean
    clearPremiumCode,    // ✅ reset to standard mode
  };
}
