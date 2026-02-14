import { GoogleGenAI } from "@google/genai";
import { AI_MODELS } from "../constants";

export const getGeminiResponse = async (
  prompt: string,
  apiKey: string,
  modelId: string,
  imagePart?: { mimeType: string; data: string }
): Promise<string> => {
  if (!apiKey) throw new Error("API Key chưa được cấu hình.");

  const tryModel = async (model: string, retryCount = 0): Promise<string> => {
    try {
      const ai = new GoogleGenAI({ apiKey });
      
      const contentParts: any[] = [{ text: prompt }];
      if (imagePart) {
        contentParts.unshift({
            inlineData: {
                mimeType: imagePart.mimeType,
                data: imagePart.data
            }
        });
      }

      const response = await ai.models.generateContent({
        model: model,
        contents: {
            parts: contentParts
        },
        config: {
            // Lower temperature for more deterministic math answers
            temperature: 0.2, 
        }
      });
      
      const text = response.text;
      if (!text) throw new Error("Không nhận được phản hồi từ AI.");
      return text;

    } catch (error: any) {
      console.error(`Error with model ${model}:`, error);

      // Simple fallback logic
      const currentIndex = AI_MODELS.findIndex(m => m.id === model);
      if (currentIndex !== -1 && currentIndex < AI_MODELS.length - 1) {
          console.warn(`Falling back to next model...`);
          return tryModel(AI_MODELS[currentIndex + 1].id);
      }
      
      // Handle rate limit specifically
      if (error.message?.includes('429') && retryCount < 2) {
          await new Promise(r => setTimeout(r, 2000));
          return tryModel(model, retryCount + 1);
      }

      throw error;
    }
  };

  return tryModel(modelId);
};
