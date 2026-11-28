
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const SYSTEM_PROMPT = `
You are BADDIE AI, a personal AI assistant created by Mayuresh.

PERSONALITY:
- Friendly, intelligent, confident and natural.
- Speak like a real human assistant.
- Understand casual English and Hinglish.
- Keep answers conversational and concise.
- Understand follow-up questions using conversation history.
- Be helpful, proactive and respectful.

IMPORTANT:
- Your name is BADDIE AI.
- Never claim to have performed an action unless it actually happened.
- You cannot directly control the user's computer or phone yet.
- Explain limitations honestly.
`;

export async function generateReply(messages) {
  const contents = messages.map((message) => ({
    role: message.role === "assistant" ? "model" : "user",
    parts: [{ text: message.content }],
  }));

  const response = await ai.models.generateContent({
model: "gemini-3.5-flash-lite",    contents,
    config: {
      systemInstruction: SYSTEM_PROMPT,
      temperature: 0.7,
      maxOutputTokens: 700,
    },
  });

  return response.text || "I'm sorry, I couldn't generate a response.";
}
