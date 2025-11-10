import { apiFetch, setSessionTokens, clearSessionTokens } from "@/lib/api";
import type { Profile } from "@shared/types";

interface AuthResponse {
  user: Profile;
  session: {
    access_token: string;
    refresh_token: string | null;
    expires_in: number;
    token_type: string;
  };
}

export async function signup(payload: {
  email: string;
  password: string;
  fullName: string;
}) {
  const data = await apiFetch<AuthResponse>("/auth/signup", {
    method: "POST",
    body: JSON.stringify(payload),
  });

  setSessionTokens({
    access_token: data.session.access_token,
    refresh_token: data.session.refresh_token,
  });

  return data.user;
}

export async function login(payload: { email: string; password: string }) {
  const data = await apiFetch<AuthResponse>("/auth/login", {
    method: "POST",
    body: JSON.stringify(payload),
  });

  setSessionTokens({
    access_token: data.session.access_token,
    refresh_token: data.session.refresh_token,
  });

  return data.user;
}

export async function logout() {
  await apiFetch("/auth/logout", {
    method: "POST",
  }).catch(() => undefined);
  clearSessionTokens();
}

export async function forgotPassword(payload: { email: string }) {
  return apiFetch<{ message: string }>("/auth/forgot-password", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function resetPassword(payload: {
  token: string;
  password: string;
}) {
  return apiFetch<{ message: string }>("/auth/reset-password", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

