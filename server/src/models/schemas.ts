import { z } from "zod";

export const signupSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  fullName: z.string().min(1),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

export const forgotPasswordSchema = z.object({
  email: z.string().email(),
});

export const resetPasswordSchema = z.object({
  token: z.string().min(1),
  password: z.string().min(8),
});

export const appointmentQuerySchema = z.object({
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  status: z.enum(["scheduled", "completed", "cancelled", "rescheduled"]).optional(),
  type: z.enum(["meeting", "call", "personal", "event", "other"]).optional(),
  page: z.coerce.number().min(1).default(1),
  pageSize: z.coerce.number().min(1).max(100).default(20),
});

export const appointmentCreateSchema = z.object({
  title: z.string().min(1),
  description: z.string().optional(),
  startTime: z.string(),
  endTime: z.string(),
  location: z.string().optional(),
  type: z.enum(["meeting", "call", "personal", "event", "other"]).default("meeting"),
  status: z.enum(["scheduled", "completed", "cancelled", "rescheduled"]).default("scheduled"),
  color: z.string().default("#3B82F6"),
  createdByAI: z.boolean().default(false),
  aiContext: z.record(z.unknown()).optional(),
  metadata: z.record(z.unknown()).optional(),
  invites: z
    .array(
      z.object({
        email: z.string().email(),
        message: z.string().optional(),
      })
    )
    .optional(),
});

export const appointmentUpdateSchema = appointmentCreateSchema.partial().extend({
  status: z.enum(["scheduled", "completed", "cancelled", "rescheduled"]).optional(),
});

export const inviteRespondSchema = z.object({
  status: z.enum(["accepted", "declined"]),
  message: z.string().optional(),
});

export const suggestTimesSchema = z.object({
  duration: z.coerce.number().min(15).max(480),
  dateRange: z.object({
    start: z.string(),
    end: z.string(),
  }),
  preferences: z
    .object({
      preferredHours: z.tuple([z.coerce.number(), z.coerce.number()]).optional(),
      avoidDays: z.array(z.string()).optional(),
      minimumGap: z.coerce.number().optional(),
    })
    .optional(),
  context: z.string().optional(),
});

export const parseNaturalLanguageSchema = z.object({
  input: z.string().min(1),
  currentDate: z.string().optional(),
});

export const generateReminderSchema = z.object({
  appointmentId: z.string().uuid(),
  reminderTime: z.string(),
  context: z
    .object({
      title: z.string(),
      location: z.string().optional(),
      description: z.string().optional(),
      type: z.string().optional(),
    })
    .optional(),
});

export const feedbackSchema = z.object({
  interactionId: z.string().uuid(),
  rating: z.number().min(1).max(5),
  comment: z.string().optional(),
});

export const updateProfileSchema = z.object({
  fullName: z.string().min(1).optional(),
  timezone: z.string().optional(),
  notificationPreferences: z
    .object({
      email: z.boolean(),
      inApp: z.boolean(),
      reminderTime: z.string(),
    })
    .optional(),
  aiPreferences: z
    .object({
      enabled: z.boolean(),
      suggestTimes: z.boolean(),
      naturalLanguage: z.boolean(),
    })
    .optional(),
});

