// pages/CareersPage.js
import React from 'react'
import { Briefcase, MapPin, Clock, Heart, Award, Shield } from "lucide-react";

const CareersPage = () => {
  return (
    <div className="pt-16 min-h-screen bg-white">
      {/* Hero */}
      <div className="bg-gradient-to-r mt-4 from-red-600 to-red-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">Join Our Mission</h1>
          <p className="text-xl opacity-90">Build a career that saves lives every day</p>
        </div>
      </div>

      {/* Open Positions */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-red-700">Current Opportunities</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: 'Senior Phlebotomist',
                department: 'Clinical Operations',
                location: 'New York, NY',
                type: 'Full-time',
                experience: '3+ years',
                description: 'Lead blood collection procedures and mentor junior staff in our flagship center.'
              },
              {
                title: 'Blood Bank Technologist',
                department: 'Laboratory',
                location: 'Los Angeles, CA',
                type: 'Full-time',
                experience: '2+ years',
                description: 'Perform blood typing, crossmatching, and antibody screening in our state-of-the-art lab.'
              },
              {
                title: 'Donor Recruitment Coordinator',
                department: 'Community Outreach',
                location: 'Chicago, IL',
                type: 'Full-time',
                experience: '1+ years',
                description: 'Organize donor drives and build relationships with community partners.'
              },
              {
                title: 'Mobile Unit Driver/Technician',
                department: 'Mobile Services',
                location: 'Multiple Locations',
                type: 'Full-time',
                experience: 'CDL Required',
                description: 'Operate mobile blood donation units and provide on-site technical support.'
              }
            ].map((job, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-red-600">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-gray-900">{job.title}</h3>
                  <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium">
                    {job.type}
                  </span>
                </div>
                <div className="space-y-2 mb-4">
                  <p className="text-gray-600 flex items-center space-x-2">
                    <Briefcase className="h-4 w-4 text-red-600" />
                    <span>{job.department}</span>
                  </p>
                  <p className="text-gray-600 flex items-center space-x-2">
                    <MapPin className="h-4 w-4 text-red-600" />
                    <span>{job.location}</span>
                  </p>
                  <p className="text-gray-600 flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-red-600" />
                    <span>{job.experience}</span>
                  </p>
                </div>
                <p className="text-gray-700 mb-4">{job.description}</p>
                <button className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition-colors">
                  Apply Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Benefits */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-red-700">Why Work With Us?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Heart,
                title: 'Meaningful Work',
                description: 'Make a direct impact on saving lives every day through your professional contribution.'
              },
              {
                icon: Award,
                title: 'Growth Opportunities',
                description: 'Advance your career with continuous training, certifications, and leadership development.'
              },
              {
                icon: Shield,
                title: 'Comprehensive Benefits',
                description: 'Health insurance, retirement plans, paid time off, and employee wellness programs.'
              }
            ].map((benefit, index) => (
              <div key={index} className="text-center p-6 bg-white rounded-xl shadow-lg">
                <benefit.icon className="h-12 w-12 text-red-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2 text-gray-900">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Volunteer Section */}
      <div className="py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6 text-red-700">Volunteer Opportunities</h2>
          <p className="text-gray-600 mb-8 leading-relaxed">
            Can't commit to full-time? Join our volunteer team and help with donor drives, 
            community events, and administrative support. Every hour counts!
          </p>
          <button className="bg-red-600 text-white px-8 py-3 rounded-lg hover:bg-red-700 transition-colors">
            Become a Volunteer
          </button>
        </div>
      </div>
    </div>
  )
}

export default CareersPage
