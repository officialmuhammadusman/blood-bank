/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import {
  Target,
  Eye,
  Heart,
  Users,
  Hospital,
  Droplet,
  ShieldCheck,
  Cross,
  CheckCircle2,
  Award,
  Clock,
  Truck,
  Zap,
  Globe,
  Phone,
  MapPin,
  Calendar,
  Star,
  TrendingUp,
  Shield,
  Microscope,
  HeartHandshake,
  UserCheck,
  Building2,
  Stethoscope,
  Activity,
  ChevronDown,
  ChevronUp,
  Play,
  ArrowRight,
  CheckCircle,
  Medal,
  BookOpen,
  GraduationCap,
  Lightbulb,
  Leaf,
  Recycle
} from "lucide-react";

const AboutPage = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [expandedSection, setExpandedSection] = useState(null);

  const toggleSection = (section) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  return (
    <div className="pt-16 min-h-screen bg-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-red-600 mt-4 to-red-800 text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">
            About LifeSaver
          </h1>
          <p className="text-lg sm:text-xl lg:text-2xl opacity-95 max-w-3xl mx-auto mb-8 leading-relaxed">
            Connecting hearts, saving lives since 1985 - Your trusted partner in blood donation and transfusion services
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-white text-red-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg">
              <Play className="inline-block w-5 h-5 mr-2" />
              Watch Our Story
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-red-600 transition-all duration-300">
              Download Brochure
            </button>
          </div>
        </div>
      </div>

      {/* Mission Vision Values - Enhanced */}
      <div className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-4">
              Our Foundation
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
              Built on unwavering principles that guide every decision and action we take
            </p>
          </div>
          
          <div className="grid sm:grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            {[
              {
                icon: Target,
                title: "Our Mission",
                content:
                  "To ensure safe, adequate blood supply for all patients in need through voluntary donation, cutting-edge technology, and compassionate care. We strive to eliminate blood shortages and save lives through innovative collection, processing, and distribution methods.",
                details: "Every day, we work tirelessly to bridge the gap between donors and recipients, ensuring that no patient suffers due to blood unavailability."
              },
              {
                icon: Eye,
                title: "Our Vision",
                content:
                  "A world where no life is lost due to blood shortage - making quality blood products accessible to everyone, everywhere, regardless of location, economic status, or background.",
                details: "We envision a future where our global network ensures 24/7 availability of safe blood products in every corner of the world."
              },
              {
                icon: Heart,
                title: "Core Values",
                content:
                  "Compassion, Integrity, Excellence, Innovation, Transparency, Respect, and Accountability guide every action we take in serving our community and stakeholders.",
                details: "These values are not just words on a wall - they are the foundation of our culture and decision-making process."
              },
            ].map((item, index) => (
              <div
                key={index}
                className="text-center bg-gradient-to-br from-red-50 to-red-100 p-8 lg:p-10 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                <div className="bg-white p-4 lg:p-5 rounded-full w-20 h-20 lg:w-24 lg:h-24 mx-auto mb-6 flex items-center justify-center shadow-lg">
                  <item.icon className="h-10 w-10 lg:h-12 lg:w-12 text-red-600" />
                </div>
                <h3 className="text-2xl lg:text-3xl font-bold mb-4 text-gray-900">
                  {item.title}
                </h3>
                <p className="text-gray-700 leading-relaxed mb-4 text-sm lg:text-base">{item.content}</p>
                <p className="text-gray-600 text-sm leading-relaxed italic">{item.details}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Comprehensive Story Section */}
      <div className="bg-gray-50 py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-6 text-red-700">
              Our Journey Through Time
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
              From humble beginnings to becoming the world's leading blood banking organization
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16">
            <div className="order-2 lg:order-1">
              <h3 className="text-2xl sm:text-3xl font-bold mb-6 text-red-700">
                The Beginning (1985)
              </h3>
              <p className="text-gray-700 mb-4 leading-relaxed text-sm sm:text-base">
                Founded in 1985 by Dr. Sarah Johnson after witnessing preventable
                deaths due to blood shortages during her residency at City General Hospital. 
                What started as a single collection center in downtown has grown into a 
                nationwide network of 200+ facilities spanning across 50 states.
              </p>
              <p className="text-gray-700 mb-4 leading-relaxed text-sm sm:text-base">
                Dr. Johnson's vision was simple yet powerful: "Every drop of blood donated 
                should reach those who need it most, when they need it most." This philosophy 
                continues to drive our operations today.
              </p>
              <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                Our state-of-the-art processing laboratories, mobile collection units, and 
                24/7 emergency response teams ensure that life-saving blood products reach 
                patients faster and safer than ever before.
              </p>
            </div>

            <div className="order-1 lg:order-2 grid grid-cols-2 gap-4">
              <div className="h-48 sm:h-64 lg:h-80 rounded-lg overflow-hidden shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=600&q=80"
                  alt="Blood donation facility"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="h-48 sm:h-64 lg:h-80 rounded-lg overflow-hidden shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1582560469781-1965b9af903d?auto=format&fit=crop&w=600&q=80"
                  alt="Medical team"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="bg-white p-8 lg:p-12 rounded-2xl shadow-lg">
            <h3 className="text-2xl sm:text-3xl font-bold mb-8 text-center text-red-700">
              Milestones & Achievements
            </h3>
            <div className="space-y-8">
              {[
                { year: "1985", event: "LifeSaver founded with first donation center", icon: Building2 },
                { year: "1992", event: "Introduced mobile blood collection units", icon: Truck },
                { year: "1998", event: "Achieved WHO certification for blood safety", icon: Award },
                { year: "2003", event: "Launched 24/7 emergency response program", icon: Clock },
                { year: "2010", event: "Reached 1 million blood units collected milestone", icon: Droplet },
                { year: "2015", event: "Implemented AI-powered inventory management", icon: Zap },
                { year: "2020", event: "Expanded to serve 800+ hospitals nationwide", icon: Hospital },
                { year: "2024", event: "Saved over 2.5 million lives to date", icon: Heart },
              ].map((milestone, index) => (
                <div key={index} className="flex items-center gap-6 group">
                  <div className="bg-red-600 text-white p-3 rounded-full shadow-lg group-hover:scale-110 transition-transform">
                    <milestone.icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                      <span className="text-2xl font-bold text-red-600">{milestone.year}</span>
                      <span className="text-gray-700 text-sm sm:text-base">{milestone.event}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Impact Stats */}
      <div className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-4">
              Impact by Numbers
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
              Real numbers that represent real lives touched and saved
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-16">
            {[
              { icon: Users, label: "Active Donors", value: "25,000+", growth: "+15% this year" },
              { icon: Hospital, label: "Hospitals Served", value: "800+", growth: "Nationwide coverage" },
              { icon: Droplet, label: "Units Collected", value: "1M+", growth: "Safe & tested" },
              { icon: Heart, label: "Lives Saved", value: "2.5M+", growth: "Growing daily" },
            ].map((stat, i) => (
              <div
                key={i}
                className="p-6 lg:p-8 bg-gradient-to-br from-red-50 to-red-100 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 text-center group"
              >
                <stat.icon className="h-10 w-10 lg:h-12 lg:w-12 text-red-600 mx-auto mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-2xl lg:text-3xl font-extrabold text-gray-900 mb-2">
                  {stat.value}
                </h3>
                <p className="text-gray-700 font-medium mb-2 text-sm lg:text-base">{stat.label}</p>
                <p className="text-red-600 text-xs lg:text-sm font-semibold">{stat.growth}</p>
              </div>
            ))}
          </div>

          {/* Additional Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {[
              { icon: Clock, label: "Response Time", value: "< 30 min", desc: "Emergency deliveries" },
              { icon: Globe, label: "Coverage Area", value: "50 States", desc: "Complete US coverage" },
              { icon: Shield, label: "Safety Record", value: "99.9%", desc: "Contamination-free rate" },
              { icon: Truck, label: "Mobile Units", value: "150+", desc: "Fleet of collection vehicles" },
              { icon: UserCheck, label: "Staff Members", value: "5,000+", desc: "Trained professionals" },
              { icon: TrendingUp, label: "Growth Rate", value: "12%", desc: "Annual expansion" },
            ].map((stat, i) => (
              <div
                key={i}
                className="p-6 bg-white border-2 border-gray-100 rounded-xl shadow hover:shadow-lg transition-all duration-300 text-center hover:border-red-200"
              >
                <stat.icon className="h-8 w-8 text-red-600 mx-auto mb-3" />
                <h4 className="text-xl lg:text-2xl font-bold text-gray-900 mb-1">{stat.value}</h4>
                <p className="text-gray-700 font-medium mb-1 text-sm lg:text-base">{stat.label}</p>
                <p className="text-gray-500 text-xs lg:text-sm">{stat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Services & Capabilities */}
      <div className="bg-gray-50 py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-red-700 mb-4">
              Our Services & Capabilities
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive blood banking services with cutting-edge technology
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Droplet,
                title: "Blood Collection",
                description: "State-of-the-art collection centers with comfortable donor areas",
                features: ["Mobile units", "Fixed centers", "Corporate drives", "Emergency collections"]
              },
              {
                icon: Microscope,
                title: "Laboratory Testing",
                description: "Advanced testing facilities ensuring 100% safety and quality",
                features: ["Disease screening", "Blood typing", "Compatibility testing", "Quality control"]
              },
              {
                icon: Shield,
                title: "Processing & Storage",
                description: "Temperature-controlled storage with redundant safety systems",
                features: ["Component separation", "Cold storage", "Platelet management", "Inventory tracking"]
              },
              {
                icon: Truck,
                title: "Distribution Network",
                description: "Rapid delivery system ensuring timely blood product availability",
                features: ["24/7 delivery", "Emergency response", "Temperature monitoring", "GPS tracking"]
              },
              {
                icon: Phone,
                title: "24/7 Support",
                description: "Round-the-clock customer service and emergency response",
                features: ["Emergency hotline", "Technical support", "Donor assistance", "Hospital liaison"]
              },
              {
                icon: GraduationCap,
                title: "Training & Education",
                description: "Comprehensive training programs for healthcare professionals",
                features: ["Certification courses", "Safety protocols", "Best practices", "Continuing education"]
              },
            ].map((service, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group"
              >
                <div className="bg-red-100 p-4 rounded-full w-16 h-16 mb-6 group-hover:bg-red-200 transition-colors">
                  <service.icon className="h-8 w-8 text-red-600" />
                </div>
                <h3 className="text-xl lg:text-2xl font-bold mb-3 text-gray-900">{service.title}</h3>
                <p className="text-gray-600 mb-4 text-sm lg:text-base">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-gray-700">
                      <CheckCircle className="h-4 w-4 text-red-600" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Technology & Innovation */}
      <div className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-4">
              Innovation & Technology
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
              Leading the industry with cutting-edge technology and innovative solutions
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold mb-6 text-red-700">
                Advanced Blood Banking Technology
              </h3>
              <div className="space-y-6">
                {[
                  {
                    icon: Zap,
                    title: "AI-Powered Inventory Management",
                    description: "Machine learning algorithms predict demand and optimize inventory levels"
                  },
                  {
                    icon: Microscope,
                    title: "Automated Testing Systems",
                    description: "Robotic systems ensure faster, more accurate blood screening"
                  },
                  {
                    icon: Shield,
                    title: "Blockchain Traceability",
                    description: "Complete transparency from donor to recipient with immutable records"
                  },
                  {
                    icon: Activity,
                    title: "Real-Time Monitoring",
                    description: "IoT sensors monitor temperature, location, and quality 24/7"
                  }
                ].map((tech, index) => (
                  <div key={index} className="flex gap-4 items-start">
                    <div className="bg-red-100 p-3 rounded-full">
                      <tech.icon className="h-6 w-6 text-red-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-2 text-lg">{tech.title}</h4>
                      <p className="text-gray-600 text-sm lg:text-base">{tech.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-red-50 to-red-100 p-8 lg:p-12 rounded-2xl shadow-lg">
              <h3 className="text-xl lg:text-2xl font-bold mb-6 text-red-700 text-center">
                Innovation Statistics
              </h3>
              <div className="grid grid-cols-2 gap-6">
                {[
                  { value: "15", label: "Patents Held" },
                  { value: "$50M", label: "R&D Investment" },
                  { value: "99.9%", label: "Accuracy Rate" },
                  { value: "30%", label: "Faster Processing" }
                ].map((stat, i) => (
                  <div key={i} className="text-center">
                    <div className="text-2xl lg:text-3xl font-bold text-red-600">{stat.value}</div>
                    <div className="text-sm text-gray-700">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Partnerships */}
      <div className="bg-gray-50 py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-red-700 mb-4">
              Trusted Partnerships & Certifications
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
              Recognized by leading organizations worldwide for our commitment to excellence
            </p>
          </div>

          {/* Main Certifications */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 lg:gap-8 mb-16">
            {[
              { name: "WHO Certified", icon: ShieldCheck, desc: "World Health Organization" },
              { name: "Red Cross Partner", icon: Cross, desc: "American Red Cross" },
              { name: "FDA Approved", icon: CheckCircle2, desc: "Food & Drug Administration" },
              { name: "ISO 9001:2015", icon: Award, desc: "Quality Management" },
            ].map((partner, index) => (
              <div
                key={index}
                className="text-center p-6 lg:p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group"
              >
                <partner.icon className="h-10 w-10 lg:h-12 lg:w-12 text-red-600 mx-auto mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="font-bold text-gray-800 mb-2 text-sm lg:text-base">{partner.name}</h3>
                <p className="text-xs lg:text-sm text-gray-600">{partner.desc}</p>
              </div>
            ))}
          </div>

          {/* Additional Partnerships */}
          <div className="bg-white p-8 lg:p-12 rounded-2xl shadow-lg">
            <h3 className="text-xl lg:text-2xl font-bold mb-8 text-center text-red-700">
              Strategic Partnerships
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { name: "Mayo Clinic", type: "Research Partner" },
                { name: "Johns Hopkins", type: "Academic Collaboration" },
                { name: "CDC", type: "Public Health Partner" },
                { name: "AABB", type: "Professional Association" },
                { name: "International Blood Alliance", type: "Global Network" },
                { name: "National Blood Foundation", type: "Industry Partner" },
              ].map((partner, index) => (
                <div key={index} className="border-l-4 border-red-500 pl-4">
                  <h4 className="font-semibold text-gray-800 text-sm lg:text-base">{partner.name}</h4>
                  <p className="text-xs lg:text-sm text-gray-600">{partner.type}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Sustainability & Social Responsibility */}
      <div className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-4">
              Sustainability & Social Impact
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
              Committed to environmental stewardship and community development
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold mb-6 text-red-700">
                Environmental Initiatives
              </h3>
              <div className="space-y-6">
                {[
                  {
                    icon: Leaf,
                    title: "Carbon Neutral Operations",
                    description: "100% renewable energy across all facilities by 2025"
                  },
                  {
                    icon: Recycle,
                    title: "Waste Reduction Program",
                    description: "95% of medical waste properly recycled or disposed"
                  },
                  {
                    icon: Truck,
                    title: "Electric Fleet Initiative",
                    description: "Transitioning to electric vehicles for collections and deliveries"
                  }
                ].map((initiative, index) => (
                  <div key={index} className="flex gap-4 items-start">
                    <div className="bg-green-100 p-3 rounded-full">
                      <initiative.icon className="h-6 w-6 text-green-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-2">{initiative.title}</h4>
                      <p className="text-gray-600 text-sm lg:text-base">{initiative.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-2xl sm:text-3xl font-bold mb-6 text-red-700">
                Community Programs
              </h3>
              <div className="space-y-6">
                {[
                  {
                    icon: HeartHandshake,
                    title: "Blood Drive Partnerships",
                    description: "Supporting 1,000+ community organizations annually"
                  },
                  {
                    icon: BookOpen,
                    title: "Educational Outreach",
                    description: "Reaching 100,000+ students with health education programs"
                  },
                  {
                    icon: Medal,
                    title: "Donor Recognition",
                    description: "Celebrating and honoring our lifesaving volunteers"
                  }
                ].map((program, index) => (
                  <div key={index} className="flex gap-4 items-start">
                    <div className="bg-blue-100 p-3 rounded-full">
                      <program.icon className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-2">{program.title}</h4>
                      <p className="text-gray-600 text-sm lg:text-base">{program.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Leadership Team */}
      <div className="bg-gray-50 py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-red-700 mb-4">
              Leadership Team
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
              Experienced leaders dedicated to advancing blood banking excellence
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Dr. Sarah Johnson",
                role: "Founder & CEO",
                experience: "40+ years in blood banking",
                image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=400&q=80"
              },
              {
                name: "Dr. Michael Chen",
                role: "Chief Medical Officer",
                experience: "Hematology specialist, 25+ years",
                image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=400&q=80"
              },
              {
                name: "Lisa Rodriguez",
                role: "Chief Operations Officer",
                experience: "Healthcare operations, 20+ years",
                image: "https://images.unsplash.com/photo-1594824388853-3e4ea5d8e9c2?auto=format&fit=crop&w=400&q=80"
              },
              {
                name: "Dr. James Wilson",
                role: "Chief Technology Officer",
                experience: "Healthcare IT innovation, 18+ years",
                image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80"
              },
              {
                name: "Maria Santos",
                role: "Chief Quality Officer",
                experience: "Quality assurance, 22+ years",
                image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80"
              },
              {
                name: "Robert Kim",
                role: "Chief Financial Officer",
                experience: "Healthcare finance, 15+ years",
                image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80"


                              },
            ].map((leader, index) => (
              <div
                key={index}
                className="bg-white p-6 lg:p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 text-center group"
              >
                <img
                  src={leader.image}
                  alt={leader.name}
                  className="w-32 h-32 lg:w-40 lg:h-40 rounded-full mx-auto mb-4 object-cover group-hover:scale-105 transition-transform"
                />
                <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-2">{leader.name}</h3>
                <p className="text-red-600 font-medium mb-2 text-sm lg:text-base">{leader.role}</p>
                <p className="text-gray-600 text-sm lg:text-base">{leader.experience}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      

      
    </div>
  );
};

export default AboutPage;