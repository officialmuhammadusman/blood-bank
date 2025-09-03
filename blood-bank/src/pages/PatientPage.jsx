/* eslint-disable no-unused-vars */
import React, { useState } from 'react'
import { Phone, BookOpen, Clock, Quote, CheckCircle, Heart, Shield, Users, MapPin, AlertTriangle, FileText, Calendar, CreditCard, Award, Star, ChevronDown, ChevronUp, Search, Filter, Download, Mail, MessageSquare, HelpCircle, Zap, Activity, Droplets, UserCheck } from "lucide-react";

const PatientPage = () => {
  const [activeTab, setActiveTab] = useState('emergency');
  const [expandedFaq, setExpandedFaq] = useState(null);
  const [selectedBloodType, setSelectedBloodType] = useState('');

  const bloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  
  const emergencySteps = [
    {
      step: '1',
      title: 'Immediate Contact',
      description: 'Call our 24/7 emergency hotline or visit any of our locations',
      icon: Phone,
      time: '< 1 minute'
    },
    {
      step: '2',
      title: 'Medical Verification',
      description: 'Provide prescription, patient ID, and medical documentation',
      icon: FileText,
      time: '2-5 minutes'
    },
    {
      step: '3',
      title: 'Blood Matching',
      description: 'Our lab conducts compatibility testing and prepares units',
      icon: Activity,
      time: '10-15 minutes'
    },
    {
      step: '4',
      title: 'Rapid Delivery',
      description: 'Immediate dispatch to hospital or collection at center',
      icon: Zap,
      time: '15-30 minutes'
    }
  ];

  const services = [
    {
      title: 'Emergency Blood Supply',
      description: 'Critical blood products available 24/7 for life-threatening situations',
      features: ['Immediate availability', 'All blood types', 'Rapid testing', 'Direct hospital delivery'],
      icon: AlertTriangle,
      color: 'red'
    },
    {
      title: 'Scheduled Transfusions',
      description: 'Regular blood supply for ongoing treatments and planned surgeries',
      features: ['Advance booking', 'Regular supply', 'Treatment planning', 'Insurance coordination'],
      icon: Calendar,
      color: 'blue'
    },
    {
      title: 'Rare Blood Types',
      description: 'Specialized inventory for rare blood types and specific requirements',
      features: ['Rare type registry', 'Global network', 'Special handling', 'Expert consultation'],
      icon: Star,
      color: 'purple'
    },
    {
      title: 'Pediatric Services',
      description: 'Specialized blood products and care protocols for children',
      features: ['Child-friendly environment', 'Specialized products', 'Family support', 'Expert pediatric staff'],
      icon: Heart,
      color: 'pink'
    }
  ];

  const testimonials = [
    {
      name: 'Maria Rodriguez',
      role: 'Emergency Patient Family',
      story: 'When my daughter needed emergency surgery after a car accident, LifeSaver delivered O-negative blood within 18 minutes. The staff was incredibly professional and compassionate during our most difficult moment.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
      bloodType: 'O-',
      location: 'Downtown Medical Center'
    },
    {
      name: 'John Mitchell',
      role: 'Cancer Patient',
      story: 'As someone with leukemia requiring weekly transfusions, LifeSaver has been my lifeline. Their scheduling system is seamless, and the staff knows me by name. They make a difficult journey much easier.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
      bloodType: 'AB+',
      location: 'Westside Cancer Center'
    },
    {
      name: 'Sarah Chen',
      role: 'Surgical Patient',
      story: 'Before my heart surgery, I was worried about blood availability. LifeSaver coordinated everything with my surgical team and had multiple units ready. Their preparation gave me peace of mind.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
      bloodType: 'A+',
      location: 'City General Hospital'
    }
  ];

  

  const locations = [
    {
      name: 'Downtown Medical Center',
      address: '123 Medical Plaza, Downtown',
      phone: '(555) 123-4567',
      hours: '24/7 Emergency Services',
      services: ['Emergency', 'Scheduled', 'Rare Types', 'Pediatric'],
      distance: '2.3 miles'
    },
    {
      name: 'Westside Regional Hub',
      address: '456 Health Ave, Westside',
      phone: '(555) 234-5678',
      hours: 'Mon-Fri 6AM-10PM, Weekends 8AM-8PM',
      services: ['Scheduled', 'Rare Types', 'Cancer Care'],
      distance: '5.7 miles'
    },
    {
      name: 'Northtown Community Center',
      address: '789 Community Blvd, Northtown',
      phone: '(555) 345-6789',
      hours: 'Mon-Fri 7AM-9PM, Sat 8AM-6PM',
      services: ['Scheduled', 'Pediatric', 'Routine Care'],
      distance: '8.2 miles'
    }
  ];

  return (
    <div className="pt-20 min-h-screen bg-white">
      {/* Emergency Hotline Banner */}
      <div className="bg-gradient-to-r from-red-600 to-red-700 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex flex-col lg:flex-row items-center justify-center gap-6">
            <div className="flex items-center gap-3">
              <Phone className="h-10 w-10" />
              <div>
                <div className="text-sm opacity-90">24/7 Emergency Hotline</div>
                <div className="text-3xl font-bold">1-800-BLOOD-HELP</div>
              </div>
            </div>
            <div className="flex items-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>Response: &lt;30 min</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4" />
                <span>100% Safe & Tested</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                <span>24/7 Expert Staff</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="bg-gradient-to-b from-red-50 to-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold text-red-700 mb-6">
                Life-Saving Blood Services
                <span className="block text-3xl text-red-600 mt-2">When Every Second Counts</span>
              </h1>
              <p className="text-xl text-gray-700 mb-8 leading-relaxed">
                Providing critical blood products and transfusion services to patients, hospitals, and medical facilities across the region. Our comprehensive network ensures rapid access to safe, tested blood when you need it most.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <button className="bg-gradient-to-r from-red-500 to-red-700 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-xl transition-all flex items-center gap-2">
                  <Zap className="h-5 w-5" />
                  Request Emergency Blood
                </button>
                <button className="border-2 border-red-500 text-red-500 px-8 py-4 rounded-xl font-semibold hover:bg-red-50 transition-all flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Schedule Transfusion
                </button>
              </div>

              <div className="grid grid-cols-3 gap-4 text-center">
                {[
                  { number: '50,000+', label: 'Patients Served' },
                  { number: '99.8%', label: 'Safety Rating' },
                  { number: '24/7', label: 'Availability' }
                ].map((stat, idx) => (
                  <div key={idx} className="bg-white p-4 rounded-lg shadow-md border border-red-100">
                    <div className="text-2xl font-bold text-red-600">{stat.number}</div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Medical professionals handling blood products"
                className="w-full h-96 object-cover rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-red-600 text-white p-4 rounded-xl shadow-lg">
                <div className="flex items-center gap-2">
                  <Heart className="h-6 w-6" />
                  <div>
                    <div className="text-sm opacity-90">Lives Saved</div>
                    <div className="text-xl font-bold">12,847</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Service Tabs */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-red-700 mb-12">Our Patient Services</h2>
          
          {/* Tab Navigation */}
          <div className="flex flex-wrap justify-center mb-12 bg-gray-100 p-2 rounded-xl">
            {[
              { id: 'emergency', label: 'Emergency Services', icon: AlertTriangle },
              { id: 'scheduled', label: 'Scheduled Care', icon: Calendar },
              { id: 'rare', label: 'Rare Blood Types', icon: Star },
              { id: 'pediatric', label: 'Pediatric Services', icon: Heart }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
                  activeTab === tab.id 
                    ? 'bg-red-600 text-white shadow-lg' 
                    : 'text-gray-600 hover:text-red-600'
                }`}
              >
                <tab.icon className="h-4 w-4" />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          {activeTab === 'emergency' && (
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-3xl font-bold text-red-700 mb-6">Emergency Blood Services</h3>
                <p className="text-lg text-gray-700 mb-6">
                  When emergencies strike, every minute matters. Our 24/7 emergency blood service ensures immediate access to life-saving blood products for critical situations.
                </p>
                <div className="space-y-4 mb-8">
                  {emergencySteps.map((step, idx) => (
                    <div key={idx} className="flex items-start gap-4 p-4 bg-red-50 rounded-lg border border-red-100">
                      <div className="bg-red-600 text-white p-3 rounded-full flex-shrink-0">
                        <step.icon className="h-6 w-6" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="bg-red-600 text-white px-2 py-1 rounded text-sm font-bold">STEP {step.step}</span>
                          <span className="text-red-600 text-sm font-semibold">{step.time}</span>
                        </div>
                        <h4 className="text-xl font-semibold mb-2">{step.title}</h4>
                        <p className="text-gray-600">{step.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-yellow-800">Emergency Protocol</h4>
                      <p className="text-yellow-700 text-sm">In life-threatening situations, we can provide O-negative universal donor blood immediately while conducting compatibility testing.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-br from-red-600 to-red-700 p-8 rounded-2xl text-white">
                <h4 className="text-2xl font-bold mb-6">Emergency Hotline</h4>
                <div className="space-y-4 mb-6">
                  <div className="flex items-center gap-3">
                    <Phone className="h-6 w-6" />
                    <div>
                      <div className="text-3xl font-bold">1-800-BLOOD-HELP</div>
                      <div className="text-red-100">(1-800-256-6343)</div>
                    </div>
                  </div>
                  <div className="border-t border-red-500 pt-4">
                    <h5 className="font-semibold mb-2">What to have ready:</h5>
                    <ul className="space-y-1 text-red-100">
                      <li>• Patient name and ID</li>
                      <li>• Medical prescription/order</li>
                      <li>• Hospital/facility name</li>
                      <li>• Required blood type (if known)</li>
                      <li>• Urgency level</li>
                    </ul>
                  </div>
                </div>
                <button className="w-full bg-white text-red-600 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all">
                  Call Now - Emergency Line
                </button>
              </div>
            </div>
          )}

          {activeTab === 'scheduled' && (
            <div className="space-y-8">
              <div className="text-center">
                <h3 className="text-3xl font-bold text-red-700 mb-4">Scheduled Transfusion Services</h3>
                <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                  Plan ahead for surgeries, treatments, and ongoing medical care with our comprehensive scheduling system and patient support services.
                </p>
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[
                  {
                    title: 'Pre-Surgical Planning',
                    description: 'Coordinate with surgical teams to ensure blood availability',
                    features: ['Surgery coordination', 'Type & screen', 'Backup units', 'OR delivery'],
                    icon: UserCheck
                  },
                  {
                    title: 'Cancer Treatment Support',
                    description: 'Regular transfusions for chemotherapy and radiation patients',
                    features: ['Weekly scheduling', 'Treatment plans', 'Comfort care', 'Family support'],
                    icon: Heart
                  },
                  {
                    title: 'Chronic Condition Care',
                    description: 'Ongoing support for patients with blood disorders',
                    features: ['Regular monitoring', 'Flexible scheduling', 'Patient education', 'Care coordination'],
                    icon: Activity
                  }
                ].map((service, idx) => (
                  <div key={idx} className="bg-white p-6 rounded-xl shadow-lg border border-red-100 hover:shadow-xl transition-all">
                    <div className="bg-red-100 p-3 rounded-full w-fit mb-4">
                      <service.icon className="h-8 w-8 text-red-600" />
                    </div>
                    <h4 className="text-xl font-semibold mb-3">{service.title}</h4>
                    <p className="text-gray-600 mb-4">{service.description}</p>
                    <ul className="space-y-2">
                      {service.features.map((feature, featIdx) => (
                        <li key={featIdx} className="flex items-center gap-2 text-sm">
                          <CheckCircle className="h-4 w-4 text-red-500" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              
              <div className="bg-blue-50 border border-blue-200 p-6 rounded-xl">
                <h4 className="text-xl font-semibold text-blue-800 mb-3">Advance Scheduling Benefits</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <ul className="space-y-2 text-blue-700">
                    <li>• Guaranteed blood availability</li>
                    <li>• Reduced wait times</li>
                    <li>• Insurance pre-authorization</li>
                    <li>• Personalized care plans</li>
                  </ul>
                  <ul className="space-y-2 text-blue-700">
                    <li>• Flexible rescheduling options</li>
                    <li>• Reminder notifications</li>
                    <li>• Family preparation time</li>
                    <li>• Coordinated medical team</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'rare' && (
            <div className="space-y-8">
              <div className="text-center">
                <h3 className="text-3xl font-bold text-red-700 mb-4">Rare Blood Type Services</h3>
                <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                  Specialized services for patients with rare blood types, including access to national and international rare blood registries.
                </p>
              </div>
              
              <div className="grid lg:grid-cols-2 gap-12">
                <div>
                  <h4 className="text-2xl font-semibold mb-6">Rare Blood Type Registry</h4>
                  <div className="space-y-4">
                    {[
                      { type: 'Rh-null', description: 'Golden blood - extremely rare universal donor', availability: 'International network' },
                      { type: 'Diego(b-)', description: 'Rare in most populations', availability: 'Regional inventory' },
                      { type: 'Duffy negative', description: 'Common in African ancestry', availability: 'Specialty inventory' },
                      { type: 'Kidd(b-)', description: 'Rare Kidd antigen negative', availability: 'On-demand sourcing' },
                      { type: 'Lutheran(b-)', description: 'Rare Lutheran negative', availability: 'Network coordination' }
                    ].map((rareType, idx) => (
                      <div key={idx} className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                        <div className="flex items-center justify-between mb-2">
                          <h5 className="font-semibold text-purple-800">{rareType.type}</h5>
                          <span className="text-xs bg-purple-200 text-purple-700 px-2 py-1 rounded">{rareType.availability}</span>
                        </div>
                        <p className="text-purple-700 text-sm">{rareType.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h4 className="text-2xl font-semibold mb-6">How We Help</h4>
                  <div className="space-y-6">
                    <div className="bg-white p-6 rounded-xl shadow-lg border border-purple-100">
                      <div className="flex items-start gap-4">
                        <div className="bg-purple-100 p-3 rounded-full">
                          <Search className="h-6 w-6 text-purple-600" />
                        </div>
                        <div>
                          <h5 className="font-semibold mb-2">Global Network Access</h5>
                          <p className="text-gray-600">Connect to rare blood registries worldwide to locate compatible units when local inventory is unavailable.</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-white p-6 rounded-xl shadow-lg border border-purple-100">
                      <div className="flex items-start gap-4">
                        <div className="bg-purple-100 p-3 rounded-full">
                          <Users className="h-6 w-6 text-purple-600" />
                        </div>
                        <div>
                          <h5 className="font-semibold mb-2">Donor Coordination</h5>
                          <p className="text-gray-600">Maintain relationships with rare blood donors who can provide direct donations when needed.</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-white p-6 rounded-xl shadow-lg border border-purple-100">
                      <div className="flex items-start gap-4">
                        <div className="bg-purple-100 p-3 rounded-full">
                          <Shield className="h-6 w-6 text-purple-600" />
                        </div>
                        <div>
                          <h5 className="font-semibold mb-2">Expert Consultation</h5>
                          <p className="text-gray-600">Specialized immunohematology expertise for complex cases and antibody identification.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-gradient-to-r from-purple-100 to-pink-100 p-6 rounded-xl border border-purple-200">
                <h4 className="text-xl font-semibold mb-3">Need Rare Blood Support?</h4>
                <p className="text-gray-700 mb-4">Our specialized team is available to help locate and coordinate rare blood products. Contact us for personalized assistance.</p>
                <button className="bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-700 transition-all">
                  Contact Rare Blood Specialists
                </button>
              </div>
            </div>
          )}

          {activeTab === 'pediatric' && (
            <div className="space-y-8">
              <div className="text-center">
                <h3 className="text-3xl font-bold text-red-700 mb-4">Pediatric Blood Services</h3>
                <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                  Specialized care designed for children, with child-friendly environments, specialized products, and family-centered support services.
                </p>
              </div>
              
              <div className="grid lg:grid-cols-2 gap-12">
                <div>
                  <img 
                    src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                    alt="Child-friendly medical environment"
                    className="w-full h-64 object-cover rounded-2xl shadow-lg mb-6"
                  />
                  <h4 className="text-2xl font-semibold mb-4">Child-Centered Care</h4>
                  <div className="space-y-4">
                    {[
                      'Pediatric-trained staff and child life specialists',
                      'Age-appropriate communication and education',
                      'Comfort items and distraction techniques',
                      'Family accommodation and support',
                      'Specialized pediatric blood products',
                      'Coordinated care with pediatric teams'
                    ].map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <Heart className="h-5 w-5 text-pink-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h4 className="text-2xl font-semibold mb-6">Specialized Services</h4>
                  <div className="space-y-6">
                    {[
                      {
                        title: 'Newborn & NICU Support',
                        description: 'Specialized products for premature babies and NICU patients',
                        icon: Heart,
                        color: 'pink'
                      },
                      {
                        title: 'Pediatric Cancer Care',
                        description: 'Regular transfusion support for children undergoing cancer treatment',
                        icon: Shield,
                        color: 'blue'
                      },
                      {
                        title: 'Sickle Cell Support',
                        description: 'Exchange transfusions and chronic care for sickle cell disease',
                        icon: Activity,
                        color: 'red'
                      },
                      {
                        title: 'Emergency Pediatric Response',
                        description: '24/7 emergency response with pediatric expertise',
                        icon: Zap,
                        color: 'yellow'
                      }
                    ].map((service, idx) => (
                      <div key={idx} className="bg-white p-6 rounded-xl shadow-lg border border-pink-100">
                        <div className="flex items-start gap-4">
                          <div className={`bg-${service.color}-100 p-3 rounded-full`}>
                            <service.icon className={`h-6 w-6 text-${service.color}-600`} />
                          </div>
                          <div>
                            <h5 className="font-semibold mb-2">{service.title}</h5>
                            <p className="text-gray-600 text-sm">{service.description}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="bg-gradient-to-r from-pink-50 to-purple-50 p-6 rounded-xl border border-pink-200">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-xl font-semibold mb-3">Family Resources</h4>
                    <ul className="space-y-2 text-gray-700">
                      <li>• Educational materials for children and parents</li>
                      <li>• Support groups and counseling services</li>
                      <li>• Financial assistance programs</li>
                      <li>• Sibling and family support programs</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold mb-3">Contact Pediatric Team</h4>
                    <p className="text-gray-700 mb-4">Our pediatric specialists are here to help with any questions or concerns.</p>
                    <button className="bg-pink-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-pink-600 transition-all">
                      Schedule Pediatric Consultation
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Blood Type Compatibility Checker */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-red-700 mb-4">Blood Type Compatibility</h2>
            <p className="text-lg text-gray-700">Check compatibility and learn about your blood type</p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <h3 className="text-2xl font-semibold mb-6">Quick Compatibility Check</h3>
              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-semibold mb-2">Select Your Blood Type:</label>
                  <select 
                    value={selectedBloodType}
                    onChange={(e) => setSelectedBloodType(e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  >
                    <option value="">Select blood type...</option>
                    {bloodTypes.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>
                
                {selectedBloodType && (
                  <div className="bg-red-50 p-6 rounded-lg border border-red-200">
                    <h4 className="font-semibold text-red-800 mb-3">Blood Type: {selectedBloodType}</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <h5 className="font-semibold text-green-700 mb-2">Can Receive From:</h5>
                        <div className="space-y-1">
                          {selectedBloodType === 'O+' && ['O+', 'O-'].map(type => (
                            <span key={type} className="inline-block bg-green-100 text-green-700 px-2 py-1 rounded text-sm mr-1">{type}</span>
                          ))}
                          {selectedBloodType === 'O-' && ['O-'].map(type => (
                            <span key={type} className="inline-block bg-green-100 text-green-700 px-2 py-1 rounded text-sm mr-1">{type}</span>
                          ))}
                          {selectedBloodType === 'A+' && ['A+', 'A-', 'O+', 'O-'].map(type => (
                            <span key={type} className="inline-block bg-green-100 text-green-700 px-2 py-1 rounded text-sm mr-1">{type}</span>
                          ))}
                          {selectedBloodType === 'A-' && ['A-', 'O-'].map(type => (
                            <span key={type} className="inline-block bg-green-100 text-green-700 px-2 py-1 rounded text-sm mr-1">{type}</span>
                          ))}
                          {selectedBloodType === 'B+' && ['B+', 'B-', 'O+', 'O-'].map(type => (
                            <span key={type} className="inline-block bg-green-100 text-green-700 px-2 py-1 rounded text-sm mr-1">{type}</span>
                          ))}
                          {selectedBloodType === 'B-' && ['B-', 'O-'].map(type => (
                            <span key={type} className="inline-block bg-green-100 text-green-700 px-2 py-1 rounded text-sm mr-1">{type}</span>
                          ))}
                          {selectedBloodType === 'AB+' && ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(type => (
                            <span key={type} className="inline-block bg-green-100 text-green-700 px-2 py-1 rounded text-sm mr-1">{type}</span>
                          ))}
                          {selectedBloodType === 'AB-' && ['A-', 'B-', 'AB-', 'O-'].map(type => (
                            <span key={type} className="inline-block bg-green-100 text-green-700 px-2 py-1 rounded text-sm mr-1">{type}</span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h5 className="font-semibold text-blue-700 mb-2">Can Donate To:</h5>
                        <div className="space-y-1">
                          {selectedBloodType === 'O+' && ['O+', 'A+', 'B+', 'AB+'].map(type => (
                            <span key={type} className="inline-block bg-blue-100 text-blue-700 px-2 py-1 rounded text-sm mr-1">{type}</span>
                          ))}
                          {selectedBloodType === 'O-' && ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(type => (
                            <span key={type} className="inline-block bg-blue-100 text-blue-700 px-2 py-1 rounded text-sm mr-1">{type}</span>
                          ))}
                          {selectedBloodType === 'A+' && ['A+', 'AB+'].map(type => (
                            <span key={type} className="inline-block bg-blue-100 text-blue-700 px-2 py-1 rounded text-sm mr-1">{type}</span>
                          ))}
                          {selectedBloodType === 'A-' && ['A+', 'A-', 'AB+', 'AB-'].map(type => (
                            <span key={type} className="inline-block bg-blue-100 text-blue-700 px-2 py-1 rounded text-sm mr-1">{type}</span>
                          ))}
                          {selectedBloodType === 'B+' && ['B+', 'AB+'].map(type => (
                            <span key={type} className="inline-block bg-blue-100 text-blue-700 px-2 py-1 rounded text-sm mr-1">{type}</span>
                          ))}
                          {selectedBloodType === 'B-' && ['B+', 'B-', 'AB+', 'AB-'].map(type => (
                            <span key={type} className="inline-block bg-blue-100 text-blue-700 px-2 py-1 rounded text-sm mr-1">{type}</span>
                          ))}
                          {selectedBloodType === 'AB+' && ['AB+'].map(type => (
                            <span key={type} className="inline-block bg-blue-100 text-blue-700 px-2 py-1 rounded text-sm mr-1">{type}</span>
                          ))}
                          {selectedBloodType === 'AB-' && ['AB+', 'AB-'].map(type => (
                            <span key={type} className="inline-block bg-blue-100 text-blue-700 px-2 py-1 rounded text-sm mr-1">{type}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    {selectedBloodType === 'O-' && (
                      <div className="mt-4 p-3 bg-yellow-100 border border-yellow-300 rounded-lg">
                        <p className="text-yellow-800 text-sm font-semibold">
                          🌟 You're a Universal Donor! Your blood can save lives of all blood types in emergencies.
                        </p>
                      </div>
                    )}
                    
                    {selectedBloodType === 'AB+' && (
                      <div className="mt-4 p-3 bg-blue-100 border border-blue-300 rounded-lg">
                        <p className="text-blue-800 text-sm font-semibold">
                          🎯 You're a Universal Recipient! You can receive blood from all blood types.
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <h3 className="text-xl font-semibold mb-4">Blood Type Distribution</h3>
                <div className="space-y-3">
                  {[
                    { type: 'O+', percentage: 38, color: 'red' },
                    { type: 'A+', percentage: 34, color: 'blue' },
                    { type: 'B+', percentage: 9, color: 'green' },
                    { type: 'O-', percentage: 7, color: 'purple' },
                    { type: 'A-', percentage: 6, color: 'yellow' },
                    { type: 'AB+', percentage: 3, color: 'pink' },
                    { type: 'B-', percentage: 2, color: 'indigo' },
                    { type: 'AB-', percentage: 1, color: 'gray' }
                  ].map((blood, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <span className="w-8 text-center font-semibold">{blood.type}</span>
                      <div className="flex-1 bg-gray-200 rounded-full h-4">
                        <div 
                          className={`bg-${blood.color}-500 h-4 rounded-full flex items-center justify-end pr-2`}
                          style={{ width: `${blood.percentage}%` }}
                        >
                          <span className="text-white text-xs font-semibold">{blood.percentage}%</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="bg-gradient-to-r from-red-500 to-red-600 text-white p-6 rounded-xl">
                <h3 className="text-xl font-semibold mb-4">Emergency Blood Facts</h3>
                <ul className="space-y-2 text-red-100">
                  <li>• O- blood can be given to anyone in emergencies</li>
                  <li>• AB+ patients can receive any blood type</li>
                  <li>• Type matching is crucial for safe transfusions</li>
                  <li>• Cross-matching prevents dangerous reactions</li>
                  <li>• Emergency protocols use universal donors</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Locations & Contact */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-red-700 mb-12">Our Locations</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {locations.map((location, idx) => (
              <div key={idx} className="bg-white p-6 rounded-xl shadow-lg border border-red-100 hover:shadow-xl transition-all">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-semibold">{location.name}</h3>
                  <span className="text-sm text-red-600 bg-red-100 px-2 py-1 rounded">{location.distance}</span>
                </div>
                
                <div className="space-y-3 mb-4">
                  <div className="flex items-start gap-2">
                    <MapPin className="h-4 w-4 text-gray-500 mt-1 flex-shrink-0" />
                    <span className="text-gray-600 text-sm">{location.address}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-gray-500 flex-shrink-0" />
                    <span className="text-gray-600 text-sm">{location.phone}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Clock className="h-4 w-4 text-gray-500 mt-1 flex-shrink-0" />
                    <span className="text-gray-600 text-sm">{location.hours}</span>
                  </div>
                </div>
                
                <div className="mb-4">
                  <h4 className="font-semibold text-sm mb-2">Available Services:</h4>
                  <div className="flex flex-wrap gap-1">
                    {location.services.map((service, serviceIdx) => (
                      <span key={serviceIdx} className="bg-red-100 text-red-700 px-2 py-1 rounded text-xs">
                        {service}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <button className="flex-1 bg-red-600 text-white py-2 rounded-lg text-sm font-semibold hover:bg-red-700 transition-all">
                    Get Directions
                  </button>
                  <button className="px-3 py-2 border border-red-600 text-red-600 rounded-lg hover:bg-red-50 transition-all">
                    <Phone className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="bg-gradient-to-r from-red-50 to-pink-50 p-8 rounded-2xl border border-red-100">
            <div className="grid lg:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-semibold text-red-700 mb-4">Need Help Finding Us?</h3>
                <p className="text-gray-700 mb-6">Our patient navigation team can help you find the most convenient location and assist with appointment scheduling.</p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <button className="bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition-all flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    Call Patient Navigator
                  </button>
                  <button className="border border-red-600 text-red-600 px-6 py-3 rounded-lg font-semibold hover:bg-red-50 transition-all flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    Email Us
                  </button>
                </div>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <h4 className="font-semibold mb-3">Quick Contact Options</h4>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-3">
                    <div className="bg-red-100 p-2 rounded">
                      <Phone className="h-4 w-4 text-red-600" />
                    </div>
                    <div>
                      <div className="font-semibold">Emergency Hotline</div>
                      <div className="text-gray-600">1-800-BLOOD-HELP</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-100 p-2 rounded">
                      <Calendar className="h-4 w-4 text-blue-600" />
                    </div>
                    <div>
                      <div className="font-semibold">Scheduling</div>
                      <div className="text-gray-600">(555) 123-APPT</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="bg-green-100 p-2 rounded">
                      <MessageSquare className="h-4 w-4 text-green-600" />
                    </div>
                    <div>
                      <div className="font-semibold">Patient Support</div>
                      <div className="text-gray-600">(555) 123-HELP</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Patient Testimonials */}
      <div className="py-16 bg-red-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-red-700 mb-4">Patient Stories</h2>
            <p className="text-lg text-gray-700">Real experiences from patients and families we've helped</p>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            {testimonials.map((testimonial, idx) => (
              <div key={idx} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                
                <Quote className="h-8 w-8 text-red-600 mb-4" />
                <p className="text-gray-600 mb-6 italic leading-relaxed">"{testimonial.story}"</p>
                
                <div className="flex items-center gap-4 mb-4">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-gray-500">{testimonial.role}</div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <span className="bg-red-100 text-red-700 px-2 py-1 rounded">
                    Blood Type: {testimonial.bloodType}
                  </span>
                  <span className="text-gray-500">{testimonial.location}</span>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center">
            <button className="bg-red-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-red-700 transition-all">
              Read More Patient Stories
            </button>
          </div>
        </div>
      </div>


      {/* Insurance & Payment Information */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-red-700 mb-4">Insurance & Payment Options</h2>
            <p className="text-lg text-gray-700">We work with most insurance plans and offer flexible payment solutions</p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-semibold mb-6">Accepted Insurance Plans</h3>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  'Medicare', 'Medicaid', 'Blue Cross Blue Shield', 'Aetna',
                  'Cigna', 'United Healthcare', 'Kaiser Permanente', 'Humana',
                  'Anthem', 'Tricare', 'State Employee Plans', 'Most PPO Plans'
                ].map((plan, idx) => (
                  <div key={idx} className="bg-white p-3 rounded-lg border border-gray-200 text-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mx-auto mb-2" />
                    <span className="text-sm font-medium">{plan}</span>
                  </div>
                ))}
              </div>
              
              <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                <h4 className="font-semibold text-green-800 mb-3">Insurance Verification Process</h4>
                <ul className="space-y-2 text-green-700 text-sm">
                  <li>• We verify coverage before treatment</li>
                  <li>• Pre-authorization handled by our team</li>
                  <li>• Direct billing to insurance providers</li>
                  <li>• Clear explanation of benefits</li>
                  <li>• Appeal assistance if needed</li>
                </ul>
              </div>
            </div>
            
            <div>
              <h3 className="text-2xl font-semibold mb-6">Payment Options</h3>
              <div className="space-y-6">
                <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
                  <div className="flex items-start gap-4">
                    <CreditCard className="h-8 w-8 text-blue-600 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-2">Flexible Payment Plans</h4>
                      <p className="text-gray-600 mb-3">Interest-free payment plans available for qualifying patients</p>
                      <ul className="text-sm text-gray-600 space-y-1">
                        <li>• 0% interest for 12-24 months</li>
                        <li>• Low monthly payment options</li>
                        <li>• Online payment portal</li>
                        <li>• Automatic payment discounts</li>
                      </ul>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
                  <div className="flex items-start gap-4">
                    <Heart className="h-8 w-8 text-red-600 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-2">Financial Assistance</h4>
                      <p className="text-gray-600 mb-3">Need-based assistance programs for eligible patients</p>
                      <ul className="text-sm text-gray-600 space-y-1">
                        <li>• Sliding scale based on income</li>
                        <li>• Emergency hardship programs</li>
                        <li>• Charity care applications</li>
                        <li>• Social worker support</li>
                      </ul>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
                  <div className="flex items-start gap-4">
                    <Award className="h-8 w-8 text-purple-600 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-2">Transparent Pricing</h4>
                      <p className="text-gray-600 mb-3">Clear, upfront pricing with no hidden fees</p>
                      <ul className="text-sm text-gray-600 space-y-1">
                        <li>• Written estimates provided</li>
                        <li>• Price matching available</li>
                        <li>• Detailed billing statements</li>
                        <li>• Financial counselor consultations</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-8 text-center">
                <button className="bg-green-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-green-700 transition-all">
                  Speak with Financial Counselor
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="py-16 bg-gradient-to-r from-red-600 to-red-700 text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Get the Care You Need?</h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Don't wait when it comes to your health. Our team is standing by 24/7 to provide the blood products and transfusion services you need.
          </p>
          
          <div className="flex flex-col lg:flex-row gap-6 justify-center items-center max-w-4xl mx-auto">
            <div className="bg-white bg-opacity-20 p-6 rounded-xl flex-1">
              <Phone className="h-8 w-8 mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Emergency Services</h3>
              <p className="text-sm mb-4">Call our 24/7 emergency hotline for immediate blood needs</p>
              <button className="bg-white text-red-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all w-full">
                Call 1-800-BLOOD-HELP
              </button>
            </div>
            
            <div className="bg-white bg-opacity-20 p-6 rounded-xl flex-1">
              <Calendar className="h-8 w-8 mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Schedule Appointment</h3>
              <p className="text-sm mb-4">Book your transfusion or consultation at your convenience</p>
              <button className="bg-white text-red-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all w-full">
                Schedule Online
              </button>
            </div>
            
            <div className="bg-white bg-opacity-20 p-6 rounded-xl flex-1">
              <MessageSquare className="h-8 w-8 mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Get Support</h3>
              <p className="text-sm mb-4">Speak with our patient advocates and support specialists</p>
              <button className="bg-white text-red-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all w-full">
                Contact Support
              </button>
            </div>
          </div>
          
          <div className="mt-12 bg-white bg-opacity-10 p-6 rounded-xl max-w-2xl mx-auto">
            <h3 className="text-xl font-semibold mb-4">Download Our Patient Resources</h3>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button className="flex items-center gap-2 bg-white bg-opacity-20 px-4 py-2 rounded-lg hover:bg-opacity-30 transition-all">
                <Download className="h-4 w-4" />
                Patient Guide PDF
              </button>
              <button className="flex items-center gap-2 bg-white bg-opacity-20 px-4 py-2 rounded-lg hover:bg-opacity-30 transition-all">
                <Download className="h-4 w-4" />
                Insurance Forms
              </button>
              <button className="flex items-center gap-2 bg-white bg-opacity-20 px-4 py-2 rounded-lg hover:bg-opacity-30 transition-all">
                <Download className="h-4 w-4" />
                Blood Type Card
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Additional Resources Section */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-red-700 mb-4">Patient Resources & Education</h2>
            <p className="text-lg text-gray-700">Comprehensive resources to help you understand and prepare for blood transfusion services</p>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            {[
              {
                title: 'Pre-Transfusion Guide',
                description: 'Everything you need to know before receiving a blood transfusion',
                topics: ['What to expect', 'Preparation steps', 'Consent process', 'Safety measures'],
                icon: BookOpen,
                color: 'blue'
              },
              {
                title: 'Recovery & Care',
                description: 'Post-transfusion care instructions and monitoring guidelines',
                topics: ['Post-care instructions', 'Warning signs', 'Follow-up care', 'Activity guidelines'],
                icon: Heart,
                color: 'green'
              },
              {
                title: 'Patient Rights',
                description: 'Your rights as a patient receiving blood transfusion services',
                topics: ['Informed consent', 'Privacy rights', 'Treatment options', 'Complaint process'],
                icon: Shield,
                color: 'purple'
              }
            ].map((resource, idx) => (
              <div key={idx} className="bg-white p-6 rounded-xl shadow-lg border border-gray-200 hover:shadow-xl transition-all">
                <div className={`bg-${resource.color}-100 p-3 rounded-full w-fit mb-4`}>
                  <resource.icon className={`h-8 w-8 text-${resource.color}-600`} />
                </div>
                <h3 className="text-xl font-semibold mb-3">{resource.title}</h3>
                <p className="text-gray-600 mb-4">{resource.description}</p>
                <div className="space-y-2 mb-6">
                  {resource.topics.map((topic, topicIdx) => (
                    <div key={topicIdx} className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span className="text-sm text-gray-600">{topic}</span>
                    </div>
                  ))}
                </div>
                <button className={`w-full bg-${resource.color}-600 text-white py-3 rounded-lg font-semibold hover:bg-${resource.color}-700 transition-all`}>
                  Download Guide
                </button>
              </div>
            ))}
          </div>
          
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-8 rounded-2xl border border-blue-200">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-semibold text-blue-800 mb-4">Educational Webinars</h3>
                <p className="text-blue-700 mb-6">Join our monthly educational sessions led by medical experts</p>
                <div className="space-y-3 mb-6">
                  <div className="bg-white p-3 rounded-lg border border-blue-200">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold text-sm">Understanding Blood Transfusions</h4>
                        <p className="text-xs text-gray-600">Next session: Sept 15, 2025 at 2:00 PM</p>
                      </div>
                      <button className="bg-blue-600 text-white px-3 py-1 rounded text-xs font-semibold">
                        Register
                      </button>
                    </div>
                  </div>
                  <div className="bg-white p-3 rounded-lg border border-blue-200">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold text-sm">Managing Chronic Conditions</h4>
                        <p className="text-xs text-gray-600">Next session: Sept 22, 2025 at 6:00 PM</p>
                      </div>
                      <button className="bg-blue-600 text-white px-3 py-1 rounded text-xs font-semibold">
                        Register
                      </button>
                    </div>
                  </div>
                </div>
                <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all">
                  View All Webinars
                </button>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <h4 className="text-xl font-semibold mb-4">Patient Newsletter</h4>
                <p className="text-gray-600 mb-4">Stay informed with our monthly newsletter featuring health tips, patient stories, and service updates.</p>
                <div className="flex gap-2">
                  <input 
                    type="email" 
                    placeholder="Enter your email address"
                    className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                  <button className="bg-blue-600 text-white px-4 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all">
                    Subscribe
                  </button>
                </div>
                <p className="text-xs text-gray-500 mt-2">We respect your privacy and never share your information.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quality & Safety Section */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-red-700 mb-4">Our Commitment to Quality & Safety</h2>
            <p className="text-lg text-gray-700">Every unit of blood meets the highest safety standards through rigorous testing and quality control</p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 mb-12">
            <div>
              <h3 className="text-2xl font-semibold mb-6">Safety Protocols</h3>
              <div className="space-y-4">
                {[
                  {
                    title: 'Donor Screening',
                    description: 'Comprehensive health screening and questionnaire for all donors',
                    icon: UserCheck,
                    stats: '100% screened'
                  },
                  {
                    title: 'Laboratory Testing',
                    description: 'Multiple tests for infectious diseases and blood compatibility',
                    icon: Activity,
                    stats: '12+ tests per unit'
                  },
                  {
                    title: 'Quality Control',
                    description: 'Continuous monitoring and quality assurance processes',
                    icon: Shield,
                    stats: '99.99% accuracy'
                  },
                  {
                    title: 'Cold Chain Management',
                    description: 'Temperature-controlled storage and transportation',
                    icon: Clock,
                    stats: '24/7 monitoring'
                  }
                ].map((protocol, idx) => (
                  <div key={idx} className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
                    <div className="flex items-start gap-4">
                      <div className="bg-red-100 p-3 rounded-full flex-shrink-0">
                        <protocol.icon className="h-6 w-6 text-red-600" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold">{protocol.title}</h4>
                          <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-semibold">
                            {protocol.stats}
                          </span>
                        </div>
                        <p className="text-gray-600 text-sm">{protocol.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="text-2xl font-semibold mb-6">Certifications & Standards</h3>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  { name: 'FDA Approved', icon: Award },
                  { name: 'AABB Accredited', icon: CheckCircle },
                  { name: 'CAP Certified', icon: Shield },
                  { name: 'CLIA Compliant', icon: Star },
                  { name: 'ISO 15189', icon: Award },
                  { name: 'Joint Commission', icon: CheckCircle }
                ].map((cert, idx) => (
                  <div key={idx} className="bg-white p-4 rounded-lg border border-gray-200 text-center">
                    <cert.icon className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                    <span className="text-sm font-semibold">{cert.name}</span>
                  </div>
                ))}
              </div>
              
              <div className="bg-gradient-to-r from-green-100 to-blue-100 p-6 rounded-xl border border-green-200">
                <h4 className="text-xl font-semibold text-green-800 mb-4">Safety Statistics</h4>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { metric: 'Safety Record', value: '99.99%' },
                    { metric: 'Patient Satisfaction', value: '4.9/5.0' },
                    { metric: 'Response Time', value: '<30 min' },
                    { metric: 'Zero Incidents', value: '365 days' }
                  ].map((stat, idx) => (
                    <div key={idx} className="text-center">
                      <div className="text-2xl font-bold text-green-700">{stat.value}</div>
                      <div className="text-sm text-green-600">{stat.metric}</div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="mt-6 bg-white p-6 rounded-xl shadow-lg border border-gray-200">
                <h4 className="font-semibold mb-3">Continuous Improvement</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Regular safety audits and assessments</li>
                  <li>• Staff training and certification programs</li>
                  <li>• Patient feedback integration</li>
                  <li>• Technology upgrades and innovations</li>
                  <li>• Collaboration with regulatory bodies</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Contact Bar */}
      
  
    </div>
  )
}

export default PatientPage;