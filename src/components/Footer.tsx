import React from 'react';
import { Sparkles, Phone, Mail, MapPin, ShieldCheck, Heart, Award, Clock } from 'lucide-react';

interface FooterProps {
  onOpenBooking: () => void;
  onOpenZipModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBooking, onOpenZipModal }) => {
  return (
    <footer className="bg-slate-950 text-slate-400 text-sm border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <a href="#home" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-md">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-1">
                  <span className="font-extrabold text-2xl tracking-tight text-white">Vepo</span>
                  <span className="font-extrabold text-2xl tracking-tight text-blue-500">Clean</span>
                </div>
                <span className="block text-[10px] font-semibold uppercase tracking-widest text-slate-400 -mt-1">
                  Home Cleaning Service NYC
                </span>
              </div>
            </a>

            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-sm">
              Manhattan’s premier 24/7 residential and apartment cleaning service. Dedicated to non-toxic sanitation, vetted professionals, and 100% client satisfaction.
            </p>

            <div className="flex items-center gap-3 text-xs pt-2">
              <span className="inline-flex items-center gap-1 text-emerald-400 bg-emerald-950/60 px-3 py-1 rounded-full border border-emerald-800/80">
                <ShieldCheck className="w-3.5 h-3.5" /> $2M General Liability Insured
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-sm uppercase tracking-wider">Quick Navigation</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#home" className="hover:text-cyan-300 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-cyan-300 transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-cyan-300 transition-colors">Cleaning Services</a></li>
              <li><a href="#why-us" className="hover:text-cyan-300 transition-colors">Why Choose Us</a></li>
              <li><a href="#gallery" className="hover:text-cyan-300 transition-colors">Photo Gallery</a></li>
              <li><a href="#reviews" className="hover:text-cyan-300 transition-colors">Client Reviews</a></li>
              <li><a href="#faq" className="hover:text-cyan-300 transition-colors">FAQ</a></li>
            </ul>
          </div>

          {/* Services List */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-sm uppercase tracking-wider">Our Services</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#services" className="hover:text-cyan-300 transition-colors">Deep Cleaning</a></li>
              <li><a href="#services" className="hover:text-cyan-300 transition-colors">Regular Housekeeping</a></li>
              <li><a href="#services" className="hover:text-cyan-300 transition-colors">Move-In Cleaning</a></li>
              <li><a href="#services" className="hover:text-cyan-300 transition-colors">Move-Out Cleaning</a></li>
              <li><a href="#services" className="hover:text-cyan-300 transition-colors">Post-Construction</a></li>
              <li><a href="#services" className="hover:text-cyan-300 transition-colors">Carpet Steam Wash</a></li>
              <li><a href="#services" className="hover:text-cyan-300 transition-colors">Office & Commercial</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-sm uppercase tracking-wider">Contact NYC Hub</h4>
            <div className="space-y-2 text-xs">
              <a href="tel:2125550199" className="flex items-center gap-2 hover:text-cyan-300 font-bold text-white">
                <Phone className="w-3.5 h-3.5 text-blue-500" /> (212) 555-0199
              </a>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-blue-500" /> contact@vepoclean.com
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-blue-500 shrink-0 mt-0.5" />
                <span>450 W 33rd St, Manhattan, NY 10001</span>
              </div>
              <div className="flex items-center gap-2 text-amber-400 font-semibold pt-1">
                <Clock className="w-3.5 h-3.5" /> 24 Hours / 7 Days Service
              </div>
            </div>

            <button
              onClick={onOpenZipModal}
              className="mt-2 text-xs text-cyan-400 underline hover:text-white cursor-pointer block"
              id="footer-zip-check-btn"
            >
              Check NYC Zip Coverage →
            </button>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="mt-12 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>© {new Date().getFullYear()} VepoClean Home Cleaning Service. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="#home" className="hover:text-slate-300">Privacy Policy</a>
            <span>•</span>
            <a href="#home" className="hover:text-slate-300">Terms of Service</a>
            <span>•</span>
            <a href="#home" className="hover:text-slate-300">Sitemap</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
