import { useState } from 'react';
import { Navigation } from '../components/Landing/Navigation';
import { Card } from '../components/common/Card';
import { Link } from 'react-router-dom';
import { Button } from '../components/common/Button';
import { FiCheck, FiZap, FiTrendingUp, FiAward } from 'react-icons/fi';

type BillingPeriod = 'monthly' | 'yearly';

export default function PricingPage() {
  const [billingPeriod, setBillingPeriod] = useState<BillingPeriod>('monthly');

  const plans = [
    {
      name: 'Starter',
      description: 'Perfect for small businesses getting started',
      monthlyPrice: 1.20,
      yearlyPrice: 1.00,
      color: 'blue',
      features: [
        'Minimum 10 screens',
        'Up to 15 seconds per spot',
        'Real-time analytics',
        'Basic support',
        'Single city targeting',
      ],
      icon: <FiZap className="w-6 h-6" />,
    },
    {
      name: 'Professional',
      description: 'Best for growing businesses',
      monthlyPrice: 1.00,
      yearlyPrice: 0.85,
      color: 'purple',
      popular: true,
      features: [
        'Minimum 50 screens',
        'Up to 45 seconds per spot',
        'Advanced targeting',
        'Priority support',
        'Multi-city campaigns',
        'Custom reporting',
        'Dedicated account manager',
      ],
      icon: <FiTrendingUp className="w-6 h-6" />,
    },
    {
      name: 'Enterprise',
      description: 'For large-scale advertising needs',
      monthlyPrice: 'Custom',
      yearlyPrice: 'Custom',
      color: 'teal',
      features: [
        '100+ screens',
        'Unlimited spots',
        'Custom duration',
        'White-glove service',
        'API access',
        'Custom integrations',
        '24/7 priority support',
      ],
      icon: <FiAward className="w-6 h-6" />,
    },
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      blue: {
        bg: 'from-blue-500 to-blue-600',
        text: 'text-blue-600',
        border: 'border-blue-200',
        card: 'bg-blue-50',
      },
      purple: {
        bg: 'from-purple-500 to-purple-600',
        text: 'text-purple-600',
        border: 'border-purple-200',
        card: 'bg-purple-50',
      },
      teal: {
        bg: 'from-teal-500 to-teal-600',
        text: 'text-teal-600',
        border: 'border-teal-200',
        card: 'bg-teal-50',
      },
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Navigation />
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-4">
            Simple, Transparent Pricing
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Choose the perfect plan for your advertising needs. All plans include real-time analytics and campaign management.
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center bg-white rounded-xl p-1.5 shadow-lg border-2 border-gray-200">
            <button
              onClick={() => setBillingPeriod('monthly')}
              className={`px-6 py-2.5 rounded-lg font-semibold transition-all duration-200 ${
                billingPeriod === 'monthly'
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingPeriod('yearly')}
              className={`px-6 py-2.5 rounded-lg font-semibold transition-all duration-200 relative ${
                billingPeriod === 'yearly'
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Yearly
              <span className="absolute -top-2 -right-2 bg-green-500 text-white text-xs px-2 py-0.5 rounded-full">
                Save 15%
              </span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, index) => {
            const colors = getColorClasses(plan.color);
            const price = billingPeriod === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice;
            const isCustom = price === 'Custom';
            const monthlyPriceNum = typeof plan.monthlyPrice === 'number' ? plan.monthlyPrice : null;
            const yearlyPriceNum = typeof plan.yearlyPrice === 'number' ? plan.yearlyPrice : null;
            const savings = !isCustom && billingPeriod === 'yearly' && monthlyPriceNum !== null && yearlyPriceNum !== null
              ? (monthlyPriceNum - yearlyPriceNum).toFixed(2)
              : null;

            return (
              <Card
                key={plan.name}
                hover
                className={`relative overflow-hidden animate-scale-in ${
                  plan.popular ? 'border-2 border-purple-300 shadow-xl scale-105' : ''
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {plan.popular && (
                  <div className="absolute top-0 right-0 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-1 text-sm font-bold rounded-bl-xl">
                    Most Popular
                  </div>
                )}

                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${colors.bg} text-white flex items-center justify-center mb-6 shadow-lg`}>
                  {plan.icon}
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <p className="text-gray-600 mb-6 text-sm">{plan.description}</p>

                <div className="mb-6">
                  {isCustom ? (
                    <div className="flex items-baseline">
                      <span className="text-4xl font-extrabold text-gray-900">Custom</span>
                    </div>
                  ) : (
                    <div className="flex items-baseline">
                      <span className="text-4xl font-extrabold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                        €{typeof price === 'number' ? price.toFixed(2) : price}
                      </span>
                      <span className="text-gray-600 ml-2">/ screen / day</span>
                    </div>
                  )}
                  {savings && (
                    <p className="text-sm text-green-600 font-semibold mt-2">
                      Save €{savings} per screen per day
                    </p>
                  )}
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <div className={`p-1 rounded-full bg-gradient-to-r ${colors.bg} mr-3 mt-0.5 flex-shrink-0`}>
                        <FiCheck className="w-3 h-3 text-white" />
                      </div>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                {isCustom ? (
                  <Link to="/contact">
                    <Button variant="secondary" className="w-full bg-white text-gray-900 border-2 border-gray-200 hover:bg-gray-50" size="lg">
                      Contact Sales
                    </Button>
                  </Link>
                ) : (
                  <Link to="/login">
                    <Button
                      className={`w-full bg-gradient-to-r ${colors.bg} text-white hover:shadow-lg transition-all duration-200`}
                      size="lg"
                    >
                      Get Started
                    </Button>
                  </Link>
                )}
              </Card>
            );
          })}
        </div>

        {/* FAQ Section */}
        <Card className="bg-gradient-to-br from-blue-50 to-purple-50 border-2 border-blue-200 mb-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Frequently Asked Questions</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">How does billing work?</h4>
              <p className="text-gray-600 text-sm">
                You're billed based on the number of screens and campaign duration. Monthly billing is available, or save 15% with yearly plans.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Can I change plans later?</h4>
              <p className="text-gray-600 text-sm">
                Yes! You can upgrade or downgrade your plan at any time. Changes take effect on your next billing cycle.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">What payment methods do you accept?</h4>
              <p className="text-gray-600 text-sm">
                We accept all major credit cards, bank transfers, and invoice payments for Enterprise customers.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Is there a setup fee?</h4>
              <p className="text-gray-600 text-sm">
                No setup fees for Starter and Professional plans. Enterprise plans may include custom setup services.
              </p>
            </div>
          </div>
        </Card>

        {/* CTA Section */}
        <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white text-center">
          <div className="max-w-2xl mx-auto">
            <h3 className="text-3xl font-bold mb-4">Not sure which plan is right for you?</h3>
            <p className="text-blue-100 mb-6 text-lg">
              Use our calculator to estimate costs, or contact our sales team for a custom quote.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/">
                <Button variant="secondary" size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                  Try Calculator
                </Button>
              </Link>
              <Link to="/contact">
                <Button variant="secondary" size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                  Contact Sales
                </Button>
              </Link>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
