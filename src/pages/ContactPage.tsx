import { Navigation } from '../components/Landing/Navigation';
import { Card } from '../components/common/Card';
import { Input, TextArea } from '../components/common/Input';
import { Button } from '../components/common/Button';
import { useState } from 'react';
import { FiMapPin, FiSend, FiCheckCircle } from 'react-icons/fi';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', company: '', message: '' });
    }, 3000);
  };

  const mockData = {
    address: '123 Business District, Tallinn, Estonia',
    officeHours: 'Monday - Friday: 9:00 AM - 6:00 PM',
    responseTime: 'We typically respond within 24 hours',
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Navigation />
      <div className="max-w-6xl mx-auto px-4 py-20">
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
            Get in Touch
          </h1>
          <p className="text-xl text-gray-600">
            Have a question? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="shadow-xl animate-scale-in">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Send us a message</h2>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <Input
                    label="Name *"
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="border-2"
                  />
                  <Input
                    label="Email *"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="border-2"
                  />
                </div>
                <Input
                  label="Company"
                  type="text"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="border-2"
                />
                <TextArea
                  label="Message *"
                  rows={6}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  className="border-2"
                  placeholder="Tell us about your advertising needs..."
                />
                <Button type="submit" className="w-full group" size="lg">
                  <FiSend className="inline-block mr-2 group-hover:translate-x-1 transition-transform" />
                  Send Message
                </Button>
              </form>

              {submitted && (
                <div className="mt-6 p-4 bg-green-50 border-2 border-green-200 rounded-xl animate-fade-in">
                  <div className="flex items-center text-green-700">
                    <FiCheckCircle className="w-5 h-5 mr-2" />
                    <span className="font-semibold">Thank you! We'll get back to you soon.</span>
                  </div>
                </div>
              )}
            </Card>
          </div>

          {/* Contact Information */}
          <div className="space-y-6">
            <Card className="bg-gradient-to-br from-blue-50 to-purple-50 border-2 border-blue-200 animate-scale-in" style={{ animationDelay: '100ms' }}>
              <div className="flex items-start">
                <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl mr-4 shadow-lg">
                  <FiMapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Office Location</h3>
                  <p className="text-gray-700 leading-relaxed">{mockData.address}</p>
                </div>
              </div>
            </Card>

            <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-200 animate-scale-in" style={{ animationDelay: '200ms' }}>
              <h3 className="text-lg font-bold text-gray-900 mb-4">Business Hours</h3>
              <p className="text-gray-700 mb-2">{mockData.officeHours}</p>
              <p className="text-sm text-gray-600">{mockData.responseTime}</p>
            </Card>

            <Card className="bg-gradient-to-br from-teal-50 to-green-50 border-2 border-teal-200 animate-scale-in" style={{ animationDelay: '300ms' }}>
              <h3 className="text-lg font-bold text-gray-900 mb-4">Why Contact Us?</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start">
                  <span className="text-teal-600 mr-2">✓</span>
                  <span>Get a custom quote for your campaign</span>
                </li>
                <li className="flex items-start">
                  <span className="text-teal-600 mr-2">✓</span>
                  <span>Learn about Enterprise solutions</span>
                </li>
                <li className="flex items-start">
                  <span className="text-teal-600 mr-2">✓</span>
                  <span>Schedule a demo of our platform</span>
                </li>
                <li className="flex items-start">
                  <span className="text-teal-600 mr-2">✓</span>
                  <span>Discuss partnership opportunities</span>
                </li>
              </ul>
            </Card>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="text-center hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🚀</span>
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Quick Response</h3>
            <p className="text-sm text-gray-600">We respond to all inquiries within 24 hours</p>
          </Card>
          <Card className="text-center hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">💼</span>
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Expert Support</h3>
            <p className="text-sm text-gray-600">Our team is here to help you succeed</p>
          </Card>
          <Card className="text-center hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">📈</span>
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Proven Results</h3>
            <p className="text-sm text-gray-600">Join 500+ successful advertising campaigns</p>
          </Card>
        </div>
      </div>
    </div>
  );
}
