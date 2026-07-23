import React, { useState, useEffect } from 'react';
import { SERVICES_DATA, ADD_ONS } from '../data/mockData';
import { BookingDetails } from '../types';
import {
  Calendar,
  Clock,
  Sparkles,
  CheckCircle2,
  DollarSign,
  ShieldCheck,
  Building,
  Home,
  Plus,
  Check,
  Send,
  PhoneCall
} from 'lucide-react';

interface BookingSectionProps {
  initialServiceId?: string;
  onBookingComplete: (details: BookingDetails) => void;
}

export const BookingSection: React.FC<BookingSectionProps> = ({
  initialServiceId,
  onBookingComplete
}) => {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    initialServiceId || 'deep-cleaning'
  );

  useEffect(() => {
    if (initialServiceId) {
      setSelectedServiceId(initialServiceId);
    }
  }, [initialServiceId]);

  const [homeType, setHomeType] = useState<'apartment' | 'house' | 'office'>('apartment');
  const [bedrooms, setBedrooms] = useState<number>(1);
  const [bathrooms, setBathrooms] = useState<number>(1);
  const [frequency, setFrequency] = useState<'one-time' | 'weekly' | 'bi-weekly' | 'monthly'>('one-time');
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);

  // Contact & schedule fields
  const [preferredDate, setPreferredDate] = useState<string>('');
  const [preferredTime, setPreferredTime] = useState<string>('Morning (8:00 AM - 12:00 PM)');
  const [name, setName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [address, setAddress] = useState<string>('');
  const [zipCode, setZipCode] = useState<string>('10001');
  const [instructions, setInstructions] = useState<string>('');

  // Calculate dynamic price
  const baseService = SERVICES_DATA.find((s) => s.id === selectedServiceId) || SERVICES_DATA[0];
  let calculatedBase = baseService.startingPrice;

  // Extra bedrooms ($25 each) & bathrooms ($30 each)
  if (bedrooms > 1) {
    calculatedBase += (bedrooms - 1) * 25;
  }
  if (bathrooms > 1) {
    calculatedBase += (bathrooms - 1) * 30;
  }

  // Add-ons cost
  const addOnsTotal = selectedAddOns.reduce((acc, addOnId) => {
    const item = ADD_ONS.find((a) => a.id === addOnId);
    return acc + (item ? item.price : 0);
  }, 0);

  let subtotal = calculatedBase + addOnsTotal;

  // Frequency discounts
  let discount = 0;
  if (frequency === 'weekly') discount = subtotal * 0.20;
  else if (frequency === 'bi-weekly') discount = subtotal * 0.15;
  else if (frequency === 'monthly') discount = subtotal * 0.10;

  const finalPrice = Math.round(subtotal - discount);

  const toggleAddOn = (id: string) => {
    if (selectedAddOns.includes(id)) {
      setSelectedAddOns(selectedAddOns.filter((a) => a !== id));
    } else {
      setSelectedAddOns([...selectedAddOns, id]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;

    const details: BookingDetails = {
      serviceId: selectedServiceId,
      homeType,
      bedrooms,
      bathrooms,
      sqFtRange: bedrooms <= 1 ? 'Under 800 sq ft' : bedrooms === 2 ? '800 - 1,200 sq ft' : '1,200+ sq ft',
      frequency,
      selectedAddOns,
      preferredDate,
      preferredTime,
      name,
      phone,
      email,
      address,
      zipCode,
      instructions,
      totalPrice: finalPrice
    };

    onBookingComplete(details);
  };

  return (
    <section id="booking" className="py-20 bg-slate-900 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-blue-500/20 text-cyan-300 text-xs font-bold uppercase tracking-wider border border-blue-400/30">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Instant Quote & Online Booking</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Book Your VepoClean Service in 60 Seconds
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Customize your home cleaning plan with transparent pricing. No upfront payment required!
          </p>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Form Controls */}
          <div className="lg:col-span-8 space-y-8 bg-slate-800/80 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-slate-700/80 shadow-2xl">
            
            {/* Step 1: Choose Service */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-cyan-300 font-bold text-sm uppercase tracking-wider">
                <span className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs">1</span>
                <span>Select Service Type</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {SERVICES_DATA.map((srv) => (
                  <button
                    key={srv.id}
                    type="button"
                    onClick={() => setSelectedServiceId(srv.id)}
                    className={`p-3 rounded-2xl text-left border transition-all cursor-pointer flex flex-col justify-between h-28 ${
                      selectedServiceId === srv.id
                        ? 'bg-blue-600 border-cyan-400 text-white shadow-lg shadow-blue-600/30'
                        : 'bg-slate-900/60 border-slate-700 text-slate-300 hover:bg-slate-800'
                    }`}
                    id={`booking-select-service-${srv.id}`}
                  >
                    <div className="flex justify-between items-start">
                      <span className="text-xs font-semibold line-clamp-2">{srv.title}</span>
                      {selectedServiceId === srv.id && <CheckCircle2 className="w-4 h-4 text-cyan-300 shrink-0" />}
                    </div>
                    <span className="text-xs font-bold text-cyan-300">${srv.startingPrice}+</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Home Specifications */}
            <div className="space-y-4 pt-4 border-t border-slate-700/80">
              <div className="flex items-center gap-2 text-cyan-300 font-bold text-sm uppercase tracking-wider">
                <span className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs">2</span>
                <span>Home Specifications</span>
              </div>

              {/* Bedrooms & Bathrooms */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2">Number of Bedrooms</label>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setBedrooms(num)}
                        className={`flex-1 py-2.5 rounded-xl font-bold text-sm border transition-colors cursor-pointer ${
                          bedrooms === num
                            ? 'bg-blue-600 border-cyan-400 text-white'
                            : 'bg-slate-900/60 border-slate-700 text-slate-400 hover:text-white'
                        }`}
                      >
                        {num === 5 ? '5+' : num}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2">Number of Bathrooms</label>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setBathrooms(num)}
                        className={`flex-1 py-2.5 rounded-xl font-bold text-sm border transition-colors cursor-pointer ${
                          bathrooms === num
                            ? 'bg-blue-600 border-cyan-400 text-white'
                            : 'bg-slate-900/60 border-slate-700 text-slate-400 hover:text-white'
                        }`}
                      >
                        {num === 4 ? '4+' : num}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Frequency Discount */}
              <div className="pt-2">
                <label className="block text-xs font-semibold text-slate-300 mb-2">Cleaning Frequency</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { id: 'one-time', label: 'One-Time Clean', discount: 'Regular Price' },
                    { id: 'weekly', label: 'Weekly', discount: 'Save 20%' },
                    { id: 'bi-weekly', label: 'Bi-Weekly', discount: 'Save 15%' },
                    { id: 'monthly', label: 'Monthly', discount: 'Save 10%' },
                  ].map((freq) => (
                    <button
                      key={freq.id}
                      type="button"
                      onClick={() => setFrequency(freq.id as any)}
                      className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                        frequency === freq.id
                          ? 'bg-blue-600 border-cyan-400 text-white font-bold'
                          : 'bg-slate-900/60 border-slate-700 text-slate-400 hover:text-white'
                      }`}
                    >
                      <div className="text-xs">{freq.label}</div>
                      <div className="text-[10px] text-cyan-300 font-semibold">{freq.discount}</div>
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* Step 3: Add-On Services */}
            <div className="space-y-4 pt-4 border-t border-slate-700/80">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-cyan-300 font-bold text-sm uppercase tracking-wider">
                  <span className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs">3</span>
                  <span>Select Extra Add-Ons</span>
                </div>
                <span className="text-xs text-slate-400">Optional</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {ADD_ONS.map((addon) => {
                  const isSelected = selectedAddOns.includes(addon.id);
                  return (
                    <div
                      key={addon.id}
                      onClick={() => toggleAddOn(addon.id)}
                      className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-start justify-between gap-2 ${
                        isSelected
                          ? 'bg-blue-600/30 border-cyan-400 text-white'
                          : 'bg-slate-900/60 border-slate-700 text-slate-300 hover:border-slate-500'
                      }`}
                    >
                      <div>
                        <h4 className="text-xs font-bold">{addon.name}</h4>
                        <p className="text-[10px] text-slate-400 mt-0.5">{addon.description}</p>
                      </div>
                      <span className="text-xs font-bold text-cyan-300 shrink-0">+${addon.price}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Schedule & Address */}
            <div className="space-y-4 pt-4 border-t border-slate-700/80">
              <div className="flex items-center gap-2 text-cyan-300 font-bold text-sm uppercase tracking-wider">
                <span className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs">4</span>
                <span>Schedule & Contact Details</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Alexander Hamilton"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-400"
                    id="booking-input-name"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Phone Number (SMS confirmation) *</label>
                  <input
                    type="tel"
                    required
                    placeholder="(212) 555-0123"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-400"
                    id="booking-input-phone"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Email Address</label>
                  <input
                    type="email"
                    placeholder="alexander@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-400"
                    id="booking-input-email"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Manhattan/NYC Address</label>
                  <input
                    type="text"
                    placeholder="e.g. 450 W 42nd St, Apt 12B"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-400"
                    id="booking-input-address"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Preferred Date</label>
                  <input
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-400"
                    id="booking-input-date"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Time Slot Preference</label>
                  <select
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-400"
                    id="booking-select-time"
                  >
                    <option value="Morning (8:00 AM - 12:00 PM)">Morning (8:00 AM - 12:00 PM)</option>
                    <option value="Afternoon (12:00 PM - 4:00 PM)">Afternoon (12:00 PM - 4:00 PM)</option>
                    <option value="Evening (4:00 PM - 8:00 PM)">Evening (4:00 PM - 8:00 PM)</option>
                    <option value="Overnight / 24-7 Request">Overnight / 24-7 Request</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Special Instructions / Parking / Doorman Notes</label>
                <textarea
                  rows={3}
                  placeholder="e.g. Leave keys with doorman 'Mr. Joe'. Pet cat in bedroom."
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-400"
                  id="booking-input-instructions"
                />
              </div>
            </div>

          </div>

          {/* Right Column: Sticky Summary Box */}
          <div className="lg:col-span-4 sticky top-28 space-y-6">
            <div className="bg-slate-800/90 backdrop-blur-xl p-6 rounded-3xl border border-slate-700 shadow-2xl space-y-6">
              
              <div className="flex items-center justify-between pb-4 border-b border-slate-700">
                <h3 className="font-extrabold text-lg text-white">Booking Summary</h3>
                <span className="text-xs px-2.5 py-1 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded-full font-semibold">
                  Zero Upfront Fee
                </span>
              </div>

              {/* Breakdown */}
              <div className="space-y-3 text-xs sm:text-sm text-slate-300">
                <div className="flex justify-between">
                  <span>Selected Service:</span>
                  <span className="font-bold text-white">{baseService.title}</span>
                </div>

                <div className="flex justify-between">
                  <span>Home Size:</span>
                  <span className="font-semibold text-white">{bedrooms} Bed / {bathrooms} Bath</span>
                </div>

                <div className="flex justify-between">
                  <span>Frequency:</span>
                  <span className="font-semibold text-cyan-300 capitalize">{frequency}</span>
                </div>

                {selectedAddOns.length > 0 && (
                  <div className="pt-2 border-t border-slate-700/60 space-y-1">
                    <span className="text-slate-400 font-semibold text-[11px]">Selected Add-ons:</span>
                    {selectedAddOns.map((id) => {
                      const item = ADD_ONS.find((a) => a.id === id);
                      return item ? (
                        <div key={id} className="flex justify-between text-slate-300 text-[11px]">
                          <span>• {item.name}</span>
                          <span className="font-bold text-cyan-300">+${item.price}</span>
                        </div>
                      ) : null;
                    })}
                  </div>
                )}

                {discount > 0 && (
                  <div className="flex justify-between text-emerald-400 font-semibold text-xs pt-1">
                    <span>Frequency Discount:</span>
                    <span>-${Math.round(discount)}</span>
                  </div>
                )}
              </div>

              {/* Total Price Display */}
              <div className="pt-4 border-t border-slate-700 bg-slate-900/80 p-4 rounded-2xl flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-400 block">Total Price Estimate</span>
                  <span className="text-3xl font-extrabold text-cyan-300">${finalPrice}</span>
                </div>
                <div className="text-[10px] text-slate-400 text-right">
                  <span>Includes all taxes &</span><br />
                  <span>supplies</span>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-extrabold text-base rounded-2xl shadow-xl shadow-blue-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
                id="submit-booking-btn"
              >
                <Send className="w-5 h-5" />
                <span>Book Cleaning Service</span>
              </button>

              <div className="text-center text-[11px] text-slate-400 space-y-1 pt-2">
                <p className="flex items-center justify-center gap-1 text-slate-300">
                  <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                  No payment needed until after cleaning!
                </p>
                <p>Or prefer to speak with a coordinator?</p>
                <a
                  href="tel:2125550199"
                  className="font-bold text-cyan-300 hover:underline inline-flex items-center gap-1"
                >
                  <PhoneCall className="w-3 h-3" /> Call (212) 555-0199
                </a>
              </div>

            </div>
          </div>

        </form>

      </div>
    </section>
  );
};
