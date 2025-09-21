
import React from 'react';
import type { Crop } from '../types';
import { Card } from '../components/Card';
import { BookOpenIcon } from '../components/Icons';

const crops: Crop[] = [
    { name: 'Wheat (Gehu)', image: 'https://picsum.photos/seed/wheat/400/300', description: 'A primary winter cereal crop, vital for food security in India.', suitability: 'Cool, dry winters. Well-drained loamy soils.' },
    { name: 'Rice (Chawal)', image: 'https://picsum.photos/seed/rice/400/300', description: 'A staple food grain, grown in diverse agro-climatic regions during Kharif season.', suitability: 'Hot and humid climate. Clayey loam soils with good water retention.' },
    { name: 'Sugarcane (Ganna)', image: 'https://picsum.photos/seed/sugarcane/400/300', description: 'A major cash crop used for sugar and jaggery production.', suitability: 'Tropical and subtropical climate. Heavy loam soils.' },
    { name: 'Cotton (Kapas)', image: 'https://picsum.photos/seed/cotton/400/300', description: 'The most important fiber crop, known as "White Gold".', suitability: 'Warm climate with moderate rainfall. Black cotton soil is ideal.' },
    { name: 'Soybean', image: 'https://picsum.photos/seed/soybean/400/300', description: 'An important oilseed crop, also rich in protein.', suitability: 'Warm and moist climate. Well-drained, fertile loamy soils.' },
    { name: 'Maize (Makka)', image: 'https://picsum.photos/seed/maize/400/300', description: 'A versatile crop used for food, feed, and industrial purposes.', suitability: 'Wide range of climates. Fertile, deep loamy soils.' },
];

const CropLibrary: React.FC = () => {
    return (
        <div className="space-y-6">
            <div className="text-brand-brown-dark">
                <h1 className="text-2xl md:text-3xl font-bold">Crop Library</h1>
                <p>Explore information about various crops suitable for Indian climates.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {crops.map(crop => (
                    <Card key={crop.name} className="flex flex-col">
                        <img src={crop.image} alt={crop.name} className="w-full h-40 object-cover" />
                        <div className="p-4 flex flex-col flex-grow">
                             <h3 className="text-xl font-bold text-brand-green-dark">{crop.name}</h3>
                             <p className="mt-2 text-sm text-brand-gray-dark flex-grow">{crop.description}</p>
                             <div className="mt-4 bg-brand-green-light p-3 rounded-md">
                                <p className="text-sm text-brand-brown-dark"><strong className="font-semibold">Best For:</strong> {crop.suitability}</p>
                             </div>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default CropLibrary;
