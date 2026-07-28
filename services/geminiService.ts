
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const analyzeMLError = async (errorCode: string) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: `You are an expert ML Engineer. Analyze this Python code snippet or error trace. 
    Pay special attention to common pitfalls like:
    1. Unexpected text at the start of files (often caused by copy-pasting titles/headers as raw text instead of comments).
    2. IndentationErrors.
    3. Missing dependencies.
    
    User Error context: ${errorCode}`,
    config: {
      temperature: 0.1, // Lower temperature for more precise debugging
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          summary: { 
            type: Type.STRING,
            description: "A concise explanation of why the code failed and how to fix it."
          },
          detectedErrors: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING },
            description: "A list of specific technical errors found."
          },
          recommendations: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING },
            description: "Step-by-step instructions or code snippets to resolve the issue."
          }
        },
        required: ["summary", "detectedErrors", "recommendations"]
      }
    }
  });
  
  return JSON.parse(response.text.trim());
};

export const getTransportInsights = async (metrics: string) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Based on these transport demand metrics: ${metrics}, suggest 3 strategic improvements for city planning.`,
  });
  return response.text;
};
