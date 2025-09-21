
import React, { useState } from 'react';
import { useAppContext } from '../contexts/AppContext';
import { Card } from '../components/Card';
import { Cog6ToothIcon } from '../components/Icons';

const Settings: React.FC = () => {
    const { userSettings, setUserSettings } = useAppContext();
    const [localSettings, setLocalSettings] = useState(userSettings);
    const [isSaved, setIsSaved] = useState(false);

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        setUserSettings(localSettings);
        setIsSaved(true);
        setTimeout(() => setIsSaved(false), 3000); // Hide message after 3 seconds
    };

    return (
        <div className="space-y-6">
            <div className="text-brand-brown-dark">
                <h1 className="text-2xl md:text-3xl font-bold">Settings</h1>
                <p>Customize the app based on your farm's location and crop.</p>
            </div>

            <Card title="Your Farm Details" icon={<Cog6ToothIcon className="w-6 h-6"/>}>
                <form onSubmit={handleSave} className="space-y-6 max-w-lg">
                    <div>
                        <label htmlFor="location" className="block text-sm font-medium text-brand-brown-dark">
                            Location (e.g., 'District, State')
                        </label>
                        <input
                            type="text"
                            id="location"
                            value={localSettings.location}
                            onChange={(e) => setLocalSettings({ ...localSettings, location: e.target.value })}
                            className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-green focus:border-brand-green"
                            placeholder="e.g., Nashik, Maharashtra"
                        />
                    </div>

                    <div>
                        <label htmlFor="crop" className="block text-sm font-medium text-brand-brown-dark">
                            Primary Crop
                        </label>
                        <input
                            type="text"
                            id="crop"
                            value={localSettings.crop}
                            onChange={(e) => setLocalSettings({ ...localSettings, crop: e.target.value })}
                            className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-green focus:border-brand-green"
                             placeholder="e.g., Cotton"
                        />
                    </div>

                    <div className="flex items-center gap-4">
                        <button
                            type="submit"
                            className="px-6 py-2 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-brand-green hover:bg-brand-green-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-green"
                        >
                            Save Settings
                        </button>
                        {isSaved && <p className="text-sm text-brand-green-dark">Settings saved successfully!</p>}
                    </div>
                </form>
            </Card>
        </div>
    );
};

export default Settings;
