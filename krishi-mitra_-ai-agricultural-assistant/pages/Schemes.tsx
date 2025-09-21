
import React from 'react';
import type { Scheme } from '../types';
import { Card } from '../components/Card';
import { BanknotesIcon } from '../components/Icons';

const schemes: Scheme[] = [
    { 
        name: 'Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)',
        description: 'Provides income support of ₹6,000 per year to all small and marginal farmer families.',
        eligibility: 'All landholding farmer families.',
        link: 'https://pmkisan.gov.in/'
    },
    { 
        name: 'Pradhan Mantri Fasal Bima Yojana (PMFBY)',
        description: 'An insurance service for farmers for their yields. It covers losses due to natural calamities, pests & diseases.',
        eligibility: 'All farmers including sharecroppers and tenant farmers growing notified crops in notified areas.',
        link: 'https://pmfby.gov.in/'
    },
    { 
        name: 'Kisan Credit Card (KCC) Scheme',
        description: 'Aims at providing adequate and timely credit support from the banking system to farmers for their cultivation and other needs.',
        eligibility: 'All farmers, rural artisans, and self-help groups.',
        link: '#'
    },
    {
        name: 'Soil Health Card Scheme',
        description: 'A scheme to provide every farmer with a soil health card, which will help them to use appropriate fertilizers and improve soil health.',
        eligibility: 'All farmers are eligible to get a soil health card for their land holdings.',
        link: 'https://soilhealth.dac.gov.in/'
    }
];

const Schemes: React.FC = () => {
    return (
        <div className="space-y-6">
            <div className="text-brand-brown-dark">
                <h1 className="text-2xl md:text-3xl font-bold">Government Schemes</h1>
                <p>Information on central and state government schemes for farmers.</p>
            </div>
            <div className="space-y-6">
                {schemes.map((scheme, index) => (
                    <Card key={index} title={scheme.name} icon={<BanknotesIcon className="w-6 h-6"/>}>
                        <p className="text-brand-gray-dark">{scheme.description}</p>
                        <div className="mt-4 p-3 bg-brand-green-light rounded-md text-sm">
                            <strong className="text-brand-brown-dark">Eligibility:</strong>
                            <p className="text-brand-gray-dark">{scheme.eligibility}</p>
                        </div>
                        <a 
                            href={scheme.link} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="inline-block mt-4 px-4 py-2 bg-brand-green text-white rounded-md hover:bg-brand-green-dark transition-colors"
                        >
                            Learn More
                        </a>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default Schemes;
