
import React from 'react';

interface CardProps {
    children: React.ReactNode;
    className?: string;
    title?: string;
    icon?: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({ children, className = '', title, icon }) => {
    return (
        <div className={`bg-white rounded-xl shadow-md overflow-hidden transition-shadow hover:shadow-lg ${className}`}>
            {title && (
                <div className="p-4 border-b border-gray-200 flex items-center">
                    {icon && <div className="mr-3 text-brand-green">{icon}</div>}
                    <h3 className="text-lg font-semibold text-brand-brown-dark">{title}</h3>
                </div>
            )}
            <div className="p-4 md:p-6">
                {children}
            </div>
        </div>
    );
};
