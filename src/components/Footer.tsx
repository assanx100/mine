import React from 'react';
import { MessageCircle, Phone, Mail, MapPin, Globe, Share2, Shield } from 'lucide-react';

interface FooterProps {
  onFilterChange?: (filter: 'all' | 'villa' | 'apartment') => void;
  onOpenAdmin?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onFilterChange, onOpenAdmin }) => {
  const handleNavClick = (filter?: 'all' | 'villa' | 'apartment', sectionId?: string) => {
    if (filter && onFilterChange) {
      onFilterChange(filter);
    }
    if (sectionId) {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent("Bonjour dariagadir, je souhaite vous contacter pour des informations.");
    window.open(`https://wa.me/212600000000?text=${text}`, '_blank');
  };

  return (
    <footer className="bg-dark text-white pt-16 pb-8 px-4 md:px-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
        
        {/* Brand Column */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <span className="font-serif font-bold text-3xl text-white">
              dariagadir<span className="text-sand">.</span>
            </span>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed">
            Votre plateforme de référence pour la location de villas avec piscine et d’appartements d’exception à Agadir et Taghazout.
          </p>
          
          <div className="flex items-center space-x-3 pt-2">
            <a href="#" className="p-2.5 bg-white/5 hover:bg-sand hover:text-black rounded-full transition-all text-slate-300" title="Instagram">
              <Globe className="w-5 h-5" />
            </a>
            <a href="#" className="p-2.5 bg-white/5 hover:bg-sand hover:text-black rounded-full transition-all text-slate-300" title="Facebook">
              <Share2 className="w-5 h-5" />
            </a>
            <button onClick={handleWhatsApp} className="p-2.5 bg-white/5 hover:bg-emerald-600 hover:text-white rounded-full transition-all text-slate-300" title="WhatsApp">
              <MessageCircle className="w-5 h-5 fill-current" />
            </button>
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-4">
          <h4 className="text-sand font-bold text-sm uppercase tracking-wider">Hébergements</h4>
          <ul className="space-y-2.5 text-sm text-slate-300">
            <li>
              <button onClick={() => handleNavClick('all', 'properties')} className="hover:text-sand transition-colors">
                Tous les Biens
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick('villa', 'properties')} className="hover:text-sand transition-colors">
                Villas de Luxe à Taghazout
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick('villa', 'properties')} className="hover:text-sand transition-colors">
                Villas avec Piscine Sonaba
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick('apartment', 'properties')} className="hover:text-sand transition-colors">
                Appartements Marina Agadir
              </button>
            </li>
          </ul>
        </div>

        {/* Information */}
        <div className="space-y-4">
          <h4 className="text-sand font-bold text-sm uppercase tracking-wider">A propos</h4>
          <ul className="space-y-2.5 text-sm text-slate-300">
            <li>
              <button onClick={() => handleNavClick(undefined, 'why-us')} className="hover:text-sand transition-colors">
                Pourquoi Dariagadir ?
              </button>
            </li>
            <li><a href="#" className="hover:text-sand transition-colors">Service Conciergerie</a></li>
            <li><a href="#" className="hover:text-sand transition-colors">Conditions de Réservation</a></li>
            {onOpenAdmin && (
              <li>
                <button onClick={onOpenAdmin} className="text-sand font-semibold hover:underline inline-flex items-center space-x-1 mt-1">
                  <Shield className="w-3.5 h-3.5" />
                  <span>Espace Administration</span>
                </button>
              </li>
            )}
          </ul>
        </div>

        {/* Contact direct */}
        <div className="space-y-4">
          <h4 className="text-sand font-bold text-sm uppercase tracking-wider">Contact Direct</h4>
          <div className="space-y-3 text-sm text-slate-300">
            <div className="flex items-center space-x-3">
              <MapPin className="w-4 h-4 text-sand flex-shrink-0" />
              <span>Marina & Taghazout Bay, Agadir</span>
            </div>
            <div className="flex items-center space-x-3">
              <Phone className="w-4 h-4 text-sand flex-shrink-0" />
              <span>+212 6 00 00 00 00</span>
            </div>
            <div className="flex items-center space-x-3">
              <Mail className="w-4 h-4 text-sand flex-shrink-0" />
              <span>contact@dariagadir.com</span>
            </div>
          </div>

          <button
            onClick={handleWhatsApp}
            className="w-full mt-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-4 rounded-xl flex items-center justify-center space-x-2 transition-all shadow-md"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            <span>Discuter sur WhatsApp</span>
          </button>
        </div>

      </div>

      {/* Copyright */}
      <div className="max-w-7xl mx-auto pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 gap-4">
        <p>© {new Date().getFullYear()} dariagadir. Tous droits réservés. Agadir, Maroc.</p>
        <p className="flex items-center space-x-4">
          <span>Design & Luxury Living in Agadir</span>
        </p>
      </div>
    </footer>
  );
};
