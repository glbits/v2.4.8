import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Header({ currentPage, onNavigate }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Services' },
    { id: 'pricing', label: 'Pricing & Payment' },
    { id: 'contact', label: 'Contact Us' },
  ];

  const handleNavigate = (page) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <button
            onClick={() => handleNavigate('home')}
            className="flex items-center gap-3 hover:opacity-80 transition-opacity"
          >
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#E6E6FA] to-[#d0d0f5] flex items-center justify-center font-bold text-[#4B0082] text-xl">
              G
            </div>
            <span className="text-xl font-bold text-gray-900">
              Global Algo IT Solutions
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavigate(item.id)}
                className={`transition-colors ${
                  currentPage === item.id
                    ? 'text-[#4B0082] font-semibold'
                    : 'text-gray-600 hover:text-[#4B0082]'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => handleNavigate('contact')}
              className="bg-[#E6E6FA] text-[#4B0082] px-6 py-2 rounded-lg font-semibold hover:bg-[#d0d0f5] transition-colors"
            >
              Get Started
            </button>
          </nav>

          <button
            className="md:hidden text-gray-600"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <nav className="md:hidden pb-4 flex flex-col gap-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavigate(item.id)}
                className={`text-left py-2 px-4 rounded transition-colors ${
                  currentPage === item.id
                    ? 'bg-[#E6E6FA] text-[#4B0082] font-semibold'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
