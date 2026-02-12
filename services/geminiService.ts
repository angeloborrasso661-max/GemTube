
import { GoogleGenAI, Type } from "@google/genai";

// Fix: Initialize GoogleGenAI strictly following the guideline using process.env.API_KEY directly
const getAI = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY as string });
};

export const generateVideoSummary = async (title: string, description: string) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Summarize this video content based on the title and description. Provide 3 key takeaways.
    Title: ${title}
    Description: ${description}`,
    config: {
      temperature: 0.7,
      topP: 0.9,
    },
  });
  return response.text;
};

export const generateSmartComments = async (title: string) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Generate 5 realistic user comments for a video titled "${title}". 
    The comments should be diverse: some appreciative, some asking questions, and some slightly critical but respectful.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            author: { type: Type.STRING },
            text: { type: Type.STRING },
            likes: { type: Type.NUMBER },
            time: { type: Type.STRING }
          },
          required: ["author", "text", "likes", "time"]
        }
      }
    }
  });
  
  try {
    return JSON.parse(response.text || '[]');
  } catch (e) {
    return [];
  }
};

export const askAboutVideo = async (question: string, context: string) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Answer the following question about a video. 
    Context: ${context}
    Question: ${question}`,
  });
  return response.text;
};
