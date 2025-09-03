import React from 'react'
import { Heart, Droplets, Users, Shield, Quote } from "lucide-react";

const ImpactPage = () => {
  return (
    <div className="pt-16 min-h-screen">
      {/* Hero */}
      <div className="bg-gradient-to-r from-red-600 to-red-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">Our Impact</h1>
          <p className="text-xl opacity-90">Measuring the lives we've saved together</p>
        </div>
      </div>

      {/* Impact Stats */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { number: '150,000+', label: 'Lives Saved', icon: Heart, color: 'red' },
              { number: '50,000+', label: 'Units Collected Annually', icon: Droplets, color: 'blue' },
              { number: '25,000+', label: 'Active Donors', icon: Users, color: 'green' },
              { number: '800+', label: 'Hospital Partners', icon: Shield, color: 'purple' }
            ].map((stat, index) => (
              <div key={index} className={`bg-${stat.color}-50 p-8 rounded-xl text-center`}>
                <stat.icon className={`h-12 w-12 text-${stat.color}-600 mx-auto mb-4`} />
                <div className={`text-4xl font-bold text-${stat.color}-600 mb-2`}>{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Success Stories */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Success Stories</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: 'Emergency Response Success',
                description: 'During the city-wide emergency in March 2025, our network supplied 2,400 units of blood products to 15 hospitals within 48 hours, helping save over 800 lives.',
                image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
                stats: ['2,400 Units', '15 Hospitals', '800+ Lives Saved']
              },
              {
                title: 'Pediatric Care Initiative',
                description: 'Our specialized pediatric blood program has provided life-saving transfusions for over 5,000 children, supporting families during their most challenging times.',
                image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
                stats: ['5,000 Children', '12 Pediatric Units', '98% Success Rate']
              }
            ].map((story, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden">
                <div 
                  className="h-48 bg-cover bg-center"
                  style={{ backgroundImage: `url('${story.image}')` }}
                ></div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3">{story.title}</h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">{story.description}</p>
                  <div className="flex justify-between text-sm">
                    {story.stats.map((stat, statIndex) => (
                      <div key={statIndex} className="text-center">
                        <div className="font-bold text-red-600">{stat}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 🔥 Impact Stories Detailed Section (from Preview 5th Card) */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
            Impact <span className="text-red-600">Stories</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Aarav, 12",
                quote: "Blood donors gave me a second chance at life after my surgery.",
                image: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=600&q=80",
              },
              {
                name: "Priya, Mother",
                quote: "When my baby needed urgent transfusions, the network was there instantly.",
                image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=600&q=80",
              },
              {
                name: "Dr. Mehta",
                quote: "Our hospital relies on these donations daily. They truly save lives.",
                image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80",
              },
            ].map((story, idx) => (
              <div key={idx} className="bg-red-50 rounded-xl shadow-lg overflow-hidden">
                <div 
                  className="h-56 bg-cover bg-center"
                  style={{ backgroundImage: `url('${story.image}')` }}
                ></div>
                <div className="p-6 text-center">
                  <Quote className="w-8 h-8 text-red-600 mx-auto mb-3" />
                  <p className="text-gray-700 italic mb-4">"{story.quote}"</p>
                  <h4 className="font-bold text-red-700">{story.name}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Annual Report */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">2024 Annual Report</h2>
          <p className="text-gray-600 mb-8 leading-relaxed">
            Transparency is core to our mission. Our comprehensive annual report details our financial stewardship, 
            operational efficiency, and community impact metrics.
          </p>
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {[
              { metric: 'Operating Efficiency', value: '94%', description: 'Of donations reached patients' },
              { metric: 'Financial Health', value: 'A+', description: 'Charity Navigator Rating' },
              { metric: 'Donor Satisfaction', value: '4.9/5', description: 'Average satisfaction score' }
            ].map((metric, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg">
                <div className="text-3xl font-bold text-red-600 mb-2">{metric.value}</div>
                <div className="font-semibold mb-1">{metric.metric}</div>
                <div className="text-sm text-gray-600">{metric.description}</div>
              </div>
            ))}
          </div>
          <button className="bg-red-600 text-white px-8 py-3 rounded-lg hover:bg-red-700 transition-colors">
            Download Full Report
          </button>
        </div>
      </div>
    </div>
  )
}

export default ImpactPage
