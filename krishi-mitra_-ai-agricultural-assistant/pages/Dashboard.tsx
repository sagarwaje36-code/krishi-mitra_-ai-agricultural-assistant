
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { streamChatResponse, getFertilizerRecommendation } from '../services/geminiService';
import type { Message } from '../types';
import { useAppContext } from '../contexts/AppContext';
import { Card } from '../components/Card';
import { PaperAirplaneIcon, SparklesIcon, CalculatorIcon } from '../components/Icons';

// Sub-component defined outside to prevent re-renders
const FertilizerCalculator: React.FC = () => {
    const { userSettings } = useAppContext();
    const [soilData, setSoilData] = useState({ N: 12, P: 8, K: 20, soilType: 'Alluvial' });
    const [recommendation, setRecommendation] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');
        setRecommendation(null);
        try {
            const resultJson = await getFertilizerRecommendation({ ...soilData, crop: userSettings.crop });
            const result = JSON.parse(resultJson);
            if (result.error) {
                setError(result.error);
            } else {
                setRecommendation(result);
            }
        } catch (err) {
            setError('Failed to parse recommendation. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Card title="Fertilizer Calculator" icon={<CalculatorIcon className="w-6 h-6"/>} className="h-full">
            <form onSubmit={handleSubmit} className="space-y-4">
                <p className="text-sm text-brand-gray-dark">Get tailored fertilizer advice for your crop: <span className="font-semibold text-brand-brown-dark">{userSettings.crop}</span></p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-brand-brown-dark">Nitrogen (N) ppm</label>
                        <input type="number" value={soilData.N} onChange={e => setSoilData({...soilData, N: Number(e.target.value)})} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-green focus:border-brand-green"/>
                    </div>
                     <div>
                        <label className="block text-sm font-medium text-brand-brown-dark">Phosphorus (P) ppm</label>
                        <input type="number" value={soilData.P} onChange={e => setSoilData({...soilData, P: Number(e.target.value)})} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-green focus:border-brand-green"/>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-brand-brown-dark">Potassium (K) ppm</label>
                        <input type="number" value={soilData.K} onChange={e => setSoilData({...soilData, K: Number(e.target.value)})} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-green focus:border-brand-green"/>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-brand-brown-dark">Soil Type</label>
                        <select value={soilData.soilType} onChange={e => setSoilData({...soilData, soilType: e.target.value})} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-green focus:border-brand-green">
                           <option>Alluvial</option>
                           <option>Black</option>
                           <option>Red</option>
                           <option>Laterite</option>
                        </select>
                    </div>
                </div>
                <button type="submit" disabled={isLoading} className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-brand-green hover:bg-brand-green-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-green disabled:bg-gray-400">
                    {isLoading ? 'Calculating...' : 'Get Recommendation'}
                </button>
            </form>
            {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
            {recommendation && (
                <div className="mt-4 space-y-3 text-sm">
                    <h4 className="font-semibold text-brand-brown-dark">Recommendations:</h4>
                    <ul className="list-disc list-inside space-y-2 bg-brand-green-light p-3 rounded-md">
                        {recommendation.recommendations?.map((rec: any, index: number) => (
                            <li key={index}><strong>{rec.stage}:</strong> Apply {rec.amount_kg_per_acre} kg/acre of {rec.fertilizer} via {rec.application_method}.</li>
                        ))}
                    </ul>
                    <p><strong className="text-brand-brown-dark">Notes:</strong> {recommendation.general_notes}</p>
                </div>
            )}
        </Card>
    );
};

const ChatWindow: React.FC = () => {
    const { userSettings } = useAppContext();
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSendMessage = useCallback(async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;
    
        const userMessage: Message = {
            sender: 'user',
            text: input,
            timestamp: new Date().toLocaleTimeString(),
        };
    
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);
    
        const aiMessage: Message = {
            sender: 'ai',
            text: '',
            timestamp: new Date().toLocaleTimeString(),
        };
        setMessages(prev => [...prev, aiMessage]);
    
        const systemInstruction = `You are 'Krishi Mitra', an expert AI assistant for farmers in India. Your knowledge is up-to-date. You provide advice on crop selection, soil health, pest management, weather, market rates, and government schemes. The user's location is ${userSettings.location} and their primary crop is ${userSettings.crop}. Be concise, clear, and provide actionable steps. Format your responses using markdown for readability.`;
    
        await streamChatResponse(
            input,
            systemInstruction,
            (chunk) => {
                setMessages(prev =>
                    prev.map((msg, index) =>
                        index === prev.length - 1 ? { ...msg, text: msg.text + chunk } : msg
                    )
                );
            }
        );
    
        setIsLoading(false);
    }, [input, isLoading, userSettings]);

    return (
        <Card title="AI Agricultural Assistant" icon={<SparklesIcon className="w-6 h-6"/>} className="h-full flex flex-col">
            <div className="flex-1 overflow-y-auto pr-2 space-y-4">
                {messages.length === 0 && (
                    <div className="text-center text-brand-gray-dark h-full flex flex-col justify-center items-center">
                        <SparklesIcon className="w-12 h-12 text-brand-green mb-2"/>
                        <p>Welcome to Krishi Mitra!</p>
                        <p className="text-sm">Ask me anything about farming.</p>
                    </div>
                )}
                {messages.map((msg, index) => (
                    <div key={index} className={`flex items-end gap-2 ${msg.sender === 'user' ? 'justify-end' : ''}`}>
                        <div className={`max-w-xs md:max-w-md lg:max-w-lg px-4 py-2 rounded-xl ${msg.sender === 'user' ? 'bg-brand-green text-white rounded-br-none' : 'bg-brand-gray-light text-brand-brown-dark rounded-bl-none'}`}>
                            <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
                            {/* Simple loading indicator for AI message */}
                            {isLoading && msg.sender === 'ai' && index === messages.length - 1 && msg.text === '' && (
                                <div className="flex items-center space-x-1">
                                    <span className="h-2 w-2 bg-brand-green rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                                    <span className="h-2 w-2 bg-brand-green rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                                    <span className="h-2 w-2 bg-brand-green rounded-full animate-bounce"></span>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
                 <div ref={messagesEndRef} />
            </div>
            <form onSubmit={handleSendMessage} className="mt-4 flex items-center gap-2">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask about crops, pests, soil..."
                    className="flex-1 px-4 py-2 border border-brand-gray rounded-full focus:outline-none focus:ring-2 focus:ring-brand-green"
                    disabled={isLoading}
                />
                <button type="submit" disabled={isLoading || !input.trim()} className="bg-brand-green text-white p-2.5 rounded-full hover:bg-brand-green-dark disabled:bg-gray-400 transition-colors">
                    <PaperAirplaneIcon className="h-5 w-5" />
                </button>
            </form>
        </Card>
    );
};

const Dashboard: React.FC = () => {
    const { userSettings } = useAppContext();
    return (
        <div className="space-y-6">
            <div className="text-brand-brown-dark">
                <h1 className="text-2xl md:text-3xl font-bold">Dashboard</h1>
                <p>Welcome back! Location: {userSettings.location}, Crop: {userSettings.crop}</p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6" style={{height: 'calc(100vh - 12rem)'}}>
                <div className="h-full">
                   <ChatWindow />
                </div>
                <div className="h-full">
                   <FertilizerCalculator />
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
