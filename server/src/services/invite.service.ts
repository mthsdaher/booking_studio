import { supabaseClient } from "../config/supabase";
import type { Invite } from "../models/types";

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
    appointment: raw.appointments
      ? {
          id: raw.appointments.id,
          title: raw.appointments.title,
          startTime: raw.appointments.start_time,
          endTime: raw.appointments.end_time,
        }
      : undefined,
  };
}

export async function listInvites(
  user: { id: string; email: string },
  status?: string
) {
  let query = supabaseClient
    .from("invites")
    .select("*, appointments!inner (id, title, start_time, end_time)")
    .or(
      `email.eq.${user.email},invited_user_id.eq.${user.id}`
    )
    .order("created_at", { ascending: false });

  if (status) {
    query = query.eq("status", status);
  }

  const { data, error } = await query;
  if (error || !data) {
    const err: any = new Error(error?.message ?? "Failed to load invites");
    err.status = 400;
    throw err;
  }

  return data.map(mapInvite);
}

export async function respondToInvite(
  inviteId: string,
  user: { id: string; email: string },
  status: "accepted" | "declined",
  message?: string
) {
  const { data: invite, error: inviteError } = await supabaseClient
    .from("invites")
    .select("*")
    .eq("id", inviteId)
    .maybeSingle();

  if (inviteError || !invite) {
    const err: any = new Error("Invite not found");
    err.status = 404;
    throw err;
  }

  if (invite.email !== user.email && invite.invited_user_id !== user.id) {
    const err: any = new Error("Not authorized to respond to this invite");
    err.status = 403;
    throw err;
  }

  const { data, error } = await supabaseClient
    .from("invites")
    .update({
      status,
      message: message ?? invite.message,
      responded_at: new Date().toISOString(),
      invited_user_id: invite.invited_user_id ?? user.id,
    })
    .eq("id", inviteId)
    .select()
    .single();

  if (error || !data) {
    const err: any = new Error(error?.message ?? "Failed to update invite");
    err.status = 400;
    throw err;
  }

  return mapInvite(data);
}

