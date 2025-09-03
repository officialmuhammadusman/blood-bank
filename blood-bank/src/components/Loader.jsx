/* eslint-disable no-unused-vars */
// components/Loader.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Droplets, Plus } from 'lucide-react';

const Loader = () => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { 
        duration: 0.8,
        ease: "easeOut",
        staggerChildren: 0.2 
      }
    }
  };

  const pulseRingVariants = {
    animate: {
      scale: [1, 1.4, 1],
      opacity: [0.8, 0.3, 0.8],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const heartbeatVariants = {
    animate: {
      scale: [1, 1.2, 1],
      rotate: [0, 5, -5, 0],
      transition: {
        duration: 1.5,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const dropletVariants = {
    animate: (custom) => ({
      y: [-20, 0, -20],
      scale: [0.8, 1.2, 0.8],
      opacity: [0.6, 1, 0.6],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut",
        delay: custom * 0.3
      }
    })
  };

  const crossVariants = {
    animate: {
      rotate: [0, 360],
      scale: [1, 1.1, 1],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "linear"
      }
    }
  };

  const textVariants = {
    animate: {
      opacity: [0.7, 1, 0.7],
      y: [0, -5, 0],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gradient-to-br from-red-50 via-white to-red-50 z-50 overflow-hidden">
      {/* Animated Background Particles */}
      <div className="absolute inset-0">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-red-200 rounded-full opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.3, 0.8, 0.3],
              scale: [0.5, 1, 0.5]
            }}
            transition={{
              duration: 4 + Math.random() * 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 2
            }}
          />
        ))}
      </div>

      {/* Main Loader Container */}
      <motion.div
        className="relative flex flex-col items-center space-y-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Outer Pulse Ring */}
        <motion.div
          className="absolute w-56 h-56 border-4 border-red-300 rounded-full"
          variants={pulseRingVariants}
          animate="animate"
        />
        
        {/* Secondary Pulse Ring */}
        <motion.div
          className="absolute w-44 h-44 border-2 border-red-200 rounded-full"
          variants={pulseRingVariants}
          animate="animate"
          style={{ animationDelay: "0.5s" }}
        />

        {/* Central Spinner Container */}
        <div className="relative w-32 h-32 flex items-center justify-center">
          
          {/* Rotating Medical Cross */}
          <motion.div
            className="absolute text-red-600"
            variants={crossVariants}
            animate="animate"
          >
            <Plus className="w-16 h-16 stroke-2" />
          </motion.div>

          {/* Central Heart */}
          <motion.div
            className="absolute text-red-500"
            variants={heartbeatVariants}
            animate="animate"
          >
            <Heart className="w-12 h-12 fill-current" />
          </motion.div>

          {/* Orbiting Blood Droplets */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-red-600"
              style={{
                transformOrigin: "0 0",
                transform: `rotate(${i * 60}deg) translate(50px, 0)`
              }}
              animate={{
                rotate: [0, 360]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "linear"
              }}
            >
              <motion.div
                variants={dropletVariants}
                animate="animate"
                custom={i}
              >
                <Droplets className="w-6 h-6 fill-current" />
              </motion.div>
            </motion.div>
          ))}

          {/* DNA Helix Effect */}
          <motion.div
            className="absolute w-40 h-40 border-l-2 border-red-300 border-dashed rounded-full"
            animate={{
              rotate: [0, 360],
              scale: [1, 1.1, 1]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "linear"
            }}
          />
          
          <motion.div
            className="absolute w-40 h-40 border-r-2 border-red-400 border-dashed rounded-full"
            animate={{
              rotate: [360, 0],
              scale: [1.1, 1, 1.1]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        </div>

        {/* Brand Name with Premium Typography */}
        <motion.div
          className="text-center space-y-2"
          variants={textVariants}
          animate="animate"
        >
          <motion.h1 
            className="text-4xl font-bold bg-gradient-to-r from-red-600 via-red-500 to-red-700 bg-clip-text text-transparent tracking-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            LifeSaver
          </motion.h1>
          
          <motion.div 
            className="flex items-center justify-center space-x-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            <div className="w-12 h-0.5 bg-gradient-to-r from-transparent via-red-400 to-transparent"></div>
            <Heart className="w-4 h-4 text-red-500 fill-current" />
            <div className="w-12 h-0.5 bg-gradient-to-r from-transparent via-red-400 to-transparent"></div>
          </motion.div>
          
          <motion.p 
            className="text-gray-600 font-medium text-lg tracking-wide"
            variants={textVariants}
            animate="animate"
          >
            Saving Lives, One Drop at a Time
          </motion.p>
        </motion.div>

        {/* Loading Progress Indicator */}
        <motion.div
          className="w-64 h-1 bg-red-100 rounded-full overflow-hidden"
          initial={{ opacity: 0, width: 0 }}
          animate={{ opacity: 1, width: "16rem" }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <motion.div
            className="h-full bg-gradient-to-r from-red-500 to-red-600 rounded-full"
            animate={{
              x: ["-100%", "100%"]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </motion.div>

        {/* Loading Text */}
        <motion.p
          className="text-red-600 font-semibold text-base tracking-wider"
          variants={textVariants}
          animate="animate"
          initial={{ opacity: 0 }}
          transition={{ delay: 1.2 }}
        >
          Preparing Your Experience...
        </motion.p>
      </motion.div>

      {/* Corner Decorative Elements */}
      <motion.div
        className="absolute top-10 right-10 text-red-200"
        animate={{
          rotate: [0, 360],
          scale: [1, 1.2, 1]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "linear"
        }}
      >
        <Plus className="w-8 h-8" />
      </motion.div>

      <motion.div
        className="absolute bottom-10 left-10 text-red-200"
        animate={{
          rotate: [360, 0],
          scale: [1.2, 1, 1.2]
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "linear"
        }}
      >
        <Heart className="w-6 h-6 fill-current" />
      </motion.div>
    </div>
  );
};

export default Loader;