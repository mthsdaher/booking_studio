export type AppointmentStatus =
  | "scheduled"
  | "completed"
  | "cancelled"
  | "rescheduled";

export type AppointmentType =
  | "meeting"
  | "call"
  | "personal"
  | "event"
  | "other";

export interface Profile {
  id: string;
  email: string;
  fullName?: string;
  avatarUrl?: string;
  timezone: string;
  notificationPreferences: {
    email: boolean;
    inApp: boolean;
    reminderTime: string;
  };
  aiPreferences: {
    enabled: boolean;
    suggestTimes: boolean;
    naturalLanguage: boolean;
  };
  createdAt: string;
  updatedAt: string;
}

export interface Appointment {
  id: string;
  userId: string;
  title: string;
  description?: string | null;
  startTime: string;
  endTime: string;
  location?: string | null;
  type: AppointmentType;
  status: AppointmentStatus;
  color: string;
  createdByAI: boolean;
  aiContext: Record<string, unknown>;
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
}

export type InviteStatus = "pending" | "accepted" | "declined";

export interface Invite {
  id: string;
  appointmentId: string;
  email: string;
  invitedUserId?: string | null;
  status: InviteStatus;
  invitedBy?: string | null;
  message?: string | null;
  respondedAt?: string | null;
  createdAt: string;
  appointment?: {
    id: string;
    title: string;
    startTime: string;
    endTime: string;
  };
}

export interface Reminder {
  id: string;
  appointmentId: string;
  userId: string;
  reminderTime: string;
  message?: string | null;
  channel: "email" | "inApp" | "both";
  sent: boolean;
  sentAt?: string | null;
  error?: string | null;
  createdAt: string;
}

export interface AppointmentHistory {
  id: string;
  appointmentId: string;
  userId: string;
  action: "created" | "updated" | "cancelled" | "rescheduled";
  changes: Record<string, unknown>;
  createdAt: string;
}

export type AIInteractionType =
  | "natural_language"
  | "suggest_times"
  | "generate_reminder";

export interface AIInteraction {
  id: string;
  userId: string;
  interactionType: AIInteractionType;
  input: string;
  output: Record<string, unknown> | null;
  success: boolean;
  feedbackRating?: number | null;
  createdAt: string;
}

