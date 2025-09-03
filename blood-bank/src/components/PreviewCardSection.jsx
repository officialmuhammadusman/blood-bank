/* eslint-disable no-unused-vars */
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { UserCheck, HeartHandshake, Activity, Megaphone, BarChart3, BookOpen, CheckCircle, ArrowRight } from 'lucide-react';

const PreviewCardsSection = () => {
  const previews = [
    {
      title: "Donor Hub",
      route: "/donors",
      description: "Join our community of life-savers. Register, track donations, earn rewards, and see your impact.",
      icon: UserCheck,
      features: ["Quick Registration", "Donation History", "Health Benefits", "Recognition Program"],
      image: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Patient Services",
      route: "/patients",
      description: "Fast, reliable blood requests for patients and medical facilities. Available 24/7 for emergencies.",
      icon: HeartHandshake,
      features: ["Emergency Requests", "Hospital Partnerships", "Insurance Support", "Priority Matching"],
      image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Blood Availability",
      route: "/availability",
      description: "Real-time inventory of all blood types across multiple locations with instant updates.",
      icon: Activity,
      features: ["Live Inventory", "Location Search", "Type Matching", "Reserve Options"],
      image: "https://images.unsplash.com/photo-1582560469781-1965b9af903d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Campaigns",
      route: "/campaigns",
      description: "Join organized blood drives and community campaigns. Find events near you and make a bigger impact.",
      icon: Megaphone,
      features: ["Local Events", "Corporate Drives", "School Programs", "Community Outreach"],
      image: "https://images.unsplash.com/photo-1559523161-0fc0d8b38a7a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Impact Stories",
      route: "/impact",
      description: "Discover how your donations save lives. Read real stories from recipients and see your difference.",
      icon: BarChart3,
      features: ["Success Stories", "Impact Metrics", "Donor Spotlights", "Community Stats"],
      image: "https://images.unsplash.com/photo-1516841273335-e39b37888115?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Health Blog",
      route: "/blog",
      description: "Stay informed with health tips, donation guides, medical insights, and community news.",
      icon: BookOpen,
      features: ["Health Tips", "Donation Guides", "Medical Research", "Community News"],
      image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    }
  ];

  return (
    <div className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Explore Our <span className="text-red-600">Platform</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Discover all the ways you can get involved, from donating blood to accessing emergency services.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {previews.map((preview, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group cursor-pointer"
            >
              <Link to={preview.route} className="block">
                <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-500 overflow-hidden border border-gray-200">
                  {/* Image with Icon */}
                  <div className="relative h-48 overflow-hidden">
                    <motion.img
                      src={preview.image}
                      alt={preview.title}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                    <motion.div
                      className="absolute top-4 right-4 w-12 h-12 bg-gradient-to-br from-red-500 to-red-700 rounded-xl flex items-center justify-center shadow-lg"
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                    >
                      <preview.icon className="w-6 h-6 text-white" />
                    </motion.div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{preview.title}</h3>
                    <p className="text-gray-600 mb-4 text-sm leading-relaxed">{preview.description}</p>
                    
                    <div className="grid grid-cols-2 gap-2 mb-6">
                      {preview.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center space-x-2 text-xs text-gray-600">
                          <CheckCircle className="w-3 h-3 text-red-500 flex-shrink-0" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>

                    {/* CTA Button */}
                    <motion.div
                      className="w-full bg-gradient-to-r from-red-500 to-red-700 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all flex items-center justify-center space-x-2 group text-sm"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <span>Learn More</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </motion.div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PreviewCardsSection;