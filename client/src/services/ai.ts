import { apiFetch } from "@/lib/api";

export async function parseNaturalLanguage(payload: {
  input: string;
  currentDate?: string;
}) {
  return apiFetch<{
    success: boolean;
    appointment: any;
    suggestions: string[];
  }>("/ai/parse-natural-language", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function suggestTimes(payload: {
  duration: number;
  dateRange: { start: string; end: string };
  preferences?: {
    preferredHours?: [number, number];
    avoidDays?: string[];
    minimumGap?: number;
  };
  context?: string;
}) {
  return apiFetch<{
    suggestions: {
      startTime: string;
      endTime: string;
      score: number;
      reason: string;
      conflictsWith: string[];
    }[];
    analysis: string;
  }>("/ai/suggest-times", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function generateReminder(payload: {
  appointmentId: string;
  reminderTime: string;
  context?: {
    title: string;
    location?: string;
    description?: string;
    type?: string;
  };
}) {
  return apiFetch<{
    message: string;
    subject: string;
    priority: "low" | "medium" | "high";
    suggestions: string[];
  }>("/ai/generate-reminder", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function sendAIFeedback(payload: {
  interactionId: string;
  rating: number;
  comment?: string;
}) {
  return apiFetch<{ message: string }>("/ai/feedback", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

