export interface ServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  iconName: string;
  imageUrl: string;
  startingPrice: number;
  estimatedHours: string;
  popular?: boolean;
  features: string[];
  checklist: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'all' | 'before-after' | 'living' | 'bedroom' | 'kitchen' | 'team';
  beforeImage?: string;
  afterImage: string;
  location: string;
  description: string;
}

export interface CustomerReview {
  id: string;
  name: string;
  location: string;
  avatar: string;
  rating: number;
  date: string;
  reviewText: string;
  serviceUsed: string;
  verified: boolean;
  ownerResponse?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: 'general' | 'services' | 'pricing' | 'trust';
}

export interface AddOnOption {
  id: string;
  name: string;
  price: number;
  iconName: string;
  description: string;
}

export interface BookingDetails {
  serviceId: string;
  homeType: 'apartment' | 'house' | 'office';
  bedrooms: number;
  bathrooms: number;
  sqFtRange: string;
  frequency: 'one-time' | 'weekly' | 'bi-weekly' | 'monthly';
  selectedAddOns: string[];
  preferredDate: string;
  preferredTime: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  zipCode: string;
  instructions: string;
  totalPrice: number;
}
