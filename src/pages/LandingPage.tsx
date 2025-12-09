import { Navigation } from '../components/Landing/Navigation';
import { Hero } from '../components/Landing/Hero';
import { Features } from '../components/Landing/Features';
import { AdCalculator } from '../components/Landing/AdCalculator';
import { ContactForm } from '../components/Landing/ContactForm';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <Hero />
      <Features />
      <AdCalculator />
      <ContactForm />
      <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-teal-400 via-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-xl">A</span>
                </div>
                <span className="text-xl font-bold">AdGo Media</span>
              </div>
              <p className="text-gray-400">
                Revolutionizing taxi advertising with smart, targeted campaigns.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="/pricing" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="/about" className="hover:text-white transition-colors">About</a></li>
                <li><a href="/contact" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Contact</h3>
              <ul className="space-y-2 text-gray-400">
                <li>itservice9241@gmail.com</li>
                <li>+372 123 4567</li>
                <li>Tallinn, Estonia</li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-gray-700 text-center text-gray-400">
            <p>© 2025 AdGo Media. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
