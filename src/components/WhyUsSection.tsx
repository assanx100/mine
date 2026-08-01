import React from 'react';
import { MapPin, KeyRound, ShieldCheck, Waves } from 'lucide-react';

export const WhyUsSection: React.FC = () => {
  const features = [
    {
      icon: <MapPin className="w-8 h-8 text-sand" />,
      title: 'Emplacements Premium',
      description: 'Les meilleurs quartiers d’Agadir et Taghazout : Marina, Taghazout Bay, Sonaba et Charaf.',
    },
    {
      icon: <KeyRound className="w-8 h-8 text-sand" />,
      title: 'Service Clé en Main',
      description: 'Accueil personnalisé sur place, ménage professionnel régulier et assistance disponible 24h/7j.',
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-sand" />,
      title: 'Paiement Sécurisé',
      description: 'Réservez en toute confiance directement auprès des propriétaires, sans frais d’agence cachés.',
    },
    {
      icon: <Waves className="w-8 h-8 text-sand" />,
      title: 'Piscines & Vue sur Mer',
      description: 'Des prestations haut de gamme sélectionnées avec soin pour garantir des vacances mémorables.',
    },
  ];

  return (
    <section id="why-us" className="py-20 px-4 md:px-12 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-sand font-semibold text-xs uppercase tracking-widest bg-sand/10 px-4 py-1.5 rounded-full border border-sand/20">
            L'Expérience Dariagadir
          </span>
          <h2 className="text-3xl md:text-5xl font-bold font-serif text-dark leading-tight">
            Pourquoi choisir <span className="italic font-normal text-ocean">dariagadir</span> ?
          </h2>
          <p className="text-slate-600 text-base md:text-lg">
            Nous sélectionnons rigoureusement des hébergements de prestige à Agadir pour vous offrir une expérience d’exception.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="bg-cream/60 hover:bg-cream border border-slate-100 p-8 rounded-3xl transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col items-center text-center group"
            >
              <div className="p-4 bg-ocean rounded-2xl mb-6 shadow-md group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-dark font-sans mb-3">
                {feature.title}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
