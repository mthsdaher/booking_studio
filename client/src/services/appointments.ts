import { apiFetch } from "@/lib/api";
import type {
  AppointmentDetails,
  AppointmentSummary,
  Invite,
  Reminder,
  AppointmentHistoryEntry,
} from "@shared/types";

interface AppointmentListResponse {
  appointments: AppointmentSummary[];
  total: number;
  page: number;
  pageSize: number;
}

interface AppointmentDetailResponse {
  appointment: AppointmentDetails;
  invites: Invite[];
  reminders: Reminder[];
  history: AppointmentHistoryEntry[];
}

export async function listAppointments(params?: {
  startDate?: string;
  endDate?: string;
  status?: string;
  type?: string;
  page?: number;
  pageSize?: number;
}) {
  return apiFetch<AppointmentListResponse>(
    `/appointments${buildQuery(params)}`
  );
}

export async function getAppointment(id: string) {
  return apiFetch<AppointmentDetailResponse>(`/appointments/${id}`);
}

export async function createAppointment(payload: {
  title: string;
  description?: string;
  startTime: string;
  endTime: string;
  location?: string;
  type?: string;
  color?: string;
  invites?: { email: string; message?: string }[];
  metadata?: Record<string, unknown>;
}) {
  return apiFetch<{ appointment: AppointmentDetails; reminders: Reminder[] }>(
    "/appointments",
    {
      method: "POST",
      body: JSON.stringify(payload),
    }
  );
}

export async function updateAppointment(
  id: string,
  payload: Partial<{
    title: string;
    description: string;
    startTime: string;
    endTime: string;
    location: string;
    type: string;
    color: string;
    status: string;
    invites: { email: string; message?: string }[];
    metadata: Record<string, unknown>;
  }>
) {
  return apiFetch<{ appointment: AppointmentDetails; notificationsSent: boolean }>(
    `/appointments/${id}`,
    {
      method: "PUT",
      body: JSON.stringify(payload),
    }
  );
}

export async function deleteAppointment(id: string) {
  return apiFetch<{ message: string; notificationsSent: boolean }>(
    `/appointments/${id}`,
    {
      method: "DELETE",
    }
  );
}

function buildQuery(params?: Record<string, unknown>) {
  if (!params) return "";
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      query.append(key, String(value));
    }
  });
  const result = query.toString();
  return result ? `?${result}` : "";
}

