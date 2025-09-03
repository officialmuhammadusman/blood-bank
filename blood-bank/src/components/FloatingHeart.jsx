/* eslint-disable no-unused-vars */
import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

const FloatingHearts = () => {
  const hearts = Array.from({ length: 6 }, (_, i) => i);
  
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {hearts.map((heart) => (
        <motion.div
          key={heart}
          className="absolute text-red-300/20"
          initial={{
            x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1200),
            y: (typeof window !== 'undefined' ? window.innerHeight : 800) + 100,
            scale: 0,
          }}
          animate={{
            y: -100,
            scale: [0, 1, 0],
            rotate: [0, 360],
          }}
          transition={{
            duration: Math.random() * 3 + 4,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: "easeInOut"
          }}
        >
          <Heart className="w-6 h-6" />
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingHearts;