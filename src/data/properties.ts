import type { Property } from '../types';

export const PROPERTIES: Property[] = [
  {
    id: 'villa-taghazout-bay',
    title: 'Villa Ocean Breeze & Infinity Pool',
    type: 'villa',
    location: 'Taghazout Bay',
    priceDH: 2500,
    priceEUR: 250,
    bedrooms: 4,
    bathrooms: 4,
    maxGuests: 8,
    hasPool: true,
    hasWifi: true,
    hasAC: true,
    badge: 'Coup de Cœur',
    featured: true,
    images: [
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Une somptueuse villa pieds dans l’eau située à Taghazout Bay, dotée d’une piscine à débordement chauffée avec vue panoramique sur l’océan Atlantique.'
  },
  {
    id: 'villa-royal-sonaba',
    title: 'Palais Palm Beach Sonaba',
    type: 'villa',
    location: 'Sonaba, Agadir',
    priceDH: 3200,
    priceEUR: 320,
    bedrooms: 5,
    bathrooms: 5,
    maxGuests: 10,
    hasPool: true,
    hasWifi: true,
    hasAC: true,
    badge: 'Exclusivité Luxe',
    featured: true,
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Propriété prestigieuse au style arabo-andalous contemporain, située dans le quartier résidentiel haut de gamme de Sonaba. Jardin luxuriant et piscine privative.'
  },
  {
    id: 'appartement-marina-sea-view',
    title: 'Appartement Luxury Marina Waterfront',
    type: 'apartment',
    location: 'Marina Agadir',
    priceDH: 1400,
    priceEUR: 140,
    bedrooms: 2,
    bathrooms: 2,
    maxGuests: 4,
    hasPool: true,
    hasWifi: true,
    hasAC: true,
    badge: 'Vue Marina',
    featured: true,
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Superbe appartement contemporain sur le port de plaisance de la Marina d’Agadir. Accès direct à la plage, aux restaurants et piscine de la résidence.'
  },
  {
    id: 'penthouse-taghazout-sky',
    title: 'Penthouse Modern Sunset Sky',
    type: 'apartment',
    location: 'Taghazout Village',
    priceDH: 1800,
    priceEUR: 180,
    bedrooms: 3,
    bathrooms: 2,
    maxGuests: 6,
    hasPool: true,
    hasWifi: true,
    hasAC: true,
    badge: 'Rooftop Privé',
    featured: false,
    images: [
      'https://images.unsplash.com/photo-1567496898669-ee935f5f647a?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Penthouse moderne d’exception avec terrasse rooftop privée surplombant les célèbres spots de surf de Taghazout. Jacuzzi extérieur et barbecue.'
  },
  {
    id: 'villa-charaf-oasis',
    title: 'Villa Modern Garden & Spa Oasis',
    type: 'villa',
    location: 'Charaf, Agadir',
    priceDH: 2100,
    priceEUR: 210,
    bedrooms: 4,
    bathrooms: 3,
    maxGuests: 8,
    hasPool: true,
    hasWifi: true,
    hasAC: true,
    badge: 'Calme & Sérénité',
    featured: false,
    images: [
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1527030280862-64139fba04ca?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Haven de paix au cœur d’Agadir, cette villa offre de vastes espaces de vie ouverts, un jardin arboré de palmiers et une grande piscine turquoise.'
  },
  {
    id: 'suite-cite-dakhla',
    title: 'Appartement Design Elegance',
    type: 'apartment',
    location: 'Cité Dakhla, Agadir',
    priceDH: 950,
    priceEUR: 95,
    bedrooms: 2,
    bathrooms: 1,
    maxGuests: 4,
    hasPool: false,
    hasWifi: true,
    hasAC: true,
    badge: 'Meilleur Rapport Qualité/Prix',
    featured: false,
    images: [
      'https://images.unsplash.com/photo-1502005090638-e93892706fb6?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Appartement épuré et moderne dans un quartier dynamique proche de toutes commodités, idéal pour des séjours urbains et balnéaires à Agadir.'
  }
];
