export type PropertyType = 'villa' | 'apartment';

export interface Property {
  id: string;
  title: string;
  type: PropertyType;
  location: string;
  priceDH: number;
  priceEUR: number;
  bedrooms: number;
  bathrooms: number;
  maxGuests: number;
  hasPool: boolean;
  hasWifi: boolean;
  hasAC: boolean;
  hasParking?: boolean;
  hasSeaView?: boolean;
  images: string[];
  videoUrl?: string;
  description: string;
  badge?: string;
  featured?: boolean;
  createdAt?: string;
}

export interface BookingDetails {
  property: Property;
  checkIn: string;
  checkOut: string;
  guests: number;
  specialRequests?: string;
}

export interface SearchFilter {
  type: 'all' | 'villa' | 'apartment';
  checkIn: string;
  checkOut: string;
  guests: number;
}
