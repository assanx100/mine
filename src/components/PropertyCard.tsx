import React from 'react';
import { MapPin, Bed, Bath, Waves, Wifi, Wind, Camera, MessageCircle } from 'lucide-react';
import type { Property } from '../types';

interface PropertyCardProps {
  property: Property;
  onOpenGallery: (property: Property) => void;
  onOpenBookingModal: (property: Property) => void;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({
  property,
  onOpenGallery,
  onOpenBookingModal,
}) => {
  return (
    <div className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col group">
      {/* Banner / Image Container */}
      <div className="relative h-64 overflow-hidden cursor-pointer" onClick={() => onOpenGallery(property)}>
        <img
          src={property.images[0]}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

        {/* Badges top left */}
        <div className="absolute top-4 left-4 flex flex-wrap gap-2">
          <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-white shadow-md ${
            property.type === 'villa' ? 'bg-ocean' : 'bg-amber-600'
          }`}>
            {property.type === 'villa' ? 'Villa de Luxe' : 'Appartement'}
          </span>
          {property.badge && (
            <span className="bg-sand text-black px-3 py-1 rounded-full text-xs font-bold shadow-md">
              {property.badge}
            </span>
          )}
        </div>

        {/* Location tag bottom left */}
        <div className="absolute bottom-4 left-4 text-white flex items-center space-x-1.5 bg-black/40 backdrop-blur-md px-3 py-1 rounded-full text-xs">
          <MapPin className="w-3.5 h-3.5 text-sand" />
          <span>{property.location}</span>
        </div>

        {/* Gallery button top right */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onOpenGallery(property);
          }}
          className="absolute top-4 right-4 bg-white/20 hover:bg-white/40 text-white backdrop-blur-md p-2 rounded-full transition-all duration-200"
          title="Voir la galerie"
        >
          <Camera className="w-4 h-4" />
        </button>
      </div>

      {/* Content */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <h3 className="text-xl font-bold text-dark font-sans group-hover:text-ocean transition-colors line-clamp-1">
            {property.title}
          </h3>
          <p className="text-slate-500 text-xs mt-1.5 line-clamp-2 leading-relaxed">
            {property.description}
          </p>
        </div>

        {/* Features / Amenities */}
        <div className="py-3 border-y border-slate-100 grid grid-cols-4 gap-2 text-slate-600 text-xs font-medium">
          <div className="flex flex-col items-center justify-center p-1 bg-slate-50 rounded-xl">
            <Bed className="w-4 h-4 text-ocean mb-1" />
            <span>{property.bedrooms} Ch.</span>
          </div>
          <div className="flex flex-col items-center justify-center p-1 bg-slate-50 rounded-xl">
            <Bath className="w-4 h-4 text-ocean mb-1" />
            <span>{property.bathrooms} SDB</span>
          </div>
          {property.hasPool && (
            <div className="flex flex-col items-center justify-center p-1 bg-slate-50 rounded-xl">
              <Waves className="w-4 h-4 text-ocean mb-1" />
              <span>Piscine</span>
            </div>
          )}
          {property.hasWifi && (
            <div className="flex flex-col items-center justify-center p-1 bg-slate-50 rounded-xl">
              <Wifi className="w-4 h-4 text-ocean mb-1" />
              <span>WiFi</span>
            </div>
          )}
          {property.hasAC && (
            <div className="flex flex-col items-center justify-center p-1 bg-slate-50 rounded-xl">
              <Wind className="w-4 h-4 text-ocean mb-1" />
              <span>Clim</span>
            </div>
          )}
        </div>

        {/* Price & Action Buttons */}
        <div className="pt-2 space-y-3">
          <div className="flex items-baseline justify-between">
            <div>
              <span className="text-2xl font-extrabold text-dark">{property.priceDH} DH</span>
              <span className="text-xs text-slate-400 font-medium ml-1">/ nuit (~{property.priceEUR} €)</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              onClick={() => onOpenGallery(property)}
              className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold py-2.5 px-3 rounded-xl text-xs flex items-center justify-center space-x-1.5 transition-all"
            >
              <Camera className="w-3.5 h-3.5" />
              <span>Voir Photos</span>
            </button>
            
            <button
              onClick={() => onOpenBookingModal(property)}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2.5 px-3 rounded-xl text-xs flex items-center justify-center space-x-1.5 transition-all shadow-sm"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-current" />
              <span>Réserver WhatsApp</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
