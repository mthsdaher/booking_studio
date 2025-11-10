import { GoogleGenerativeAI } from "@google/generative-ai";
import { env } from "./env";

if (!env.GEMINI_API_KEY) {
  console.warn(
    "[WARN]",
    "GEMINI_API_KEY is not set. AI-powered features will be disabled."
  );
}

export const geminiClient = env.GEMINI_API_KEY
  ? new GoogleGenerativeAI(env.GEMINI_API_KEY)
  : null;

export const defaultGeminiConfig = {
  temperature: 0.7,
  topK: 40,
  topP: 0.95,
  maxOutputTokens: 1024,
};

