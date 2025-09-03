/* eslint-disable no-unused-vars */
import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Phone, Clock } from 'lucide-react';

const EmergencyBanner = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="py-16 bg-gradient-to-r from-red-600 to-red-700 relative overflow-hidden"
    >
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"
          animate={{ x: [0, 100, 0], y: [0, -50, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-3xl"
          animate={{ x: [0, -80, 0], y: [0, 30, 0] }}
          transition={{ duration: 6, repeat: Infinity, delay: 2 }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 text-center text-white">
        <motion.div
          className="flex items-center justify-center mb-6"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Zap className="w-16 h-16 text-yellow-300" />
        </motion.div>

        <h2 className="text-4xl md:text-6xl font-black mb-6">
          Emergency Blood Need?
        </h2>
        <p className="text-xl md:text-2xl font-light mb-8 opacity-90">
          24/7 emergency hotline available. Every second counts in saving a life.
        </p>

        <motion.div 
          className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <motion.button
            className="bg-white text-red-600 px-8 py-4 rounded-full text-xl font-bold hover:bg-gray-100 transition-all flex items-center space-x-3 shadow-2xl"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Phone className="w-6 h-6" />
            <span>Call: 1-800-BLOOD</span>
          </motion.button>

          <div className="flex items-center space-x-2 text-white/90">
            <Clock className="w-5 h-5" />
            <span className="font-semibold">Available 24/7</span>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default EmergencyBanner;