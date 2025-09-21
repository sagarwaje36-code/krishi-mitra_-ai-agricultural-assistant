
import type { NavItem } from './types';
import { HomeIcon, BookOpenIcon, ShoppingCartIcon, BanknotesIcon, CloudIcon, Cog6ToothIcon } from './components/Icons';

export enum Page {
    Dashboard = 'Dashboard',
    CropLibrary = 'Crop Library',
    Market = 'Market Watch',
    GovernmentSchemes = 'Govt. Schemes',
    Weather = 'Weather Forecast',
    Settings = 'Settings',
}

export const navItems: NavItem[] = [
    { id: Page.Dashboard, label: 'Dashboard', icon: HomeIcon },
    { id: Page.CropLibrary, label: 'Crop Library', icon: BookOpenIcon },
    { id: Page.Market, label: 'Market Watch', icon: ShoppingCartIcon },
    { id: Page.GovernmentSchemes, label: 'Govt. Schemes', icon: BanknotesIcon },
    { id: Page.Weather, label: 'Weather', icon: CloudIcon },
    { id: Page.Settings, label: 'Settings', icon: Cog6ToothIcon },
];
