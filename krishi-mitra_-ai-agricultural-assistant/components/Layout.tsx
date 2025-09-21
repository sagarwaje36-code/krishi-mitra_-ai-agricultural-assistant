
import React from 'react';
import type { NavItem } from '../types';
import { Page } from '../constants';
import { XMarkIcon, Bars3Icon } from './Icons';

interface SidebarProps {
    navItems: NavItem[];
    activePage: Page;
    setActivePage: (page: Page) => void;
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ navItems, activePage, setActivePage, isOpen, setIsOpen }) => {
    const navLinkClasses = (page: Page) => 
        `flex items-center px-4 py-3 text-lg rounded-lg transition-colors duration-200 ${
            activePage === page 
                ? 'bg-brand-green text-white shadow-md' 
                : 'text-brand-brown-dark hover:bg-brand-green-light hover:text-brand-brown-dark'
        }`;

    return (
        <>
            <aside className={`absolute inset-y-0 left-0 z-30 w-64 bg-white shadow-lg transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out md:relative md:translate-x-0 md:flex md:flex-col`}>
                <div className="flex items-center justify-between p-4 border-b border-brand-gray">
                     <h1 className="text-2xl font-bold text-brand-green-dark">Krishi Mitra</h1>
                     <button onClick={() => setIsOpen(false)} className="md:hidden text-brand-brown-dark">
                        <XMarkIcon className="h-6 w-6" />
                     </button>
                </div>
                <nav className="flex-1 p-4 space-y-2">
                    {navItems.map((item) => (
                        <a
                            key={item.id}
                            href="#"
                            onClick={(e) => {
                                e.preventDefault();
                                setActivePage(item.id);
                            }}
                            className={navLinkClasses(item.id)}
                        >
                            <item.icon className="h-6 w-6 mr-3" />
                            {item.label}
                        </a>
                    ))}
                </nav>
            </aside>
            {isOpen && <div className="fixed inset-0 bg-black opacity-50 z-20 md:hidden" onClick={() => setIsOpen(false)}></div>}
        </>
    );
};


interface MobileHeaderProps {
    navItems: NavItem[];
    activePage: Page;
    setSidebarOpen: (isOpen: boolean) => void;
}

export const MobileHeader: React.FC<MobileHeaderProps> = ({ navItems, activePage, setSidebarOpen }) => {
    const activeNavItem = navItems.find(item => item.id === activePage);

    return (
        <header className="md:hidden flex items-center justify-between p-4 bg-white shadow-md">
            <button onClick={() => setSidebarOpen(true)} className="text-brand-green-dark">
                <Bars3Icon className="h-6 w-6" />
            </button>
            <h2 className="text-xl font-bold text-brand-green-dark">{activeNavItem?.label}</h2>
            <div className="w-6"></div> {/* Spacer */}
        </header>
    );
};
