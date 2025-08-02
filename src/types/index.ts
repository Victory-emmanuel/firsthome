export interface Property {
  id: string;
  title: string;
  price: number;
  location: string;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  images: string[];
  description: string;
  features: string[];
  type: 'house' | 'condo' | 'townhouse';
  status: 'available' | 'pending' | 'sold';
  yearBuilt: number;
  lotSize?: string;
  garage?: number;
  agent: {
    name: string;
    phone: string;
    email: string;
    image?: string;
  };
}

export interface Agent {
  id: string;
  name: string;
  title: string;
  phone: string;
  email: string;
  image?: string;
  bio: string;
  specialties: string[];
  experience: number;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  features: string[];
  icon: string;
}