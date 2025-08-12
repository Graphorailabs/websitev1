'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, MicOff, Video, VideoOff, Phone, PhoneOff, Settings, Users, MessageSquare, Share, MoreHorizontal, Monitor, Volume2, VolumeX, Maximize, Minimize, SwordIcon as Record, Hand } from 'lucide-react';

const MeetingPage = () => {
  const [meetingStarted, setMeetingStarted] = useState(false);
  const [voiceLevel, setVoiceLevel] = useState(0);
  const [isConnected, setIsConnected] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isRecording, setIsRecording] = useState(false);
  const [participants] = useState(2); // User + AI
  const [showChat, setShowChat] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [aiSpeaking, setAiSpeaking] = useState(false);
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // AI Avatar images pool
  const aiAvatars = [
    'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
    'https://images.pexels.com/photos/8566473/pexels-photo-8566473.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
    'https://images.pexels.com/photos/5011647/pexels-photo-5011647.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
    'https://images.pexels.com/photos/8386434/pexels-photo-8386434.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
    'https://images.pexels.com/photos/8386422/pexels-photo-8386422.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
  ];

  const [selectedAvatar] = useState(() => 
    aiAvatars[Math.floor(Math.random() * aiAvatars.length)]
  );

  // Connect video stream to video element
  useEffect(() => {
    if (videoRef.current && cameraStream) {
      videoRef.current.srcObject = cameraStream;
    }
  }, [cameraStream]);

  // Simulate WebSocket connection for voice level updates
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

  const toggleMute = () => {
    if (cameraStream) {
      const audioTrack = cameraStream.getAudioTracks()[0];
      if (audioTrack) {
        audioTrack.enabled = !audioTrack.enabled;
      }
    }
    setIsMuted(!isMuted);
  };
  const toggleVideo = () => {
    if (cameraStream) {
      const videoTrack = cameraStream.getVideoTracks()[0];
      if (videoTrack) {
        videoTrack.enabled = !videoTrack.enabled;
      }
    }
    setIsVideoOn(!isVideoOn);
  };
  const toggleRecording = () => setIsRecording(!isRecording);
  const toggleChat = () => setShowChat(!showChat);
  const toggleFullscreen = () => setIsFullscreen(!isFullscreen);

  const startMeeting = async () => {
    try {
      // Request camera and microphone access
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true
      });
      
      setCameraStream(stream);
      setMeetingStarted(true);
      setCameraError(null);
    } catch (error) {
      console.error('Error accessing camera/microphone:', error);
      setCameraError('Unable to access camera or microphone. Please check your permissions.');
      // Still start the meeting but without camera
      setMeetingStarted(true);
    }
  };

  const endCall = () => {
    // Stop all tracks from the camera stream
    if (cameraStream) {
      cameraStream.getTracks().forEach(track => track.stop());
      setCameraStream(null);
    }
    
    // In a real app, this would end the call and redirect
    console.log('Ending call...');
    setMeetingStarted(false);
    setCameraError(null);
  };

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
                {isRecording && (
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
                
                {/* AI Assistant Video */}
                <motion.div
                  className="relative bg-gray-800 rounded-xl overflow-hidden group"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  {/* Speaking Indicator Halo */}
                  <AnimatePresence>
                    {aiSpeaking && (
                      <motion.div
                        className="absolute inset-0 z-10 pointer-events-none"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      >
                        <div
                          className="absolute inset-0 rounded-xl"
                          style={{
                            boxShadow: `inset 0 0 0 4px rgba(34, 197, 94, ${0.3 + voiceLevel * 0.7})`,
                            background: `radial-gradient(circle at center, rgba(34, 197, 94, ${voiceLevel * 0.1}) 0%, transparent 70%)`,
                          }}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* AI Avatar */}
                  <div className="relative h-full flex items-center justify-center bg-gradient-to-br from-gray-700 to-gray-800">
                    <motion.div
                      className="relative"
                      animate={{
                        scale: aiSpeaking ? 1 + voiceLevel * 0.05 : 1,
                      }}
                      transition={{ duration: 0.1 }}
                    >
                      <img
                        src={selectedAvatar}
                        alt="AI Assistant"
                        className="w-32 h-32 md:w-48 md:h-48 rounded-full object-cover border-4 border-gray-600"
                        loading="lazy"
                      />
                      
                      {/* Voice Level Indicator */}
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
                                animate={{
                                  height: voiceLevel > (i * 0.2) ? [4, 16, 4] : 4,
                                }}
                                transition={{
                                  duration: 0.5,
                                  repeat: Infinity,
                                  delay: i * 0.1,
                                }}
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

                {/* User Video (You) */}
                <motion.div
                  className="relative bg-gray-800 rounded-xl overflow-hidden group"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  {/* Camera Error State */}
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
                  
                  {/* Video Off State */}
                  {!cameraError && !isVideoOn && (
                    <div className="h-full flex items-center justify-center bg-gradient-to-br from-gray-700 to-gray-800">
                      <div className="text-center">
                        <div className="w-32 h-32 md:w-48 md:h-48 bg-gray-600 rounded-full flex items-center justify-center mb-4 mx-auto">
                          <span className="text-4xl md:text-6xl font-bold text-gray-300">You</span>
                        </div>
                        <p className="text-gray-400">Camera is off</p>
                      </div>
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
                  
                  {/* Fallback when no camera stream */}
                  {!cameraError && isVideoOn && !cameraStream && (
                    <div className="h-full flex items-center justify-center bg-gradient-to-br from-blue-900/20 to-purple-900/20">
                      <div className="text-center">
                        <div className="w-32 h-32 md:w-48 md:h-48 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mb-4 mx-auto">
                          <span className="text-4xl md:text-6xl font-bold text-white">You</span>
                        </div>
                        <p className="text-gray-400">Connecting camera...</p>
                      </div>
                    </div>
                  )}

                  {/* Participant Info */}
                  <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-sm rounded-lg px-3 py-1">
                    <div className="flex items-center space-x-2">
                      <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-400' : 'bg-red-400'}`}></div>
                      <span className="text-white text-sm font-medium">You</span>
                      {isMuted ? <MicOff className="w-3 h-3 text-red-400" /> : <Mic className="w-3 h-3 text-green-400" />}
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
                      <button
                        onClick={toggleChat}
                        className="text-gray-400 hover:text-white"
                      >
                        ×
                      </button>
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
              {/* Left Controls */}
              <div className="flex items-center space-x-2">
                <div className="text-sm text-gray-400">
                  {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>

              {/* Center Controls */}
              <div className="flex items-center space-x-4">
                <motion.button
                  onClick={toggleMute}
                  className={`p-3 rounded-full transition-colors ${
                    isMuted 
                      ? 'bg-red-600 hover:bg-red-700 text-white' 
                      : 'bg-gray-700 hover:bg-gray-600 text-white'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {isMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                </motion.button>

                <motion.button
                  onClick={toggleVideo}
                  className={`p-3 rounded-full transition-colors ${
                    !isVideoOn 
                      ? 'bg-red-600 hover:bg-red-700 text-white' 
                      : 'bg-gray-700 hover:bg-gray-600 text-white'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {isVideoOn ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
                </motion.button>

                <motion.button
                  className="p-3 bg-gray-700 hover:bg-gray-600 text-white rounded-full transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Share className="w-5 h-5" />
                </motion.button>

                <motion.button
                  onClick={toggleRecording}
                  className={`p-3 rounded-full transition-colors ${
                    isRecording 
                      ? 'bg-red-600 hover:bg-red-700 text-white' 
                      : 'bg-gray-700 hover:bg-gray-600 text-white'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Record className="w-5 h-5" />
                </motion.button>

                <motion.button
                  onClick={toggleChat}
                  className={`p-3 rounded-full transition-colors ${
                    showChat 
                      ? 'bg-blue-600 hover:bg-blue-700 text-white' 
                      : 'bg-gray-700 hover:bg-gray-600 text-white'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <MessageSquare className="w-5 h-5" />
                </motion.button>

                <motion.button
                  onClick={endCall}
                  className="p-3 bg-red-600 hover:bg-red-700 text-white rounded-full transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <PhoneOff className="w-5 h-5" />
                </motion.button>
              </div>

              {/* Right Controls */}
              <div className="flex items-center space-x-2">
                <div className="text-sm text-gray-400">
                  {isConnected ? 'Connected' : 'Connecting...'}
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default MeetingPage;