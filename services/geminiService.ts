
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY || "";

export const getHobbyInsight = async (productName: string, category: string) => {
  if (!API_KEY) return "AI Insights are unavailable without an API Key.";

  try {
    const ai = new GoogleGenAI({ apiKey: API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are a world-class hobby expert for ScaleCraze. Provide a 2-sentence professional, inspiring hobbyist insight or tip about the product "${productName}" in the category "${category}". Focus on why this piece is special for collectors or how to maintain it.`,
      config: {
        temperature: 0.7,
        maxOutputTokens: 150,
      }
    });

    return response.text || "Every scale model tells a unique story of craftsmanship.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Craftsmanship at its finest. A perfect addition to any serious collection.";
  }
};
