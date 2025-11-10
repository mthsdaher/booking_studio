import { supabaseClient } from "../config/supabase";
import type {
  Appointment,
  AppointmentStatus,
  AppointmentType,
  Invite,
  Reminder,
} from "../models/types";

interface AppointmentFilters {
  startDate?: string;
  endDate?: string;
  status?: AppointmentStatus;
  type?: AppointmentType;
  page?: number;
  pageSize?: number;
}

interface AppointmentInput {
  title: string;
  description?: string;
  startTime: string;
  endTime: string;
  location?: string;
  type?: AppointmentType;
  status?: AppointmentStatus;
  color?: string;
  createdByAI?: boolean;
  aiContext?: Record<string, unknown>;
  metadata?: Record<string, unknown>;
  invites?: { email: string; message?: string }[];
}

function mapAppointment(raw: any): Appointment {
  return {
    id: raw.id,
    userId: raw.user_id,
    title: raw.title,
    description: raw.description,
    startTime: raw.start_time,
    endTime: raw.end_time,
    location: raw.location,
    type: raw.type,
    status: raw.status,
    color: raw.color ?? "#3B82F6",
    createdByAI: raw.created_by_ai ?? false,
    aiContext: raw.ai_context ?? {},
    metadata: raw.metadata ?? {},
    createdAt: raw.created_at,
    updatedAt: raw.updated_at,
  };
}

function mapInvite(raw: any): Invite {
  return {
    id: raw.id,
    appointmentId: raw.appointment_id,
    email: raw.email,
    invitedUserId: raw.invited_user_id,
    status: raw.status,
    invitedBy: raw.invited_by,
    message: raw.message,
    respondedAt: raw.responded_at,
    createdAt: raw.created_at,
  };
}

function mapReminder(raw: any): Reminder {
  return {
    id: raw.id,
    appointmentId: raw.appointment_id,
    userId: raw.user_id,
    reminderTime: raw.reminder_time,
    message: raw.message,
    channel: raw.channel,
    sent: raw.sent,
    sentAt: raw.sent_at,
    error: raw.error,
    createdAt: raw.created_at,
  };
}

export async function listAppointments(
  userId: string,
  filters: AppointmentFilters
) {
  const page = filters.page ?? 1;
  const pageSize = filters.pageSize ?? 20;
  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;

  let query = supabaseClient
    .from("appointments")
    .select("*", { count: "exact" })
    .eq("user_id", userId)
    .order("start_time", { ascending: true })
    .range(from, to);

  if (filters.startDate) {
    query = query.gte("start_time", filters.startDate);
  }
  if (filters.endDate) {
    query = query.lte("end_time", filters.endDate);
  }
  if (filters.status) {
    query = query.eq("status", filters.status);
  }
  if (filters.type) {
    query = query.eq("type", filters.type);
  }

  const { data, error, count } = await query;
  if (error || !data) {
    const err: any = new Error(error?.message ?? "Failed to fetch appointments");
    err.status = 400;
    throw err;
  }

  return {
    appointments: data.map(mapAppointment),
    total: count ?? data.length,
    page,
    pageSize,
  };
}

export async function getAppointmentById(userId: string, id: string) {
  const { data, error } = await supabaseClient
    .from("appointments")
    .select("*, invites(*), reminders(*), appointment_history(*)")
    .eq("user_id", userId)
    .eq("id", id)
    .maybeSingle();

  if (error || !data) {
    const err: any = new Error("Appointment not found");
    err.status = 404;
    throw err;
  }

  return {
    appointment: mapAppointment(data),
    invites: (data.invites ?? []).map(mapInvite),
    reminders: (data.reminders ?? []).map(mapReminder),
    history: data.appointment_history ?? [],
  };
}

async function checkConflicts(
  userId: string,
  startTime: string,
  endTime: string,
  appointmentId?: string
) {
  let query = supabaseClient
    .from("appointments")
    .select("*")
    .eq("user_id", userId)
    .not("status", "eq", "cancelled")
    .lt("start_time", endTime)
    .gt("end_time", startTime);

  if (appointmentId) {
    query = query.neq("id", appointmentId);
  }

  const { data, error } = await query;
  if (error) {
    const err: any = new Error(error.message);
    err.status = 400;
    throw err;
  }

  return data?.map(mapAppointment) ?? [];
}

export async function createAppointment(
  userId: string,
  payload: AppointmentInput
) {
  const conflicts = await checkConflicts(
    userId,
    payload.startTime,
    payload.endTime
  );
  if (conflicts.length > 0) {
    const err: any = new Error("Scheduling conflict detected");
    err.status = 409;
    err.details = conflicts;
    throw err;
  }

  const { data, error } = await supabaseClient
    .from("appointments")
    .insert({
      user_id: userId,
      title: payload.title,
      description: payload.description,
      start_time: payload.startTime,
      end_time: payload.endTime,
      location: payload.location,
      type: payload.type ?? "meeting",
      status: payload.status ?? "scheduled",
      color: payload.color ?? "#3B82F6",
      created_by_ai: payload.createdByAI ?? false,
      ai_context: payload.aiContext ?? {},
      metadata: payload.metadata ?? {},
    })
    .select()
    .single();

  if (error || !data) {
    const err: any = new Error(error?.message ?? "Failed to create appointment");
    err.status = 400;
    throw err;
  }

  const appointment = mapAppointment(data);

  if (payload.invites && payload.invites.length > 0) {
    await supabaseClient
      .from("invites")
      .insert(
        payload.invites.map((invite) => ({
          appointment_id: appointment.id,
          email: invite.email,
          invited_by: userId,
          message: invite.message ?? null,
        }))
      )
      .throwOnError();
  }

  const { data: reminders } = await supabaseClient
    .from("reminders")
    .select("*")
    .eq("appointment_id", appointment.id);

  return {
    appointment,
    reminders: reminders?.map(mapReminder) ?? [],
  };
}

export async function updateAppointment(
  userId: string,
  appointmentId: string,
  updates: Partial<AppointmentInput>
) {
  if (updates.startTime && updates.endTime) {
    const conflicts = await checkConflicts(
      userId,
      updates.startTime,
      updates.endTime,
      appointmentId
    );
    if (conflicts.length > 0) {
      const err: any = new Error("Scheduling conflict detected");
      err.status = 409;
      err.details = conflicts;
      throw err;
    }
  }

  const payload: Record<string, unknown> = {};
  if (updates.title !== undefined) payload.title = updates.title;
  if (updates.description !== undefined) payload.description = updates.description;
  if (updates.startTime !== undefined) payload.start_time = updates.startTime;
  if (updates.endTime !== undefined) payload.end_time = updates.endTime;
  if (updates.location !== undefined) payload.location = updates.location;
  if (updates.type !== undefined) payload.type = updates.type;
  if (updates.status !== undefined) payload.status = updates.status;
  if (updates.color !== undefined) payload.color = updates.color;
  if (updates.createdByAI !== undefined)
    payload.created_by_ai = updates.createdByAI;
  if (updates.aiContext !== undefined) payload.ai_context = updates.aiContext;
  if (updates.metadata !== undefined) payload.metadata = updates.metadata;

  const { data, error } = await supabaseClient
    .from("appointments")
    .update(payload)
    .eq("id", appointmentId)
    .eq("user_id", userId)
    .select()
    .single();

  if (error || !data) {
    const err: any = new Error(error?.message ?? "Failed to update appointment");
    err.status = 400;
    throw err;
  }

  if (updates.invites) {
    await supabaseClient.from("invites").delete().eq("appointment_id", appointmentId);
    if (updates.invites.length > 0) {
      await supabaseClient
        .from("invites")
        .insert(
          updates.invites.map((invite) => ({
            appointment_id: appointmentId,
            email: invite.email,
            invited_by: userId,
            message: invite.message ?? null,
          }))
        )
        .throwOnError();
    }
  }

  return mapAppointment(data);
}

export async function deleteAppointment(userId: string, appointmentId: string) {
  const { error } = await supabaseClient
    .from("appointments")
    .delete()
    .eq("id", appointmentId)
    .eq("user_id", userId);

  if (error) {
    const err: any = new Error(error.message);
    err.status = 400;
    throw err;
  }

  return { message: "Appointment deleted successfully", notificationsSent: true };
}

