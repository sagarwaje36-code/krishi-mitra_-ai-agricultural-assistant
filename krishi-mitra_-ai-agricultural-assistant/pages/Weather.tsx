
import React from 'react';
import { useAppContext } from '../contexts/AppContext';
import { Card } from '../components/Card';
import type { WeatherData } from '../types';
import { SunIcon, CloudIcon } from '../components/Icons';

// Mock weather data
const weatherForecast: WeatherData[] = [
    { day: 'Today', temp: 34, condition: 'Sunny', humidity: 65, wind: 12 },
    { day: 'Tomorrow', temp: 35, condition: 'Sunny', humidity: 68, wind: 15 },
    { day: 'Wed', temp: 33, condition: 'Cloudy', humidity: 75, wind: 18 },
    { day: 'Thu', temp: 30, condition: 'Rainy', humidity: 85, wind: 22 },
    { day: 'Fri', temp: 32, condition: 'Cloudy', humidity: 80, wind: 17 },
];

const WeatherIcon: React.FC<{ condition: WeatherData['condition'], className?: string }> = ({ condition, className }) => {
    switch(condition) {
        case 'Sunny': return <SunIcon className={`text-yellow-500 ${className}`} />;
        case 'Cloudy': return <CloudIcon className={`text-gray-500 ${className}`} />;
        case 'Rainy': return <CloudIcon className={`text-blue-500 ${className}`} />; // simple representation
        case 'Stormy': return <CloudIcon className={`text-gray-800 ${className}`} />; // simple representation
        default: return <CloudIcon className={className} />;
    }
}

const Weather: React.FC = () => {
    const { userSettings } = useAppContext();

    return (
        <div className="space-y-6">
            <div className="text-brand-brown-dark">
                <h1 className="text-2xl md:text-3xl font-bold">Weather Forecast</h1>
                <p>5-day forecast for <span className="font-semibold">{userSettings.location}</span>.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                {weatherForecast.map((day, index) => (
                    <Card key={index} className={`text-center ${index === 0 ? 'bg-brand-green text-white' : ''}`}>
                         <h3 className={`font-bold text-lg ${index === 0 ? 'text-white' : 'text-brand-brown-dark'}`}>{day.day}</h3>
                         <div className="my-2 flex justify-center">
                            <WeatherIcon condition={day.condition} className="w-16 h-16"/>
                         </div>
                         <p className={`text-2xl font-bold ${index === 0 ? 'text-white' : 'text-brand-brown-dark'}`}>{day.temp}°C</p>
                         <p className={`text-sm ${index === 0 ? 'text-gray-200' : 'text-brand-gray-dark'}`}>{day.condition}</p>
                         <div className={`mt-4 text-xs space-y-1 ${index === 0 ? 'text-gray-200' : 'text-brand-gray-dark'}`}>
                             <p>Humidity: {day.humidity}%</p>
                             <p>Wind: {day.wind} km/h</p>
                         </div>
                    </Card>
                ))}
            </div>

            <Card>
                <h3 className="font-bold text-brand-brown-dark mb-2">Farming Advisory</h3>
                <p className="text-brand-gray-dark text-sm">
                    With chances of rain on Thursday, it is advised to postpone irrigation for the next 2-3 days. Ensure proper drainage in fields to avoid waterlogging. High humidity may increase the risk of fungal diseases; monitor crops closely.
                </p>
            </Card>
        </div>
    );
};

export default Weather;
