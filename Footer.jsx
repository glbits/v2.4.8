import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook } from 'lucide-react';

export default function Footer({ onNavigate }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#E6E6FA] to-[#d0d0f5] flex items-center justify-center font-bold text-[#4B0082]">
                G
              </div>
              <span className="text-white font-bold">Global Algo IT</span>
            </div>
            <p className="text-sm leading-relaxed">
              Leading provider of financial technology solutions, algorithmic trading systems, and IT consulting services.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => onNavigate('home')}
                  className="hover:text-[#E6E6FA] transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="hover:text-[#E6E6FA] transition-colors"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('services')}
                  className="hover:text-[#E6E6FA] transition-colors"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('pricing')}
                  className="hover:text-[#E6E6FA] transition-colors"
                >
                  Pricing
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              <li>Algorithmic Trading</li>
              <li>Financial Software Development</li>
              <li>Risk Management Systems</li>
              <li>Data Analytics</li>
              <li>IT Consulting</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Mail size={18} className="mt-0.5 flex-shrink-0" />
                <span>info@globalalgoitsolutions.in</span>
              </li>
              <li className="flex items-start gap-2">
                <Phone size={18} className="mt-0.5 flex-shrink-0" />
                <span>+91 00000 00000</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={18} className="mt-0.5 flex-shrink-0" />
                <span>India</span>
              </li>
            </ul>
            <div className="flex gap-3 mt-4">
              <button className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-[#E6E6FA] hover:text-[#4B0082] transition-colors">
                <Linkedin size={16} />
              </button>
              <button className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-[#E6E6FA] hover:text-[#4B0082] transition-colors">
                <Twitter size={16} />
              </button>
              <button className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-[#E6E6FA] hover:text-[#4B0082] transition-colors">
                <Facebook size={16} />
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>
            © {currentYear} Global Algo IT Solutions. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
