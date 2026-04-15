import { DealInfo } from '../types/flight';
import { mockFlights } from './mockFlights';

const dealTypes: DealInfo['dealType'][] = [
  'member_day',
  'flash_sale',
  'coupon',
  'early_bird',
  'special_route',
];

const sources: DealInfo['source'][] = ['ctrip', 'fliggy', 'qunar', 'airline'];

const dealTypeLabels = {
  member_day: '会员日',
  flash_sale: '秒杀',
  coupon: '优惠券',
  early_bird: '早鸟票',
  special_route: '特价航线',
};

const generateRandomDeal = (index: number): DealInfo => {
  const flight = mockFlights[index % mockFlights.length];
  const discount = 0.2 + Math.random() * 0.3; // 20%-50%折扣
  const discountPercent = Math.round(discount * 100);
  
  return {
    id: `deal-${index}`,
    flight,
    dealType: dealTypes[Math.floor(Math.random() * dealTypes.length)],
    discount,
    discountPercent,
    source: sources[Math.floor(Math.random() * sources.length)],
    originalPrice: flight.basePrice,
    dealPrice: Math.floor(flight.basePrice * (1 - discount)),
    validUntil: new Date(Date.now() + Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
    rules: [
      {
        type: 'booking_days',
        description: `需提前${3 + Math.floor(Math.random() * 7)}天预订`,
        value: 3 + Math.floor(Math.random() * 7),
      },
      {
        type: Math.random() > 0.5 ? 'round_trip' : 'membership',
        description: Math.random() > 0.5 ? '往返票专享' : '会员专享',
      },
    ],
    tags: [
      dealTypeLabels[dealTypes[Math.floor(Math.random() * dealTypes.length)]],
      '热门',
      '限时',
    ].slice(0, 2 + Math.floor(Math.random() * 2)),
    createdAt: new Date(Date.now() - Math.random() * 3 * 24 * 60 * 60 * 1000).toISOString(),
    popularity: Math.floor(Math.random() * 1000),
  };
};

export const mockDeals: DealInfo[] = Array.from({ length: 30 }, (_, i) => generateRandomDeal(i));

export const getDealById = (id: string): DealInfo | undefined => {
  return mockDeals.find(d => d.id === id);
};

export const getDealsByRoute = (departureCity: string, arrivalCity: string): DealInfo[] => {
  return mockDeals.filter(
    d =>
      d.flight.departure.city === departureCity &&
      d.flight.arrival.city === arrivalCity
  );
};

export const getHotDeals = (limit: number = 10): DealInfo[] => {
  return mockDeals
    .sort((a, b) => b.popularity - a.popularity)
    .slice(0, limit);
};

export const getTodayDeals = (limit: number = 10): DealInfo[] => {
  const today = new Date();
  return mockDeals
    .filter(d => {
      const dealDate = new Date(d.createdAt);
      return (
        dealDate.getDate() === today.getDate() &&
        dealDate.getMonth() === today.getMonth() &&
        dealDate.getFullYear() === today.getFullYear()
      );
    })
    .slice(0, limit);
};