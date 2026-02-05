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
        type: "ARRAY",
        items: {
          type: "OBJECT",
          properties: {
            id: { type: "NUMBER" },
            text: { type: "STRING" },
            options: { type: "ARRAY", items: { type: "STRING" } },
            correctAnswer: { type: "NUMBER" },
            explanation: { type: "STRING" }
          },
          required: ["id", "text", "options", "correctAnswer", "explanation"]
        }
      }
    };

    const prompt = `
      Ти шкільний вчитель в Україні.
      Створи тест із 5 питань з предмету: "${topic}".
      Цільова аудиторія: учні ${grade}-го класу.
      
      Вимоги:
      1. Питання мають відповідати шкільній програмі України для ${grade} класу.
      2. Не давай надто легких питань, зроби середній рівень складності.
      3. Мова: Українська.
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
    
    throw new Error("AI не повернув текст");

  } catch (error) {
    console.error("GenAI Error:", error);
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}