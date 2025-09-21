
import { Page } from './constants';

export interface NavItem {
    id: Page;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
}

export interface Message {
    sender: 'user' | 'ai';
    text: string;
    timestamp: string;
}

export interface Crop {
    name: string;
    image: string;
    description: string;
    suitability: string;
}

export interface MarketPrice {
    crop: string;
    price: string;
    location: string;
    trend: 'up' | 'down' | 'stable';
}

export interface Scheme {
    name:string;
    description:string;
    eligibility:string;
    link:string;
}

export interface WeatherData {
    day: string;
    temp: number;
    condition: 'Sunny' | 'Cloudy' | 'Rainy' | 'Stormy';
    humidity: number;
    wind: number;
}
