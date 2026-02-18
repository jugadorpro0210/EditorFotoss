
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const editImageWithGemini = async (
  base64Image: string,
  prompt: string,
  mimeType: string = 'image/png'
): Promise<string> => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        {
          inlineData: {
            data: base64Image.split(',')[1] || base64Image,
            mimeType: mimeType,
          },
        },
        {
          text: `Eres un experto editor de imágenes. Aplica los cambios solicitados por el usuario de la manera más realista posible. Usuario pide: ${prompt}`,
        },
      ],
    },
  });

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  
  throw new Error("No se pudo generar la imagen editada.");
};

export const chatWithSearch = async (
  prompt: string,
  systemInstruction?: string
): Promise<{ text: string; urls: Array<{ title: string; uri: string }> }> => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      systemInstruction: systemInstruction || "Eres un asistente inteligente llamado Mini Gemini, amable y útil. Responde siempre en español.",
      tools: [{ googleSearch: {} }],
    },
  });

  const text = response.text || "No se recibió respuesta.";
  const urls: Array<{ title: string; uri: string }> = [];

  // Extract grounding chunks if available
  const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
  if (chunks) {
    chunks.forEach((chunk: any) => {
      if (chunk.web) {
        urls.push({
          title: chunk.web.title,
          uri: chunk.web.uri,
        });
      }
    });
  }

  return { text, urls };
};
