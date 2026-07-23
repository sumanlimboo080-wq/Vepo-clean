import React, { useState } from 'react';
import { SERVICES_DATA } from '../data/mockData';
import { ServiceItem } from '../types';
import { ServiceModal } from './ServiceModal';
import {
  Sparkles,
  Home,
  KeyRound,
  LogOut,
  HardHat,
  Layers,
  Building2,
  Briefcase,
  Clock,
  ArrowRight,
  Info,
  Check
} from 'lucide-react';

interface ServicesProps {
  onOpenBooking: (serviceId?: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onOpenBooking }) => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'residential' | 'move' | 'specialized'>('all');
  const [activeModalService, setActiveModalService] = useState<ServiceItem | null>(null);

  // Helper map for lucide icon names
  const renderServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sparkles':
        return <Sparkles className="w-5 h-5 text-blue-600" />;
      case 'Home':
        return <Home className="w-5 h-5 text-blue-600" />;
      case 'KeyRound':
        return <KeyRound className="w-5 h-5 text-blue-600" />;
      case 'LogOut':
        return <LogOut className="w-5 h-5 text-blue-600" />;
      case 'HardHat':
        return <HardHat className="w-5 h-5 text-blue-600" />;
      case 'Layers':
        return <Layers className="w-5 h-5 text-blue-600" />;
      case 'Building2':
        return <Building2 className="w-5 h-5 text-blue-600" />;
      case 'Briefcase':
        return <Briefcase className="w-5 h-5 text-blue-600" />;
      default:
        return <Sparkles className="w-5 h-5 text-blue-600" />;
    }
  };

  const filteredServices = SERVICES_DATA.filter((srv) => {
    if (selectedCategory === 'all') return true;
    if (selectedCategory === 'residential') return ['deep-cleaning', 'housekeeping', 'apartment-cleaning'].includes(srv.id);
    if (selectedCategory === 'move') return ['move-in-cleaning', 'move-out-cleaning'].includes(srv.id);
    if (selectedCategory === 'specialized') return ['post-construction', 'carpet-cleaning', 'office-cleaning'].includes(srv.id);
    return true;
  });

  return (
    <section id="services" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Our Cleaning Solutions</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Professional Cleaning Services Tailored to NYC Homes
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            From routine apartment housekeeping to heavy-duty deep cleans and move-out inspections, VepoClean delivers meticulous craftsmanship backed by a 100% satisfaction guarantee.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-12">
          {[
            { id: 'all', label: 'All Services' },
            { id: 'residential', label: 'Residential & Apartments' },
            { id: 'move', label: 'Move In / Move Out' },
            { id: 'specialized', label: 'Specialized & Office' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedCategory(tab.id as any)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                selectedCategory === tab.id
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
              id={`service-tab-${tab.id}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="group bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden hover:-translate-y-1"
            >
              {/* Card Image Header */}
              <div className="relative h-48 overflow-hidden bg-slate-100">
                <img
                  src={service.imageUrl}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />

                {/* Popular Badge */}
                {service.popular && (
                  <span className="absolute top-3 left-3 bg-amber-500 text-slate-950 font-extrabold text-[11px] px-2.5 py-1 rounded-full uppercase tracking-wider shadow-md">
                    Popular
                  </span>
                )}

                {/* Price Tag */}
                <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-md px-3 py-1 rounded-lg text-xs font-bold text-slate-900 shadow-md">
                  From <span className="text-blue-600 text-sm font-extrabold">${service.startingPrice}</span>
                </div>

                {/* Icon Circle */}
                <div className="absolute top-3 right-3 w-9 h-9 rounded-xl bg-white/90 backdrop-blur-md flex items-center justify-center shadow-md">
                  {renderServiceIcon(service.iconName)}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                    <Clock className="w-3.5 h-3.5 text-blue-600" />
                    <span>Est. {service.estimatedHours}</span>
                  </div>

                  <h3 className="font-bold text-slate-900 text-lg group-hover:text-blue-600 transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-slate-600 text-xs sm:text-sm line-clamp-3 leading-relaxed">
                    {service.shortDescription}
                  </p>
                </div>

                {/* Top Features bullets */}
                <ul className="space-y-1.5 text-xs text-slate-600 pt-1 border-t border-slate-100">
                  {service.features.slice(0, 2).map((feat, idx) => (
                    <li key={idx} className="flex items-center gap-1.5 truncate">
                      <Check className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                      <span className="truncate">{feat}</span>
                    </li>
                  ))}
                </ul>

                {/* Card Actions */}
                <div className="pt-2 flex items-center gap-2">
                  <button
                    onClick={() => setActiveModalService(service)}
                    className="flex-1 py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition-colors flex items-center justify-center gap-1 cursor-pointer"
                    id={`learn-more-${service.id}`}
                  >
                    <Info className="w-3.5 h-3.5 text-slate-500" />
                    <span>Details</span>
                  </button>

                  <button
                    onClick={() => onOpenBooking(service.id)}
                    className="flex-1 py-2.5 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs transition-all shadow-md shadow-blue-600/20 flex items-center justify-center gap-1 cursor-pointer"
                    id={`book-card-${service.id}`}
                  >
                    <span>Book</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Service Modal Popup */}
      <ServiceModal
        service={activeModalService}
        onClose={() => setActiveModalService(null)}
        onBookService={(serviceId) => onOpenBooking(serviceId)}
      />
    </section>
  );
};
