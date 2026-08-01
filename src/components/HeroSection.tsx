import React, { useState } from 'react';
import { Search, Calendar, Users, Home } from 'lucide-react';
import type { SearchFilter } from '../types';

interface HeroSectionProps {
  onSearch: (filter: SearchFilter) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onSearch }) => {
  const today = new Date().toISOString().split('T')[0];
  const tomorrow = new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0];

  const [type, setType] = useState<'all' | 'villa' | 'apartment'>('all');
  const [checkIn, setCheckIn] = useState(today);
  const [checkOut, setCheckOut] = useState(tomorrow);
  const [guests, setGuests] = useState(2);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({
      type,
      checkIn,
      checkOut,
      guests
    });

    const el = document.getElementById('properties');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex flex-col justify-between pt-28 pb-12 px-4 md:px-12 bg-dark overflow-hidden">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=2000&q=85"
          alt="Agadir Luxury Villa"
          className="w-full h-full object-cover object-center scale-105 transform animate-pulse duration-10000"
          style={{ animationDuration: '20s' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-black/40 to-black/50" />
      </div>

      {/* Main Content Center */}
      <div className="relative z-10 my-auto max-w-5xl mx-auto text-center px-4 pt-12 pb-8">
        <div className="inline-flex items-center space-x-2 bg-sand/20 backdrop-blur-md border border-sand/40 text-sand px-4 py-1.5 rounded-full text-sm font-medium mb-6 animate-fade-in">
          <span>✨ Séjours d'Exception au Maroc</span>
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-7xl text-white font-bold tracking-tight leading-tight mb-6">
          Découvrez le luxe & le confort à{' '}
          <span className="font-serif italic font-normal text-sand drop-shadow-md">
            Agadir
          </span>
        </h1>

        <p className="text-lg md:text-2xl text-slate-200 font-normal max-w-3xl mx-auto leading-relaxed drop-shadow-sm mb-8">
          Louez les meilleures villas avec piscine et appartements haut de gamme pour vos vacances inoubliables.
        </p>

        {/* Floating Quick Feature Badges */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-8 text-white/90 text-sm font-medium">
          <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/10">
            <span className="text-sand">✦</span> <span>Piscines Privées</span>
          </div>
          <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/10">
            <span className="text-sand">✦</span> <span>Service Conciergerie 24/7</span>
          </div>
          <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/10">
            <span className="text-sand">✦</span> <span>Vue Mer & Taghazout</span>
          </div>
        </div>
      </div>

      {/* Quick Search Bar (Glassmorphism Card) */}
      <div className="relative z-20 max-w-5xl mx-auto w-full">
        <form 
          onSubmit={handleSearchSubmit}
          className="bg-dark/80 backdrop-blur-xl border border-white/20 p-4 md:p-6 rounded-3xl shadow-2xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end"
        >
          {/* Type Filter */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-sand flex items-center space-x-1.5">
              <Home className="w-4 h-4" />
              <span>Type de bien</span>
            </label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as any)}
              className="w-full bg-white/10 text-white border border-white/15 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sand transition-all text-sm"
            >
              <option value="all" className="bg-dark text-white">Tous les biens</option>
              <option value="villa" className="bg-dark text-white">Villas de Luxe</option>
              <option value="apartment" className="bg-dark text-white">Appartements Modernes</option>
            </select>
          </div>

          {/* Check-In / Check-Out Dates */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-sand flex items-center space-x-1.5">
              <Calendar className="w-4 h-4" />
              <span>Dates de Séjour</span>
            </label>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="date"
                value={checkIn}
                min={today}
                onChange={(e) => setCheckIn(e.target.value)}
                className="w-full bg-white/10 text-white border border-white/15 rounded-xl px-3 py-3 text-xs focus:outline-none focus:ring-2 focus:ring-sand transition-all"
              />
              <input
                type="date"
                value={checkOut}
                min={checkIn}
                onChange={(e) => setCheckOut(e.target.value)}
                className="w-full bg-white/10 text-white border border-white/15 rounded-xl px-3 py-3 text-xs focus:outline-none focus:ring-2 focus:ring-sand transition-all"
              />
            </div>
          </div>

          {/* Number of Guests */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-sand flex items-center space-x-1.5">
              <Users className="w-4 h-4" />
              <span>Voyageurs</span>
            </label>
            <select
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
              className="w-full bg-white/10 text-white border border-white/15 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sand transition-all text-sm"
            >
              <option value={1} className="bg-dark text-white">1 Personne</option>
              <option value={2} className="bg-dark text-white">2 Personnes</option>
              <option value={4} className="bg-dark text-white">3-4 Personnes</option>
              <option value={6} className="bg-dark text-white">5-6 Personnes</option>
              <option value={8} className="bg-dark text-white">7+ Personnes</option>
            </select>
          </div>

          {/* Search Button */}
          <button
            type="submit"
            className="w-full bg-ocean hover:bg-[#0b3d68] border border-sand/30 text-white font-semibold rounded-xl py-3.5 px-6 flex items-center justify-center space-x-2 transition-all duration-300 transform hover:scale-[1.02] shadow-lg cursor-pointer"
          >
            <Search className="w-5 h-5 text-sand" />
            <span className="text-base">Rechercher</span>
          </button>
        </form>
      </div>
    </section>
  );
};
