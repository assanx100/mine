import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight, MessageCircle } from 'lucide-react';
import type { Property } from '../types';

interface ImageGalleryModalProps {
  property: Property | null;
  onClose: () => void;
  onOpenBooking: (property: Property) => void;
}

export const ImageGalleryModal: React.FC<ImageGalleryModalProps> = ({
  property,
  onClose,
  onOpenBooking,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!property) return null;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? property.images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === property.images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-between bg-black/95 backdrop-blur-xl text-white animate-fade-in p-4 md:p-8">
      {/* Top Header Controls */}
      <div className="flex items-center justify-between z-10">
        <div>
          <h3 className="text-xl md:text-2xl font-bold font-serif text-white">
            {property.title}
          </h3>
          <p className="text-xs md:text-sm text-sand">
            {property.location} • Photo {activeIndex + 1} sur {property.images.length}
          </p>
        </div>

        <button
          onClick={onClose}
          className="p-3 bg-white/10 hover:bg-white/20 rounded-full transition-all duration-200 focus:outline-none"
          title="Fermer"
        >
          <X className="w-6 h-6 text-white" />
        </button>
      </div>

      {/* Main Image Stage */}
      <div className="relative flex-1 flex items-center justify-center my-4 overflow-hidden">
        {/* Previous Arrow */}
        <button
          onClick={handlePrev}
          className="absolute left-2 md:left-6 z-20 p-3 bg-black/50 hover:bg-black/80 backdrop-blur-md rounded-full text-white transition-all transform hover:scale-110"
          aria-label="Photo précédente"
        >
          <ChevronLeft className="w-7 h-7" />
        </button>

        {/* Active Large Image */}
        <div className="max-w-5xl max-h-[65vh] w-full h-full flex items-center justify-center p-2">
          <img
            src={property.images[activeIndex]}
            alt={`${property.title} - photo ${activeIndex + 1}`}
            className="max-h-full max-w-full object-contain rounded-2xl shadow-2xl transition-all duration-300"
          />
        </div>

        {/* Next Arrow */}
        <button
          onClick={handleNext}
          className="absolute right-2 md:right-6 z-20 p-3 bg-black/50 hover:bg-black/80 backdrop-blur-md rounded-full text-white transition-all transform hover:scale-110"
          aria-label="Photo suivante"
        >
          <ChevronRight className="w-7 h-7" />
        </button>
      </div>

      {/* Bottom Thumbnail Strip & Booking Action */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 z-10 pt-2 border-t border-white/10">
        {/* Thumbnails */}
        <div className="flex space-x-3 overflow-x-auto max-w-xl py-2 px-1 scrollbar-none">
          {property.images.map((imgUrl, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`relative flex-shrink-0 w-16 h-16 rounded-xl overflow-hidden border-2 transition-all ${
                activeIndex === idx ? 'border-sand scale-105 opacity-100' : 'border-transparent opacity-50 hover:opacity-80'
              }`}
            >
              <img src={imgUrl} alt="Thumbnail" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>

        {/* Quick Reserve Pinned Button */}
        <div className="flex items-center space-x-4 w-full md:w-auto">
          <div className="hidden sm:block text-right">
            <div className="text-xl font-bold text-white">{property.priceDH} DH <span className="text-xs text-slate-400 font-normal">/ nuit</span></div>
          </div>
          <button
            onClick={() => {
              onClose();
              onOpenBooking(property);
            }}
            className="w-full md:w-auto bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-full px-6 py-3.5 flex items-center justify-center space-x-2 shadow-lg transition-all transform hover:scale-105"
          >
            <MessageCircle className="w-5 h-5 fill-current" />
            <span>Réserver cette propriété</span>
          </button>
        </div>
      </div>
    </div>
  );
};
