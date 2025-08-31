
import { GoogleGenAI } from "@google/genai";

// Fix: Per guidelines, API key must be read directly from process.env
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateStory = async (themePrompt: string): Promise<string> => {
  if (!process.env.API_KEY) {
    // This is a fallback for development and to avoid breaking the app.
    // In a real environment, the API_KEY should be set.
    console.warn("Gemini API key not found. Using fallback stories.");
    return Promise.resolve(themePrompt);
  }

  try {
    const prompt = `Create a very short, exciting, and kid-friendly (for a 5 year old) adventure story introduction for a car racing game. The theme is: "${themePrompt}". Make it about 2-3 sentences long. Be encouraging and fun.`;
    
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            temperature: 0.8,
            // Fix: Per guidelines, when setting maxOutputTokens for gemini-2.5-flash,
            // a thinkingBudget must also be set to reserve tokens for the output.
            maxOutputTokens: 100,
            thinkingConfig: { thinkingBudget: 50 },
        }
    });

    return response.text.trim();
  } catch (error) {
    console.error("Error generating story with Gemini:", error);
    // Return the original prompt as a fallback
    return themePrompt;
  }
};
