import React from 'react';
import { X, CheckCircle2, Clock, Sparkles, ShieldCheck, DollarSign, ArrowRight } from 'lucide-react';
import { ServiceItem } from '../types';

interface ServiceModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onBookService: (serviceId: string) => void;
}

export const ServiceModal: React.FC<ServiceModalProps> = ({ service, onClose, onBookService }) => {
  if (!service) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        
        {/* Header Image banner */}
        <div className="relative h-48 sm:h-56 w-full">
          <img
            src={service.imageUrl}
            alt={service.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/40 to-transparent" />
          
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-900/60 hover:bg-slate-900 text-white flex items-center justify-center transition-colors border border-white/20 cursor-pointer"
            id="close-service-modal-btn"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Modal title on image */}
          <div className="absolute bottom-4 left-6 right-6 text-white space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-blue-600 text-white text-xs font-bold uppercase tracking-wider">
                VepoClean Standard
              </span>
              <span className="text-xs text-slate-200 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-cyan-400" />
                Est. {service.estimatedHours}
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">{service.title}</h3>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          <div>
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-2">Service Overview</h4>
            <p className="text-slate-600 text-sm leading-relaxed">{service.fullDescription}</p>
          </div>

          {/* Features */}
          <div>
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3">Key Benefits & Features</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {service.features.map((feat, i) => (
                <div key={i} className="flex items-start gap-2 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-slate-700 font-medium">{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Standard Checklist */}
          <div>
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3">Included Cleaning Checklist</h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-600 bg-blue-50/50 p-4 rounded-xl border border-blue-100">
              {service.checklist.map((item, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Pricing & Guarantee Box */}
          <div className="flex flex-col sm:flex-row items-center justify-between bg-slate-900 text-white p-4 rounded-xl gap-3">
            <div>
              <span className="text-xs text-slate-400">Starting Price</span>
              <div className="text-2xl font-extrabold text-cyan-300">
                ${service.startingPrice} <span className="text-xs text-slate-400 font-normal">/ session</span>
              </div>
            </div>
            <div className="text-xs text-slate-300 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-blue-400" />
              100% Satisfaction Re-clean Guarantee
            </div>
          </div>
        </div>

        {/* Modal Footer CTA */}
        <div className="p-4 border-t border-slate-100 bg-slate-50 flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl text-slate-600 hover:bg-slate-200 text-sm font-semibold transition-colors cursor-pointer"
            id="cancel-service-modal-btn"
          >
            Close
          </button>
          <button
            onClick={() => {
              onClose();
              onBookService(service.id);
            }}
            className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold shadow-md flex items-center gap-2 transition-all cursor-pointer"
            id={`book-service-modal-btn-${service.id}`}
          >
            <span>Book {service.title}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
