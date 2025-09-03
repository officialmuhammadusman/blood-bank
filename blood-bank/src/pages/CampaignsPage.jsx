import React from 'react'
import { Calendar, MapPin, Users, Droplets, Heart, CheckCircle } from "lucide-react";

const CampaignsPage = () => {
  const campaignPost = {
    title: "Campaigns",
    description: "Join organized blood drives and community campaigns. Find events near you and make a bigger impact.",
    features: ["Local Events", "Corporate Drives", "School Programs", "Community Outreach"],
    image: "https://images.unsplash.com/photo-1559523161-0fc0d8b38a7a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  };

  return (
    <div className="pt-16 min-h-screen">
      {/* Hero */}
      <div className="bg-gradient-to-r from-red-600 to-red-800 mt-4 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">Blood Drives & Campaigns</h1>
          <p className="text-xl opacity-90">Join community events saving lives together</p>
        </div>
      </div>

      {/* --- Campaigns Post Detail (4th Card) --- */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="rounded-2xl overflow-hidden shadow-lg">
            <img 
              src={campaignPost.image} 
              alt={campaignPost.title} 
              className="w-full h-full object-cover"
            />
          </div>

          {/* Content */}
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">{campaignPost.title}</h2>
            <p className="text-lg text-gray-600 mb-6">{campaignPost.description}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              {campaignPost.features.map((feature, idx) => (
                <div key={idx} className="flex items-center space-x-2 text-gray-700">
                  <CheckCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
            <button className="bg-gradient-to-r from-red-600 to-red-800 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all">
              Explore Campaigns
            </button>
          </div>
        </div>
      </div>

      {/* Upcoming Campaigns */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Upcoming Drives</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Summer Blood Drive 2025',
                date: 'August 30, 2025',
                location: 'Central Community Center',
                target: '200 donors',
                image: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
                registered: 145
              },
              {
                title: 'Corporate Partnership Drive',
                date: 'September 5, 2025',
                location: 'Tech Hub Plaza',
                target: '150 donors',
                image: 'https://images.unsplash.com/photo-1582560469781-1965b9af903d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
                registered: 89
              },
              {
                title: 'University Campus Drive',
                date: 'September 12, 2025',
                location: 'State University',
                target: '300 donors',
                image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
                registered: 67
              }
            ].map((campaign, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden">
                <div 
                  className="h-48 bg-cover bg-center"
                  style={{ backgroundImage: `url('${campaign.image}')` }}
                ></div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{campaign.title}</h3>
                  <div className="space-y-2 text-gray-600 mb-4">
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4" />
                      <span>{campaign.date}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-4 w-4" />
                      <span>{campaign.location}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="h-4 w-4" />
                      <span>Target: {campaign.target}</span>
                    </div>
                  </div>
                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-1">
                      <span>Registered: {campaign.registered}</span>
                      <span>{Math.round((campaign.registered / parseInt(campaign.target)) * 100)}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-red-600 h-2 rounded-full"
                        style={{ width: `${Math.min((campaign.registered / parseInt(campaign.target)) * 100, 100)}%` }}
                      ></div>
                    </div>
                  </div>
                  <button className="w-full bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition-colors">
                    Register Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Past Campaigns */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Recent Success Stories</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: 'Spring Community Drive 2025',
                collected: '245 units',
                lives: '735 lives saved',
                image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
              },
              {
                title: 'World Blood Donor Day 2025',
                collected: '412 units',
                lives: '1,236 lives saved',
                image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
              }
            ].map((success, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="flex flex-col md:flex-row">
                  <div 
                    className="w-full md:w-1/2 h-48 md:h-auto bg-cover bg-center"
                    style={{ backgroundImage: `url('${success.image}')` }}
                  ></div>
                  <div className="w-full md:w-1/2 p-6 flex flex-col justify-center">
                    <h3 className="text-xl font-bold mb-4">{success.title}</h3>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <Droplets className="h-5 w-5 text-red-600" />
                        <span className="font-semibold">{success.collected}</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Heart className="h-5 w-5 text-red-600" />
                        <span className="font-semibold">{success.lives}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default CampaignsPage
