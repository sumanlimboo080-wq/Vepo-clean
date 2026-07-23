import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../data/mockData';
import { GalleryItem } from '../types';
import { Sparkles, MapPin, Maximize2, X, SlidersHorizontal, ArrowLeftRight } from 'lucide-react';

export const Gallery: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const [beforeAfterSliderPos, setBeforeAfterSliderPos] = useState<number>(50);

  const categories = [
    { id: 'all', label: 'All Photos' },
    { id: 'before-after', label: 'Before & After' },
    { id: 'living', label: 'Living Rooms' },
    { id: 'kitchen', label: 'Kitchens' },
    { id: 'bedroom', label: 'Bedrooms' },
    { id: 'team', label: 'Cleaning Team' },
  ];

  const filteredItems = GALLERY_ITEMS.filter((item) => {
    if (activeCategory === 'all') return true;
    return item.category === activeCategory;
  });

  return (
    <section id="gallery" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Visual Work Gallery</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            See the VepoClean Difference in Real NYC Homes
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            Browse our gallery of recent apartment cleans, before-and-after restorations, and our professional staff in action across Manhattan.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
              id={`gallery-filter-${cat.id}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => {
                setLightboxItem(item);
                setBeforeAfterSliderPos(50);
              }}
              className="group relative bg-slate-900 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer h-72 border border-slate-200"
            >
              {/* Image */}
              <img
                src={item.afterImage}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-95 group-hover:opacity-100"
                referrerPolicy="no-referrer"
              />

              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

              {/* Badge for Before & After */}
              {item.beforeImage && (
                <span className="absolute top-3 left-3 bg-cyan-500 text-slate-950 text-[11px] font-extrabold px-3 py-1 rounded-full shadow-md flex items-center gap-1">
                  <ArrowLeftRight className="w-3 h-3" />
                  Before & After Interactive
                </span>
              )}

              {/* Expand Icon */}
              <div className="absolute top-3 right-3 w-9 h-9 rounded-xl bg-black/40 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-4 h-4" />
              </div>

              {/* Bottom Info */}
              <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
                <div className="flex items-center gap-1 text-xs text-cyan-300">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{item.location}</span>
                </div>
                <h3 className="font-bold text-base text-white group-hover:text-cyan-200 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-300 line-clamp-1">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="relative w-full max-w-4xl bg-slate-900 rounded-2xl overflow-hidden shadow-2xl border border-slate-800 text-white p-4 sm:p-6 space-y-4">
            
            {/* Header */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div>
                <span className="text-xs text-cyan-400 font-semibold">{lightboxItem.location}</span>
                <h3 className="text-xl font-bold text-white">{lightboxItem.title}</h3>
              </div>
              <button
                onClick={() => setLightboxItem(null)}
                className="w-9 h-9 rounded-full bg-slate-800 hover:bg-slate-700 text-white flex items-center justify-center transition-colors cursor-pointer"
                id="close-lightbox-btn"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Interactive Before & After Comparison Slider */}
            {lightboxItem.beforeImage ? (
              <div className="space-y-3">
                <div className="relative h-80 sm:h-96 rounded-xl overflow-hidden select-none">
                  {/* After image background */}
                  <img
                    src={lightboxItem.afterImage}
                    alt="After Cleaning Result"
                    className="absolute inset-0 w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 right-3 bg-emerald-600 text-white text-xs font-bold px-2.5 py-1 rounded-md shadow-md">
                    AFTER CLEANING
                  </div>

                  {/* Before image clipped foreground */}
                  <div
                    className="absolute top-0 bottom-0 left-0 overflow-hidden"
                    style={{ width: `${beforeAfterSliderPos}%` }}
                  >
                    <img
                      src={lightboxItem.beforeImage}
                      alt="Before Cleaning State"
                      className="absolute top-0 left-0 h-full max-w-none object-cover"
                      style={{ width: '100%', height: '100%' }}
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-3 left-3 bg-amber-600 text-white text-xs font-bold px-2.5 py-1 rounded-md shadow-md">
                      BEFORE CLEANING
                    </div>
                  </div>

                  {/* Divider Handle */}
                  <div
                    className="absolute top-0 bottom-0 w-1 bg-white shadow-2xl cursor-ew-resize flex items-center justify-center"
                    style={{ left: `${beforeAfterSliderPos}%` }}
                  >
                    <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-lg border-2 border-white">
                      <SlidersHorizontal className="w-4 h-4" />
                    </div>
                  </div>
                </div>

                {/* Range Slider Control */}
                <div className="flex items-center gap-3 bg-slate-800/80 p-3 rounded-xl">
                  <span className="text-xs font-semibold text-amber-400">Before</span>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={beforeAfterSliderPos}
                    onChange={(e) => setBeforeAfterSliderPos(Number(e.target.value))}
                    className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
                  />
                  <span className="text-xs font-semibold text-emerald-400">After</span>
                </div>
              </div>
            ) : (
              /* Single Photo Lightbox */
              <div className="relative h-80 sm:h-96 rounded-xl overflow-hidden bg-slate-950">
                <img
                  src={lightboxItem.afterImage}
                  alt={lightboxItem.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            )}

            <p className="text-slate-300 text-sm">{lightboxItem.description}</p>
          </div>
        </div>
      )}
    </section>
  );
};
