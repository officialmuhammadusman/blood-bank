/* eslint-disable no-unused-vars */
import React, { useState } from 'react';
import { Search, Droplets, CheckCircle2, AlertTriangle, CheckCircle, MapPin, HeartPulse, BarChart2, Users, Send } from "lucide-react";

const AvailabilityPage = () => {
  const [selectedCity, setSelectedCity] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [requestForm, setRequestForm] = useState({ name: '', bloodType: '', city: '', message: '' });

  const bloodPost = {
    title: "Blood Availability",
    description: "Access real-time blood inventory across multiple locations with instant updates and seamless reservation options.",
    features: ["Live Inventory Updates", "Advanced Location Search", "Blood Type Matching", "Secure Reservation System"],
    image: "https://images.unsplash.com/photo-1582560469781-1965b9af903d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  };

  const bloodInventory = [
    { type: 'A+', city: 'New York', units: 45, status: 'adequate' },
    { type: 'A-', city: 'New York', units: 12, status: 'low' },
    { type: 'B+', city: 'New York', units: 38, status: 'adequate' },
    { type: 'B-', city: 'New York', units: 8, status: 'critical' },
    { type: 'AB+', city: 'New York', units: 22, status: 'adequate' },
    { type: 'AB-', city: 'New York', units: 15, status: 'low' },
    { type: 'O+', city: 'New York', units: 67, status: 'good' },
    { type: 'O-', city: 'New York', units: 19, status: 'low' },
    { type: 'A+', city: 'Los Angeles', units: 55, status: 'good' },
    { type: 'A-', city: 'Los Angeles', units: 25, status: 'adequate' },
    { type: 'B+', city: 'Los Angeles', units: 30, status: 'low' },
    { type: 'B-', city: 'Los Angeles', units: 5, status: 'critical' },
    { type: 'AB+', city: 'Los Angeles', units: 18, status: 'low' },
    { type: 'AB-', city: 'Los Angeles', units: 9, status: 'critical' },
    { type: 'O+', city: 'Los Angeles', units: 75, status: 'good' },
    { type: 'O-', city: 'Los Angeles', units: 28, status: 'adequate' },
    { type: 'A+', city: 'Chicago', units: 48, status: 'adequate' },
    { type: 'A-', city: 'Chicago', units: 14, status: 'low' },
    { type: 'B+', city: 'Chicago', units: 41, status: 'good' },
    { type: 'B-', city: 'Chicago', units: 7, status: 'critical' },
    { type: 'AB+', city: 'Chicago', units: 25, status: 'adequate' },
    { type: 'AB-', city: 'Chicago', units: 11, status: 'low' },
    { type: 'O+', city: 'Chicago', units: 72, status: 'good' },
    { type: 'O-', city: 'Chicago', units: 21, status: 'adequate' },
  ];

  const cities = ['all', 'New York', 'Los Angeles', 'Chicago'];
  const bloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

  // Function to determine status color classes
  const getStatusColor = (status) => {
    switch (status) {
      case 'good': return 'text-green-600 bg-green-100';
      case 'adequate': return 'text-blue-600 bg-blue-100';
      case 'low': return 'text-yellow-600 bg-yellow-100';
      case 'critical': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  // Filter inventory based on selected city and blood type
  const filteredInventory = bloodInventory.filter(item =>
    (selectedCity === 'all' || item.city === selectedCity) &&
    (selectedType === 'all' || item.type === selectedType)
  );

  // Handle form input changes
  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setRequestForm(prev => ({ ...prev, [name]: value }));
  };

  // Handle form submission (placeholder)
  const handleFormSubmit = (e) => {
    e.preventDefault();
    console.log('Emergency Request Submitted:', requestForm);
    setRequestForm({ name: '', bloodType: '', city: '', message: '' });
  };

  return (
    <div className="pt-16 min-h-screen bg-gradient-to-b from-red-50 to-white font-inter">
      {/* Hero Section */}
      <div className="mt-4 bg-gradient-to-r from-red-600 to-red-800 text-white py-12 sm:py-16 lg:py-20 animate-fade-in">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-3 sm:mb-4 tracking-tight animate-slide-up">
            Blood Availability Hub
          </h1>
          <p className="text-lg sm:text-xl lg:text-2xl opacity-90 max-w-3xl mx-auto">
            Discover real-time blood inventory, locate blood banks, and make a life-saving impact today.
          </p>
          <button className="mt-6 bg-white text-red-600 px-6 sm:px-8 py-3 rounded-xl font-semibold hover:bg-red-100 transition-all transform hover:scale-105">
            Explore Now
          </button>
        </div>
      </div>

      {/* Post Detail Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
          <div className="rounded-2xl overflow-hidden shadow-xl transform transition-all hover:scale-105">
            <img
              src={bloodPost.image}
              alt={bloodPost.title}
              className="w-full h-auto object-cover"
            />
          </div>
          <div className="animate-fade-in">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-red-900 mb-4 sm:mb-6">{bloodPost.title}</h2>
            <p className="text-lg sm:text-xl text-red-700 mb-6 sm:mb-8">{bloodPost.description}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6 sm:mb-8">
              {bloodPost.features.map((feature, idx) => (
                <div key={idx} className="flex items-center space-x-3 text-red-700">
                  <CheckCircle className="w-5 sm:w-6 h-5 sm:h-6 text-red-600 flex-shrink-0" />
                  <span className="text-base sm:text-lg">{feature}</span>
                </div>
              ))}
            </div>
            <button className="bg-gradient-to-r from-red-600 to-red-800 text-white px-6 sm:px-8 py-3 rounded-xl font-semibold hover:shadow-xl transition-all transform hover:scale-105">
              Check Availability
            </button>
          </div>
        </div>
      </div>

      {/* Search and Filters Section */}
      <div className="py-8 sm:py-12 bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-red-50 p-6 sm:p-8 rounded-xl shadow-inner animate-fade-in">
            <h2 className="text-2xl sm:text-3xl font-bold text-red-900 mb-6">Find Blood Now</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              <div>
                <label htmlFor="city-select" className="block text-sm font-medium text-red-700 mb-2">City</label>
                <select
                  id="city-select"
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="w-full p-3 sm:p-4 border border-red-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
                >
                  {cities.map(city => (
                    <option key={city} value={city}>
                      {city === 'all' ? 'All Cities' : city}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="blood-type-select" className="block text-sm font-medium text-red-700 mb-2">Blood Type</label>
                <select
                  id="blood-type-select"
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="w-full p-3 sm:p-4 border border-red-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
                >
                  <option value="all">All Types</option>
                  {bloodTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>
              <div className="flex items-end">
                <button className="w-full bg-red-600 text-white p-3 sm:p-4 rounded-lg hover:bg-red-700 transition-all flex items-center justify-center space-x-3 transform hover:scale-105">
                  <Search className="h-5 sm:h-6 w-5 sm:w-6" />
                  <span className="text-base sm:text-lg">Search</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Live Stats Section */}
      <div className="py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
            {[
              { label: 'Total Units', value: '1,247', color: 'blue', icon: Droplets },
              { label: 'Good Stock', value: '892', color: 'green', icon: CheckCircle2 },
              { label: 'Low Stock', value: '234', color: 'yellow', icon: AlertTriangle },
              { label: 'Critical', value: '121', color: 'red', icon: AlertTriangle }
            ].map((stat, index) => (
              <div key={index} className={`bg-${stat.color}-50 p-6 sm:p-8 rounded-xl flex items-center justify-between shadow-md hover:shadow-lg transition-all transform hover:scale-105`}>
                <div>
                  <div className={`text-2xl sm:text-3xl font-bold text-${stat.color}-600`}>{stat.value}</div>
                  <div className="text-red-700 text-base sm:text-lg">{stat.label}</div>
                </div>
                <stat.icon className={`h-8 sm:h-10 w-8 sm:w-10 text-${stat.color}-600`} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Inventory Table Section */}
      <div className="py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl shadow-lg overflow-hidden animate-fade-in">
            <div className="p-6 sm:p-8 border-b border-red-200">
              <h2 className="text-2xl sm:text-3xl font-bold text-red-900">Current Blood Inventory</h2>
              <p className="text-red-700 text-sm sm:text-base">Updated every 15 minutes</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-red-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-medium text-red-700 uppercase whitespace-nowrap">Blood Type</th>
                    <th className="px-6 py-3 text-left text-sm font-medium text-red-700 uppercase whitespace-nowrap">City</th>
                    <th className="px-6 py-3 text-left text-sm font-medium text-red-700 uppercase whitespace-nowrap">Units Available</th>
                    <th className="px-6 py-3 text-left text-sm font-medium text-red-700 uppercase whitespace-nowrap">Status</th>
                    <th className="px-6 py-3 text-left text-sm font-medium text-red-700 uppercase whitespace-nowrap">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-red-200">
                  {filteredInventory.map((item, index) => (
                    <tr key={index} className="hover:bg-red-50 transition-all">
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-3">
                          <div className="bg-red-100 p-2 rounded-full">
                            <Droplets className="h-5 sm:h-6 w-5 sm:w-6 text-red-600" />
                          </div>
                          <span className="font-semibold text-lg sm:text-xl text-red-900 whitespace-nowrap">{item.type}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-red-700 whitespace-nowrap text-base sm:text-lg">{item.city}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-xl sm:text-2xl font-bold text-red-900">{item.units}</span>
                        <span className="text-red-700 ml-2 text-base sm:text-lg">units</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1 rounded-full text-sm sm:text-base font-medium capitalize ${getStatusColor(item.status)}`}>
                          {item.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <button className="text-red-600 hover:text-red-700 font-medium text-base sm:text-lg transition-all">
                          Request
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Critical Shortages Alert Section */}
      <div className="bg-white border-l-4 border-red-600 p-6 sm:p-8 mb-12 sm:mb-16 animate-fade-in">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
            <AlertTriangle className="h-8 w-8 text-red-600 flex-shrink-0" />
            <div>
              <h3 className="text-red-900 font-bold text-lg sm:text-xl">Critical Shortages Alert</h3>
              <p className="text-red-700 text-base sm:text-lg mt-2">
                Urgent need for B- and A- blood types. Your donation can save lives today.
              </p>
              <button className="mt-4 bg-red-600 text-white px-6 sm:px-8 py-3 rounded-lg hover:bg-red-700 transition-all transform hover:scale-105 text-base sm:text-lg">
                Donate Now
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Map Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 animate-fade-in">
        <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8">
          <div className="flex items-center space-x-3 mb-4 sm:mb-6">
            <MapPin className="h-8 w-8 text-red-600 flex-shrink-0" />
            <h2 className="text-2xl sm:text-3xl font-bold text-red-900">Blood Bank Locations</h2>
          </div>
          <p className="text-red-700 text-base sm:text-lg mb-6">
            Explore our network of blood banks across major cities. Click on a location to view real-time blood availability and contact details.
          </p>
          <div className="relative h-64 sm:h-96 rounded-lg overflow-hidden shadow-md">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d387191.0361569988!2d-74.30932481575286!3d40.69714941966696!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2sus!4v1695821234567!5m2!1sen!2sus"
              className="w-full h-full"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {cities.slice(1).map((city, index) => (
              <div key={index} className="flex items-center space-x-3 text-red-700">
                <MapPin className="w-5 h-5 text-red-600 flex-shrink-0" />
                <span className="text-base sm:text-lg">{city} Blood Bank</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Donor Testimonials Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 bg-red-50">
        <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8">
          <div className="flex items-center space-x-3 mb-4 sm:mb-6">
            <HeartPulse className="h-8 w-8 text-red-600 flex-shrink-0" />
            <h2 className="text-2xl sm:text-3xl font-bold text-red-900">Donor Stories</h2>
          </div>
          <p className="text-red-700 text-base sm:text-lg mb-6">
            Hear from our donors and recipients whose lives have been transformed through blood donation.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-4 bg-red-50 rounded-lg shadow-md hover:shadow-lg transition-all">
              <p className="text-red-700 italic text-base">"Donating blood gave me a sense of purpose. Knowing I helped save a life is incredible."</p>
              <p className="text-red-900 font-semibold mt-2 text-base sm:text-lg">— Sarah, Regular Donor</p>
            </div>
            <div className="p-4 bg-red-50 rounded-lg shadow-md hover:shadow-lg transition-all">
              <p className="text-red-700 italic text-base">"Thanks to blood donors, I survived a critical surgery. I'm forever grateful."</p>
              <p className="text-red-900 font-semibold mt-2 text-base sm:text-lg">— Michael, Recipient</p>
            </div>
          </div>
          <button className="mt-6 bg-red-600 text-white px-6 sm:px-8 py-3 rounded-lg hover:bg-red-700 transition-all transform hover:scale-105 text-base sm:text-lg">
            Share Your Story
          </button>
        </div>
      </div>

      {/* Blood Usage Statistics Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8">
          <div className="flex items-center space-x-3 mb-4 sm:mb-6">
            <BarChart2 className="h-8 w-8 text-red-600 flex-shrink-0" />
            <h2 className="text-2xl sm:text-3xl font-bold text-red-900">How Blood is Used</h2>
          </div>
          <p className="text-red-700 text-base sm:text-lg mb-6">
            Understand the critical role of blood donations in medical care through these key statistics.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-red-600">60%</div>
              <p className="text-red-700 text-base sm:text-lg">Used in Surgeries</p>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-red-600">25%</div>
              <p className="text-red-700 text-base sm:text-lg">Trauma & Emergencies</p>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-red-600">15%</div>
              <p className="text-red-700 text-base sm:text-lg">Chronic Illnesses</p>
            </div>
          </div>
        </div>
      </div>

      {/* Volunteer Opportunities Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 bg-red-50">
        <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8">
          <div className="flex items-center space-x-3 mb-4 sm:mb-6">
            <Users className="h-8 w-8 text-red-600 flex-shrink-0" />
            <h2 className="text-2xl sm:text-3xl font-bold text-red-900">Volunteer Opportunities</h2>
          </div>
          <p className="text-red-700 text-base sm:text-lg mb-6">
            Join our team of volunteers to organize blood drives, raise awareness, and support our mission to save lives.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
            <div className="p-4 bg-red-50 rounded-lg shadow-md">
              <h3 className="text-red-900 font-semibold text-base sm:text-lg">Event Coordinator</h3>
              <p className="text-red-700 text-sm sm:text-base">Plan and manage blood donation drives in your community.</p>
            </div>
            <div className="p-4 bg-red-50 rounded-lg shadow-md">
              <h3 className="text-red-900 font-semibold text-base sm:text-lg">Community Ambassador</h3>
              <p className="text-red-700 text-sm sm:text-base">Spread awareness about the importance of blood donation.</p>
            </div>
          </div>
          <button className="bg-red-600 text-white px-6 sm:px-8 py-3 rounded-lg hover:bg-red-700 transition-all transform hover:scale-105 text-base sm:text-lg">
            Become a Volunteer
          </button>
        </div>
      </div>

      {/* Emergency Request Form Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 mb-12 sm:mb-16">
        <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8">
          <div className="flex items-center space-x-3 mb-4 sm:mb-6">
            <Send className="h-8 w-8 text-red-600 flex-shrink-0" />
            <h2 className="text-2xl sm:text-3xl font-bold text-red-900">Emergency Blood Request</h2>
          </div>
          <p className="text-red-700 text-base sm:text-lg mb-6">
            Need blood urgently? Fill out the form below to connect with our team for immediate assistance.
          </p>
          <div className="bg-red-50 p-6 rounded-lg">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-red-700 mb-2">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={requestForm.name}
                  onChange={handleFormChange}
                  className="w-full p-3 border border-red-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
                  placeholder="Enter your name"
                />
              </div>
              <div>
                <label htmlFor="blood-type" className="block text-sm font-medium text-red-700 mb-2">Blood Type Needed</label>
                <select
                  id="blood-type"
                  name="bloodType"
                  value={requestForm.bloodType}
                  onChange={handleFormChange}
                  className="w-full p-3 border border-red-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
                >
                  <option value="">Select Blood Type</option>
                  {bloodTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="city" className="block text-sm font-medium text-red-700 mb-2">City</label>
                <select
                  id="city"
                  name="city"
                  value={requestForm.city}
                  onChange={handleFormChange}
                  className="w-full p-3 border border-red-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
                >
                  <option value="">Select City</option>
                  {cities.slice(1).map(city => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="message" className="block text-sm font-medium text-red-700 mb-2">Additional Details</label>
                <textarea
                  id="message"
                  name="message"
                  value={requestForm.message}
                  onChange={handleFormChange}
                  rows="4"
                  className="w-full p-3 border border-red-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
                  placeholder="Provide any additional information"
                ></textarea>
              </div>
            </div>
            <button
              onClick={handleFormSubmit}
              className="mt-6 bg-red-600 text-white px-6 sm:px-8 py-3 rounded-lg hover:bg-red-700 transition-all transform hover:scale-105 text-base sm:text-lg"
            >
              Submit Request
            </button>
          </div>
        </div>
      </div>

    </div>
  );
};

export default AvailabilityPage;