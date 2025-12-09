import { useState } from 'react';
import { Card } from '../common/Card';
import { Input } from '../common/Input';
import { Button } from '../common/Button';
import { FiSend, FiUser, FiMail } from 'react-icons/fi';

export const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '' });
    }, 3000);
  };

  return (
    <section className="py-24 px-4 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
            Ready to start advertising?
          </h2>
          <p className="text-xl text-gray-600">
            Join hundreds of businesses reaching passengers through our taxi advertising network
          </p>
        </div>

        <Card className="shadow-xl border-0 animate-scale-in" gradient>
          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              label="Name or Company"
              type="text"
              icon={<FiUser className="w-5 h-5" />}
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
              className="border-2 rounded-xl"
            />
            <Input
              label="Email"
              type="email"
              icon={<FiMail className="w-5 h-5" />}
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
              className="border-2 rounded-xl"
            />
            <Button type="submit" className="w-full group" size="lg">
              <FiSend className="inline-block mr-2 group-hover:translate-x-1 transition-transform" />
              Send Request
            </Button>
          </form>
          
          {submitted && (
            <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-xl animate-fade-in">
              <p className="text-green-700 font-medium text-center">
                ✓ Thank you! We'll contact you soon.
              </p>
            </div>
          )}

          <div className="mt-8 pt-6 border-t border-gray-200">
            <Button variant="outline" className="w-full" size="lg">
              Create Your Account
            </Button>
          </div>
        </Card>
      </div>
    </section>
  );
};
