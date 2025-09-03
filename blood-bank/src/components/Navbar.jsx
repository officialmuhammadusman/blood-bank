/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart,
  Menu,
  X,
  ChevronDown,
  Briefcase,
  Handshake,
  HelpCircle,
  Home,
  User,
  Users,
  HeartHandshake,
  Calendar,
  Megaphone,
  FileText,
  Phone,
  Newspaper,
} from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [moreDropdown, setMoreDropdown] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      // Only close if the click is outside the mobile drawer and menu button
      if (isMenuOpen && !event.target.closest('.mobile-drawer') && !event.target.closest('.mobile-menu-button')) {
        setIsMenuOpen(false);
      }
      if (moreDropdown && !event.target.closest('.more-dropdown')) {
        setMoreDropdown(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [isMenuOpen, moreDropdown]);

  const navItems = [
    { id: 'home', label: 'Home', path: '/', icon: Home },
    { id: 'about', label: 'About', path: '/about', icon: User },
    { id: 'donors', label: 'Donors', path: '/donors', icon: Users },
    { id: 'patients', label: 'Patients', path: '/patients', icon: HeartHandshake },
    { id: 'availability', label: 'Availability', path: '/availability', icon: Calendar },
    { id: 'campaigns', label: 'Campaigns', path: '/campaigns', icon: Megaphone },
    { id: 'blog', label: 'Blog', path: '/blog', icon: FileText },
    { id: 'contact', label: 'Contact', path: '/contact', icon: Phone }
  ];

  const moreItems = [
    { id: 'careers', label: 'Careers', icon: Briefcase, path: '/careers' },
    { id: 'partners', label: 'Partners', icon: Handshake, path: '/partners' },
    { id: 'faqs', label: 'FAQs', icon: HelpCircle, path: '/faqs' },
    { id: 'news', label: 'News', icon: Newspaper, path: '/news' }
  ];

  const getNavbarStyles = () => {
    if (isScrolled) {
      return {
        navbar: 'bg-white/98 backdrop-blur-xl shadow-xl border-b border-gray-100',
        textHover: 'text-gray-800 hover:text-red-600',
        logoText: 'text-gray-900',
        logoSubtext: 'text-red-600',
        mobileButton: 'text-gray-800 hover:bg-red-50'
      };
    } else {
      return {
        navbar: 'bg-white/95 backdrop-blur-lg border-b border-gray-100',
        textHover: 'text-gray-800 hover:text-red-600',
        logoText: 'text-gray-900',
        logoSubtext: 'text-red-600',
        mobileButton: 'text-gray-800 hover:bg-red-50'
      };
    }
  };

  const styles = getNavbarStyles();

  return (
    <>
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
            onClick={() => setIsMenuOpen(false)}
          />
        )}
      </AnimatePresence>

      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${styles.navbar}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center space-x-3 cursor-pointer"
            >
              <motion.div 
                className="relative"
                whileHover={{ rotate: [0, -10, 10, 0] }}
                transition={{ duration: 0.6 }}
              >
                <div className="bg-gradient-to-br from-red-500 to-red-700 p-3 rounded-2xl shadow-lg">
                  <Heart className="h-7 w-7 text-white" />
                </div>
                <motion.div
                  className="absolute -top-1 -right-1 w-4 h-4 bg-white rounded-full shadow-md border-2 border-red-100"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </motion.div>
              <Link to="/" className="flex flex-col">
                <span className={`font-bold text-2xl tracking-tight ${styles.logoText}`}>
                  LifeSaver
                </span>
                <span className={`text-xs font-medium ${styles.logoSubtext}`}>
                  Saving Lives Together
                </span>
              </Link>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              {navItems.slice(0, 6).map((item, index) => (
                <NavLink
                  key={item.id}
                  to={item.path}
                  className={({ isActive }) => `
                    relative px-4 py-2 rounded-xl font-medium transition-all duration-300
                    ${isActive ? 'text-red-600 bg-red-50' : 'text-gray-800 hover:text-red-600 hover:bg-red-50'}
                  `}
                >
                  {item.label}
                </NavLink>
              ))}

              {/* More Dropdown */}
              <div className="relative more-dropdown" onClick={(e) => e.stopPropagation()}>
                <motion.button
                  onClick={() => setMoreDropdown(!moreDropdown)}
                  className={`flex items-center space-x-1 px-4 py-2 rounded-xl font-medium transition-all duration-300 ${styles.textHover} ${moreDropdown ? 'bg-red-50 text-red-600' : ''}`}
                  whileHover={{ y: -2 }}
                  whileTap={{ y: 0 }}
                >
                  <span>More</span>
                  <motion.div
                    animate={{ rotate: moreDropdown ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </motion.div>
                </motion.button>

                <AnimatePresence>
                  {moreDropdown && (
                    <motion.div
                      initial={{ opacity: 0, y: -10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full right-0 mt-2 bg-white rounded-2xl shadow-2xl py-3 min-w-[180px] border border-gray-100"
                    >
                      {moreItems.map((item, index) => (
                        <NavLink
                          key={item.id}
                          to={item.path}
                          className={({ isActive }) =>
                            `w-full flex items-center space-x-3 px-4 py-3 text-left transition-all duration-200
                            ${isActive ? 'bg-red-50 text-red-600' : 'text-gray-700 hover:bg-red-50 hover:text-red-600'}`
                          }
                        >
                          <item.icon className="h-4 w-4" />
                          <span className="font-medium">{item.label}</span>
                        </NavLink>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              onClick={(e) => {
                e.stopPropagation(); // Prevent click from bubbling to document
                setIsMenuOpen(!isMenuOpen);
              }}
              className={`lg:hidden p-3 rounded-xl transition-all duration-300 ${styles.mobileButton} mobile-menu-button`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <AnimatePresence mode="wait">
                {isMenuOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X className="h-6 w-6" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu className="h-6 w-6" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Spacer */}
      <div className="h-20 bg-transparent"></div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="fixed top-0 right-0 h-full w-80 max-w-[90vw] bg-white shadow-2xl z-50 lg:hidden overflow-y-auto mobile-drawer"
          >
            {/* Mobile Header */}
            <div className="bg-gradient-to-br from-red-500 to-red-700 p-6 text-white">
              <div className="flex items-center justify-between">
                <Link to="/" className="flex items-center space-x-3" onClick={() => setIsMenuOpen(false)}>
                  <div className="bg-white/20 p-2 rounded-xl backdrop-blur-sm">
                    <Heart className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl">LifeSaver</h3>
                    <p className="text-red-100 text-sm">Saving Lives Together</p>
                  </div>
                </Link>
                <motion.button
                  onClick={() => setIsMenuOpen(false)}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <X className="h-5 w-5" />
                </motion.button>
              </div>
            </div>

            {/* Mobile Menu Items */}
            <div className="p-4 space-y-2">
              {[...navItems, ...moreItems].map((item, index) => (
                <Link to={item.path} key={item.id}>
                  <motion.button
                    className={`w-full flex items-center space-x-4 px-4 py-3 rounded-xl text-left transition-all duration-300 text-gray-700 hover:bg-red-50`}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <div className="p-2 rounded-lg bg-gray-100">
                      <item.icon className="h-5 w-5" />
                    </div>
                    <span className="font-medium text-lg">{item.label}</span>
                  </motion.button>
                </Link>
              ))}
            </div>

            {/* Mobile Footer */}
            <div className="p-4 mt-auto border-t border-gray-200 bg-gray-50">
              <div className="text-center text-gray-600">
                <p className="text-sm font-medium">Emergency Hotline</p>
                <p className="text-xl font-bold text-red-600 mt-1">1-800-BLOOD</p>
                <p className="text-xs text-gray-500 mt-1">Available 24/7</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;