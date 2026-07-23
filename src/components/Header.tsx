import React, { useState, useEffect } from 'react';
import { Sparkles, Phone, Calendar, Menu, X, MapPin, ShieldCheck, Clock } from 'lucide-react';

interface HeaderProps {
  onOpenBooking: (serviceId?: string) => void;
  onOpenZipModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenBooking, onOpenZipModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      {/* Top emergency & trust bar */}
      <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-cyan-900 text-white text-xs sm:text-sm py-2 px-4 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-4 flex-wrap justify-center sm:justify-start">
            <span className="flex items-center gap-1.5 font-medium text-cyan-200">
              <MapPin className="w-3.5 h-3.5 text-cyan-400" />
              Serving Manhattan, NYC & Surrounding Boroughs
            </span>
            <span className="hidden md:inline-block text-blue-300">|</span>
            <span className="hidden md:flex items-center gap-1 text-blue-100">
              <Clock className="w-3.5 h-3.5 text-amber-400" />
              24/7 Booking & Support Available
            </span>
            <span className="hidden lg:inline-block text-blue-300">|</span>
            <span className="hidden lg:flex items-center gap-1 text-emerald-300">
              <ShieldCheck className="w-3.5 h-3.5" />
              Fully Licensed & $2M Insured
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onOpenZipModal}
              className="hover:text-cyan-200 underline text-xs transition-colors flex items-center gap-1 cursor-pointer"
              id="check-coverage-header-btn"
            >
              <MapPin className="w-3 h-3" />
              Check Zip Coverage
            </button>
            <span className="text-blue-400">|</span>
            <a
              href="tel:2125550199"
              className="flex items-center gap-1 font-bold text-white hover:text-cyan-200 transition-colors"
              id="header-phone-top-link"
            >
              <Phone className="w-3.5 h-3.5 fill-current" />
              (212) 555-0199
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md py-3'
            : 'bg-white py-4 border-b border-gray-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3 group" id="brand-logo-link">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-md shadow-blue-200 group-hover:bg-blue-700 transition-colors">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-1">
                <span className="font-extrabold text-2xl tracking-tight text-slate-900">Vepo</span>
                <span className="font-extrabold text-2xl tracking-tight text-blue-600">Clean</span>
              </div>
              <span className="block text-[10px] font-semibold uppercase tracking-widest text-slate-400 -mt-1">
                Home Cleaning NYC
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors"
                id={`nav-link-${link.name.toLowerCase()}`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop Call to Action Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:2125550199"
              className="flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-blue-600 px-3 py-2 rounded-xl hover:bg-slate-50 transition-colors"
              id="header-call-btn"
            >
              <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100">
                <Phone className="w-3.5 h-3.5" />
              </div>
              <span>(212) 555-0199</span>
            </a>

            <button
              onClick={() => onOpenBooking()}
              className="px-6 py-2.5 bg-blue-600 text-white rounded-full text-sm font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 cursor-pointer flex items-center gap-2"
              id="header-book-now-btn"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Now</span>
            </button>
          </div>

          {/* Mobile menu trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors"
            aria-label="Toggle navigation menu"
            id="mobile-menu-toggle-btn"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-gray-200 px-4 pt-3 pb-6 space-y-3 animate-in slide-in-from-top duration-200 shadow-xl">
            <div className="grid grid-cols-2 gap-2 pt-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 text-sm font-medium text-slate-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                  id={`mobile-nav-${link.name.toLowerCase()}`}
                >
                  {link.name}
                </a>
              ))}
            </div>

            <div className="pt-3 border-t border-gray-100 space-y-2">
              <a
                href="tel:2125550199"
                className="flex items-center justify-center gap-2 w-full py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl font-semibold text-sm transition-colors"
                id="mobile-call-btn"
              >
                <Phone className="w-4 h-4 text-blue-600" />
                <span>Call (212) 555-0199</span>
              </a>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold text-sm transition-colors shadow-md shadow-blue-600/20 flex items-center justify-center gap-2 cursor-pointer"
                id="mobile-book-btn"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Appointment</span>
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
