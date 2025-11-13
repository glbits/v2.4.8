import { Target, Eye, Award, Users, TrendingUp, Globe, Shield } from 'lucide-react';

export default function AboutPage() {
  const values = [
    {
      icon: Target,
      title: 'Innovation',
      description: 'Constantly pushing boundaries with cutting-edge technology',
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Commitment to delivering superior quality solutions',
    },
    {
      icon: Users,
      title: 'Client Focus',
      description: 'Your success is our primary objective',
    },
    {
      icon: Shield,
      title: 'Integrity',
      description: 'Transparent and ethical business practices',
    },
  ];

  const team = [
    {
      name: 'Expert Team',
      role: 'Financial Technologists',
      description: 'Seasoned professionals with deep expertise in finance and technology',
    },
    {
      name: 'Research Division',
      role: 'Quantitative Analysts',
      description: 'PhD-level researchers developing advanced trading algorithms',
    },
    {
      name: 'Support Team',
      role: 'Customer Success',
      description: 'Dedicated professionals ensuring your continuous success',
    },
  ];

  return (
    <div>
      <section className="bg-gradient-to-r from-[#E6E6FA] to-[#d0d0f5] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-[#4B0082] mb-6">
              About Global Algo IT Solutions
            </h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
              Leading the financial technology revolution with innovative solutions and unparalleled expertise
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <img
              src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=800&auto=format&fit=crop"
              alt="About us"
              className="rounded-2xl shadow-2xl"
            />
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Who We Are
            </h2>
            <p className="text-lg text-gray-600 mb-4 leading-relaxed">
              Global Algo IT Solutions is a premier provider of financial technology solutions, specializing in algorithmic trading systems, risk management, and custom software development.
            </p>
            <p className="text-lg text-gray-600 mb-4 leading-relaxed">
              With over a decade of experience in the financial technology sector, we've helped hundreds of businesses optimize their trading strategies, enhance their risk management processes, and leverage data analytics for competitive advantage.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Our team combines deep financial expertise with cutting-edge technology skills to deliver solutions that drive measurable results for our clients.
            </p>
          </div>
        </div>

        <div className="mb-20">
          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="w-16 h-16 rounded-full bg-[#E6E6FA] flex items-center justify-center mb-6">
                <Target size={32} className="text-[#4B0082]" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Our Mission
              </h3>
              <p className="text-gray-600 leading-relaxed text-lg">
                To empower businesses with innovative financial technology solutions that drive growth, enhance efficiency, and maximize profitability through advanced algorithmic systems and data-driven insights.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="w-16 h-16 rounded-full bg-[#E6E6FA] flex items-center justify-center mb-6">
                <Eye size={32} className="text-[#4B0082]" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Our Vision
              </h3>
              <p className="text-gray-600 leading-relaxed text-lg">
                To be the global leader in financial technology solutions, recognized for our innovation, reliability, and commitment to client success in the rapidly evolving world of algorithmic trading and fintech.
              </p>
            </div>
          </div>

          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all text-center"
                >
                  <div className="w-14 h-14 rounded-full bg-[#E6E6FA] flex items-center justify-center mx-auto mb-4">
                    <Icon size={28} className="text-[#4B0082]" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              );
            })}
          </div>

          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Expert Team
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Talented professionals dedicated to your success
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition-all"
              >
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#E6E6FA] to-[#d0d0f5] flex items-center justify-center mx-auto mb-4">
                  <Users size={36} className="text-[#4B0082]" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2 text-center">
                  {member.name}
                </h3>
                <p className="text-[#4B0082] font-semibold mb-3 text-center">
                  {member.role}
                </p>
                <p className="text-gray-600 text-center">{member.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-[#4B0082] to-[#6A0DAD] rounded-2xl p-12 text-white text-center">
          <div className="flex justify-center gap-12 mb-8">
            <div>
              <TrendingUp size={48} className="mx-auto mb-2" />
              <div className="text-3xl font-bold">10+</div>
              <div className="text-sm">Years in Business</div>
            </div>
            <div>
              <Users size={48} className="mx-auto mb-2" />
              <div className="text-3xl font-bold">500+</div>
              <div className="text-sm">Happy Clients</div>
            </div>
            <div>
              <Globe size={48} className="mx-auto mb-2" />
              <div className="text-3xl font-bold">15+</div>
              <div className="text-sm">Countries Served</div>
            </div>
          </div>
          <h3 className="text-3xl font-bold mb-4">Join Our Growing Family</h3>
          <p className="text-lg mb-6 max-w-2xl mx-auto">
            Discover why leading businesses trust us with their financial technology needs
          </p>
        </div>
      </section>
    </div>
  );
}
