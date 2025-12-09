import { FiEye, FiTarget, FiZap, FiDollarSign } from 'react-icons/fi';
import { Card } from '../common/Card';

const features = [
  {
    icon: <FiEye className="w-8 h-8" />,
    title: 'Unskippable Passenger Attention',
    description: 'Your ad is positioned only 30–40 cm from the passenger — creating a focused, unskippable viewing experience with 5–7× higher recall.',
    gradient: 'from-blue-500 to-blue-600',
    bgGradient: 'from-blue-50 to-blue-100',
    image: '👁️',
  },
  {
    icon: <FiTarget className="w-8 h-8" />,
    title: 'Targeted Audience With Zero Waste',
    description: 'Ads are shown only to real local passengers actively moving around the city. No irrelevant impressions — only real customers.',
    gradient: 'from-purple-500 to-purple-600',
    bgGradient: 'from-purple-50 to-purple-100',
    image: '🎯',
  },
  {
    icon: <FiZap className="w-8 h-8" />,
    title: 'Impact at the Moment of Decision',
    description: 'Passengers see your ad while passing shops, cafés, venues, and services. Perfect timing to trigger immediate action.',
    gradient: 'from-teal-500 to-teal-600',
    bgGradient: 'from-teal-50 to-teal-100',
    image: '⚡',
  },
  {
    icon: <FiDollarSign className="w-8 h-8" />,
    title: '10× More Cost-Effective Than Traditional Media',
    description: 'Lower CPM, higher engagement, and flexible duration. Premium indoor visibility at a fraction of the cost.',
    gradient: 'from-green-500 to-green-600',
    bgGradient: 'from-green-50 to-green-100',
    image: '💰',
  },
];

export const Features = () => {
  return (
    <section className="py-24 px-4 bg-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-blue-100 rounded-full blur-3xl opacity-20 -mr-32 -mt-32"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-100 rounded-full blur-3xl opacity-20 -ml-32 -mb-32"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
            A Smarter Way to Reach City Passengers
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Engage riders with high-impact taxi screen advertising that delivers real results.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              hover 
              className="group relative overflow-hidden animate-scale-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Gradient background on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10`}></div>
              
              {/* Image/Icon Section */}
              <div className="relative mb-4">
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${feature.gradient} text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  {feature.icon}
                </div>
                <div className="absolute -top-2 -right-2 text-4xl opacity-20 group-hover:opacity-40 transition-opacity">
                  {feature.image}
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-gray-900 transition-colors">
                {feature.title}
              </h3>
              
              <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>

        {/* Visual showcase section */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="animate-slide-in">
            <div className="relative">
              <div className="aspect-video bg-gradient-to-br from-blue-600 via-purple-600 to-teal-600 rounded-2xl shadow-2xl overflow-hidden">
                <div className="absolute inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center">
                  <div className="text-center text-white p-8">
                    <div className="w-32 h-32 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6 backdrop-blur-md">
                      <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
                      </svg>
                    </div>
                    <h3 className="text-3xl font-bold mb-2">Taxi Screen Display</h3>
                    <p className="text-blue-100">Premium positioning for maximum impact</p>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-xl p-4 w-32">
                <div className="text-2xl font-bold text-green-600">✓</div>
                <div className="text-xs text-gray-600">Active Campaign</div>
              </div>
            </div>
          </div>
          <div className="space-y-6 animate-fade-in">
            <h3 className="text-3xl font-bold text-gray-900">Why Taxi Advertising Works</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">🚕</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Captive Audience</h4>
                  <p className="text-gray-600">Passengers are relaxed and focused, perfect for message absorption</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">📍</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Location-Based</h4>
                  <p className="text-gray-600">Target customers in specific areas when they're ready to act</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">📊</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Measurable Results</h4>
                  <p className="text-gray-600">Track views, impressions, and engagement in real-time</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
