import { TrendingUp, Shield, Zap, Users, BarChart3, Code } from 'lucide-react';
import ImageSlideshow from '../components/ImageSlideshow.jsx';

export default function HomePage({ onNavigate }) {
  const features = [
    {
      icon: TrendingUp,
      title: 'Algorithmic Trading',
      description: 'Advanced trading algorithms designed for optimal market performance',
    },
    {
      icon: Shield,
      title: 'Risk Management',
      description: 'Comprehensive risk assessment and mitigation strategies',
    },
    {
      icon: BarChart3,
      title: 'Data Analytics',
      description: 'Real-time analytics and insights for better decision making',
    },
    {
      icon: Code,
      title: 'Custom Development',
      description: 'Tailored financial software solutions for your business needs',
    },
    {
      icon: Zap,
      title: 'High Performance',
      description: 'Lightning-fast execution and processing capabilities',
    },
    {
      icon: Users,
      title: 'Expert Support',
      description: '24/7 dedicated support from financial technology experts',
    },
  ];

  const stats = [
    { value: '500+', label: 'Active Clients' },
    { value: '98%', label: 'Success Rate' },
    { value: '24/7', label: 'Support' },
    { value: '10+', label: 'Years Experience' },
  ];

  return (
    <div>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Financial Technology Solutions for the{' '}
              <span className="text-[#4B0082]">Modern Era</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed">
              Empowering businesses with cutting-edge algorithmic trading systems, financial software development, and comprehensive IT solutions.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => onNavigate('contact')}
                className="bg-[#E6E6FA] text-[#4B0082] px-8 py-4 rounded-lg font-semibold text-lg hover:bg-[#d0d0f5] transition-colors shadow-md"
              >
                Get Started
              </button>
              <button
                onClick={() => onNavigate('services')}
                className="bg-white text-gray-700 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-50 transition-colors border-2 border-gray-200"
              >
                Our Services
              </button>
            </div>
          </div>

          <div>
            <ImageSlideshow />
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 text-center shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="text-3xl md:text-4xl font-bold text-[#4B0082] mb-2">
                {stat.value}
              </div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="mb-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Core Services
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive financial technology solutions tailored to meet your business objectives
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition-all hover:-translate-y-1"
                >
                  <div className="w-14 h-14 rounded-lg bg-[#E6E6FA] flex items-center justify-center mb-4">
                    <Icon size={28} className="text-[#4B0082]" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-r from-[#E6E6FA] to-[#d0d0f5] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-3xl md:text-4xl font-bold text-[#4B0082] mb-6">
            Ready to Transform Your Business?
          </h3>
          <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto">
            Join hundreds of satisfied clients who trust Global Algo IT Solutions for their financial technology needs
          </p>
          <button
            onClick={() => onNavigate('contact')}
            className="bg-[#4B0082] text-white px-10 py-4 rounded-lg font-semibold text-lg hover:bg-[#3a0063] transition-colors shadow-lg"
          >
            Contact Us Today
          </button>
        </div>
      </section>
    </div>
  );
}
