'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface AIAvatarProps {
  voiceLevel: number;
}

const avatarImages = [
  'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
  'https://images.pexels.com/photos/8566473/pexels-photo-8566473.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
  'https://images.pexels.com/photos/5011647/pexels-photo-5011647.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
  'https://images.pexels.com/photos/8386434/pexels-photo-8386434.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
  'https://images.pexels.com/photos/8386422/pexels-photo-8386422.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
  'https://images.pexels.com/photos/5428836/pexels-photo-5428836.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
  'https://images.pexels.com/photos/7562313/pexels-photo-7562313.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
  'https://images.pexels.com/photos/8386433/pexels-photo-8386433.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
  'https://images.pexels.com/photos/5428832/pexels-photo-5428832.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
  'https://images.pexels.com/photos/8101533/pexels-photo-8101533.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
];

const AIAvatar: React.FC<AIAvatarProps> = ({ voiceLevel }) => {
  const [selectedAvatar, setSelectedAvatar] = useState('');
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    // Select a random avatar on component mount
    const randomIndex = Math.floor(Math.random() * avatarImages.length);
    setSelectedAvatar(avatarImages[randomIndex]);
  }, []);

  const handleImageLoad = () => {
    setImageLoaded(true);
    setImageError(false);
  };

  const handleImageError = () => {
    setImageError(true);
    setImageLoaded(false);
  };

  // Calculate halo properties based on voice level
  const haloScale = 1 + voiceLevel * 0.3;
  const haloOpacity = 0.3 + voiceLevel * 0.7;
  const haloBrightness = 0.5 + voiceLevel * 0.5;

  const FallbackAvatar = () => (
    <div className="w-full h-full bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center">
      <svg
        className="w-24 h-24 text-white"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.847a4.5 4.5 0 003.09 3.09L15.75 12l-2.847.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423L16.5 15.75l.394 1.183a2.25 2.25 0 001.423 1.423L19.5 18.75l-1.183.394a2.25 2.25 0 00-1.423 1.423z"
        />
      </svg>
    </div>
  );

  return (
    <div className="relative flex items-center justify-center">
      {/* Animated Halo */}
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{
          background: `radial-gradient(circle, 
            rgba(59, 130, 246, ${haloOpacity * 0.8}) 0%, 
            rgba(147, 51, 234, ${haloOpacity * 0.6}) 30%, 
            rgba(20, 184, 166, ${haloOpacity * 0.4}) 60%, 
            transparent 100%)`,
          filter: `brightness(${haloBrightness})`,
        }}
        animate={{
          scale: haloScale,
          rotate: 360,
        }}
        transition={{
          scale: { duration: 0.1, ease: 'easeOut' },
          rotate: { duration: 20, repeat: Infinity, ease: 'linear' },
        }}
      />

      {/* Secondary Halo Ring */}
      <motion.div
        className="absolute inset-0 rounded-full border-2"
        style={{
          borderColor: `rgba(59, 130, 246, ${haloOpacity * 0.5})`,
          boxShadow: `0 0 ${20 + voiceLevel * 30}px rgba(59, 130, 246, ${haloOpacity * 0.8})`,
        }}
        animate={{
          scale: haloScale * 1.1,
          rotate: -360,
        }}
        transition={{
          scale: { duration: 0.1, ease: 'easeOut' },
          rotate: { duration: 25, repeat: Infinity, ease: 'linear' },
        }}
      />

      {/* AI Avatar */}
      <motion.div 
        className="relative z-10 w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-gray-700 shadow-2xl"
        animate={{
          scale: 1 + voiceLevel * 0.05,
        }}
        transition={{ duration: 0.1, ease: 'easeOut' }}
      >
        {selectedAvatar && !imageError ? (
          <img
            src={selectedAvatar}
            alt="AI Assistant"
            className={`w-full h-full object-cover transition-opacity duration-500 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onLoad={handleImageLoad}
            onError={handleImageError}
            loading="lazy"
          />
        ) : null}
        
        {/* Show fallback while loading or on error */}
        {(!imageLoaded || imageError) && (
          <div className="absolute inset-0">
            <FallbackAvatar />
          </div>
        )}

        {/* Loading overlay */}
        {selectedAvatar && !imageLoaded && !imageError && (
          <div className="absolute inset-0 bg-gray-700 flex items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-400"></div>
          </div>
        )}
      </motion.div>

      {/* Voice indicator pulse */}
      {voiceLevel > 0.1 && (
        <motion.div
          className="absolute inset-0 rounded-full border-2 border-blue-400"
          initial={{ scale: 1, opacity: 0.8 }}
          animate={{
            scale: 1.2 + voiceLevel * 0.3,
            opacity: 0,
          }}
          transition={{
            duration: 1,
            repeat: Infinity,
            ease: 'easeOut',
          }}
        />
      )}
    </div>
  );
};

export default AIAvatar;