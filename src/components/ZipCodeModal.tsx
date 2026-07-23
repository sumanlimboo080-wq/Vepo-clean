import React, { useState } from 'react';
import { MANHATTAN_ZIP_CODES } from '../data/mockData';
import { X, MapPin, CheckCircle2, AlertCircle, Search } from 'lucide-react';

interface ZipCodeModalProps {
  onClose: () => void;
  onBookNow: () => void;
}

export const ZipCodeModal: React.FC<ZipCodeModalProps> = ({ onClose, onBookNow }) => {
  const [zipInput, setZipInput] = useState('');
  const [searchResult, setSearchResult] = useState<{ checked: boolean; found: boolean; details?: { zip: string; neighborhood: string } }>({
    checked: false,
    found: false
  });

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = zipInput.trim();
    if (!cleaned) return;

    const matched = MANHATTAN_ZIP_CODES.find((item) => item.zip === cleaned);
    if (matched) {
      setSearchResult({ checked: true, found: true, details: matched });
    } else {
      // All 5-digit zip codes in 10000-10299 range are covered in Manhattan/NYC
      if (cleaned.length === 5 && (cleaned.startsWith('100') || cleaned.startsWith('101') || cleaned.startsWith('102') || cleaned.startsWith('112') || cleaned.startsWith('111'))) {
        setSearchResult({ checked: true, found: true, details: { zip: cleaned, neighborhood: 'Greater NYC Boroughs Service Zone' } });
      } else {
        setSearchResult({ checked: true, found: false });
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl p-6 space-y-5 border border-slate-100">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center cursor-pointer transition-colors"
          id="close-zip-modal-btn"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center mx-auto">
            <MapPin className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-extrabold text-slate-900">NYC Service Coverage Checker</h3>
          <p className="text-xs text-slate-500">
            Enter your 5-digit zip code to verify VepoClean availability in your neighborhood.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleCheck} className="space-y-3">
          <div className="relative">
            <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
            <input
              type="text"
              maxLength={5}
              placeholder="e.g. 10001, 10021, 10013"
              value={zipInput}
              onChange={(e) => {
                setZipInput(e.target.value);
                setSearchResult({ checked: false, found: false });
              }}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 font-mono text-slate-900"
              id="zip-code-checker-input"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-sm transition-all shadow-md cursor-pointer"
            id="submit-zip-checker-btn"
          >
            Check Service Availability
          </button>
        </form>

        {/* Search Result Feedback */}
        {searchResult.checked && (
          <div className="animate-in fade-in duration-200">
            {searchResult.found ? (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-2xl space-y-2 text-center">
                <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                <h4 className="font-extrabold text-sm">Great News! We Clean in Your Area</h4>
                <p className="text-xs text-emerald-700 font-medium">
                  Zip Code <span className="font-mono font-bold">{searchResult.details?.zip}</span> ({searchResult.details?.neighborhood}) is in our active 24/7 service zone.
                </p>
                <button
                  onClick={() => {
                    onClose();
                    onBookNow();
                  }}
                  className="w-full mt-2 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl transition-all shadow-md cursor-pointer"
                  id="zip-modal-book-now-btn"
                >
                  Book Your Cleaning Now →
                </button>
              </div>
            ) : (
              <div className="bg-amber-50 border border-amber-200 text-amber-800 p-4 rounded-2xl text-center space-y-2">
                <AlertCircle className="w-8 h-8 text-amber-600 mx-auto" />
                <h4 className="font-bold text-sm">Special Request Zone</h4>
                <p className="text-xs text-slate-600">
                  While your zip code isn't listed in our standard online grid, our dispatch team frequently services neighboring boroughs! Give us a call at <a href="tel:2125550199" className="font-bold text-blue-600 underline">(212) 555-0199</a> to confirm.
                </p>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
};
