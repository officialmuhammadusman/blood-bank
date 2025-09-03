/* eslint-disable no-unused-vars */
import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Droplets, ChevronDown, MousePointer2 } from 'lucide-react';
import FloatingHearts from './FloatingHeart';

const HeroSection = () => {
  return (
    <div className="relative h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-red-600 via-red-700 to-red-800">
      <FloatingHearts />
      
      <div className="relative z-10 text-center text-white max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="space-y-4"
          >
            <motion.h2
              className="text-3xl md:text-4xl font-bold text-yellow-300 uppercase tracking-wide"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              Support Thalassemia Warriors
            </motion.h2>
            <h1 className="text-5xl md:text-7xl font-black leading-tight">
              Donate Blood, <br />
              <motion.span 
                className="text-red-300 inline-block"
                animate={{ 
                  textShadow: [
                    "0 0 20px rgba(255,255,255,0.5)",
                    "0 0 40px rgba(255,255,255,0.8)",
                    "0 0 20px rgba(255,255,255,0.5)"
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                Save Lives
              </motion.span>
            </h1>
            
            <motion.p 
              className="text-xl md:text-2xl font-light opacity-90 max-w-4xl mx-auto leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              Every donation can save up to three lives, including those battling thalassemia. Join thousands of heroes making a difference in their communities.
            </motion.p>
          </motion.div>

          <motion.div 
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <motion.button 
              className="group relative bg-white text-red-600 px-10 py-5 rounded-full text-xl font-bold transition-all overflow-hidden"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                className="absolute inset-0 bg-red-600"
                initial={{ x: "-100%" }}
                whileHover={{ x: "0%" }}
                transition={{ duration: 0.3 }}
              />
              <div className="relative z-10 flex items-center space-x-3 group-hover:bg-white transition-colors">
                <Heart className="w-6 h-6" />
                <span>Donate Now</span>
              </div>
            </motion.button>

            <motion.button 
              className="group border-2 border-white text-white hover:bg-white hover:text-red-600 px-10 py-5 rounded-full text-xl font-bold transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="flex items-center space-x-3">
                <Droplets className="w-6 h-6" />
                <span>Request Blood</span>
              </div>
            </motion.button>
          </motion.div>
        </motion.div>
      </div>

      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center text-white"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <MousePointer2 className="w-6 h-6 mb-2" />
        <ChevronDown className="w-6 h-6" />
      </motion.div>
    </div>
  );
};

export default HeroSection;