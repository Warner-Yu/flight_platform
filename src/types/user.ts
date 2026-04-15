/**
 * 用户类型定义
 */

export interface User {
  id: string;
  email: string;
  phone?: string;
  name: string;
  avatar?: string;
  preferences: UserPreferences;
}

export interface UserPreferences {
  preferredAirlines: string[];
  priceAlerts: boolean;
  notificationMethod: 'email' | 'sms' | 'push';
  language: 'zh-CN' | 'en-US';
  currency: 'CNY' | 'USD' | 'EUR';
}

export interface Favorite {
  id: string;
  userId: string;
  flightId: string;
  createdAt: string;
  note?: string;
}

export interface PriceAlert {
  id: string;
  userId: string;
  route: {
    departureCity: string;
    arrivalCity: string;
  };
  targetPrice: number;
  currentPrice: number;
  departureDate?: string;
  isActive: boolean;
  createdAt: string;
}

export interface SearchHistory {
  id: string;
  userId: string;
  searchParams: {
    departureCity?: string;
    arrivalCity?: string;
    departureDate?: string;
  };
  timestamp: string;
}