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
  fullName?: string | null;
  avatarUrl?: string | null;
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

export interface AppointmentSummary {
  id: string;
  title: string;
  startTime: string;
  endTime: string;
  status: AppointmentStatus;
  type: AppointmentType;
  color: string;
  createdByAI: boolean;
}

export interface AppointmentDetails extends AppointmentSummary {
  description?: string | null;
  location?: string | null;
  aiContext?: Record<string, unknown>;
  metadata?: Record<string, unknown>;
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

export interface AppointmentHistoryEntry {
  id: string;
  appointmentId: string;
  userId: string;
  action: "created" | "updated" | "cancelled" | "rescheduled";
  changes: Record<string, unknown>;
  createdAt: string;
}

export interface UserStats {
  totalAppointments: number;
  upcomingAppointments: number;
  completedAppointments: number;
  cancelledAppointments: number;
  thisWeek: number;
  thisMonth: number;
  aiCreatedAppointments: number;
  averageAppointmentsPerWeek: number;
  mostCommonType: AppointmentType | null;
  busiestDayOfWeek: string | null;
}

