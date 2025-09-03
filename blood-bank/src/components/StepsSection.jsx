/* eslint-disable no-unused-vars */
import React from 'react';
import { motion } from 'framer-motion';
import { UserCheck, Shield, Heart, Sparkles } from 'lucide-react';

const StepsSection = () => {
  const steps = [
    {
      step: "01",
      title: "Register",
      description: "Complete our quick online registration form with your basic information.",
      icon: UserCheck,
      color: "from-red-500 to-red-600"
    },
    {
      step: "02", 
      title: "Health Check",
      description: "Undergo a brief health screening to ensure you're eligible to donate.",
      icon: Shield,
      color: "from-blue-500 to-blue-600"
    },
    {
      step: "03",
      title: "Donate",
      description: "The actual donation process takes about 10-15 minutes in a comfortable setting.",
      icon: Heart,
      color: "from-green-500 to-green-600"
    },
    {
      step: "04",
      title: "Save Lives",
      description: "Your donation can help save up to 3 lives and make a real difference.",
      icon: Sparkles,
      color: "from-purple-500 to-purple-600"
    }
  ];

  return (
    <div className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Steps to Become a <span className="text-red-600">Hero</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Becoming a blood donor is simple and rewarding. Here's how you can start saving lives today.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative"
            >
              <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 text-center relative overflow-hidden group">
                <div className="absolute top-4 right-4 text-6xl font-black text-gray-100 group-hover:text-gray-200 transition-colors">
                  {step.step}
                </div>
                <motion.div
                  className={`w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center`}
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                >
                  <step.icon className="w-8 h-8 text-white" />
                </motion.div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed">{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-red-200 z-10"></div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StepsSection;