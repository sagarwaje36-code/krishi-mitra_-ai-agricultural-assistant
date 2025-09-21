
import { GoogleGenAI, Chat, GenerateContentResponse, Type } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

let chatInstance: Chat | null = null;

const getChatInstance = (systemInstruction: string): Chat => {
    if (!chatInstance) {
        chatInstance = ai.chats.create({
            model: 'gemini-2.5-flash',
            config: {
                systemInstruction: systemInstruction,
            },
        });
    }
    return chatInstance;
};

export const streamChatResponse = async (
    message: string,
    systemInstruction: string,
    onChunk: (text: string) => void
): Promise<void> => {
    try {
        const chat = getChatInstance(systemInstruction);
        const responseStream = await chat.sendMessageStream({ message });

        for await (const chunk of responseStream) {
            onChunk(chunk.text);
        }
    } catch (error) {
        console.error("Error streaming chat response:", error);
        onChunk("Sorry, I encountered an error. Please try again.");
    }
};

export const getFertilizerRecommendation = async (
    soilData: { N: number; P: number; K: number; soilType: string; crop: string }
): Promise<string> => {
    try {
        const prompt = `Based on the following soil data for the crop "${soilData.crop}" in soil type "${soilData.soilType}" (Nitrogen: ${soilData.N} ppm, Phosphorus: ${soilData.P} ppm, Potassium: ${soilData.K} ppm), provide a detailed fertilizer recommendation.`;

        const response: GenerateContentResponse = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: 'application/json',
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        recommendations: {
                            type: Type.ARRAY,
                            description: "List of fertilizer recommendations.",
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    stage: { type: Type.STRING, description: "Crop growth stage (e.g., Planting, Vegetative Growth)." },
                                    fertilizer: { type: Type.STRING, description: "Name of the fertilizer (e.g., Urea, DAP)." },
                                    amount_kg_per_acre: { type: Type.NUMBER, description: "Amount in kg per acre." },
                                    application_method: { type: Type.STRING, description: "How to apply it." }
                                }
                            }
                        },
                        general_notes: {
                            type: Type.STRING,
                            description: "General advice and notes about soil health and fertilizer application."
                        }
                    }
                }
            }
        });
        
        return response.text;
    } catch (error) {
        console.error("Error getting fertilizer recommendation:", error);
        return JSON.stringify({ error: "Failed to generate fertilizer recommendation. Please check your input and try again." });
    }
};
