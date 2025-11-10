import jwt from "jsonwebtoken";
import { supabaseAnonClient, supabaseClient } from "../config/supabase";
import { env } from "../config/env";
import type { Profile } from "../models/types";

const DEFAULT_TIMEZONE = "America/Sao_Paulo";

function mapProfile(raw: any): Profile {
  return {
    id: raw.id,
    email: raw.email,
    fullName: raw.full_name ?? undefined,
    avatarUrl: raw.avatar_url ?? undefined,
    timezone: raw.timezone ?? DEFAULT_TIMEZONE,
    notificationPreferences: raw.notification_preferences ?? {
      email: true,
      inApp: true,
      reminderTime: "1h",
    },
    aiPreferences: raw.ai_preferences ?? {
      enabled: true,
      suggestTimes: true,
      naturalLanguage: true,
    },
    createdAt: raw.created_at,
    updatedAt: raw.updated_at,
  };
}

export async function signUp({
  email,
  password,
  fullName,
}: {
  email: string;
  password: string;
  fullName: string;
}) {
  const { data, error } = await supabaseClient.auth.admin.createUser({
    email,
    password,
    user_metadata: { full_name: fullName },
    email_confirm: true,
  });

  if (error || !data.user) {
    const err: any = new Error(error?.message ?? "Unable to create user");
    err.status = 400;
    throw err;
  }

  await supabaseClient
    .from("profiles")
    .insert({
      id: data.user.id,
      email,
      full_name: fullName,
      timezone: DEFAULT_TIMEZONE,
    })
    .throwOnError();

  const signIn = await supabaseAnonClient.auth.signInWithPassword({
    email,
    password,
  });
  if (signIn.error || !signIn.data.session) {
    const err: any = new Error(signIn.error?.message ?? "Login failed");
    err.status = 400;
    throw err;
  }

  const profile = await getProfileByUserId(data.user.id);

  return {
    user: profile,
    session: signIn.data.session,
  };
}

export async function signIn({
  email,
  password,
}: {
  email: string;
  password: string;
}) {
  const result = await supabaseAnonClient.auth.signInWithPassword({
    email,
    password,
  });

  if (result.error || !result.data.session || !result.data.user) {
    const err: any = new Error(result.error?.message ?? "Invalid credentials");
    err.status = 401;
    throw err;
  }

  const profile = await getProfileByUserId(result.data.user.id);
  return {
    user: profile,
    session: result.data.session,
  };
}

export async function signOut(_accessToken?: string) {
  return { success: true };
}

export async function sendPasswordReset(email: string) {
  const { error } = await supabaseAnonClient.auth.resetPasswordForEmail(email, {
    redirectTo: `${process.env.APP_URL ?? "http://localhost:5173"}/reset-password`,
  });
  if (error) {
    const err: any = new Error(error.message);
    err.status = 400;
    throw err;
  }
  return { message: "Password reset email sent" };
}

export async function resetPassword(token: string, password: string) {
  const decoded = jwt.decode(token) as { sub?: string } | null;
  if (!decoded?.sub) {
    const err: any = new Error("Invalid token");
    err.status = 400;
    throw err;
  }

  const { error } = await supabaseClient.auth.admin.updateUserById(decoded.sub, {
    password,
  });
  if (error) {
    const err: any = new Error(error.message);
    err.status = 400;
    throw err;
  }

  return { message: "Password reset successful" };
}

export async function getProfileByUserId(userId: string): Promise<Profile> {
  const { data, error } = await supabaseClient
    .from("profiles")
    .select("*")
    .eq("id", userId)
    .single();

  if (error || !data) {
    const err: any = new Error("Profile not found");
    err.status = 404;
    throw err;
  }

  return mapProfile(data);
}

export async function updateProfile(
  userId: string,
  updates: Partial<Profile>
) {
  const payload: Record<string, unknown> = {};
  if (updates.fullName !== undefined) payload.full_name = updates.fullName;
  if (updates.timezone !== undefined) payload.timezone = updates.timezone;
  if (updates.notificationPreferences !== undefined)
    payload.notification_preferences = updates.notificationPreferences;
  if (updates.aiPreferences !== undefined)
    payload.ai_preferences = updates.aiPreferences;

  const { data, error } = await supabaseClient
    .from("profiles")
    .update(payload)
    .eq("id", userId)
    .select()
    .single();

  if (error || !data) {
    const err: any = new Error(error?.message ?? "Failed to update profile");
    err.status = 400;
    throw err;
  }

  return mapProfile(data);
}

export async function getUserStats(userId: string) {
  const { data, error } = await supabaseClient
    .from("appointments")
    .select(
      "id,start_time,end_time,status,type,created_by_ai"
    )
    .eq("user_id", userId);

  if (error || !data) {
    const err: any = new Error(error?.message ?? "Failed to load stats");
    err.status = 400;
    throw err;
  }

  const now = new Date();
  const startOfWeek = new Date(now);
  startOfWeek.setDate(now.getDate() - now.getDay());
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const fourWeeksAgo = new Date(now);
  fourWeeksAgo.setDate(now.getDate() - 28);

  const totalAppointments = data.length;
  const upcomingAppointments = data.filter(
    (appt) => new Date(appt.start_time) > now && appt.status === "scheduled"
  ).length;
  const completedAppointments = data.filter(
    (appt) => appt.status === "completed"
  ).length;
  const cancelledAppointments = data.filter(
    (appt) => appt.status === "cancelled"
  ).length;
  const thisWeek = data.filter(
    (appt) =>
      new Date(appt.start_time) >= startOfWeek &&
      new Date(appt.start_time) <= now
  ).length;
  const thisMonth = data.filter(
    (appt) =>
      new Date(appt.start_time) >= startOfMonth &&
      new Date(appt.start_time) <= now
  ).length;
  const aiCreatedAppointments = data.filter((appt) => appt.created_by_ai).length;

  const recent = data.filter(
    (appt) => new Date(appt.start_time) >= fourWeeksAgo
  );
  const totalWeeksTracked =
    Math.max(
      1,
      Math.ceil(
        (now.getTime() - fourWeeksAgo.getTime()) / (1000 * 60 * 60 * 24 * 7)
      )
    ) ?? 1;
  const averageAppointmentsPerWeek = Number(
    (recent.length / totalWeeksTracked).toFixed(2)
  );

  const typeCount = data.reduce<Record<string, number>>((acc, appt) => {
    acc[appt.type] = (acc[appt.type] ?? 0) + 1;
    return acc;
  }, {});
  const mostCommonType =
    Object.entries(typeCount).sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;

  const dayCount = data.reduce<Record<string, number>>((acc, appt) => {
    const day = new Date(appt.start_time)
      .toLocaleDateString("en-US", { weekday: "long" })
      .toLowerCase();
    acc[day] = (acc[day] ?? 0) + 1;
    return acc;
  }, {});
  const busiestDayOfWeek =
    Object.entries(dayCount).sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;

  return {
    totalAppointments,
    upcomingAppointments,
    completedAppointments,
    cancelledAppointments,
    thisWeek,
    thisMonth,
    aiCreatedAppointments,
    averageAppointmentsPerWeek,
    mostCommonType,
    busiestDayOfWeek,
  };
}

