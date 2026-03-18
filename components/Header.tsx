import React, { useState, useEffect } from 'react';
import { Menu, X, Shield } from 'lucide-react';
import { NAV_LINKS, WHATSAPP_URL } from '../constants';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-slate-900/95 backdrop-blur-md shadow-lg py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <a href="#" className="flex items-center group">
              <svg viewBox="0 0 500 200" fill="white" xmlns="http://www.w3.org/2000/svg" className="h-16 w-auto">
                {/* Outer Roof */}
                <path d="M250 10 L130 60 L130 110 L145 110 L145 68 L250 25 L355 68 L355 110 L370 110 L370 60 Z" />
                {/* Inner Roof */}
                <path d="M250 35 L170 65 L170 110 L185 110 L185 73 L250 48 L315 73 L315 110 L330 110 L330 65 Z" />
                {/* Roller Door Frame */}
                <rect x="195" y="75" width="110" height="35" fill="none" stroke="white" strokeWidth="8" />
                {/* Roller Door Lines */}
                <rect x="200" y="80" width="100" height="4" />
                <rect x="200" y="90" width="100" height="4" />
                <rect x="200" y="100" width="100" height="4" />
                {/* Bottom Line */}
                <rect x="100" y="110" width="300" height="8" />
                {/* Text GARCIA PORT */}
                <text x="250" y="160" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="52" textAnchor="middle" letterSpacing="0.05em">GARCIA PORT</text>
                {/* Text MANUTENÇÃO */}
                <text x="250" y="185" fontFamily="Arial, sans-serif" fontWeight="600" fontSize="18" textAnchor="middle" letterSpacing="0.4em">MANUTENÇÃO</text>
              </svg>
            </a>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-slate-300 hover:text-emerald-400 font-medium transition-colors text-sm uppercase tracking-wide"
              >
                {link.label}
              </a>
            ))}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-2.5 rounded-full font-bold shadow-lg hover:shadow-emerald-500/30 transition-all transform hover:-translate-y-0.5 text-sm"
            >
              Orçamento Rápido
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="text-slate-200 hover:text-emerald-400 p-2"
            >
              {isOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="md:hidden bg-slate-900 absolute top-full left-0 w-full shadow-xl border-t border-slate-800">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-4 rounded-md text-base font-medium text-slate-300 hover:text-emerald-400 hover:bg-slate-800"
              >
                {link.label}
              </a>
            ))}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center mt-4 bg-emerald-600 hover:bg-emerald-500 text-white px-3 py-4 rounded-md font-bold"
            >
              Orçamento Rápido
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Header;