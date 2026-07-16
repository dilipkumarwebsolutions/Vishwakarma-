import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Mail, MapPin } from 'lucide-react';
import { businessInfo } from '../data';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Products', href: '#products' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      {/* Top Bar */}
      <div className="hidden md:flex justify-between items-center px-8 py-2 bg-charcoal text-xs text-gray-300 border-b border-white/5">
        <div className="flex space-x-6">
          <a href={`tel:${businessInfo.phone}`} className="flex items-center hover:text-gold transition-colors">
            <Phone size={14} className="mr-2 text-copper" /> {businessInfo.phoneDisplay}
          </a>
          <a href={`mailto:${businessInfo.email}`} className="flex items-center hover:text-gold transition-colors">
            <Mail size={14} className="mr-2 text-copper" /> {businessInfo.email}
          </a>
        </div>
        <div className="flex items-center">
          <MapPin size={14} className="mr-2 text-copper" /> {businessInfo.address}
        </div>
      </div>

      {/* Main Navbar */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'glass py-4 md:top-0' : 'bg-transparent py-6 md:top-8'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center">
              <a href="#" className="flex items-center gap-3 py-1">
                <img src="/assets/Logo.png" alt="Vishwakarma Hardware Logo" className="h-[105px] md:h-[135px] lg:h-[165px] w-auto object-contain" referrerPolicy="no-referrer" />
                <div className="flex flex-col justify-center">
                  <span className="font-display font-bold text-lg sm:text-xl md:text-2xl tracking-wider text-gold leading-none mb-1">
                    VISHWAKARMA
                  </span>
                  <span className="text-white text-[9px] sm:text-[10px] md:text-xs tracking-[0.25em] font-medium uppercase leading-none">
                    Hardware
                  </span>
                </div>
              </a>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm font-medium text-gray-200 hover:text-gold uppercase tracking-widest transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#products"
                className="px-5 py-2 text-sm font-medium uppercase tracking-wider text-charcoal bg-gold hover:bg-gold-light transition-all duration-300 shadow-[0_0_15px_rgba(212,175,55,0.4)] hover:shadow-[0_0_25px_rgba(212,175,55,0.6)]"
              >
                View Catalog
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-gray-300 hover:text-gold focus:outline-none"
              >
                {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden glass absolute top-full left-0 w-full border-t border-white/10">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-3 py-3 text-base font-medium text-gray-200 hover:text-gold hover:bg-white/5 uppercase tracking-wider"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>
    </>
  );
};
