import React from 'react';
import { WHY_CHOOSE_US } from '../data/mockData';
import {
  UserCheck,
  Leaf,
  DollarSign,
  Calendar,
  ShieldCheck,
  Headphones,
  Award,
  Sparkles
} from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'UserCheck':
        return <UserCheck className="w-6 h-6 text-blue-600" />;
      case 'Leaf':
        return <Leaf className="w-6 h-6 text-emerald-600" />;
      case 'DollarSign':
        return <DollarSign className="w-6 h-6 text-blue-600" />;
      case 'Calendar':
        return <Calendar className="w-6 h-6 text-blue-600" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6 text-blue-600" />;
      case 'Headphones':
        return <Headphones className="w-6 h-6 text-blue-600" />;
      case 'Award':
        return <Award className="w-6 h-6 text-amber-500" />;
      default:
        return <Sparkles className="w-6 h-6 text-blue-600" />;
    }
  };

  return (
    <section id="why-us" className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>The VepoClean Advantage</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Why NYC Homeowners & Apartment Renters Choose VepoClean
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            We hold ourselves to higher standards of cleanliness, safety, transparency, and client care than standard cleaning companies.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {WHY_CHOOSE_US.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm hover:shadow-md transition-all duration-300 space-y-3 group hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-2xl bg-blue-50 group-hover:bg-blue-600 group-hover:text-white transition-colors flex items-center justify-center shrink-0">
                <div className="group-hover:text-white transition-colors">
                  {getIcon(item.icon)}
                </div>
              </div>

              <h3 className="font-bold text-slate-900 text-lg group-hover:text-blue-600 transition-colors">
                {item.title}
              </h3>

              <p className="text-slate-600 text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}

          {/* Special Guarantee Feature Card */}
          <div className="bg-gradient-to-br from-blue-900 to-slate-900 text-white rounded-2xl p-6 shadow-xl flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <span className="px-2.5 py-1 bg-amber-500/20 text-amber-300 border border-amber-400/30 text-xs font-extrabold rounded-full uppercase tracking-wider">
                100% Risk Free
              </span>
              <h3 className="text-xl font-bold text-white">Our Zero-Risk Clean Guarantee</h3>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                If you aren't completely delighted with your cleaning, notify us within 24 hours. We'll return and re-clean any area free of charge!
              </p>
            </div>

            <a
              href="tel:2125550199"
              className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md transition-all text-center"
              id="why-us-guarantee-call-btn"
            >
              <span>Call Us Anytime: (212) 555-0199</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
