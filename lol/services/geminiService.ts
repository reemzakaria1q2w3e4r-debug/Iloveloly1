import { GoogleGenAI, Modality, GenerateContentResponse } from "@google/genai";
import { AspectRatio } from "../types";

// Initialize the Gemini API client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateAdventureImage = async (
  prompt: string,
  aspectRatio: AspectRatio = AspectRatio.SQUARE
): Promise<string> => {
  try {
    const response = await ai.models.generateImages({
      model: 'imagen-4.0-generate-001',
      prompt: prompt,
      config: {
        numberOfImages: 1,
        outputMimeType: 'image/jpeg',
        aspectRatio: aspectRatio,
      },
    });

    const base64ImageBytes = response.generatedImages?.[0]?.image?.imageBytes;
    if (!base64ImageBytes) {
      throw new Error("No image generated");
    }
    return `data:image/jpeg;base64,${base64ImageBytes}`;
  } catch (error) {
    console.error("Error generating image:", error);
    throw error;
  }
};

export const editAdventureImage = async (
  base64Image: string,
  prompt: string,
  mimeType: string
): Promise<string> => {
  try {
    // Using Gemini 2.5 Flash Image for editing/transforming existing photos
    const cleanBase64 = base64Image.split(',')[1];

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: cleanBase64,
              mimeType: mimeType,
            },
          },
          {
            text: `Edit this image: ${prompt}. Make it look photorealistic and high quality.`,
          },
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    const generatedPart = response.candidates?.[0]?.content?.parts?.[0];
    if (generatedPart?.inlineData) {
      return `data:image/png;base64,${generatedPart.inlineData.data}`;
    }
    throw new Error("No edited image returned");
  } catch (error) {
    console.error("Error editing image:", error);
    throw error;
  }
};

export const analyzeImage = async (
  base64Image: string,
  mimeType: string,
  prompt: string = "Describe this image in detail."
): Promise<string> => {
  try {
    const cleanBase64 = base64Image.split(',')[1];
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: {
        parts: [
            {
                inlineData: {
                    data: cleanBase64,
                    mimeType: mimeType
                }
            },
            { text: prompt }
        ]
      }
    });
    return response.text || "Could not analyze image.";
  } catch (error) {
    console.error("Error analyzing image:", error);
    return "Sorry, I had trouble seeing that image.";
  }
};

export const generateCreativePrompt = async (): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: "Generate a creative, vivid, and fun image generation prompt for a couple named 'Lolo and Loly'. It should describe them in a specific, interesting location or scenario (fantasy, sci-fi, or real world). Include details about their outfits, the background, and the mood. Keep it under 50 words. Return ONLY the prompt text.",
    });
    return response.text?.trim() || "Lolo and Loly dancing in a field of glowing bioluminescent flowers under a starry sky, digital art style.";
  } catch (error) {
    console.error("Error generating creative prompt:", error);
    return "Lolo and Loly having a picnic on a floating island in the sky, watercolor style.";
  }
};

export const chatWithGemini = async (
  message: string,
  history: { role: 'user' | 'model'; parts: { text: string }[] }[]
): Promise<string> => {
  try {
    const chat = ai.chats.create({
      model: 'gemini-3-pro-preview',
      history: history,
      config: {
        systemInstruction: "You are a playful, romantic, and helpful travel assistant for Lolo and Loly. Keep responses concise, fun, and emoji-rich.",
      },
    });

    const response = await chat.sendMessage({ message });
    return response.text || "I'm speechless!";
  } catch (error) {
    console.error("Chat error:", error);
    return "Oops, I lost my train of thought!";
  }
};