'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mic, MicOff, Video, VideoOff, Phone, PhoneOff, Settings, Users,
  MessageSquare, Share, MoreHorizontal, Maximize, Minimize,
  SwordIcon as Record, Volume2
} from 'lucide-react';
import { useAgentChatLogic } from '@/lib/useAgentchat';

const MeetingPage = () => {
  const {
    isRecording,          // STT mic on/off from your agent logic
    persona,
    startRecording,       // start STT
    stopRecording,        // stop STT
  } = useAgentChatLogic();

  // Core meeting states
  const [meetingStarted, setMeetingStarted] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [participants] = useState(2); // User + AI
  const [showChat, setShowChat] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // AI speaking simulation (you can replace with real server data)
  const [voiceLevel, setVoiceLevel] = useState(0);
  const [aiSpeaking, setAiSpeaking] = useState(false);

  // User speaking detection
  const [userVoiceLevel, setUserVoiceLevel] = useState(0);
  const [userSpeaking, setUserSpeaking] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const rafRef = useRef<number | null>(null);

  // Separate UI state for red "Recording" badge/button (doesn't clash with STT mic)
  const [isRecordingUI, setIsRecordingUI] = useState(false);

  // Avatars
  const aiAvatars = [
    'ai-avatar-1.jpg',
    'ai-avatar-2.jpg',
    'ai-avatar-3.jpg',
    'ai-avatar-4.jpg',
    'ai-avatar-5.jpg',
    'ai-avatar-6.jpg',
    'ai-avatar-7.jpg',
    'ai-avatar-8.jpg',
    'ai-avatar-9.jpg',
    'ai-avatar-10.jpg',
  ];

  type Persona = { name: string; gender: string } | null;

  function getAvatarForPersona(persona: Persona | null) {
    if (!persona) {
      return aiAvatars[Math.floor(Math.random() * aiAvatars.length)];
    }
    if (persona.gender.toLowerCase() === 'female') {
      return aiAvatars[Math.floor(Math.random() * 5)];
    }
    return aiAvatars[5 + Math.floor(Math.random() * 5)];
  }

  const [selectedAvatar] = useState(() => getAvatarForPersona(persona));

  // Hook camera stream to <video>
  useEffect(() => {
    if (videoRef.current && cameraStream) {
      videoRef.current.srcObject = cameraStream;
    }
  }, [cameraStream]);

  // Simulate AI voice level (keep your style)
  useEffect(() => {
    if (!meetingStarted) return;

    const simulateVoiceLevel = () => {
      const randomLevel = Math.random() * 0.3;
      const spike = Math.random() > 0.7 ? Math.random() * 0.7 : 0;
      const newLevel = Math.min(randomLevel + spike, 1);
      setVoiceLevel(newLevel);
      setAiSpeaking(newLevel > 0.3);
    };

    const interval = setInterval(simulateVoiceLevel, 150);
    setIsConnected(true);

    return () => {
      clearInterval(interval);
      setIsConnected(false);
    };
  }, [meetingStarted]);

  // Shared speaking halo component
  const SpeakingHalo = ({ speaking, level }: { speaking: boolean; level: number }) => (
    <AnimatePresence>
      {speaking && (
        <motion.div
          className="absolute inset-0 z-10 pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div
            className="absolute inset-0 rounded-xl"
            style={{
              boxShadow: `inset 0 0 0 4px rgba(34, 197, 94, ${0.3 + level * 0.7})`,
              background: `radial-gradient(circle at center, rgba(34, 197, 94, ${level * 0.1}) 0%, transparent 70%)`,
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );

  // Start meeting: get user media + start mic level detection
  const startMeeting = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      setCameraStream(stream);
      setMeetingStarted(true);
      setCameraError(null);

      // Mic level detection for USER
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      audioCtxRef.current = audioContext;
      const source = audioContext.createMediaStreamSource(stream);
      const analyser = audioContext.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);

      const dataArray = new Uint8Array(analyser.frequencyBinCount);

      const detect = () => {
        analyser.getByteTimeDomainData(dataArray);
        let sum = 0;
        for (let i = 0; i < dataArray.length; i++) {
          sum += Math.abs(dataArray[i] - 128);
        }
        const avg = sum / dataArray.length / 128; // normalize 0–1
        setUserVoiceLevel(avg);
        setUserSpeaking(avg > 0.05); // tweak threshold as you like
        rafRef.current = requestAnimationFrame(detect);
      };

      detect();
    } catch (error) {
      console.error('Error accessing camera/microphone:', error);
      setCameraError('Unable to access camera or microphone. Please check your permissions.');
      setMeetingStarted(true);
    }
  };

  const endCall = () => {
    // Stop media tracks
    if (cameraStream) {
      cameraStream.getTracks().forEach(track => track.stop());
      setCameraStream(null);
    }
    // Stop RAF + close audio ctx
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    setMeetingStarted(false);
    setCameraError(null);
    setIsRecordingUI(false);
  };

  const toggleVideo = () => {
    if (cameraStream) {
      const videoTrack = cameraStream.getVideoTracks()[0];
      if (videoTrack) {
        videoTrack.enabled = !videoTrack.enabled;
      }
    }
    setIsVideoOn(v => !v);
  };

  const toggleChat = () => setShowChat(s => !s);
  const toggleFullscreen = () => setIsFullscreen(f => !f);
  const toggleRecordingUI = () => setIsRecordingUI(r => !r);

  return (
    <div className="h-screen bg-gray-900 flex flex-col overflow-hidden">
      {!meetingStarted ? (
        // Start Meeting Screen
        <div className="flex-1 flex items-center justify-center">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-8">
              <div className="w-24 h-24 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Phone className="w-12 h-12 text-white" />
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-4">
                Start Your{' '}
                <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                  AI Meeting
                </span>
              </h1>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                Connect with our AI assistant for intelligent PCB design discussions and real-time collaboration.
              </p>
            </div>

            <motion.button
              onClick={startMeeting}
              className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-semibold text-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="flex items-center space-x-3">
                <Phone className="w-6 h-6" />
                <span>Start Meeting</span>
              </div>
            </motion.button>

            <div className="mt-8 text-gray-400 text-sm">
              <p>Your camera and microphone will be requested when you join</p>
            </div>
          </motion.div>
        </div>
      ) : (
        // Meeting Interface
        <>
          {/* Top Bar */}
          <div className="flex items-center justify-between px-6 py-3 bg-gray-800 border-b border-gray-700">
            <div className="flex items-center space-x-4">
              <h1 className="text-white font-semibold">AI Assistant Meeting</h1>
              <div className="flex items-center space-x-2">
                {isRecordingUI && (
                  <motion.div
                    className="flex items-center space-x-2 px-3 py-1 bg-red-600 rounded-full text-white text-sm"
                    animate={{ opacity: [1, 0.5, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Record className="w-3 h-3" />
                    <span>Recording</span>
                  </motion.div>
                )}
                <div className="flex items-center space-x-1 text-gray-400 text-sm">
                  <Users className="w-4 h-4" />
                  <span>{participants}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={toggleFullscreen}
                className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-colors"
              >
                {isFullscreen ? <Minimize className="w-5 h-5" /> : <Maximize className="w-5 h-5" />}
              </button>
              <button className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-colors">
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="flex-1 flex">
            {/* Video Grid */}
            <div className={`flex-1 p-4 ${showChat ? 'pr-0' : ''}`}>
              <div className="h-full grid grid-cols-1 lg:grid-cols-2 gap-4">
                {/* AI Assistant Tile */}
                <motion.div
                  className="relative bg-gray-800 rounded-xl overflow-hidden group"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  {/* Speaking Halo */}
                  <SpeakingHalo speaking={aiSpeaking} level={voiceLevel} />

                  {/* AI Avatar */}
                  <div className="relative h-full flex items-center justify-center bg-gradient-to-br from-gray-700 to-gray-800">
                    <motion.div
                      className="relative"
                      animate={{ scale: aiSpeaking ? 1 + voiceLevel * 0.05 : 1 }}
                      transition={{ duration: 0.1 }}
                    >
                      <img
                        src={selectedAvatar}
                        alt="AI Assistant"
                        className="w-32 h-32 md:w-48 md:h-48 rounded-full object-cover border-4 border-gray-600"
                        loading="lazy"
                      />
                      {/* Voice Level Bars */}
                      {aiSpeaking && (
                        <motion.div
                          className="absolute -bottom-2 left-1/2 transform -translate-x-1/2"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          exit={{ scale: 0 }}
                        >
                          <div className="flex space-x-1">
                            {[...Array(5)].map((_, i) => (
                              <motion.div
                                key={i}
                                className="w-1 bg-green-400 rounded-full"
                                animate={{ height: voiceLevel > i * 0.2 ? [4, 16, 4] : 4 }}
                                transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.1 }}
                              />
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </motion.div>
                  </div>

                  {/* Participant Info */}
                  <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-sm rounded-lg px-3 py-1">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                      <span className="text-white text-sm font-medium">AI Assistant</span>
                      {aiSpeaking && <Volume2 className="w-3 h-3 text-green-400" />}
                    </div>
                  </div>

                  {/* Hover Controls */}
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-2 bg-black/50 backdrop-blur-sm text-white rounded-lg hover:bg-black/70 transition-colors">
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>

                {/* User Tile */}
                <motion.div
                  className="relative bg-gray-800 rounded-xl overflow-hidden group"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  {/* Speaking Halo for User */}
                  <SpeakingHalo speaking={userSpeaking} level={userVoiceLevel} />

                  {/* Camera Error */}
                  {cameraError && (
                    <div className="h-full flex items-center justify-center bg-gradient-to-br from-gray-700 to-gray-800">
                      <div className="text-center">
                        <div className="w-32 h-32 md:w-48 md:h-48 bg-red-600 rounded-full flex items-center justify-center mb-4 mx-auto">
                          <VideoOff className="w-16 h-16 text-white" />
                        </div>
                        <p className="text-red-400 mb-2">Camera Access Error</p>
                        <p className="text-gray-400 text-sm px-4">{cameraError}</p>
                      </div>
                    </div>
                  )}

                  {/* Video Off */}
                  {!cameraError && !isVideoOn && (
                    <div className="h-full flex items-center justify-center bg-gradient-to-br from-gray-700 to-gray-800">
                      <motion.div
                        className="w-32 h-32 md:w-48 md:h-48 bg-gray-600 rounded-full flex items-center justify-center mb-4 mx-auto"
                        animate={{ scale: userSpeaking ? 1 + userVoiceLevel * 0.05 : 1 }}
                        transition={{ duration: 0.1 }}
                      >
                        <span className="text-4xl md:text-6xl font-bold text-gray-300">You</span>
                      </motion.div>
                      <p className="sr-only">Camera is off</p>
                    </div>
                  )}

                  {/* Live Camera Feed */}
                  {!cameraError && isVideoOn && cameraStream && (
                    <div className="h-full relative">
                      <video
                        ref={videoRef}
                        autoPlay
                        playsInline
                        muted
                        className="w-full h-full object-cover rounded-xl"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                    </div>
                  )}

                  {/* Fallback while connecting camera */}
                  {!cameraError && isVideoOn && !cameraStream && (
                    <div className="h-full flex items-center justify-center bg-gradient-to-br from-blue-900/20 to-purple-900/20">
                      <motion.div
                        className="w-32 h-32 md:w-48 md:h-48 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mb-4 mx-auto"
                        animate={{ scale: userSpeaking ? 1 + userVoiceLevel * 0.05 : 1 }}
                        transition={{ duration: 0.1 }}
                      >
                        <span className="text-4xl md:text-6xl font-bold text-white">You</span>
                      </motion.div>
                      <p className="text-gray-400">Connecting camera...</p>
                    </div>
                  )}

                  {/* Participant Info */}
                  <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-sm rounded-lg px-3 py-1">
                    <div className="flex items-center space-x-2">
                      <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-400' : 'bg-red-400'}`}></div>
                      <span className="text-white text-sm font-medium">You</span>
                      {!isRecording ? <MicOff className="w-3 h-3 text-red-400" /> : <Mic className="w-3 h-3 text-green-400" />}
                    </div>
                  </div>

                  {/* Hover Controls */}
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-2 bg-black/50 backdrop-blur-sm text-white rounded-lg hover:bg-black/70 transition-colors">
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Chat Sidebar */}
            <AnimatePresence>
              {showChat && (
                <motion.div
                  className="w-80 bg-gray-800 border-l border-gray-700 flex flex-col"
                  initial={{ x: 320 }}
                  animate={{ x: 0 }}
                  exit={{ x: 320 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="p-4 border-b border-gray-700">
                    <div className="flex items-center justify-between">
                      <h3 className="text-white font-semibold">Chat</h3>
                      <button onClick={toggleChat} className="text-gray-400 hover:text-white">×</button>
                    </div>
                  </div>

                  <div className="flex-1 p-4 overflow-y-auto">
                    <div className="space-y-4">
                      <div className="bg-gray-700 rounded-lg p-3">
                        <div className="text-sm text-gray-300 mb-1">AI Assistant</div>
                        <div className="text-white">Hello! I'm ready to assist you in this meeting.</div>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 border-t border-gray-700">
                    <div className="flex space-x-2">
                      <input
                        type="text"
                        placeholder="Type a message..."
                        className="flex-1 bg-gray-700 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                        Send
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Bottom Controls */}
          <div className="px-6 py-4 bg-gray-800 border-t border-gray-700">
            <div className="flex items-center justify-between">
              {/* Left */}
              <div className="text-sm text-gray-400">
                {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>

              {/* Center Controls */}
              <div className="flex items-center space-x-4">
                {/* Mic (real STT) */}
                <motion.button
                  onClick={() => (isRecording ? stopRecording() : startRecording())}
                  className={`p-3 rounded-full transition-colors ${
                    !isRecording ? 'bg-red-600 hover:bg-red-700 text-white' : 'bg-gray-700 hover:bg-gray-600 text-white'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {!isRecording ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                </motion.button>

                {/* Video toggle */}
                <motion.button
                  onClick={toggleVideo}
                  className={`p-3 rounded-full transition-colors ${
                    !isVideoOn ? 'bg-red-600 hover:bg-red-700 text-white' : 'bg-gray-700 hover:bg-gray-600 text-white'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {isVideoOn ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
                </motion.button>

                {/* Share (placeholder) */}
                <motion.button
                  className="p-3 bg-gray-700 hover:bg-gray-600 text-white rounded-full transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Share className="w-5 h-5" />
                </motion.button>

                {/* UI Recording badge toggle (separate from STT) */}
                <motion.button
                  onClick={toggleRecordingUI}
                  className={`p-3 rounded-full transition-colors ${
                    isRecordingUI ? 'bg-red-600 hover:bg-red-700 text-white' : 'bg-gray-700 hover:bg-gray-600 text-white'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Record className="w-5 h-5" />
                </motion.button>

                {/* Chat toggle */}
                <motion.button
                  onClick={toggleChat}
                  className={`p-3 rounded-full transition-colors ${
                    showChat ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-gray-700 hover:bg-gray-600 text-white'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <MessageSquare className="w-5 h-5" />
                </motion.button>

                {/* End call */}
                <motion.button
                  onClick={endCall}
                  className="p-3 bg-red-600 hover:bg-red-700 text-white rounded-full transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <PhoneOff className="w-5 h-5" />
                </motion.button>
              </div>

              {/* Right */}
              <div className="text-sm text-gray-400">
                {isConnected ? 'Connected' : 'Connecting...'}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default MeetingPage;
