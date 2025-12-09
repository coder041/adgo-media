import { Link } from 'react-router-dom';
import { Button } from '../common/Button';
import { FiArrowRight } from 'react-icons/fi';

export const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 px-4 overflow-hidden">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-teal-50 to-purple-50 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-1/3 w-96 h-96 bg-teal-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="max-w-5xl mx-auto text-center animate-fade-in">
        <div className="inline-block mb-6">
          <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
            🚕 Taxi Screen Advertising
          </span>
        </div>
        
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 mb-6 leading-tight">
          Advertising Inside Taxis That{' '}
          <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-teal-600 bg-clip-text text-transparent">
            Captures 100% Attention
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed">
          Reach customers at the exact moment when they are relaxed, focused, and ready to take action. 
          Engage passengers with high-impact screen advertising that can't be skipped, ignored, or blocked.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link to="/login">
            <Button size="lg" className="group">
              Get Started
              <FiArrowRight className="inline-block ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
          <Link to="/pricing">
            <Button variant="outline" size="lg">
              View Pricing
            </Button>
          </Link>
        </div>

        {/* Hero Image Section */}
        <div className="mt-16 relative">
          <div className="relative mx-auto max-w-4xl">
            {/* Main taxi interior image placeholder with gradient overlay */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <div className="aspect-video bg-gradient-to-br from-blue-600 via-purple-600 to-teal-600 relative">
                {/* Simulated taxi screen display */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-full h-full bg-black/20 backdrop-blur-sm flex items-center justify-center">
                    <div className="text-center text-white p-8">
                      <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-md">
                        <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
                        </svg>
                      </div>
                      <h3 className="text-2xl font-bold mb-2">Your Ad Here</h3>
                      <p className="text-blue-100">30-40cm from passenger</p>
                    </div>
                  </div>
                </div>
                {/* Decorative elements */}
                <div className="absolute top-4 left-4 w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                <div className="absolute top-4 right-4 text-white/80 text-sm font-semibold">LIVE</div>
              </div>
            </div>
            {/* Floating stats cards */}
            <div className="absolute -bottom-6 left-4 md:left-8 bg-white rounded-xl shadow-xl p-4 transform hover:scale-105 transition-transform">
              <div className="text-2xl font-bold text-blue-600">5-7×</div>
              <div className="text-xs text-gray-600">Higher Recall</div>
            </div>
            <div className="absolute -bottom-6 right-4 md:right-8 bg-white rounded-xl shadow-xl p-4 transform hover:scale-105 transition-transform">
              <div className="text-2xl font-bold text-purple-600">100%</div>
              <div className="text-xs text-gray-600">Attention</div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">5-7×</div>
            <div className="text-gray-600">Higher Recall</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-purple-600 mb-2">10×</div>
            <div className="text-gray-600">More Cost-Effective</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-teal-600 mb-2">100%</div>
            <div className="text-gray-600">Attention Captured</div>
          </div>
        </div>
      </div>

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
    </section>
  );
};
