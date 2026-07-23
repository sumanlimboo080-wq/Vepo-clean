import React from 'react';
import { Calendar, Phone, Star, ShieldCheck, Sparkles, CheckCircle2, Clock, MapPin } from 'lucide-react';
import { HERO_IMAGE } from '../data/mockData';

interface HeroProps {
  onOpenBooking: () => void;
  onOpenZipModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking, onOpenZipModal }) => {
  return (
    <section id="home" className="relative bg-slate-900 text-white overflow-hidden py-16 lg:py-24">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={HERO_IMAGE}
          alt="Clean modern Manhattan living room cleaned by VepoClean"
          className="w-full h-full object-cover object-center opacity-30 scale-105 transform transition-transform duration-1000"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/90 to-slate-900/60" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Left Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left relative">
            
            {/* Geometric Cyan Accent Bar */}
            <div className="w-24 h-1 bg-cyan-400 rounded-full mx-auto lg:mx-0"></div>

            {/* Rating Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/20 border border-blue-400/30 backdrop-blur-md text-cyan-300 text-xs sm:text-sm font-medium">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
              <span className="font-semibold text-white">4.9/5 Rating</span>
              <span className="text-cyan-200">| 520+ Verified Reviews</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black leading-[1.1] text-white tracking-tight">
              Professional <span className="text-blue-500">Home Cleaning</span> in Manhattan.
            </h1>

            {/* Description */}
            <p className="text-lg sm:text-xl text-slate-300 max-w-xl leading-relaxed mx-auto lg:mx-0 font-normal">
              Reliable, affordable, and professional residential cleaning services available 24/7. Experience the highest standard of cleanliness in NYC.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={onOpenBooking}
                className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-blue-600/30 transition-colors cursor-pointer"
                id="hero-book-appointment-btn"
              >
                <Calendar className="w-5 h-5" />
                <span>Schedule Appointment</span>
              </button>

              <a
                href="tel:2125550199"
                className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-xl font-bold flex items-center justify-center gap-2 backdrop-blur-md transition-colors"
                id="hero-call-now-btn"
              >
                <Phone className="w-5 h-5 text-cyan-300" />
                <span>Call (212) 555-0199</span>
              </a>
            </div>

            {/* Stat Cards Grid from Theme */}
            <div className="grid grid-cols-3 gap-4 pt-4 max-w-lg mx-auto lg:mx-0">
              <div className="p-4 bg-blue-500/10 rounded-2xl border border-blue-400/20 backdrop-blur-sm text-left">
                <div className="text-blue-400 font-bold text-2xl sm:text-3xl">24/7</div>
                <div className="text-[10px] sm:text-xs uppercase tracking-widest text-blue-300 font-bold">Support</div>
              </div>
              <div className="p-4 bg-cyan-500/10 rounded-2xl border border-cyan-400/20 backdrop-blur-sm text-left">
                <div className="text-cyan-400 font-bold text-2xl sm:text-3xl">100%</div>
                <div className="text-[10px] sm:text-xs uppercase tracking-widest text-cyan-300 font-bold">Guaranteed</div>
              </div>
              <div className="p-4 bg-emerald-500/10 rounded-2xl border border-emerald-400/20 backdrop-blur-sm text-left">
                <div className="text-emerald-400 font-bold text-2xl sm:text-3xl">4.9/5</div>
                <div className="text-[10px] sm:text-xs uppercase tracking-widest text-emerald-300 font-bold">Rating</div>
              </div>
            </div>

            {/* Quick Zip Coverage Pill */}
            <div className="pt-2 flex items-center justify-center lg:justify-start gap-2 text-xs text-slate-400">
              <MapPin className="w-3.5 h-3.5 text-blue-400" />
              <span>Checking NYC Coverage?</span>
              <button
                onClick={onOpenZipModal}
                className="text-cyan-300 underline font-medium hover:text-white transition-colors cursor-pointer"
                id="hero-zip-check-btn"
              >
                Check zip code →
              </button>
            </div>
          </div>

          {/* Right Floating Quick Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative bg-slate-800/80 backdrop-blur-xl border border-slate-700/60 rounded-2xl p-6 shadow-2xl space-y-5">
              
              <div className="flex items-center justify-between pb-3 border-b border-slate-700/80">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-sm">Instant Price Estimate</h3>
                    <p className="text-xs text-slate-400">NYC Residential Cleaning</p>
                  </div>
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded-full">
                  Starting $119
                </span>
              </div>

              {/* Feature highlight list */}
              <div className="space-y-3 text-xs text-slate-300">
                <div className="flex justify-between items-center bg-slate-900/60 p-3 rounded-xl border border-slate-800">
                  <span className="font-medium text-slate-200">Studio / 1 Bedroom Apt</span>
                  <span className="font-bold text-cyan-300">$119 - $149</span>
                </div>
                <div className="flex justify-between items-center bg-slate-900/60 p-3 rounded-xl border border-slate-800">
                  <span className="font-medium text-slate-200">2 Bedroom / 2 Bath Apt</span>
                  <span className="font-bold text-cyan-300">$169 - $199</span>
                </div>
                <div className="flex justify-between items-center bg-slate-900/60 p-3 rounded-xl border border-slate-800">
                  <span className="font-medium text-slate-200">Deep Sanitization Clean</span>
                  <span className="font-bold text-cyan-300">$189+</span>
                </div>
              </div>

              {/* Quick CTA inside card */}
              <button
                onClick={onOpenBooking}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                id="hero-quick-calc-btn"
              >
                <span>Calculate Exact Price for Your Home</span>
                <span className="text-xs font-normal opacity-80">→</span>
              </button>

              <div className="flex items-center justify-around pt-2 text-[11px] text-slate-400 border-t border-slate-700/60">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-blue-400" /> Insured $2M
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-amber-400" /> Open 24/7
                </span>
                <span className="flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 text-cyan-400" /> 100% Guaranteed
                </span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
