import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const askGeminiExplanation = async (topic: string, context: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `You are an expert geophysicist and educator. 
      Please provide a concise, clear explanation (max 150 words) about: ${topic}.
      
      Context of current simulation: ${context}
      
      Focus on the physical intuition behind the Bouguer plate approximation and why we use it for glaciers.`,
      config: {
        thinkingConfig: { thinkingBudget: 0 } 
      }
    });
    
    return response.text || "No explanation available.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Unable to fetch explanation at this time. Please ensure your API key is valid.";
  }
};