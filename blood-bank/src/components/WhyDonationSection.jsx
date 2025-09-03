/* eslint-disable no-unused-vars */
import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Users, Sparkles, Timer } from 'lucide-react';

const WhyDonationSection = () => {
  const stats = [
    { number: "1", suffix: " in 7", label: "People entering a hospital need blood", icon: Heart },
    { number: "38", suffix: "%", label: "of population eligible to donate", icon: Users },
    { number: "3", suffix: " lives", label: "can be saved with one donation", icon: Sparkles },
    { number: "56", suffix: " days", label: "shelf life of donated blood", icon: Timer }
  ];

  return (
    <div className="py-20 bg-gradient-to-br from-red-50 to-white">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Why Blood Donation <span className="text-red-600">Matters</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Blood donation is a critical component of healthcare that saves millions of lives worldwide every year.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center"
            >
              <motion.div
                className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center"
                whileHover={{ scale: 1.1, rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <stat.icon className="w-10 h-10 text-white" />
              </motion.div>
              <div className="text-4xl font-black text-red-600 mb-2">{stat.number}{stat.suffix}</div>
              <div className="text-gray-700 font-semibold">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="bg-white p-8 rounded-2xl shadow-xl text-center max-w-4xl mx-auto"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-4">The Ripple Effect of Your Donation</h3>
          <p className="text-gray-600 leading-relaxed text-lg">
            When you donate blood, you're not just helping one person—you're creating a ripple effect that touches families, 
            communities, and healthcare systems. Your single act of kindness can help accident victims, cancer patients, 
            surgical patients, and those with chronic illnesses lead healthier, fuller lives.
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default WhyDonationSection;