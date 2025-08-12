'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { CustomButton } from '@/components/CustomButton';

interface VoiceLevelSimulatorProps {
  onVoiceLevelChange: (level: number) => void;
}

const VoiceLevelSimulator: React.FC<VoiceLevelSimulatorProps> = ({ onVoiceLevelChange }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentLevel, setCurrentLevel] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      // Simulate realistic voice patterns
      const baseLevel = Math.random() * 0.2; // Background noise
      const speechBurst = Math.random() > 0.7 ? Math.random() * 0.8 : 0; // Speech bursts
      const newLevel = Math.min(baseLevel + speechBurst, 1);
      
      setCurrentLevel(newLevel);
      onVoiceLevelChange(newLevel);
    }, 100);

    return () => clearInterval(interval);
  }, [isPlaying, onVoiceLevelChange]);

  const handleTogglePlayback = () => {
    setIsPlaying(!isPlaying);
    if (!isPlaying) {
      onVoiceLevelChange(0);
      setCurrentLevel(0);
    }
  };

  const handleReset = () => {
    setIsPlaying(false);
    setCurrentLevel(0);
    onVoiceLevelChange(0);
  };

  return (
    <motion.div
      className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 max-w-md mx-auto"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h3 className="text-xl font-bold mb-4 text-center">Voice Level Simulator</h3>
      
      <div className="space-y-6">
        {/* Voice Level Display */}
        <div className="text-center">
          <div className="text-3xl font-bold mb-2 text-blue-400">
            {Math.round(currentLevel * 100)}%
          </div>
          <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-green-400 via-yellow-400 to-red-400 rounded-full"
              style={{ width: `${currentLevel * 100}%` }}
              transition={{ duration: 0.1 }}
            />
          </div>
        </div>

        {/* Control Buttons */}
        <div className="flex items-center justify-center space-x-4">
          <CustomButton
            onClick={handleTogglePlayback}
            variant={isPlaying ? "secondary" : "default"}
            className="flex items-center"
          >
            {isPlaying ? (
              <>
                <Pause className="w-4 h-4 mr-2" />
                Stop
              </>
            ) : (
              <>
                <Play className="w-4 h-4 mr-2" />
                Start
              </>
            )}
          </CustomButton>
          
          <CustomButton onClick={handleReset} variant="outline" className="flex items-center">
            <RotateCcw className="w-4 h-4 mr-2" />
            Reset
          </CustomButton>
        </div>

        {/* Status */}
        <div className="text-center text-sm text-gray-400">
          {isPlaying ? 'Simulating voice activity...' : 'Press Start to begin simulation'}
        </div>
      </div>
    </motion.div>
  );
};

export default VoiceLevelSimulator;