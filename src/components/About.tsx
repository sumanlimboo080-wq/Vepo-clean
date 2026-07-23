import React from 'react';
import { ShieldCheck, Clock, Award, Users, Check, Sparkles, HeartHandshake, Leaf } from 'lucide-react';
import { TEAM_IMAGE } from '../data/mockData';

interface AboutProps {
  onOpenBooking: () => void;
}

export const About: React.FC<AboutProps> = ({ onOpenBooking }) => {
  const stats = [
    { label: 'Homes Cleaned in NYC', value: '10,000+', icon: Sparkles },
    { label: 'Years of Excellence', value: '15+', icon: Award },
    { label: 'Client Satisfaction Rate', value: '99.8%', icon: HeartHandshake },
    { label: 'Vetted Cleaners', value: '50+', icon: Users },
  ];

  const highlights = [
    '5-Star background checked & bonded cleaning staff',
    'Non-toxic eco-friendly products safe for children & pets',
    '24/7 flexible booking availability across all NYC boroughs',
    'Specialized residential, apartment & post-construction care',
    '100% Satisfaction re-clean guarantee within 24 hours',
    'Customized cleaning checklists tailored to your lifestyle'
  ];

  return (
    <section id="about" className="py-20 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>About VepoClean</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Manhattan’s Most Trusted & Detail-Oriented Cleaning Experts
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            Founded with a passion for pristine urban living, VepoClean brings world-class residential cleaning standards to homes, apartments, and luxury high-rises throughout New York City.
          </p>
        </div>

        {/* Content Row: Image + Narrative */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          
          {/* Left Column: Team Image with Badges */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-xl border border-slate-200 group">
              <img
                src={TEAM_IMAGE}
                alt="Friendly VepoClean professional cleaning team in uniform holding eco-friendly products"
                className="w-full h-[400px] sm:h-[480px] object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
              
              <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-600 text-white rounded-lg text-xs font-bold shadow-md">
                  <Leaf className="w-3.5 h-3.5" /> 100% Eco-Friendly Products
                </span>
                <p className="text-sm font-medium text-slate-100">
                  Our uniformed staff are background-checked, insured, and dedicated to delivering a spotless home.
                </p>
              </div>
            </div>

            {/* Floating Experience Card */}
            <div className="absolute -bottom-6 -right-2 sm:right-6 bg-white p-4 sm:p-5 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-4 max-w-xs">
              <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 font-bold text-lg">
                24/7
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-sm">Always Available</h4>
                <p className="text-xs text-slate-500">Same-day, weekend, and evening slots open 24 hours a day.</p>
              </div>
            </div>
          </div>

          {/* Right Column: Mission and Checklist */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-slate-900">
                Our Mission: Uncompromising Cleanliness, Total Peace of Mind
              </h3>
              <p className="text-slate-600 text-base leading-relaxed">
                At VepoClean Home Cleaning Service, we understand that your home is your sanctuary. In the fast-paced heartbeat of NYC, coming home to an immaculate space shouldn’t be a luxury—it should be your everyday reality.
              </p>
              <p className="text-slate-600 text-base leading-relaxed">
                Whether you need a meticulous deep clean before moving into a new apartment, routine weekly housekeeping, or emergency post-renovation cleanup, our staff works tirelessly to deliver health-first, spotless results.
              </p>
            </div>

            {/* Checklist items */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {highlights.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                  <span className="text-sm text-slate-700 font-medium">{item}</span>
                </div>
              ))}
            </div>

            {/* Action CTA */}
            <div className="pt-4 flex flex-col sm:flex-row items-center gap-4">
              <button
                onClick={onOpenBooking}
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md shadow-blue-600/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
                id="about-schedule-btn"
              >
                <span>Schedule Your Cleaning</span>
                <span>→</span>
              </button>

              <a
                href="#services"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white border border-slate-300 hover:border-blue-600 text-slate-700 font-semibold text-sm transition-all text-center"
                id="about-explore-services-btn"
              >
                Explore Services
              </a>
            </div>
          </div>

        </div>

        {/* Stats Grid Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 bg-white p-6 sm:p-8 rounded-2xl shadow-lg border border-slate-100">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div key={idx} className="text-center space-y-2 p-3 rounded-xl hover:bg-blue-50/50 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center mx-auto mb-2">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm font-medium text-slate-500">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
