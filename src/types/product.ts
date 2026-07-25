export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  image: string;
  images?: string[];
  category: 'grains' | 'spices' | 'proteins' | 'beverages' | 'snacks' | 'other' | 'cooking-oils';
  inStock: boolean;
  stockLevel?: 'low' | 'medium' | 'high';
  quantity?: number;
  rating?: number;
  reviews?: number;
  unit?: string;
  moq?: number;
  features?: string[];
  ingredients?: string;
  storage?: string;
  origin?: string;
  sku?: string;
  brand?: string;
  weight?: string;
  badges?: ('New' | 'Best Seller' | 'Organic' | 'Verified' | 'Discount')[];
  localePrice?: string;
}

export interface CartItem extends Product {
  cartQuantity: number;
}

export interface Review {
  id: string;
  productId: string;
  customerName: string;
  customerAvatar?: string;
  rating: number;
  date: string;
  title: string;
  text: string;
  images?: string[];
  verifiedPurchase: boolean;
  helpful: number;
}

export interface Seller {
  id: string;
  name: string;
  logo: string;
  verified: boolean;
  rating: number;
  location: string;
  totalOrders: number;
  tier: 'Bronze' | 'Silver' | 'Gold' | 'Platinum';
  joinedDate: string;
}

export interface ShippingInfo {
  method: string;
  cost: number;
  estimatedDays: [number, number];
  regions: string[];
}