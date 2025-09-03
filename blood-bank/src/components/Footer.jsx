/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart,
  Phone,
  Mail,
  MapPin,
  Clock,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
  ArrowUp,
  Home,
  User,
  Users,
  HeartHandshake,
  Calendar,
  FileText,
  Send,
  Shield,
  Award,
  CheckCircle,
  Droplets,
  Activity
} from 'lucide-react';

const Footer = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 200);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const quickLinks = [
    { label: 'Home', path: '/', icon: Home },
    { label: 'About Us', path: '/about', icon: User },
    { label: 'Donors', path: '/donors', icon: Users },
    { label: 'Patients', path: '/patients', icon: HeartHandshake },
    { label: 'Blood Availability', path: '/availability', icon: Calendar },
    { label: 'Contact', path: '/contact', icon: Phone }
  ];

  const services = [
    { label: 'Blood Donation', icon: Droplets },
    { label: 'Emergency Supply', icon: Activity },
    { label: 'Health Screening', icon: Shield },
    { label: 'Medical Consultation', icon: FileText }
  ];

  const socialLinks = [
    { Icon: Facebook, href: 'https://facebook.com', color: 'hover:bg-gray-600' },
    { Icon: Twitter, href: 'https://twitter.com', color: 'hover:bg-gray-500' },
    { Icon: Instagram, href: 'https://instagram.com', color: 'hover:bg-gray-600' },
    { Icon: Linkedin, href: 'https://linkedin.com', color: 'hover:bg-gray-500' },
    { Icon: Youtube, href: 'https://youtube.com', color: 'hover:bg-gray-600' }
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setTimeout(() => {
        setIsSubscribed(false);
        setEmail('');
      }, 3000);
    }
  };

  return (
    <>
      <footer className="bg-gradient-to-br from-black to-gray-900 text-white relative overflow-hidden font-inter">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 left-10 w-20 h-20 sm:w-32 sm:h-32 bg-gray-600 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-28 h-28 sm:w-40 sm:h-40 bg-gray-500 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 sm:w-64 sm:h-64 bg-gray-400 rounded-full blur-3xl"></div>
        </div>

        {/* Main Footer */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-12 lg:gap-8">

            {/* Brand */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="flex items-center space-x-3">
                <motion.div
                  className="relative"
                  whileHover={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.6 }}
                >
                  <div className="bg-gradient-to-br from-gray-600 to-gray-700 p-3 sm:p-4 rounded-2xl shadow-xl">
                    <Heart className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
                  </div>
                  <motion.div
                    className="absolute -top-2 -right-2 w-5 h-5 sm:w-6 sm:h-6 bg-white rounded-full shadow-lg flex items-center justify-center"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-600 rounded-full"></div>
                  </motion.div>
                </motion.div>
                <div>
                  <h2 className="font-bold text-2xl sm:text-3xl tracking-tight bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">
                    LifeSaver
                  </h2>
                  <p className="text-gray-400 text-xs sm:text-sm font-medium">Saving Lives Together</p>
                </div>
              </div>

              <p className="text-gray-200 leading-relaxed text-xs sm:text-sm">
                Your trusted partner in life-saving blood donation services. Connecting donors with patients
                since 1985, ensuring safe and reliable blood supply worldwide.
              </p>

              {/* Certifications */}
              <div className="space-y-3">
                <h4 className="text-white font-semibold text-sm">Certified & Trusted</h4>
                <div className="flex flex-wrap gap-2">
                  {[
                    { icon: Shield, label: 'FDA Approved' },
                    { icon: Award, label: 'WHO Certified' },
                    { icon: CheckCircle, label: 'ISO 9001:2015' }
                  ].map((cert, index) => (
                    <motion.div
                      key={index}
                      className="flex items-center space-x-2 bg-gradient-to-r from-gray-600/20 to-gray-700/20 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-lg backdrop-blur-sm border border-gray-500/20"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.2 }}
                    >
                      <cert.icon className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-gray-400" />
                      <span className="text-xs sm:text-sm font-medium text-gray-200">{cert.label}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-6"
            >
              <h3 className="font-bold text-lg sm:text-xl text-white mb-4">Quick Links</h3>
              <div className="space-y-3">
                {quickLinks.map((item, index) => (
                  <motion.a
                    key={item.path}
                    href={item.path}
                    className="group flex items-center space-x-3 text-gray-200 hover:text-white transition-all duration-300 text-sm sm:text-base"
                    whileHover={{ x: 6 }}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    <div className="p-1.5 sm:p-2 rounded-lg bg-gray-800 group-hover:bg-gray-600 transition-colors duration-300">
                      <item.icon className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-gray-400 group-hover:text-white" />
                    </div>
                    <span className="font-medium">{item.label}</span>
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Services & Hotline */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-8"
            >
              <div>
                <h3 className="font-bold text-lg sm:text-xl text-white mb-4">Our Services</h3>
                <div className="space-y-3">
                  {services.map((service, index) => (
                    <motion.div
                      key={service.label}
                      className="flex items-center space-x-3 text-gray-200 text-sm sm:text-base"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                    >
                      <service.icon className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-gray-400" />
                      <span>{service.label}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              <motion.div
                className="bg-gradient-to-br from-gray-600/20 to-gray-700/20 p-3 sm:p-4 rounded-xl backdrop-blur-sm border border-gray-500/20"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex items-center space-x-2 mb-1 sm:mb-2">
                  <Phone className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400" />
                  <span className="font-bold text-white text-sm sm:text-base">Emergency Hotline</span>
                </div>
                <p className="text-xl sm:text-2xl font-bold text-gray-300">1-800-BLOOD</p>
                <p className="text-xs text-gray-200 mt-1">Available 24/7 for emergencies</p>
              </motion.div>
            </motion.div>

            {/* Newsletter & Contact */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="space-y-8"
            >
              <div>
                <h3 className="font-bold text-lg sm:text-xl text-white mb-2 sm:mb-4">Stay Connected</h3>
                <p className="text-gray-200 text-sm mb-4">
                  Subscribe to our newsletter for the latest updates and health tips.
                </p>
                <form onSubmit={handleSubscribe} className="space-y-4">
                  <div className="relative">
                    <Mail className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 h-3.5 w-3.5 sm:h-4 sm:w-4 text-gray-400" />
                    <input
                      type="email"
                      placeholder="Enter your email"
                      className="w-full bg-gray-800/50 border border-gray-500/30 text-white pl-10 sm:pl-12 pr-4 py-2.5 sm:py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-400 focus:border-transparent text-sm sm:text-base"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                  <motion.button
                    type="submit"
                    className="w-full bg-gradient-to-r from-gray-700 to-gray-800 text-white px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl font-semibold text-sm sm:text-base hover:from-gray-600 hover:to-gray-700 transition-all duration-300 flex items-center justify-center space-x-2"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    disabled={isSubscribed}
                  >
                    {isSubscribed ? (
                      <>
                        <CheckCircle className="h-4 w-4 text-white" />
                        <span>Subscribed!</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4 text-white" />
                        <span>Subscribe</span>
                      </>
                    )}
                  </motion.button>
                </form>
              </div>

              <div className="space-y-3 sm:space-y-4">
                <h4 className="font-semibold text-white text-sm sm:text-base">Contact Information</h4>
                <div className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
                  <div className="flex items-center space-x-2 sm:space-x-3 text-gray-200">
                    <Mail className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-gray-400" />
                    <span>info@lifesaver.org</span>
                  </div>
                  <div className="flex items-center space-x-2 sm:space-x-3 text-gray-200">
                    <MapPin className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-gray-400" />
                    <span>123 LifeSaver Way, Hope City</span>
                  </div>
                  <div className="flex items-center space-x-2 sm:space-x-3 text-gray-200">
                    <Clock className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-gray-400" />
                    <span>Mon-Fri: 8 AM-6PM, Sat: 9AM-4PM</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Social & Bottom */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="border-t border-gray-600/50 mt-12 sm:mt-16 pt-6 sm:pt-8"
          >
            <div className="flex flex-col sm:flex-row items-center justify-between space-y-6 sm:space-y-0">
              <div className="flex items-center space-x-3 sm:space-x-4">
                <span className="text-gray-200 text-xs sm:text-sm font-medium">Follow us:</span>
                <div className="flex space-x-2 sm:space-x-3">
                  {socialLinks.map(({ Icon, href, color }, index) => (
                    <motion.a
                      key={index}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`bg-gray-800 p-2.5 sm:p-3 rounded-xl text-gray-400 transition-all duration-300 ${color}`}
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                    >
                      <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                    </motion.a>
                  ))}
                </div>
              </div>

              <div className="text-center sm:text-right">
                <p className="text-gray-300 text-xs sm:text-sm mb-1 sm:mb-2">
                  © 2025 LifeSaver Blood Bank. All rights reserved.
                </p>
                <div className="flex flex-wrap justify-center sm:justify-end gap-2 sm:space-x-4 text-[10px] sm:text-xs">
                  <a href="/privacy" className="text-gray-300 hover:text-gray-200 transition-colors">
                    Privacy Policy
                  </a>
                  <a href="/terms" className="text-gray-300 hover:text-gray-200 transition-colors">
                    Terms of Service
                  </a>
                  <a href="/cookies" className="text-gray-300 hover:text-gray-200 transition-colors">
                    Cookie Policy
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Back to Top */}
        <AnimatePresence>
          {isScrolled && (
            <motion.button
              onClick={scrollToTop}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-50 bg-gradient-to-r from-gray-700 to-gray-800 p-3 sm:p-4 rounded-2xl shadow-2xl text-white hover:from-gray-600 hover:to-gray-700 transition-all duration-300"
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.9 }}
            >
              <ArrowUp className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
            </motion.button>
          )}
        </AnimatePresence>
      </footer>
    </>
  );
};

export default Footer;