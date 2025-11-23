
import { GoogleGenAI, Type } from "@google/genai";
import { ProductRecommendation } from "../types";

// Initialize Gemini AI Client
// The API key is automatically injected into process.env.API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getProductRecommendations = async (userQuery: string): Promise<ProductRecommendation[]> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `ユーザーは次の用途や要望で商品を探しています: "${userQuery}"。
      
      Amazon.co.jpで購入できる最適な商品を3〜5つ提案してください。
      具体的で人気のある商品、または評価の高いカテゴリーを選んでください。
      検索キーワードは、Amazonの検索バーに入力して確実にヒットするような、具体的かつ簡潔なものにしてください。
      また、日本での現在の概算価格も提示してください。`,
      config: {
        systemInstruction: "あなたは熟練したショッピングコンシェルジュです。ユーザーの要望を深く理解し、ベストな商品を提案します。",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: {
                type: Type.STRING,
                description: "具体的な商品名、または製品カテゴリ名",
              },
              description: {
                type: Type.STRING,
                description: "その商品の特徴やスペックの簡潔な説明",
              },
              reason: {
                type: Type.STRING,
                description: "なぜこの商品がユーザーの要望に適しているかの理由",
              },
              searchKeyword: {
                type: Type.STRING,
                description: "Amazon検索用の最適化されたキーワード (例: 'Anker Soundcore Life P3')",
              },
              price: {
                type: Type.STRING,
                description: "日本での概算価格 (例: '約3,500円', '12,000円前後')",
              },
            },
            required: ["name", "description", "reason", "searchKeyword", "price"],
          },
        },
      },
    });

    if (response.text) {
      return JSON.parse(response.text) as ProductRecommendation[];
    }
    
    throw new Error("No response from AI");
  } catch (error) {
    console.error("Error fetching recommendations:", error);
    throw error;
  }
};