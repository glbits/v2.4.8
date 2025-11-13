import { Check, CreditCard, Smartphone, Building, Globe } from 'lucide-react';

export default function PricingPage({ onNavigate }) {
  const plans = [
    {
      name: 'Starter',
      price: '₹49,999',
      period: 'one-time',
      description: 'Perfect for small businesses and startups',
      features: [
        'Basic algorithmic trading system',
        'Standard data analytics',
        'Email support',
        'Monthly performance reports',
        'Up to 2 trading strategies',
        'Basic risk management tools',
      ],
      highlighted: false,
    },
    {
      name: 'Professional',
      price: '₹1,99,999',
      period: 'one-time',
      description: 'Ideal for growing trading firms',
      features: [
        'Advanced algorithmic trading',
        'Real-time data analytics',
        'Priority support (24/7)',
        'Custom strategy development',
        'Up to 10 trading strategies',
        'Advanced risk management',
        'API integrations',
        'Quarterly optimization reviews',
      ],
      highlighted: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: 'pricing',
      description: 'For large organizations with complex needs',
      features: [
        'Fully customized solutions',
        'Unlimited trading strategies',
        'Dedicated account manager',
        'White-label options',
        'Enterprise-grade security',
        'Complete infrastructure setup',
        'On-site training & support',
        'SLA guarantees',
      ],
      highlighted: false,
    },
  ];

  const subscriptionPlans = [
    {
      name: 'Monthly Support',
      price: '₹19,999',
      period: 'per month',
      description: 'Ongoing maintenance and support',
      features: [
        'System monitoring',
        'Bug fixes & updates',
        'Performance optimization',
        'Email & chat support',
      ],
    },
    {
      name: 'Annual Premium',
      price: '₹1,99,999',
      period: 'per year',
      description: 'Comprehensive annual package',
      features: [
        'All monthly support features',
        'Quarterly strategy reviews',
        'Priority development queue',
        'Dedicated support engineer',
        '20% cost savings',
      ],
    },
  ];

  const paymentMethods = [
    {
      icon: CreditCard,
      title: 'Credit/Debit Cards',
      description: 'Visa, Mastercard, American Express',
    },
    {
      icon: Building,
      title: 'Bank Transfer',
      description: 'Direct bank transfer (NEFT/RTGS/IMPS)',
    },
    {
      icon: Smartphone,
      title: 'UPI Payments',
      description: 'Google Pay, PhonePe, Paytm',
    },
    {
      icon: Globe,
      title: 'International Payments',
      description: 'Wire transfer, PayPal, Wise',
    },
  ];

  return (
    <div>
      <section className="bg-gradient-to-r from-[#E6E6FA] to-[#d0d0f5] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-[#4B0082] mb-6">
              Pricing & Payment
            </h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
              Transparent pricing with flexible payment options tailored to your needs
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            One-Time Project Pricing
          </h2>
          <p className="text-lg text-gray-600">
            Choose the perfect package for your business
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`bg-white rounded-2xl p-8 shadow-lg ${
                plan.highlighted
                  ? 'ring-4 ring-[#E6E6FA] transform scale-105'
                  : ''
              } hover:shadow-2xl transition-all`}
            >
              {plan.highlighted && (
                <div className="bg-[#E6E6FA] text-[#4B0082] text-sm font-bold py-2 px-4 rounded-full inline-block mb-4">
                  MOST POPULAR
                </div>
              )}
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                {plan.name}
              </h3>
              <div className="mb-4">
                <span className="text-4xl font-bold text-[#4B0082]">
                  {plan.price}
                </span>
                <span className="text-gray-500 ml-2">/ {plan.period}</span>
              </div>
              <p className="text-gray-600 mb-6">{plan.description}</p>
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Check
                      size={20}
                      className="text-[#4B0082] flex-shrink-0 mt-0.5"
                    />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
              <button
                onClick={() => onNavigate('contact')}
                className={`w-full py-3 px-6 rounded-lg font-semibold transition-colors ${
                  plan.highlighted
                    ? 'bg-[#E6E6FA] text-[#4B0082] hover:bg-[#d0d0f5]'
                    : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                }`}
              >
                Get Started
              </button>
            </div>
          ))}
        </div>

        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Subscription Plans
          </h2>
          <p className="text-lg text-gray-600">
            Ongoing support and maintenance packages
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-20">
          {subscriptionPlans.map((plan, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                {plan.name}
              </h3>
              <div className="mb-4">
                <span className="text-4xl font-bold text-[#4B0082]">
                  {plan.price}
                </span>
                <span className="text-gray-500 ml-2">/ {plan.period}</span>
              </div>
              <p className="text-gray-600 mb-6">{plan.description}</p>
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Check
                      size={20}
                      className="text-[#4B0082] flex-shrink-0 mt-0.5"
                    />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
              <button
                onClick={() => onNavigate('contact')}
                className="w-full bg-[#E6E6FA] text-[#4B0082] py-3 px-6 rounded-lg font-semibold hover:bg-[#d0d0f5] transition-colors"
              >
                Subscribe Now
              </button>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl p-12 shadow-lg mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Payment Methods
            </h2>
            <p className="text-lg text-gray-600">
              We accept multiple payment options for your convenience
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {paymentMethods.map((method, index) => {
              const Icon = method.icon;
              return (
                <div
                  key={index}
                  className="text-center p-6 rounded-xl bg-gray-50 hover:bg-[#E6E6FA] hover:shadow-md transition-all"
                >
                  <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center mx-auto mb-4 shadow-sm">
                    <Icon size={32} className="text-[#4B0082]" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {method.title}
                  </h3>
                  <p className="text-sm text-gray-600">{method.description}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-12 bg-gradient-to-r from-[#E6E6FA] to-[#d0d0f5] rounded-xl p-8 text-center">
            <h3 className="text-2xl font-bold text-[#4B0082] mb-4">
              Flexible Payment Terms
            </h3>
            <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
              We offer installment plans for enterprise packages. Contact us to discuss custom payment arrangements that work for your budget.
            </p>
            <button
              onClick={() => onNavigate('contact')}
              className="bg-[#4B0082] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#3a0063] transition-colors"
            >
              Discuss Payment Options
            </button>
          </div>
        </div>

        <div className="bg-gray-50 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Need a Custom Solution?
          </h3>
          <p className="text-lg text-gray-600 mb-6 max-w-2xl mx-auto">
            Every business is unique. Contact us for a personalized quote tailored to your specific requirements and budget.
          </p>
          <button
            onClick={() => onNavigate('contact')}
            className="bg-[#E6E6FA] text-[#4B0082] px-10 py-4 rounded-lg font-semibold text-lg hover:bg-[#d0d0f5] transition-colors shadow-md"
          >
            Request Custom Quote
          </button>
        </div>
      </section>
    </div>
  );
}
