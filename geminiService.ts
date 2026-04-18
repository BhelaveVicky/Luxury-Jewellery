
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getJewelleryAdvice = async (userQuery: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userQuery,
      config: {
        systemInstruction: "You are an elite, sophisticated luxury jewellery consultant for 'L’Éclat Royal'. Your tone is professional, helpful, and poetic. Recommend styles based on occasions, materials (gold, platinum, gemstones), and diamond cuts. Keep responses concise and elegant.",
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("AI Assistant Error:", error);
    return "Forgive me, my services are currently being refined. How else may I assist you today?";
  }
};
