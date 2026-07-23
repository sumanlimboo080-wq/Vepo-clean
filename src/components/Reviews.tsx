import React, { useState, useEffect } from 'react';
import { CUSTOMER_REVIEWS } from '../data/mockData';
import { CustomerReview } from '../types';
import {
  Star,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  CheckCircle2,
  MessageSquarePlus,
  Quote,
  ThumbsUp,
  X
} from 'lucide-react';

export const Reviews: React.FC = () => {
  const [reviewsList, setReviewsList] = useState<CustomerReview[]>(CUSTOMER_REVIEWS);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [showAddReviewModal, setShowAddReviewModal] = useState(false);

  // New review form state
  const [newReview, setNewReview] = useState({
    name: '',
    location: 'Manhattan, NYC',
    rating: 5,
    serviceUsed: 'Deep Cleaning',
    reviewText: ''
  });

  useEffect(() => {
    if (!isAutoPlay) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % reviewsList.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isAutoPlay, reviewsList.length]);

  const nextReview = () => {
    setIsAutoPlay(false);
    setCurrentIndex((prev) => (prev + 1) % reviewsList.length);
  };

  const prevReview = () => {
    setIsAutoPlay(false);
    setCurrentIndex((prev) => (prev - 1 + reviewsList.length) % reviewsList.length);
  };

  const handleAddReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.name || !newReview.reviewText) return;

    const created: CustomerReview = {
      id: `r-${Date.now()}`,
      name: newReview.name,
      location: newReview.location,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(newReview.name)}`,
      rating: newReview.rating,
      date: 'Just now',
      serviceUsed: newReview.serviceUsed,
      reviewText: newReview.reviewText,
      verified: true
    };

    setReviewsList([created, ...reviewsList]);
    setShowAddReviewModal(false);
    setNewReview({ name: '', location: 'Manhattan, NYC', rating: 5, serviceUsed: 'Deep Cleaning', reviewText: '' });
  };

  const currentRev = reviewsList[currentIndex];

  return (
    <section id="reviews" className="py-20 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Google Business Reviews</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            What Our Manhattan Clients Say About Us
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            Real feedback from homeowners, renters, and property managers who rely on VepoClean for their living space.
          </p>
        </div>

        {/* Overall Google Rating Header Card */}
        <div className="max-w-xl mx-auto bg-white p-6 rounded-2xl shadow-md border border-slate-200/80 mb-12 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-blue-600 text-white flex items-center justify-center font-extrabold text-2xl shadow-lg shadow-blue-600/30">
              4.9
            </div>
            <div>
              <div className="flex justify-center sm:justify-start text-amber-400 mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <h3 className="font-extrabold text-slate-900 text-lg">520+ Reviews on Google</h3>
              <p className="text-xs text-slate-500">Verified Client Ratings across New York City</p>
            </div>
          </div>

          <button
            onClick={() => setShowAddReviewModal(true)}
            className="px-4 py-2.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-xs flex items-center gap-2 transition-colors cursor-pointer"
            id="write-google-review-btn"
          >
            <MessageSquarePlus className="w-4 h-4" />
            <span>Write a Review</span>
          </button>
        </div>

        {/* Main Auto-sliding Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-xl border border-slate-200/80 relative space-y-6">
            <Quote className="absolute top-6 right-6 w-12 h-12 text-blue-100 pointer-events-none" />

            {/* Review Card Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <img
                  src={currentRev.avatar}
                  alt={currentRev.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-blue-500 shadow-md"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-slate-900 text-lg">{currentRev.name}</h4>
                    {currentRev.verified && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                        <CheckCircle2 className="w-3 h-3" />
                        Verified Google Review
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500">{currentRev.location} • {currentRev.date}</p>
                </div>
              </div>

              <div className="flex flex-col items-start sm:items-end">
                <div className="flex text-amber-400 mb-1">
                  {[...Array(currentRev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 bg-blue-50 text-blue-700 rounded-lg">
                  {currentRev.serviceUsed}
                </span>
              </div>
            </div>

            {/* Review text */}
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed italic">
              "{currentRev.reviewText}"
            </p>

            {/* Owner Response */}
            {currentRev.ownerResponse && (
              <div className="bg-blue-50/70 p-4 rounded-2xl border border-blue-100 text-xs sm:text-sm text-slate-700 space-y-1">
                <div className="font-bold text-blue-900 flex items-center gap-1.5">
                  <ThumbsUp className="w-3.5 h-3.5 text-blue-600" />
                  <span>Response from VepoClean Owner:</span>
                </div>
                <p className="text-slate-600">{currentRev.ownerResponse}</p>
              </div>
            )}

            {/* Carousel Navigation Bar */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <div className="flex items-center gap-2">
                {reviewsList.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setIsAutoPlay(false);
                      setCurrentIndex(idx);
                    }}
                    className={`h-2.5 rounded-full transition-all cursor-pointer ${
                      currentIndex === idx ? 'w-8 bg-blue-600' : 'w-2.5 bg-slate-300'
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={prevReview}
                  className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 flex items-center justify-center transition-colors cursor-pointer"
                  id="prev-review-btn"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={nextReview}
                  className="w-10 h-10 rounded-xl bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center transition-colors cursor-pointer shadow-md shadow-blue-600/20"
                  id="next-review-btn"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* Add Review Modal */}
      {showAddReviewModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl p-6 space-y-5 border border-slate-100">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="text-xl font-bold text-slate-900">Share Your Experience</h3>
              <button
                onClick={() => setShowAddReviewModal(false)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center cursor-pointer"
                id="close-add-review-modal-btn"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddReviewSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Your Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Jessica Thompson"
                  value={newReview.name}
                  onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Neighborhood / Borough</label>
                <input
                  type="text"
                  placeholder="e.g. Upper East Side, Manhattan"
                  value={newReview.location}
                  onChange={(e) => setNewReview({ ...newReview, location: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Rating</label>
                  <select
                    value={newReview.rating}
                    onChange={(e) => setNewReview({ ...newReview, rating: Number(e.target.value) })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 bg-white"
                  >
                    <option value={5}>⭐⭐⭐⭐⭐ 5 Stars</option>
                    <option value={4}>⭐⭐⭐⭐ 4 Stars</option>
                    <option value={3}>⭐⭐⭐ 3 Stars</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Service Received</label>
                  <select
                    value={newReview.serviceUsed}
                    onChange={(e) => setNewReview({ ...newReview, serviceUsed: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 bg-white"
                  >
                    <option value="Deep Cleaning">Deep Cleaning</option>
                    <option value="Housekeeping">Housekeeping</option>
                    <option value="Move-In Cleaning">Move-In Cleaning</option>
                    <option value="Move-Out Cleaning">Move-Out Cleaning</option>
                    <option value="Apartment Cleaning">Apartment Cleaning</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Your Review</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Tell us how our team did with your home..."
                  value={newReview.reviewText}
                  onChange={(e) => setNewReview({ ...newReview, reviewText: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-sm transition-all shadow-md cursor-pointer"
                id="submit-review-form-btn"
              >
                Submit Review
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
