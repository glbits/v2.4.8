import {
  TrendingUp,
  Code,
  Shield,
  BarChart3,
  Database,
  Cpu,
  LineChart,
  Lock,
  Layers,
  Zap,
  Cloud,
  Terminal,
} from 'lucide-react';

export default function ServicesPage({ onNavigate }) {
  const services = [
    {
      icon: TrendingUp,
      title: 'Algorithmic Trading Systems',
      description:
        'Custom-built trading algorithms designed to execute strategies with precision and speed. Backtesting, optimization, and live deployment support.',
      features: [
        'High-frequency trading algorithms',
        'Strategy backtesting & optimization',
        'Real-time market data integration',
        'Multi-asset class support',
      ],
    },
    {
      icon: Code,
      title: 'Custom Financial Software',
      description:
        'Tailored software solutions for financial institutions, trading firms, and investment companies. Built with scalability and security in mind.',
      features: [
        'Portfolio management systems',
        'Trading platforms',
        'Risk management tools',
        'Reporting & analytics dashboards',
      ],
    },
    {
      icon: Shield,
      title: 'Risk Management Solutions',
      description:
        'Comprehensive risk assessment and mitigation tools to protect your investments and ensure regulatory compliance.',
      features: [
        'Real-time risk monitoring',
        'VaR & stress testing',
        'Compliance reporting',
        'Position limit management',
      ],
    },
    {
      icon: BarChart3,
      title: 'Data Analytics & Insights',
      description:
        'Transform raw data into actionable insights with advanced analytics, machine learning, and predictive modeling.',
      features: [
        'Market data analysis',
        'Predictive modeling',
        'Custom dashboards',
        'Performance attribution',
      ],
    },
    {
      icon: Database,
      title: 'Data Management & Integration',
      description:
        'Efficient data storage, processing, and integration solutions for handling large volumes of financial data.',
      features: [
        'Data warehouse design',
        'ETL pipeline development',
        'API integration',
        'Real-time data streaming',
      ],
    },
    {
      icon: Cloud,
      title: 'Cloud Infrastructure',
      description:
        'Scalable cloud-based infrastructure for financial applications with high availability and disaster recovery.',
      features: [
        'Cloud migration services',
        'Infrastructure optimization',
        'Auto-scaling solutions',
        'Backup & recovery',
      ],
    },
    {
      icon: Cpu,
      title: 'Quantitative Research',
      description:
        'Advanced quantitative research services to develop and validate trading strategies using statistical and mathematical models.',
      features: [
        'Strategy development',
        'Statistical arbitrage',
        'Factor modeling',
        'Alpha generation',
      ],
    },
    {
      icon: Lock,
      title: 'Cybersecurity Solutions',
      description:
        'Protect your financial systems and data with enterprise-grade security solutions and compliance frameworks.',
      features: [
        'Security audits',
        'Penetration testing',
        'Encryption implementation',
        'Compliance consulting',
      ],
    },
    {
      icon: LineChart,
      title: 'Market Making Systems',
      description:
        'Automated market making solutions for liquidity provision across multiple exchanges and asset classes.',
      features: [
        'Order book management',
        'Spread optimization',
        'Inventory management',
        'Multi-exchange connectivity',
      ],
    },
    {
      icon: Terminal,
      title: 'Trading Infrastructure',
      description:
        'Low-latency trading infrastructure with direct market access and co-location services.',
      features: [
        'FIX protocol integration',
        'Low-latency networks',
        'Co-location services',
        'Order management systems',
      ],
    },
    {
      icon: Layers,
      title: 'Blockchain Solutions',
      description:
        'Innovative blockchain and cryptocurrency trading solutions for the digital asset space.',
      features: [
        'Crypto trading bots',
        'Smart contract development',
        'DeFi integration',
        'Digital wallet solutions',
      ],
    },
    {
      icon: Zap,
      title: 'IT Consulting',
      description:
        'Strategic IT consulting services to help you leverage technology for competitive advantage.',
      features: [
        'Technology assessment',
        'Architecture design',
        'Digital transformation',
        'Process optimization',
      ],
    },
  ];

  return (
    <div>
      <section className="bg-gradient-to-r from-[#E6E6FA] to-[#d0d0f5] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-[#4B0082] mb-6">
              Our Services
            </h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
              Comprehensive financial technology solutions designed to give you a competitive edge in today's dynamic markets
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl p-8 shadow-md hover:shadow-2xl transition-all hover:-translate-y-1"
              >
                <div className="w-16 h-16 rounded-lg bg-[#E6E6FA] flex items-center justify-center mb-6">
                  <Icon size={32} className="text-[#4B0082]" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-gray-600">
                      <span className="text-[#4B0082] mt-1">•</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="bg-white rounded-2xl p-12 shadow-lg text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Why Choose Our Services?
          </h2>
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="text-4xl font-bold text-[#4B0082] mb-2">98%</div>
              <p className="text-gray-600">Client Satisfaction Rate</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-[#4B0082] mb-2">24/7</div>
              <p className="text-gray-600">Technical Support</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-[#4B0082] mb-2">10+</div>
              <p className="text-gray-600">Years of Expertise</p>
            </div>
          </div>
          <p className="text-lg text-gray-600 mb-8 max-w-3xl mx-auto">
            Our team of experts combines deep financial knowledge with cutting-edge technology to deliver solutions that drive real results
          </p>
          <button
            onClick={() => onNavigate('contact')}
            className="bg-[#E6E6FA] text-[#4B0082] px-10 py-4 rounded-lg font-semibold text-lg hover:bg-[#d0d0f5] transition-colors shadow-md"
          >
            Get a Free Consultation
          </button>
        </div>
      </section>
    </div>
  );
}
