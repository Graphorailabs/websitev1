'use client';

import { motion } from 'framer-motion';
import { Download, Monitor, Smartphone, Laptop, CheckCircle, ArrowRight, Bot, Settings, FileText } from 'lucide-react';
import { CustomButton } from '@/components/CustomButton';

const downloadOptions = [
  {
    platform: 'Windows',
    icon: Monitor,
    file: '.exe',
    size: '125 MB',
    version: 'v1.0.0',
    requirements: 'Windows 10 or later',
    downloadUrl: '#',
    color: 'from-blue-400 to-blue-600',
    features: ['AI Agent & Toolkit', 'SPICE Simulation', 'DRC Checks'],
  },
  {
    platform: 'macOS',
    icon: Laptop,
    file: '.dmg',
    size: '140 MB',
    version: 'v1.0.0',
    requirements: 'macOS 11.0 or later',
    downloadUrl: '#',
    color: 'from-purple-400 to-purple-600',
    features: ['Gerber Generation', 'ERC Validation', 'Signal Analysis'],
  },
  {
    platform: 'Linux',
    icon: Smartphone,
    file: '.deb',
    size: '95 MB',
    version: 'v1.0.0',
    requirements: 'Ubuntu 20.04 or later',
    downloadUrl: '#',
    color: 'from-teal-400 to-teal-600',
    features: ['End-to-end Solution', 'Component Library', 'Auto-routing'],
  },
];

const DownloadPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 pt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Download Our{' '}
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Software
            </span>
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Available for Windows, macOS, and Linux. Get started with our comprehensive PCB design toolkit in minutes.
          </p>
          
          <div className="flex items-center justify-center space-x-8 text-sm text-gray-400">
            <div className="flex items-center">
              <CheckCircle className="w-4 h-4 text-green-400 mr-2" />
              Free to use
            </div>
            <div className="flex items-center">
              <CheckCircle className="w-4 h-4 text-green-400 mr-2" />
              Regular updates
            </div>
            <div className="flex items-center">
              <CheckCircle className="w-4 h-4 text-green-400 mr-2" />
              24/7 support
            </div>
          </div>
        </motion.div>

        {/* Download Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {downloadOptions.map((option, index) => {
            const Icon = option.icon;
            
            return (
              <motion.div
                key={option.platform}
                className="group relative"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ y: -10, scale: 1.02 }}
              >
                <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 h-full hover:border-blue-500/50 transition-all duration-300 relative overflow-hidden">
                  
                  {/* Glow effect */}
                  <div className={`absolute inset-0 bg-gradient-to-r ${option.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                  
                  {/* Platform Icon */}
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${option.color} p-0.5 mb-6 relative z-10`}>
                    <div className="w-full h-full bg-gray-800 rounded-xl flex items-center justify-center">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  
                  <div className="relative z-10">
                    <h3 className="text-2xl font-bold mb-2 text-white">
                      {option.platform}
                    </h3>
                    
                    <div className="text-sm text-gray-400 mb-6 space-y-2">
                      <div className="flex justify-between">
                        <span>File type:</span>
                        <span className="text-white font-medium">{option.file}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Size:</span>
                        <span className="text-white font-medium">{option.size}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Version:</span>
                        <span className="text-white font-medium">{option.version}</span>
                      </div>
                    </div>
                    
                    <div className="mb-6">
                      <p className="text-sm text-gray-400 mb-3">System Requirements:</p>
                      <p className="text-sm text-gray-300">{option.requirements}</p>
                    </div>
                    
                    <div className="mb-6">
                      <p className="text-sm text-gray-400 mb-3">Key Features:</p>
                      <ul className="space-y-2">
                        {option.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-center text-sm text-gray-300">
                            <CheckCircle className="w-3 h-3 text-green-400 mr-2 flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <CustomButton
                      variant="default"
                      className="w-full group/btn"
                      onClick={() => {
                        // In a real app, this would trigger the actual download
                        console.log(`Downloading ${option.platform} version`);
                      }}
                    >
                      <Download className="mr-2 w-4 h-4" />
                      Download for {option.platform}
                      <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </CustomButton>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Additional Info */}
        <motion.div
          className="text-center bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-2xl p-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <h3 className="text-2xl font-bold mb-4">Additional Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <div>
              <h4 className="font-semibold text-white mb-2">Current Version</h4>
              <p className="text-gray-300">v1.0.0</p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-2">Last Updated</h4>
              <p className="text-gray-300">August 2025</p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-2">System Requirements</h4>
              <p className="text-gray-300">4GB RAM, 2GB Storage</p>
            </div>
          </div>
        </motion.div>

        {/* Features Overview */}
        <motion.div
          className="mt-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold mb-4">
              Complete <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Toolkit</span>
            </h3>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Everything you need for professional PCB design and analysis
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 text-center hover:border-blue-500/50 transition-all duration-300">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-pink-400 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <h4 className="font-semibold text-white mb-2">AI Agent</h4>
              <p className="text-gray-300 text-sm">End-to-end solution for all hardware needs</p>
            </div>

            <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 text-center hover:border-blue-500/50 transition-all duration-300">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Settings className="w-6 h-6 text-white" />
              </div>
              <h4 className="font-semibold text-white mb-2">SPICE Simulation</h4>
              <p className="text-gray-300 text-sm">Advanced circuit simulation engine</p>
            </div>

            <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 text-center hover:border-blue-500/50 transition-all duration-300">
              <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-teal-400 rounded-lg flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
              <h4 className="font-semibold text-white mb-2">DRC Checks</h4>
              <p className="text-gray-300 text-sm">Design Rule Checking & validation</p>
            </div>

            <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 text-center hover:border-blue-500/50 transition-all duration-300">
              <div className="w-12 h-12 bg-gradient-to-r from-orange-400 to-red-400 rounded-lg flex items-center justify-center mx-auto mb-4">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <h4 className="font-semibold text-white mb-2">Gerber Files</h4>
              <p className="text-gray-300 text-sm">End-to-end Gerber file generation</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default DownloadPage;