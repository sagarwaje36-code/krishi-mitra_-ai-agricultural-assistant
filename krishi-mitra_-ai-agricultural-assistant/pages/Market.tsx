
import React from 'react';
import type { MarketPrice } from '../types';
import { Card } from '../components/Card';
import { ShoppingCartIcon } from '../components/Icons';

const marketPrices: MarketPrice[] = [
    { crop: 'Wheat', price: '₹2,275 / Quintal', location: 'Punjab Mandi', trend: 'up' },
    { crop: 'Paddy (Basmati)', price: '₹3,800 / Quintal', location: 'Haryana Mandi', trend: 'stable' },
    { crop: 'Soybean', price: '₹4,650 / Quintal', location: 'Madhya Pradesh Mandi', trend: 'down' },
    { crop: 'Cotton', price: '₹7,100 / Quintal', location: 'Gujarat Mandi', trend: 'up' },
    { crop: 'Sugarcane', price: '₹340 / Quintal', location: 'Uttar Pradesh Mill', trend: 'stable' },
    { crop: 'Maize', price: '₹2,150 / Quintal', location: 'Karnataka Mandi', trend: 'down' },
    { crop: 'Tur Dal', price: '₹12,500 / Quintal', location: 'Maharashtra Mandi', trend: 'up'},
    { crop: 'Onion', price: '₹2,500 / Quintal', location: 'Nashik Mandi', trend: 'stable'}
];

const TrendArrow: React.FC<{ trend: 'up' | 'down' | 'stable' }> = ({ trend }) => {
    if (trend === 'up') return <span className="text-green-500">▲</span>;
    if (trend === 'down') return <span className="text-red-500">▼</span>;
    return <span className="text-gray-500">▬</span>;
};

const Market: React.FC = () => {
    return (
        <div className="space-y-6">
            <div className="text-brand-brown-dark">
                <h1 className="text-2xl md:text-3xl font-bold">Market Watch</h1>
                <p>Latest prices from major agricultural markets (mandis) across India.</p>
            </div>
            <Card>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-brand-green-light">
                            <tr>
                                <th className="p-4 text-sm font-semibold text-brand-brown-dark">Crop</th>
                                <th className="p-4 text-sm font-semibold text-brand-brown-dark">Price</th>
                                <th className="p-4 text-sm font-semibold text-brand-brown-dark">Location</th>
                                <th className="p-4 text-sm font-semibold text-brand-brown-dark text-center">Trend</th>
                            </tr>
                        </thead>
                        <tbody>
                            {marketPrices.map((item, index) => (
                                <tr key={index} className="border-b last:border-b-0">
                                    <td className="p-4 font-medium text-brand-brown-dark">{item.crop}</td>
                                    <td className="p-4 text-brand-brown-dark font-semibold">{item.price}</td>
                                    <td className="p-4 text-brand-gray-dark">{item.location}</td>
                                    <td className="p-4 text-center">
                                        <TrendArrow trend={item.trend} />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
};

export default Market;
