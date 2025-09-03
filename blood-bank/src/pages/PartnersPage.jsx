// pages/PartnerPage.js
import React from 'react'
import { Shield, Activity, Handshake, Briefcase, Users, Heart } from "lucide-react";

const PartnerPage = () => {
  return (
    <div className="pt-16 min-h-screen bg-white">
      {/* Hero */}
      <div className="bg-gradient-to-r mt-4 from-red-600 to-red-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">Our Partners</h1>
          <p className="text-xl opacity-90">Working together to save more lives</p>
        </div>
      </div>

      {/* Partner Categories */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-12">
            {/* Hospital Partners */}
            <div>
              <h2 className="text-2xl font-bold mb-6 flex items-center space-x-2">
                <div className="bg-red-100 p-2 rounded-full">
                  <Shield className="h-6 w-6 text-red-600" />
                </div>
                <span>Hospital Network</span>
              </h2>
              <div className="space-y-4">
                {[
                  'Metropolitan Medical Center',
                  'Children\'s Hospital of Excellence',
                  'Regional Trauma Center',
                  'University Medical Complex',
                  'Community Health System'
                ].map((hospital, index) => (
                  <div key={index} className="bg-white p-4 rounded-lg shadow-md flex items-center space-x-3 hover:scale-105 transition-transform">
                    <div className="bg-red-50 p-2 rounded-full">
                      <Activity className="h-5 w-5 text-red-600" />
                    </div>
                    <span className="font-medium text-gray-900">{hospital}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Corporate Partners */}
            <div>
              <h2 className="text-2xl font-bold mb-6 flex items-center space-x-2">
                <div className="bg-red-100 p-2 rounded-full">
                  <Handshake className="h-6 w-6 text-red-600" />
                </div>
                <span>Corporate Sponsors</span>
              </h2>
              <div className="space-y-4">
                {[
                  'TechCorp Industries',
                  'Global Finance Group',
                  'Healthy Life Insurance',
                  'Community Bank & Trust',
                  'Local Restaurant Chain'
                ].map((company, index) => (
                  <div key={index} className="bg-white p-4 rounded-lg shadow-md flex items-center space-x-3 hover:scale-105 transition-transform">
                    <div className="bg-red-50 p-2 rounded-full">
                      <Briefcase className="h-5 w-5 text-red-600" />
                    </div>
                    <span className="font-medium text-gray-900">{company}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Community Partners */}
            <div>
              <h2 className="text-2xl font-bold mb-6 flex items-center space-x-2">
                <div className="bg-red-100 p-2 rounded-full">
                  <Users className="h-6 w-6 text-red-600" />
                </div>
                <span>Community Groups</span>
              </h2>
              <div className="space-y-4">
                {[
                  'Rotary Club International',
                  'Lions Club Foundation',
                  'Local Churches Alliance',
                  'University Student Council',
                  'Senior Center Network'
                ].map((group, index) => (
                  <div key={index} className="bg-white p-4 rounded-lg shadow-md flex items-center space-x-3 hover:scale-105 transition-transform">
                    <div className="bg-red-50 p-2 rounded-full">
                      <Heart className="h-5 w-5 text-red-600" />
                    </div>
                    <span className="font-medium text-gray-900">{group}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Partnership Benefits */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-8 text-red-700">Partner With Us</h2>
          <p className="text-gray-600 mb-8 leading-relaxed">
            Join our mission to ensure adequate blood supply for our communities. 
            We offer flexible partnership opportunities for organizations of all sizes.
          </p>
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {[
              {
                title: 'Corporate Partnerships',
                description: 'Workplace blood drives, employee engagement programs, and CSR initiatives.'
              },
              {
                title: 'Community Partnerships',
                description: 'Event hosting, volunteer coordination, and awareness campaigns.'
              }
            ].map((partnership, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg hover:scale-105 transition-transform">
                <h3 className="text-xl font-bold mb-2 text-gray-900">{partnership.title}</h3>
                <p className="text-gray-600">{partnership.description}</p>
              </div>
            ))}
          </div>
          <button className="bg-red-600 text-white px-8 py-3 rounded-lg hover:bg-red-700 transition-colors">
            Become a Partner
          </button>
        </div>
      </div>
    </div>
  )
}

export default PartnerPage
