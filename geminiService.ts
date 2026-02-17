
import { GoogleGenAI } from "@google/genai";
import { Transaction } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getFinancialAdvice = async (transactions: Transaction[], query: string) => {
  try {
    const summary = transactions.map(t => `${t.title}: ${t.amount} (${t.category})`).join(', ');
    const prompt = `
      You are PayFlow Smart Assistant. Here is the recent transaction history of the user:
      ${summary}
      
      User asks: ${query}
      
      Give a concise, helpful, and professional financial response. Use markdown. Keep it under 100 words.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm sorry, I'm having trouble analyzing your finances right now. Please try again later.";
  }
};
