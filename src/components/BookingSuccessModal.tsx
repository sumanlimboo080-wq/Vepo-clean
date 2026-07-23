import React from 'react';
import { CheckCircle2, Calendar, Clock, MapPin, Phone, ShieldCheck, Download, X, Sparkles } from 'lucide-react';
import { BookingDetails } from '../types';

interface BookingSuccessModalProps {
  details: BookingDetails | null;
  onClose: () => void;
}

export const BookingSuccessModal: React.FC<BookingSuccessModalProps> = ({ details, onClose }) => {
  if (!details) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200 overflow-y-auto">
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-100 p-6 sm:p-8 space-y-6 my-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors cursor-pointer"
          id="close-booking-success-modal-btn"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Success Header Icon */}
        <div className="text-center space-y-2">
          <div className="w-16 h-16 rounded-3xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/20">
            <CheckCircle2 className="w-10 h-10 stroke-[2.5]" />
          </div>
          <span className="inline-block px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-extrabold rounded-full border border-emerald-200">
            Booking Request Received!
          </span>
          <h3 className="text-2xl font-extrabold text-slate-900">Appointment Scheduled</h3>
          <p className="text-xs sm:text-sm text-slate-500">
            Thank you, <span className="font-semibold text-slate-800">{details.name}</span>! Our NYC dispatch team is confirming your appointment.
          </p>
        </div>

        {/* Confirmation Receipt Card */}
        <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/80 space-y-3 text-xs sm:text-sm">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200">
            <span className="text-slate-500 font-medium">Estimated Total</span>
            <span className="text-2xl font-extrabold text-blue-600">${details.totalPrice}</span>
          </div>

          <div className="grid grid-cols-2 gap-3 text-slate-700 pt-1">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-blue-600 shrink-0" />
              <div>
                <span className="block text-[10px] uppercase font-bold text-slate-400">Date</span>
                <span className="font-semibold text-slate-900">{details.preferredDate || 'Flexible'}</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-blue-600 shrink-0" />
              <div>
                <span className="block text-[10px] uppercase font-bold text-slate-400">Time Slot</span>
                <span className="font-semibold text-slate-900">{details.preferredTime || 'Morning (8am-12pm)'}</span>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-200 space-y-1">
            <div className="flex items-start gap-2 text-slate-700">
              <MapPin className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <span className="block text-[10px] uppercase font-bold text-slate-400">Address</span>
                <span className="font-medium text-slate-800">{details.address || 'Manhattan, NYC'} ({details.zipCode})</span>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-200 flex justify-between text-slate-600 text-xs">
            <span>Bedrooms / Baths:</span>
            <span className="font-bold text-slate-900">{details.bedrooms} Bed / {details.bathrooms} Bath</span>
          </div>
        </div>

        {/* What happens next */}
        <div className="bg-blue-50/70 p-4 rounded-xl border border-blue-100 space-y-2 text-xs text-blue-900">
          <h4 className="font-bold flex items-center gap-1.5 text-blue-900">
            <Sparkles className="w-4 h-4 text-blue-600" />
            What happens next?
          </h4>
          <ul className="space-y-1 list-disc list-inside text-slate-700">
            <li>You will receive an SMS confirmation at <span className="font-semibold text-slate-900">{details.phone}</span> within 15 minutes.</li>
            <li>No payment is required today—you pay after the cleaning is finished to your total satisfaction!</li>
            <li>Need to adjust details? Call us 24/7 at <a href="tel:2125550199" className="font-bold text-blue-700 underline">(212) 555-0199</a>.</li>
          </ul>
        </div>

        {/* Action Button */}
        <button
          onClick={onClose}
          className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-sm transition-all shadow-md shadow-blue-600/20 cursor-pointer"
          id="finish-booking-success-btn"
        >
          Return to VepoClean Homepage
        </button>

      </div>
    </div>
  );
};
