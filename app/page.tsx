'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Calendar, Zap, Target, Rocket, Bot, Settings } from 'lucide-react';
import Link from 'next/link';
import ParticleBackground from '@/components/ParticleBackground';
import { CustomButton } from '@/components/CustomButton';

const roadmapData = [
  {
    phase: 'Prototype Phase',
    title: 'Foundation',
    description: 'Core capabilities and user interface development',
    icon: Zap,
    color: 'from-blue-400 to-cyan-400',
  },
  {
    phase: 'Beta Release',
    title: 'Testing & Refinement',
    description: 'User feedback integration and performance optimization',
    icon: Target,
    color: 'from-purple-400 to-pink-400',
  },
  {
    phase: 'Global Launch',
    title: 'Full Deployment',
    description: 'Worldwide availability with enterprise features',
    icon: Rocket,
    color: 'from-teal-400 to-green-400',
  },
];

const LandingPage = () => {
  return (
    <div className="relative min-h-screen">
      <ParticleBackground />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8">
              We're Building{' '}
              <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-teal-400 bg-clip-text text-transparent">
                the Future
              </span>
            </h1>
            
            <motion.p
              className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Advanced AI-powered PCB design with end-to-end Gerber file generation and comprehensive toolkit
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row items-center justify-center gap-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <CustomButton 
                variant="default" 
                size="lg"
                onClick={() => window.open('https://calendly.com/your-calendly-link', '_blank')}
                className="group"
              >
                <Calendar className="mr-2 w-5 h-5" />
                Book a Call with Our Expert
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </CustomButton>
              
              <Link href="/download">
                <CustomButton variant="secondary" size="lg" className="group">
                  Try Our Toolkit
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </CustomButton>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Powerful <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Solutions</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Comprehensive tools for modern hardware development
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
            {/* AI Agent */}
            <motion.div
              className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 hover:border-blue-500/50 transition-all duration-300"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <div className="w-16 h-16 rounded-xl bg-gradient-to-r from-purple-400 to-pink-400 p-0.5 mb-6">
                <div className="w-full h-full bg-gray-800 rounded-xl flex items-center justify-center">
                  <Bot className="w-8 h-8 text-white" />
                </div>
              </div>
              
              <h3 className="text-2xl font-bold mb-4 text-white">AI Agent</h3>
              <p className="text-gray-300 mb-6 leading-relaxed">
                An end-to-end solution for all your hardware needs. Our AI agent understands your requirements 
                and guides you through the entire PCB design process.
              </p>
              
              <div className="space-y-3">
                <div className="flex items-center text-gray-300">
                  <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
                  <span>End-to-end Gerber file generation</span>
                </div>
                <div className="flex items-center text-gray-300">
                  <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
                  <span>Intelligent component selection</span>
                </div>
                <div className="flex items-center text-gray-300">
                  <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
                  <span>Automated routing optimization</span>
                </div>
                <div className="flex items-center text-gray-300">
                  <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
                  <span>Real-time design validation</span>
                </div>
              </div>
            </motion.div>

            {/* Toolkit */}
            <motion.div
              className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 hover:border-blue-500/50 transition-all duration-300"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <div className="w-16 h-16 rounded-xl bg-gradient-to-r from-blue-400 to-cyan-400 p-0.5 mb-6">
                <div className="w-full h-full bg-gray-800 rounded-xl flex items-center justify-center">
                  <Settings className="w-8 h-8 text-white" />
                </div>
              </div>
              
              <h3 className="text-2xl font-bold mb-4 text-white">Comprehensive Toolkit</h3>
              <p className="text-gray-300 mb-6 leading-relaxed">
                Professional-grade tools for simulation, validation, and analysis. Everything you need 
                to ensure your designs meet industry standards.
              </p>
              
              <div className="space-y-3">
                <div className="flex items-center text-gray-300">
                  <div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>
                  <span>SPICE simulation engine</span>
                </div>
                <div className="flex items-center text-gray-300">
                  <div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>
                  <span>Design Rule Checking (DRC)</span>
                </div>
                <div className="flex items-center text-gray-300">
                  <div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>
                  <span>Electrical Rule Checking (ERC)</span>
                </div>
                <div className="flex items-center text-gray-300">
                  <div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>
                  <span>Signal integrity analysis</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Roadmap Section */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              What's <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Next</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Our roadmap to the future of innovation
            </p>
          </motion.div>

          <div className="overflow-x-auto pb-6">
            <div className="flex space-x-8 min-w-max px-4">
              {roadmapData.map((milestone, index) => {
                const Icon = milestone.icon;
                
                return (
                  <motion.div
                    key={index}
                    className="flex-shrink-0 w-80"
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                    viewport={{ once: true }}
                    whileHover={{ y: -10, scale: 1.02 }}
                  >
                    <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 h-full hover:border-blue-500/50 transition-all duration-300">
                      <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${milestone.color} p-0.5 mb-6`}>
                        <div className="w-full h-full bg-gray-800 rounded-xl flex items-center justify-center">
                          <Icon className="w-8 h-8 text-white" />
                        </div>
                      </div>
                      
                      <div className="mb-4">
                        <span className="text-sm font-semibold text-gray-400 uppercase tracking-wider">
                          {milestone.phase}
                        </span>
                      </div>
                      
                      <h3 className="text-2xl font-bold mb-4 text-white">
                        {milestone.title}
                      </h3>
                      
                      <p className="text-gray-300 leading-relaxed">
                        {milestone.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-12 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex flex-wrap justify-center items-center gap-8 mb-8">
            <Link href="/about" className="text-gray-400 hover:text-white transition-colors">
              About
            </Link>
            <Link href="/download" className="text-gray-400 hover:text-white transition-colors">
              Download
            </Link>
            <a href="#contact" className="text-gray-400 hover:text-white transition-colors">
              Contact
            </a>
          </div>
          
          <p className="text-gray-500 text-sm">
            © 2025 Grophara Ai Labs. Building the future of innovation.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;