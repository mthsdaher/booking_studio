import { geminiClient, defaultGeminiConfig } from "../config/gemini";
import { supabaseClient } from "../config/supabase";
import { logger } from "../config/logger";

function ensureAIEnabled() {
  if (!geminiClient) {
    const err: any = new Error("AI service temporarily unavailable");
    err.status = 503;
    throw err;
  }
}

function sanitizeGeminiResponse(content: string) {
  return content.replace(/```json[\s\r\n]*/g, "").replace(/```/g, "").trim();
}

async function generateJsonResponse(prompt: string) {
  ensureAIEnabled();
  const model = geminiClient!.getGenerativeModel({
    model: "gemini-pro",
  });

  let attempts = 0;
  const maxAttempts = 3;

  while (attempts < maxAttempts) {
    attempts += 1;
    try {
      const result = await model.generateContent({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: defaultGeminiConfig,
      });
      const response = result.response.text();
      const sanitized = sanitizeGeminiResponse(response);
      return JSON.parse(sanitized);
    } catch (error) {
      logger.warn("Gemini parsing failed", error);
      if (attempts >= maxAttempts) {
        const err: any = new Error("AI service temporarily unavailable");
        err.status = 503;
        throw err;
      }
    }
  }
}

export async function parseNaturalLanguageCommand(
  userId: string,
  input: string,
  currentDate?: string
) {
  ensureAIEnabled();

  const { data: appointments } = await supabaseClient
    .from("appointments")
    .select("start_time, end_time, title, status")
    .eq("user_id", userId)
    .gte("start_time", new Date().toISOString());

  const prompt = `
You are an intelligent scheduling assistant. Extract information from natural language commands to build appointments.

Current datetime: ${currentDate ?? new Date().toISOString()}

Existing upcoming appointments (JSON):
${JSON.stringify(appointments ?? [], null, 2)}

Command: "${input}"

Return strictly valid JSON with this shape:
{
  "title": string | null,
  "description": string | null,
  "startTime": string | null,
  "endTime": string | null,
  "participants": string[],
  "location": string | null,
  "type": "meeting" | "call" | "personal" | "event" | "other",
  "confidence": number,
  "needsClarification": boolean,
  "clarificationNeeded": string[]
}
`;

  const payload = await generateJsonResponse(prompt);
  return {
    success: true,
    appointment: payload,
    suggestions: payload.clarificationNeeded ?? [],
  };
}

export async function suggestTimeSlots(
  userId: string,
  params: {
    duration: number;
    dateRange: { start: string; end: string };
    preferences?: {
      preferredHours?: [number, number];
      avoidDays?: string[];
      minimumGap?: number;
    };
    context?: string;
  }
) {
  ensureAIEnabled();

  const { data: appointments } = await supabaseClient
    .from("appointments")
    .select("start_time,end_time,title,status")
    .eq("user_id", userId)
    .order("start_time", { ascending: true });

  const prompt = `
You are a scheduling optimization assistant. Analyze availability and propose optimal time slots.

Existing appointments:
${JSON.stringify(appointments ?? [], null, 2)}

Preferred hours: ${params.preferences?.preferredHours?.[0] ?? 9}h to ${
    params.preferences?.preferredHours?.[1] ?? 17
  }h
Days to avoid: ${(params.preferences?.avoidDays ?? ["saturday", "sunday"]).join(", ")}
Minimum gap: ${params.preferences?.minimumGap ?? 30} minutes
Required duration: ${params.duration} minutes
Date range: ${params.dateRange.start} to ${params.dateRange.end}
Context: ${params.context ?? "General meeting"}

Return JSON:
{
  "suggestions": [
    {
      "startTime": string,
      "endTime": string,
      "score": number,
      "reason": string,
      "conflictsWith": string[]
    }
  ],
  "analysis": string
}
`;

  return generateJsonResponse(prompt);
}

export async function generateReminderMessage(params: {
  appointmentId: string;
  reminderTime: string;
  context?: {
    title: string;
    location?: string;
    description?: string;
    type?: string;
  };
}) {
  ensureAIEnabled();

  const prompt = `
You create contextual reminders for upcoming appointments.

Appointment:
- Title: ${params.context?.title ?? "Untitled"}
- Description: ${params.context?.description ?? "N/A"}
- Time: ${params.reminderTime}
- Location: ${params.context?.location ?? "Not provided"}
- Type: ${params.context?.type ?? "meeting"}

Generate JSON:
{
  "message": string,
  "subject": string,
  "priority": "low" | "medium" | "high",
  "suggestions": string[]
}
`;

  return generateJsonResponse(prompt);
}

