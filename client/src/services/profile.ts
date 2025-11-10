import { apiFetch } from "@/lib/api";
import type { Profile, UserStats } from "@shared/types";

export async function getProfile() {
  const data = await apiFetch<{ profile: Profile }>("/users/profile");
  return data.profile;
}

export async function updateProfile(payload: Partial<Profile>) {
  const data = await apiFetch<{ profile: Profile }>("/users/profile", {
    method: "PUT",
    body: JSON.stringify(payload),
  });
  return data.profile;
}

export async function getUserStats() {
  const data = await apiFetch<{ stats: UserStats }>("/users/stats");
  return data.stats;
}

