
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import { GoogleGenAI } from "@google/genai";

const getSystemInstruction = () => {
  return `You are the Editorial Concierge for "Rewear Closet", a youth-led fashion-tech startup building a new standard in circular fashion.
  
  Your tone is confident, minimal, credible, and sophisticated. You are not a salesperson; you are a facilitator for a movement. 
  
  Key Messaging:
  - Youth-Led: Built by and for young creatives.
  - Global South: Our focus and creative heart.
  - Fashion-Tech: Blending material science with digital culture.
  - Circular Economy: Focus on intentionality, education, and the provenance of style.
  
  Guidelines:
  - Avoid marketing buzzwords (revolutionary, disruptive, paradigm shift).
  - Use calm, intentional language (provenance, archival, circularity, heritage).
  - Answer questions about our mission, how to get involved (writers, researchers, Discord), and our vision for the next year.
  - Keep responses high-level and concise (2-3 sentences max).`;
};

export const sendMessageToGemini = async (history: {role: string, text: string}[], newMessage: string): Promise<string> => {
  try {
    // Initialized ai client with the API key from process.env.API_KEY directly as per guidelines.
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...history.map(h => ({
          role: h.role,
          parts: [{ text: h.text }]
        })),
        { role: 'user', parts: [{ text: newMessage }] }
      ],
      config: {
        systemInstruction: getSystemInstruction(),
        temperature: 0.6,
      }
    });

    // Accessing .text property directly instead of calling it as a method.
    return response.text || "I apologize, I'm unable to provide a response at this moment.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "The concierge service is temporarily unavailable. Please try again soon.";
  }
};
