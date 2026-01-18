import { GoogleGenAI, Type } from "@google/genai";
import { FinanceData } from "./types";

const getAIClient = () => {
  // Use process.env.API_KEY directly as per guidelines
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export const getFinancialAdvice = async (data: FinanceData) => {
  const ai = getAIClient();
  
  // Prepare a condensed version of the data for context
  const context = {
    accounts: data.accounts,
    recentTransactions: data.transactions.slice(0, 20),
    investments: data.investments.map(i => ({ name: i.name, value: i.currentValue, initial: i.amount })),
    // Fix: Explicitly cast Object.values to number[] to ensure correct type inference for netCashFlow
    netCashFlow: (Object.values(data.accounts) as number[]).reduce((a: number, b: number) => a + b, 0),
  };

  const prompt = `
    Analyze this user's financial data and provide 3 brief, actionable insights in professional financial tone.
    Data: ${JSON.stringify(context)}
    
    Focus on: Spending trends, Investment ROI, and Liquidity.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        // Recommended responseSchema for strictly typed JSON array of strings
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.STRING,
            description: "A single financial insight string."
          }
        }
      }
    });

    // Access the .text property directly from the response object
    return JSON.parse(response.text || "[]");
  } catch (error) {
    console.error("Gemini Error:", error);
    return ["AI insights are currently unavailable. Please check your network connection."];
  }
};