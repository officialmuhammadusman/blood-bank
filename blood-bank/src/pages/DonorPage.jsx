/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import {
  Heart,
  Shield,
  Award,
  ArrowRight,
  CheckCircle2,
  BarChart3,
  Medal,
  Users,
  TrendingUp,
  Star,
  Clock,
  MapPin,
  Phone,
  Calendar,
  Gift,
  Activity,
  UserPlus,
  Droplet,
  Target,
  Zap,
  BookOpen,
  AlertCircle,
  Check,
  X,
  Play,
  Download,
  Share2,
  ChevronRight,
  Smartphone,
  CreditCard,
  Globe,
  Thermometer,
  Scale,
  Stethoscope,
  FileText,
  Camera,
  Lock,
  Eye,
  UserCheck,
  Truck,
  Building2,
  Coffee,
  Bell,
} from "lucide-react";

const DonorsPage = () => {
  const [activeTab, setActiveTab] = useState('eligibility');
  const [selectedBloodType, setSelectedBloodType] = useState('O+');

  const donorHub = {
    title: "Donor Hub",
    description: "Join our community of life-savers. Register, track donations, earn rewards, and see your impact.",
    features: [
      {
        title: "Quick Registration",
        detail: "Sign up in minutes with our streamlined process. All you need is a valid ID and a healthy spirit.",
        icon: Users,
      },
      {
        title: "Donation History",
        detail: "Track your past donations, milestones, and see how your contributions are making a difference.",
        icon: BarChart3,
      },
      {
        title: "Health Benefits",
        detail: "Regular donations improve circulation and lower the risk of heart disease. Stay healthy while saving lives.",
        icon: Heart,
      },
      {
        title: "Recognition Program",
        detail: "Earn digital badges, certificates, and even leaderboard rankings for your heroic acts of kindness.",
        icon: Medal,
      },
    ],
    image: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
  };

  const bloodTypeNeeds = {
    'O+': { demand: 'High', compatibility: ['O+', 'A+', 'B+', 'AB+'], urgency: 'Critical' },
    'O-': { demand: 'Highest', compatibility: ['All Types'], urgency: 'Emergency' },
    'A+': { demand: 'Medium', compatibility: ['A+', 'AB+'], urgency: 'Moderate' },
    'A-': { demand: 'Medium', compatibility: ['A+', 'A-', 'AB+', 'AB-'], urgency: 'Moderate' },
    'B+': { demand: 'Medium', compatibility: ['B+', 'AB+'], urgency: 'Moderate' },
    'B-': { demand: 'High', compatibility: ['B+', 'B-', 'AB+', 'AB-'], urgency: 'High' },
    'AB+': { demand: 'Low', compatibility: ['AB+'], urgency: 'Low' },
    'AB-': { demand: 'Low', compatibility: ['AB+', 'AB-'], urgency: 'Low' }
  };

  return (
    <div className="pt-16 min-h-screen bg-gray-50">
      {/* Enhanced Hero Section */}
      <section className="relative bg-gradient-to-br from-red-600 via-red-700 to-red-900 text-white py-20 sm:py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <img
          src={donorHub.image}
          alt="Donor Hub"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold mb-6 leading-tight">
              Become a <span className="text-red-200">Life Hero</span>
            </h1>
            <p className="text-lg sm:text-xl lg:text-2xl opacity-95 max-w-3xl mx-auto mb-8 leading-relaxed">
              Your single donation can save up to <span className="font-bold text-red-200">3 lives</span>.
              Join over 25,000 heroes making a difference every day.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <button className="bg-white text-red-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center gap-2">
                <Heart className="w-5 h-5" />
                Register as Donor
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white hover:text-red-600 transition-all duration-300 flex items-center gap-2">
                <Play className="w-5 h-5" />
                Watch How It Works
              </button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-8 max-w-4xl mx-auto">
              {[
                { number: "25K+", label: "Active Donors", icon: Users },
                { number: "150K+", label: "Lives Saved", icon: Heart },
                { number: "30 sec", label: "Registration", icon: Clock },
                { number: "24/7", label: "Available", icon: Activity }
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="bg-white bg-opacity-20 p-3 rounded-full w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-2 flex items-center justify-center">
                    <stat.icon className="w-6 h-6 sm:w-8 sm:h-8" />
                  </div>
                  <div className="text-xl sm:text-2xl lg:text-3xl font-bold">{stat.number}</div>
                  <div className="text-xs sm:text-sm opacity-90">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Blood Type Urgency Indicator */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Current Blood Type Needs</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">See which blood types are most needed right now and check your impact potential</p>
          </div>

          <div className="grid grid-cols-4 sm:grid-cols-8 gap-2 sm:gap-4 mb-6">
            {Object.keys(bloodTypeNeeds).map((type) => (
              <button
                key={type}
                onClick={() => setSelectedBloodType(type)}
                className={`p-3 sm:p-4 rounded-xl border-2 transition-all duration-300 ${
                  selectedBloodType === type
                    ? 'border-red-500 bg-red-50 text-red-700'
                    : 'border-gray-200 hover:border-red-300 text-gray-700'
                }`}
              >
                <div className="text-lg sm:text-xl font-bold">{type}</div>
                <div className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full mx-auto mt-1 ${
                  bloodTypeNeeds[type].urgency === 'Emergency' ? 'bg-red-600' :
                  bloodTypeNeeds[type].urgency === 'Critical' ? 'bg-red-500' :
                  bloodTypeNeeds[type].urgency === 'High' ? 'bg-orange-500' :
                  bloodTypeNeeds[type].urgency === 'Moderate' ? 'bg-yellow-500' : 'bg-green-500'
                }`}></div>
              </button>
            ))}
          </div>

          <div className="bg-gray-50 p-6 rounded-2xl">
            <div className="flex flex-col sm:flex-row gap-6 items-center">
              <div className="text-center sm:text-left">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Blood Type: {selectedBloodType}</h3>
                <div className="flex flex-wrap gap-4 text-sm">
                  <span className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-red-600" />
                    Demand: <strong>{bloodTypeNeeds[selectedBloodType].demand}</strong>
                  </span>
                  <span className="flex items-center gap-2">
                    <Target className="w-4 h-4 text-red-600" />
                    Urgency: <strong>{bloodTypeNeeds[selectedBloodType].urgency}</strong>
                  </span>
                </div>
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-600 mb-2">Can help:</p>
                <div className="flex flex-wrap gap-2">
                  {bloodTypeNeeds[selectedBloodType].compatibility.map((compatible, i) => (
                    <span key={i} className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-medium">
                      {compatible}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Donor Hub Features */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Welcome to the {donorHub.title}
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">{donorHub.description}</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16">
            <div className="order-2 lg:order-1">
              <img
                src={donorHub.image}
                alt={donorHub.title}
                className="rounded-2xl shadow-2xl w-full h-64 sm:h-80 lg:h-96 object-cover"
              />
            </div>

            <div className="order-1 lg:order-2 space-y-8">
              {donorHub.features.map((feature, i) => (
                <div key={i} className="flex gap-4 items-start group">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center bg-red-100 text-red-600 rounded-xl shadow group-hover:bg-red-200 transition-colors">
                    <feature.icon className="w-6 h-6 sm:w-7 sm:h-7" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-gray-600 text-sm sm:text-base leading-relaxed">{feature.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Donation Process */}
      <section className="py-16 sm:py-20 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              How Donation Works
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
              Simple, safe, and rewarding process that takes less than an hour
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Registration & Health Check",
                description: "Quick health screening and registration process",
                icon: UserCheck,
                time: "10 min",
                details: ["ID verification", "Health questionnaire", "Mini physical exam", "Blood pressure check"]
              },
              {
                step: "02",
                title: "Preparation & Comfort",
                description: "Get comfortable while our staff prepares everything",
                icon: Coffee,
                time: "5 min",
                details: ["Comfortable seating", "Refreshments offered", "Equipment sterilization", "Final consent"]
              },
              {
                step: "03",
                title: "Safe Blood Donation",
                description: "The actual donation process with professional care",
                icon: Droplet,
                time: "8-10 min",
                details: ["Sterile needle insertion", "Continuous monitoring", "Comfortable position", "Staff supervision"]
              },
              {
                step: "04",
                title: "Recovery & Recognition",
                description: "Rest and receive your donor certificate",
                icon: Award,
                time: "15 min",
                details: ["Rest and refreshments", "Digital certificate", "Next appointment booking", "Thank you gifts"]
              }
            ].map((process, index) => (
              <div key={index} className="bg-white p-6 lg:p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-3xl lg:text-4xl font-bold text-red-600">{process.step}</span>
                  <div className="bg-red-100 p-3 rounded-full group-hover:bg-red-200 transition-colors">
                    <process.icon className="w-6 h-6 text-red-600" />
                  </div>
                </div>

                <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-3">{process.title}</h3>
                <p className="text-gray-600 mb-4 text-sm lg:text-base">{process.description}</p>

                <div className="flex items-center gap-2 mb-4">
                  <Clock className="w-4 h-4 text-red-600" />
                  <span className="text-sm font-medium text-red-600">{process.time}</span>
                </div>

                <ul className="space-y-2">
                  {process.details.map((detail, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-gray-700">
                      <CheckCircle2 className="w-4 h-4 text-green-600" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits of Donating */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Benefits of Being a Donor
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
              Giving blood isn't just about helping others - it benefits you too
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Heart,
                title: "Health Benefits",
                description: "Regular blood donation can help reduce risk of heart disease and stroke",
                benefits: ["Improved circulation", "Lower blood pressure", "Reduced iron overload", "Free health screening"]
              },
              {
                icon: Gift,
                title: "Rewards Program",
                description: "Earn points, badges, and exclusive donor perks with every donation",
                benefits: ["Digital certificates", "Milestone rewards", "VIP appointments", "Donor merchandise"]
              },
              {
                icon: Activity,
                title: "Health Monitoring",
                description: "Get regular health checks and early detection of potential issues",
                benefits: ["Blood pressure check", "Hemoglobin testing", "Pulse monitoring", "General wellness assessment"]
              },
              {
                icon: Users,
                title: "Community Impact",
                description: "Be part of a life-saving community making real difference",
                benefits: ["Save up to 3 lives per donation", "Emergency response support", "Local hospital assistance", "Disaster relief contribution"]
              },
              {
                icon: Star,
                title: "Recognition",
                description: "Get acknowledged for your heroic contributions to society",
                benefits: ["Hero certificates", "Social media recognition", "Annual awards", "Community appreciation"]
              },
              {
                icon: Shield,
                title: "Peace of Mind",
                description: "Know that you're prepared to help in emergencies",
                benefits: ["Emergency donor priority", "Family blood assurance", "Medical emergency support", "Community resilience"]
              }
            ].map((benefit, index) => (
              <div key={index} className="bg-gradient-to-br from-red-50 to-red-100 p-6 lg:p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group">
                <div className="bg-red-200 p-4 rounded-full w-16 h-16 mb-6 group-hover:bg-red-300 transition-colors">
                  <benefit.icon className="w-8 h-8 text-red-700" />
                </div>
                <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-700 mb-4 text-sm lg:text-base">{benefit.description}</p>
                <ul className="space-y-2">
                  {benefit.benefits.map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                      <CheckCircle2 className="w-4 h-4 text-red-600" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Donor Stories & Testimonials */}
      <section className="py-16 sm:py-20 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Stories from Our Heroes
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
              Real stories from donors and recipients who've experienced the power of giving
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {[
              {
                type: "donor",
                quote: "Donating blood was the most fulfilling thing I've ever done. Knowing I helped save lives gives me purpose and joy every day.",
                name: "Sarah Chen",
                role: "Regular Donor - 50+ donations",
                image: "https://images.unsplash.com/photo-1494790108755-2616b612b282?auto=format&fit=crop&w=400&q=80"
              },
              {
                type: "recipient",
                quote: "During my emergency surgery, I needed 6 units of blood. Thanks to donors like you, I'm here today with my family. Forever grateful.",
                name: "Michael Rodriguez",
                role: "Recipient & New Donor",
                image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80"
              },
              {
                type: "donor",
                quote: "The donor hub makes it so easy to track my donations and see my impact. The recognition program motivates me to keep giving back.",
                name: "Dr. Priya Patel",
                role: "Medical Professional & Donor",
                image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=400&q=80"
              }
            ].map((testimonial, i) => (
              <div key={i} className="bg-white p-6 lg:p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="flex items-center gap-4 mb-6">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover shadow-lg"
                  />
                  <div>
                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-red-600 font-medium">{testimonial.role}</p>
                  </div>
                  <div className="ml-auto">
                    {testimonial.type === 'donor' ? (
                      <Heart className="w-6 h-6 text-red-500" />
                    ) : (
                      <Star className="w-6 h-6 text-yellow-500" />
                    )}
                  </div>
                </div>
                <blockquote className="text-gray-700 italic text-sm lg:text-base leading-relaxed">
                  "{testimonial.quote}"
                </blockquote>
              </div>
            ))}
          </div>

          {/* Impact Story Feature */}
          <div className="bg-red-600 text-white p-8 lg:p-12 rounded-2xl shadow-lg">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold mb-6">Recent Impact Story</h3>
                <p className="text-lg opacity-95 mb-6 leading-relaxed">
                  "Last month, our donor community helped save 15-year-old Emma during her critical surgery.
                  Thanks to 3 units of O-negative blood from our emergency reserves, Emma is now back to
                  playing soccer and living her teenage dreams."
                </p>
                <div className="flex items-center gap-4">
                  <div className="bg-white bg-opacity-20 p-3 rounded-full">
                    <Heart className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-semibold">Emma's Family</p>
                    <p className="text-sm opacity-90">Grateful Recipients</p>
                  </div>
                </div>
              </div>
              <div className="text-center lg:text-right">
                <div className="inline-block bg-white bg-opacity-20 p-6 lg:p-8 rounded-2xl">
                  <div className="text-3xl lg:text-4xl font-bold mb-2">3 Units</div>
                  <div className="text-sm opacity-90 mb-4">Blood Transfusion</div>
                  <div className="text-2xl lg:text-3xl font-bold mb-2">1 Life</div>
                  <div className="text-sm opacity-90">Saved</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Locations & Scheduling */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Find a Donation Center
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
              Over 200 convenient locations nationwide with flexible scheduling options
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            <div>
              <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-8">Donation Options</h3>
              <div className="space-y-6">
                {[
                  {
                    icon: Building2,
                    title: "Fixed Centers",
                    description: "Permanent locations with full facilities and services",
                    features: ["Air-conditioned comfort", "Free WiFi & entertainment", "Professional medical staff", "Full health screening"]
                  },
                  {
                    icon: Truck,
                    title: "Mobile Blood Drives",
                    description: "Convenient mobile units visiting workplaces and communities",
                    features: ["Workplace visits", "Community events", "School partnerships", "Religious organizations"]
                  },
                  {
                    icon: Smartphone,
                    title: "Appointment Scheduling",
                    description: "Easy online booking system with flexible time slots",
                    features: ["24/7 online booking", "Text/email reminders", "Easy rescheduling", "Walk-ins welcome"]
                  }
                ].map((option, index) => (
                  <div key={index} className="flex gap-4 items-start group">
                    <div className="bg-blue-100 p-3 rounded-xl group-hover:bg-blue-200 transition-colors">
                      <option.icon className="w-6 h-6 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-xl font-bold text-gray-900 mb-2">{option.title}</h4>
                      <p className="text-gray-600 mb-3 text-sm lg:text-base">{option.description}</p>
                      <ul className="space-y-1">
                        {option.features.map((feature, i) => (
                          <li key={i} className="flex items-center gap-2 text-sm text-gray-700">
                            <CheckCircle2 className="w-4 h-4 text-green-600" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 p-6 lg:p-8 rounded-2xl">
              <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-8">Quick Center Locator</h3>

              {/* Mock search interface */}
              <div className="space-y-4 mb-8">
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Enter your ZIP code or city"
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  />
                </div>
                <button className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors">
                  Find Centers Near Me
                </button>
              </div>

              {/* Featured locations */}
              <div className="space-y-4">
                <h4 className="font-bold text-gray-900 mb-4">Popular Locations</h4>
                {[
                  { name: "Downtown Medical Center", distance: "2.3 miles", hours: "Mon-Fri: 8AM-6PM" },
                  { name: "Westside Community Center", distance: "4.1 miles", hours: "Tue,Thu,Sat: 10AM-4PM" },
                  { name: "University Campus Drive", distance: "5.7 miles", hours: "Daily: 9AM-5PM" }
                ].map((location, i) => (
                  <div key={i} className="bg-white p-4 rounded-lg border border-gray-200 hover:border-red-300 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <h5 className="font-semibold text-gray-900">{location.name}</h5>
                      <span className="text-sm text-red-600 font-medium">{location.distance}</span>
                    </div>
                    <p className="text-sm text-gray-600">{location.hours}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Donor App Features */}
      <section className="py-16 sm:py-20 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Download Our Donor App
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
              Manage your donations, track your impact, and stay connected with our community
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <div className="grid sm:grid-cols-2 gap-6 mb-8">
                {[
                  {
                    icon: Calendar,
                    title: "Easy Scheduling",
                    description: "Book appointments with just a few taps"
                  },
                  {
                    icon: BarChart3,
                    title: "Track Progress",
                    description: "Monitor your donation history and milestones"
                  },
                  {
                    icon: Medal,
                    title: "Earn Rewards",
                    description: "Collect badges and unlock achievement levels"
                  },
                  {
                    icon: Bell,
                    title: "Smart Reminders",
                    description: "Get notified when you're eligible to donate again"
                  }
                ].map((feature, i) => (
                  <div key={i} className="text-center">
                    <div className="bg-red-100 p-4 rounded-full w-16 h-16 mx-auto mb-4">
                      <feature.icon className="w-8 h-8 text-red-600" />
                    </div>
                    <h3 className="font-bold text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-gray-600 text-sm">{feature.description}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-black text-white px-6 py-3 rounded-lg flex items-center gap-3 hover:bg-gray-800 transition-colors">
                  <Download className="w-5 h-5" />
                  <div className="text-left">
                    <div className="text-xs opacity-75">Download on the</div>
                    <div className="font-semibold">App Store</div>
                  </div>
                </button>
                <button className="bg-black text-white px-6 py-3 rounded-lg flex items-center gap-3 hover:bg-gray-800 transition-colors">
                  <Download className="w-5 h-5" />
                  <div className="text-left">
                    <div className="text-xs opacity-75">Get it on</div>
                    <div className="font-semibold">Google Play</div>
                  </div>
                </button>
              </div>
            </div>

            <div className="text-center">
              <div className="bg-gradient-to-br from-red-500 to-red-700 p-8 rounded-3xl shadow-2xl max-w-sm mx-auto">
                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <div className="text-center mb-4">
                    <div className="bg-red-100 p-3 rounded-full w-16 h-16 mx-auto mb-4">
                      <Heart className="w-10 h-10 text-red-600" />
                    </div>
                    <h4 className="font-bold text-gray-900">LifeSaver Donor</h4>
                    <p className="text-sm text-gray-600">Track • Schedule • Save Lives</p>
                  </div>

                  <div className="space-y-3">
                    <div className="bg-red-50 p-3 rounded-lg text-left">
                      <div className="text-sm font-semibold text-red-700">Next Donation</div>
                      <div className="text-xs text-gray-600">Available in 12 days</div>
                    </div>
                    <div className="bg-green-50 p-3 rounded-lg text-left">
                      <div className="text-sm font-semibold text-green-700">Lives Saved: 15</div>
                      <div className="text-xs text-gray-600">5 donations completed</div>
                    </div>
                    <div className="bg-yellow-50 p-3 rounded-lg text-left">
                      <div className="text-sm font-semibold text-yellow-700">Next Badge</div>
                      <div className="text-xs text-gray-600">Silver Hero - 2 more donations</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
     
    </div>
  );
};

export default DonorsPage;