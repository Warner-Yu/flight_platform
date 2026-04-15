/**
 * 航班类型定义
 */

export interface Flight {
  id: string;
  flightNumber: string;
  airline: string;
  airlineCode: string;
  aircraftType: string;
  departure: {
    city: string;
    airport: string;
    terminal: string;
    time: string;
    date: string;
  };
  arrival: {
    city: string;
    airport: string;
    terminal: string;
    time: string;
    date: string;
  };
  duration: number; // 飞行时长（分钟）
  stops: number; // 经停次数
  price: number;
  basePrice: number; // 原价
  availableSeats: number;
}

export interface DealInfo {
  id: string;
  flight: Flight;
  dealType: 'member_day' | 'flash_sale' | 'coupon' | 'early_bird' | 'special_route';
  discount: number; // 折扣（0-1）
  discountPercent: number; // 折扣百分比（如20表示8折）
  source: 'ctrip' | 'fliggy' | 'qunar' | 'airline';
  originalPrice: number;
  dealPrice: number;
  validUntil: string; // 截止时间
  rules: DealRule[];
  tags: string[];
  createdAt: string;
  popularity: number; // 热度
}

export interface DealRule {
  type: 'booking_days' | 'round_trip' | 'specific_dates' | 'membership' | 'other';
  description: string;
  value?: string | number;
}

export interface PriceHistory {
  date: string;
  price: number;
  source: string;
}

export interface SearchFilters {
  departureCity?: string;
  arrivalCity?: string;
  departureDate?: string;
  priceRange?: [number, number];
  airlines?: string[];
  flightTypes?: ('morning' | 'afternoon' | 'evening' | 'night')[];
  dealTypes?: DealInfo['dealType'][];
  minDiscount?: number;
  maxDuration?: number;
  maxStops?: number;
}

export interface SortOption {
  field: 'price' | 'duration' | 'departure' | 'popularity' | 'discount';
  order: 'asc' | 'desc';
}