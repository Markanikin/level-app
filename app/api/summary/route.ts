import { GoogleGenAI } from '@google/genai';
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { topic, grade } = await req.json();
    const apiKey = process.env.GOOGLE_API_KEY;

    if (!apiKey) return NextResponse.json({ error: "API Key not found" }, { status: 500 });

    const genai = new GoogleGenAI({ apiKey });

    const config = {
      responseMimeType: "application/json",
      responseSchema: {
        type: "OBJECT",
        properties: {
          title: { type: "STRING" },
          content: { type: "STRING" },
          keyPoints: { type: "ARRAY", items: { type: "STRING" } }
        },
        required: ["title", "content", "keyPoints"]
      }
    };

    const prompt = `
      Ти вчитель. Учень ${grade}-го класу пройшов тест з теми "${topic}", але хоче покращити знання.
      Склади короткий, але дуже корисний конспект (шпаргалку) по цій темі.
      
      Вимоги:
      1. Мова: Українська.
      2. Стиль: Простий, цікавий, без води. Як для підлітка.
      3. Поясни найскладніші моменти простими словами.
      4. Обсяг: до 150 слів основного тексту.
    `;

    const result = await genai.models.generateContent({
      model: "gemini-2.5-flash", 
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      config: config
    });

    // @ts-ignore
    const parsedData = result.parsed;
    
    if (parsedData) return NextResponse.json(parsedData);
    
    const jsonText = result.candidates?.[0]?.content?.parts?.[0]?.text;
    if (jsonText) return NextResponse.json(JSON.parse(jsonText));

    throw new Error("AI не видав конспект");

  } catch (error) {
    console.error("GenAI Error:", error);
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}