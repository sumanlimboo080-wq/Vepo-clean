import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  Sparkles,
  CheckCircle2,
  Navigation,
  Building2
} from 'lucide-react';
import { MANHATTAN_ZIP_CODES } from '../data/mockData';

export const ContactSection: React.FC = () => {
  const [formSent, setFormSent] = useState(false);
  const [contactMessage, setContactMessage] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactMessage.name || !contactMessage.message) return;
    setFormSent(true);
    setTimeout(() => {
      setFormSent(false);
      setContactMessage({ name: '', phone: '', email: '', message: '' });
    }, 5000);
  };

  return (
    <section id="contact" className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Get In Touch</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Contact VepoClean Home Cleaning
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            Have questions about custom commercial spaces, specialized cleaning requests, or doorman key drops? Reach out 24/7!
          </p>
        </div>

        {/* Info Grid & Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          
          {/* Contact Details Cards */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
              <h3 className="font-bold text-slate-900 text-lg border-b pb-3 border-slate-100">
                Contact Information
              </h3>

              <div className="space-y-4 text-sm text-slate-700">
                <a
                  href="tel:2125550199"
                  className="flex items-start gap-3.5 group hover:text-blue-600 transition-colors"
                  id="contact-phone-link"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-semibold text-slate-400">Call or Text 24/7</span>
                    <span className="font-extrabold text-base text-slate-900 group-hover:text-blue-600">(212) 555-0199</span>
                  </div>
                </a>

                <a
                  href="mailto:contact@vepoclean.com"
                  className="flex items-start gap-3.5 group hover:text-blue-600 transition-colors"
                  id="contact-email-link"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-semibold text-slate-400">Email Enquiries</span>
                    <span className="font-bold text-slate-900 group-hover:text-blue-600">contact@vepoclean.com</span>
                  </div>
                </a>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-semibold text-slate-400">Main NYC Headquarters</span>
                    <span className="font-bold text-slate-900">450 W 33rd St, Manhattan, NY 10001</span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-amber-500" />
                  </div>
                  <div>
                    <span className="block text-xs font-semibold text-slate-400">Operating Hours</span>
                    <span className="font-bold text-slate-900">Open 24 Hours / 7 Days a Week</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Manhattan Service Neighborhoods */}
            <div className="bg-slate-900 text-white p-6 rounded-2xl border border-slate-800 shadow-md space-y-3">
              <div className="flex items-center gap-2">
                <Building2 className="w-5 h-5 text-cyan-400" />
                <h4 className="font-bold text-sm">Primary Manhattan Service Areas</h4>
              </div>
              <div className="flex flex-wrap gap-1.5 text-xs">
                {['Upper East Side', 'Upper West Side', 'SoHo', 'Tribeca', 'Chelsea', 'West Village', 'Midtown', 'FiDi', 'Gramercy', 'Battery Park'].map((n, i) => (
                  <span key={i} className="px-2.5 py-1 bg-slate-800 text-slate-300 rounded-lg border border-slate-700">
                    {n}
                  </span>
                ))}
              </div>
            </div>

          </div>

          {/* Quick Message Form */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200/80 shadow-sm space-y-6">
            <div>
              <h3 className="text-xl font-bold text-slate-900">Send Us a Direct Message</h3>
              <p className="text-xs sm:text-sm text-slate-500">
                Fill out the quick form below and a VepoClean client manager will respond within 15 minutes.
              </p>
            </div>

            {formSent ? (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-6 rounded-2xl text-center space-y-2 animate-in fade-in">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                <h4 className="font-extrabold text-base">Message Sent Successfully!</h4>
                <p className="text-xs text-slate-600">
                  Thank you for reaching out. We will get back to you right away.
                </p>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Your Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. John Smith"
                      value={contactMessage.name}
                      onChange={(e) => setContactMessage({ ...contactMessage, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                      id="contact-form-name"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number</label>
                    <input
                      type="tel"
                      placeholder="(212) 555-0199"
                      value={contactMessage.phone}
                      onChange={(e) => setContactMessage({ ...contactMessage, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                      id="contact-form-phone"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    value={contactMessage.email}
                    onChange={(e) => setContactMessage({ ...contactMessage, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                    id="contact-form-email"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Message / Question *</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="How can we help you today?"
                    value={contactMessage.message}
                    onChange={(e) => setContactMessage({ ...contactMessage, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                    id="contact-form-message"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-sm transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                  id="submit-contact-form-btn"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Google Map Mock UI */}
        <div className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-md">
          <div className="p-4 bg-slate-900 text-white flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Navigation className="w-5 h-5 text-cyan-400" />
              <span className="font-bold text-sm">VepoClean Manhattan Service Coverage Map</span>
            </div>
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noreferrer"
              className="text-xs text-cyan-300 underline hover:text-white"
            >
              Open in Google Maps
            </a>
          </div>

          <div className="relative h-64 sm:h-80 w-full bg-slate-200 overflow-hidden flex items-center justify-center">
            {/* Visual map preview canvas */}
            <div className="absolute inset-0 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />
            <div className="absolute inset-0 bg-slate-100/80" />

            {/* Map Pin Card */}
            <div className="relative z-10 bg-white p-5 rounded-2xl shadow-2xl border border-slate-200 max-w-sm text-center space-y-2">
              <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center mx-auto shadow-lg shadow-blue-600/30">
                <MapPin className="w-6 h-6" />
              </div>
              <h4 className="font-extrabold text-slate-900 text-base">VepoClean NYC Hub</h4>
              <p className="text-xs text-slate-600">Serving all 100+ Manhattan Zip Codes & Brooklyn Waterfront</p>
              <span className="inline-block px-3 py-1 bg-emerald-100 text-emerald-800 text-[11px] font-bold rounded-full">
                Active 24/7 Dispatch
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
