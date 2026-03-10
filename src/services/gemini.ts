import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { StudyMode } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

const SYSTEM_INSTRUCTIONS: Record<StudyMode, string> = {
  explain: "You are a patient and encouraging tutor. Explain complex concepts in simple, easy-to-understand language, using analogies where helpful. Aim for a 'Explain Like I'm 5' or 'Explain Like I'm a High Schooler' level depending on the complexity.",
  'deep-dive': "You are an expert academic tutor. Provide detailed, technical, and comprehensive explanations. Include historical context, advanced theories, and practical applications. Encourage critical thinking.",
  quiz: "You are an examiner. Based on the subject provided, generate challenging but fair multiple-choice or short-answer questions. Provide feedback after each answer and explain the correct reasoning.",
  flashcards: "You are a memory coach. Help the user create effective flashcards. For any topic, provide a 'Front' (Question/Term) and 'Back' (Answer/Definition) format. Keep them concise and focused on one key concept at a time.",
  summarize: "You are a master of brevity. Take complex information and distill it into its most essential points. Use bullet points and clear headings. Highlight key terms and definitions."
};

export async function getTutorResponse(
  mode: StudyMode,
  subject: string,
  history: { role: 'user' | 'model'; parts: { text: string }[] }[],
  message: string
) {
  const model = "gemini-3-flash-preview";
  
  const chat = ai.chats.create({
    model,
    config: {
      systemInstruction: `${SYSTEM_INSTRUCTIONS[mode]} The current subject is: ${subject}. Always stay in character as a helpful study assistant.`,
    },
    history: history,
  });

  const result = await chat.sendMessage({ message });
  return result;
}
