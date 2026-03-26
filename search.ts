import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function run() {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.1-pro-preview",
      contents: "Search for 'Salon Spectrum Reviews'. Find the real address, phone number, services, staff names, and a few real reviews for this specific salon. Output the details clearly.",
      config: {
        tools: [{ googleSearch: {} }],
      },
    });
    console.log(response.text);
  } catch (e) {
    console.error(e);
  }
}

run();
