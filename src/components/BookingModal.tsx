import React, { useState, useMemo } from 'react';
import { X, Calendar, Users, MessageCircle, Info, Sparkles } from 'lucide-react';
import type { Property } from '../types';

interface BookingModalProps {
  property: Property | null;
  initialCheckIn?: string;
  initialCheckOut?: string;
  initialGuests?: number;
  onClose: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  property,
  initialCheckIn,
  initialCheckOut,
  initialGuests = 2,
  onClose,
}) => {
  const todayStr = new Date().toISOString().split('T')[0];
  const defaultCheckIn = initialCheckIn || todayStr;
  const defaultCheckOut = initialCheckOut || new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0];

  const [checkIn, setCheckIn] = useState(defaultCheckIn);
  const [checkOut, setCheckOut] = useState(defaultCheckOut);
  const [guests, setGuests] = useState(initialGuests);
  const [specialRequests, setSpecialRequests] = useState('');

  // Calculate nights count
  const nightsCount = useMemo(() => {
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diffTime = Math.max(0, end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 1;
  }, [checkIn, checkOut]);

  if (!property) return null;

  const totalPriceDH = nightsCount * property.priceDH;
  const totalPriceEUR = nightsCount * property.priceEUR;

  const handleWhatsAppBooking = (e: React.FormEvent) => {
    e.preventDefault();

    const text = `Bonjour dariagadir 👋,

Je souhaite réserver la propriété suivante :

🏠 *${property.title}* (${property.type.toUpperCase()})
📍 *Localisation* : ${property.location}
📅 *Arrivée* : ${checkIn}
📅 *Départ* : ${checkOut} (${nightsCount} nuit${nightsCount > 1 ? 's' : ''})
👥 *Voyageurs* : ${guests} personne${guests > 1 ? 's' : ''}
💰 *Prix total estimé* : ${totalPriceDH} DH (~${totalPriceEUR} €)
${specialRequests ? `📝 *Demandes particulières* : ${specialRequests}` : ''}

Merci de me confirmer la disponibilité et la démarche de réservation !`;

    const encodedText = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me/212600000000?text=${encodedText}`;
    
    window.open(whatsappUrl, '_blank');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fade-in">
      <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-100 flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="bg-gradient-to-r from-ocean to-[#083054] text-white p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-all"
          >
            <X className="w-5 h-5" />
          </button>
          
          <span className="inline-block bg-sand text-black text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
            Réservation WhatsApp
          </span>
          <h2 className="text-2xl font-bold font-sans line-clamp-1">{property.title}</h2>
          <p className="text-xs text-slate-200 mt-1">{property.location} • {property.type === 'villa' ? 'Villa de Luxe' : 'Appartement Moderne'}</p>
        </div>

        {/* Content Form */}
        <form onSubmit={handleWhatsAppBooking} className="p-6 overflow-y-auto space-y-5">
          {/* Dates Selector */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-dark uppercase tracking-wider mb-1.5 flex items-center space-x-1">
                <Calendar className="w-3.5 h-3.5 text-ocean" />
                <span>Date d'arrivée</span>
              </label>
              <input
                type="date"
                value={checkIn}
                min={todayStr}
                onChange={(e) => setCheckIn(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-dark focus:ring-2 focus:ring-ocean focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-dark uppercase tracking-wider mb-1.5 flex items-center space-x-1">
                <Calendar className="w-3.5 h-3.5 text-ocean" />
                <span>Date de départ</span>
              </label>
              <input
                type="date"
                value={checkOut}
                min={checkIn}
                onChange={(e) => setCheckOut(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-dark focus:ring-2 focus:ring-ocean focus:outline-none"
                required
              />
            </div>
          </div>

          {/* Number of Guests */}
          <div>
            <label className="block text-xs font-bold text-dark uppercase tracking-wider mb-1.5 flex items-center space-x-1">
              <Users className="w-3.5 h-3.5 text-ocean" />
              <span>Nombre de personnes</span>
            </label>
            <select
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-dark focus:ring-2 focus:ring-ocean focus:outline-none"
            >
              {[...Array(property.maxGuests)].map((_, i) => (
                <option key={i + 1} value={i + 1}>
                  {i + 1} Voyageur{i > 0 ? 's' : ''}
                </option>
              ))}
            </select>
          </div>

          {/* Special Requests */}
          <div>
            <label className="block text-xs font-bold text-dark uppercase tracking-wider mb-1.5 flex items-center space-x-1">
              <Sparkles className="w-3.5 h-3.5 text-ocean" />
              <span>Demandes particulières (Optionnel)</span>
            </label>
            <textarea
              rows={2}
              value={specialRequests}
              onChange={(e) => setSpecialRequests(e.target.value)}
              placeholder="Besoin d'un transfert aéroport, lit bébé, chef à domicile..."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-dark focus:ring-2 focus:ring-ocean focus:outline-none"
            />
          </div>

          {/* Real-time Price Calculation Summary */}
          <div className="bg-cream border border-sand/40 rounded-2xl p-4 space-y-2">
            <div className="flex justify-between text-xs text-slate-600">
              <span>Tarif par nuit</span>
              <span className="font-semibold text-dark">{property.priceDH} DH (~{property.priceEUR} €)</span>
            </div>
            <div className="flex justify-between text-xs text-slate-600">
              <span>Durée du séjour</span>
              <span className="font-semibold text-dark">{nightsCount} nuit{nightsCount > 1 ? 's' : ''}</span>
            </div>
            <div className="border-t border-sand/30 pt-2 flex justify-between items-baseline">
              <span className="text-sm font-bold text-dark">Prix Total Estimé</span>
              <div className="text-right">
                <span className="text-2xl font-extrabold text-ocean">{totalPriceDH} DH</span>
                <span className="text-xs text-slate-500 block">~{totalPriceEUR} €</span>
              </div>
            </div>
          </div>

          <div className="flex items-start space-x-2 text-[11px] text-slate-500">
            <Info className="w-4 h-4 text-ocean flex-shrink-0 mt-0.5" />
            <p>
              Aucun paiement immédiat n'est requis sur le site. Votre demande sera directement transmise au propriétaire via WhatsApp pour confirmation.
            </p>
          </div>

          {/* Action WhatsApp Button */}
          <button
            type="submit"
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 rounded-2xl flex items-center justify-center space-x-2.5 shadow-lg transition-all transform hover:scale-[1.01]"
          >
            <MessageCircle className="w-5 h-5 fill-current" />
            <span className="text-base">Envoyer la demande sur WhatsApp</span>
          </button>
        </form>
      </div>
    </div>
  );
};
