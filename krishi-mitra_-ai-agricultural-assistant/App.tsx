
import React, { useState, useCallback } from 'react';
import { Sidebar, MobileHeader } from './components/Layout';
import { navItems, Page } from './constants';
import Dashboard from './pages/Dashboard';
import CropLibrary from './pages/CropLibrary';
import Market from './pages/Market';
import Schemes from './pages/Schemes';
import Weather from './pages/Weather';
import Settings from './pages/Settings';
import { AppContext, UserSettings } from './contexts/AppContext';

const App: React.FC = () => {
    const [activePage, setActivePage] = useState<Page>(Page.Dashboard);
    const [isSidebarOpen, setSidebarOpen] = useState(false);
    const [userSettings, setUserSettings] = useState<UserSettings>({
        location: 'Maharashtra, India',
        crop: 'Sugarcane',
    });

    const renderPage = () => {
        switch (activePage) {
            case Page.Dashboard:
                return <Dashboard />;
            case Page.CropLibrary:
                return <CropLibrary />;
            case Page.Market:
                return <Market />;
            case Page.GovernmentSchemes:
                return <Schemes />;
            case Page.Weather:
                return <Weather />;
            case Page.Settings:
                return <Settings />;
            default:
                return <Dashboard />;
        }
    };

    const handlePageChange = useCallback((page: Page) => {
        setActivePage(page);
        setSidebarOpen(false);
    }, []);

    return (
        <AppContext.Provider value={{ userSettings, setUserSettings }}>
            <div className="flex h-screen bg-brand-gray-light font-sans">
                <Sidebar 
                    navItems={navItems} 
                    activePage={activePage} 
                    setActivePage={handlePageChange} 
                    isOpen={isSidebarOpen}
                    setIsOpen={setSidebarOpen}
                />
                <div className="flex-1 flex flex-col overflow-hidden">
                    <MobileHeader 
                        navItems={navItems} 
                        activePage={activePage} 
                        setSidebarOpen={setSidebarOpen}
                    />
                    <main className="flex-1 overflow-x-hidden overflow-y-auto bg-brand-gray-light p-4 sm:p-6 lg:p-8">
                        {renderPage()}
                    </main>
                </div>
            </div>
        </AppContext.Provider>
    );
};

export default App;
