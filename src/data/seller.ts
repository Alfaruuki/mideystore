import { Seller, ShippingInfo } from '@/types/product';

export const seller: Seller = {
  id: 'seller-1',
  name: 'Midey Foods',
  logo: '/image.png',
  verified: true,
  rating: 4.8,
  location: 'Rotterdam, Netherlands',
  totalOrders: 3427,
  tier: 'Gold',
  joinedDate: 'January 2024',
};

export const shippingInfo: ShippingInfo = {
  method: 'Standard Delivery',
  cost: 6.00,
  estimatedDays: [2, 5],
  regions: ['Netherlands', 'Belgium', 'Germany', 'Luxembourg'],
};

export const buyerProtection = [
  {
    title: 'Secure Payments',
    description: 'Your payment information is encrypted and secure. We use industry-standard SSL encryption.',
    icon: '🔒',
  },
  {
    title: 'Quality Verification',
    description: 'Every product is verified for quality and authenticity before being shipped to you.',
    icon: '✅',
  },
  {
    title: 'Escrow Protection',
    description: 'Your payment is held securely until you confirm receipt and satisfaction with your order.',
    icon: '🛡️',
  },
];