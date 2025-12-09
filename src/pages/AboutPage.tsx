import { Navigation } from '../components/Landing/Navigation';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { FiTarget, FiZap, FiTrendingUp, FiUsers, FiGlobe, FiAward } from 'react-icons/fi';

export default function AboutPage() {
  const stats = [
    { number: '500+', label: 'Active Campaigns', icon: <FiTrendingUp className="w-8 h-8" /> },
    { number: '50+', label: 'Cities Covered', icon: <FiGlobe className="w-8 h-8" /> },
    { number: '10K+', label: 'Taxi Screens', icon: <FiTarget className="w-8 h-8" /> },
    { number: '98%', label: 'Client Satisfaction', icon: <FiAward className="w-8 h-8" /> },
  ];

  const values = [
    {
      icon: <FiTarget className="w-8 h-8" />,
      title: 'Precision Targeting',
      description: 'Reach the right audience at the right moment with location-based advertising.',
      gradient: 'from-blue-500 to-blue-600',
    },
    {
      icon: <FiZap className="w-8 h-8" />,
      title: 'Innovation First',
      description: 'We continuously innovate to provide the best advertising technology and solutions.',
      gradient: 'from-purple-500 to-purple-600',
    },
    {
      icon: <FiUsers className="w-8 h-8" />,
      title: 'Customer Success',
      description: 'Your success is our priority. We provide dedicated support and guidance.',
      gradient: 'from-teal-500 to-teal-600',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden bg-gradient-to-br from-blue-50 via-purple-50 to-teal-50">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-teal-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
        </div>
        
        <div className="max-w-6xl mx-auto relative z-10 text-center animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6">
            About <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-teal-600 bg-clip-text text-transparent">AdGo Media</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto">
            Revolutionizing taxi advertising with smart, targeted campaigns that deliver real results
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <Card
                key={index}
                hover
                className="text-center animate-scale-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="inline-flex p-4 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl text-white mb-4 shadow-lg">
                  {stat.icon}
                </div>
                <div className="text-4xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-in">
              <div className="relative">
                {/* Placeholder for taxi interior image */}
                <div className="aspect-video bg-gradient-to-br from-blue-600 via-purple-600 to-teal-600 rounded-2xl shadow-2xl overflow-hidden">
                  <div className="absolute inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center">
                    <div className="text-center text-white p-8">
                      <div className="w-32 h-32 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6 backdrop-blur-md">
                        <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
                        </svg>
                      </div>
                      <h3 className="text-3xl font-bold mb-2">Taxi Screen Advertising</h3>
                      <p className="text-blue-100">Premium positioning for maximum impact</p>
                    </div>
                  </div>
                </div>
                <div className="absolute -bottom-4 -right-4 bg-white rounded-xl shadow-xl p-4 w-32">
                  <div className="text-2xl font-bold text-green-600">✓</div>
                  <div className="text-xs text-gray-600">Active Network</div>
                </div>
              </div>
            </div>
            <div className="animate-fade-in">
              <h2 className="text-4xl font-extrabold text-gray-900 mb-6">Our Mission</h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                AdGo Media is dedicated to providing businesses with innovative advertising solutions 
                that reach customers at the perfect moment. We specialize in taxi screen advertising, 
                connecting brands with passengers when they're most engaged and ready to take action.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Our platform makes it easy to create, manage, and track advertising campaigns across 
                multiple cities, with transparent pricing and real-time analytics.
              </p>
              <div className="flex items-center space-x-4">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 border-2 border-white"
                    ></div>
                  ))}
                </div>
                <div>
                  <div className="font-semibold text-gray-900">500+ Happy Clients</div>
                  <div className="text-sm text-gray-600">Trusted by businesses worldwide</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">Our Values</h2>
            <p className="text-xl text-gray-600">What drives us every day</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <Card
                key={index}
                hover
                className="text-center animate-scale-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={`inline-flex p-4 bg-gradient-to-br ${value.gradient} rounded-xl text-white mb-6 shadow-lg`}>
                  {value.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <h2 className="text-4xl font-extrabold text-gray-900 mb-6">Why Choose AdGo Media?</h2>
              <div className="space-y-6">
                {[
                  {
                    title: '100% Attention',
                    description: 'Ads positioned just 30-40cm from passengers for maximum engagement',
                    icon: '👁️',
                  },
                  {
                    title: 'Zero Waste',
                    description: 'Target real local passengers actively moving around the city',
                    icon: '🎯',
                  },
                  {
                    title: 'Cost-Effective',
                    description: '10× more affordable than traditional media with higher engagement',
                    icon: '💰',
                  },
                  {
                    title: 'Easy Management',
                    description: 'Simple platform to create and manage campaigns with real-time analytics',
                    icon: '📊',
                  },
                ].map((item, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="text-4xl flex-shrink-0">{item.icon}</div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-1">{item.title}</h3>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="animate-slide-in">
              {/* Placeholder for team/office image */}
              <div className="relative">
                <div className="aspect-square bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 rounded-2xl shadow-2xl overflow-hidden">
                  <div className="absolute inset-0 bg-black/10 backdrop-blur-sm flex items-center justify-center">
                    <div className="text-center text-white p-8">
                      <div className="w-40 h-40 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6 backdrop-blur-md">
                        <FiUsers className="w-20 h-20" />
                      </div>
                      <h3 className="text-3xl font-bold mb-2">Our Team</h3>
                      <p className="text-purple-100">Dedicated to your success</p>
                    </div>
                  </div>
                </div>
                <div className="absolute -top-4 -left-4 bg-white rounded-xl shadow-xl p-4">
                  <div className="text-3xl font-bold text-blue-600">10+</div>
                  <div className="text-xs text-gray-600">Years Experience</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-blue-100 mb-8">
            Join hundreds of businesses reaching customers through our taxi advertising network
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact" className="inline-block">
              <Button variant="secondary" size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                Contact Us
              </Button>
            </a>
            <a href="/login" className="inline-block">
              <Button variant="secondary" size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                Get Started
              </Button>
            </a>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
}
