import { apiFetch } from "@/lib/api";
import type { Invite } from "@shared/types";

export async function listInvites(status?: string) {
  const query = status ? `?status=${encodeURIComponent(status)}` : "";
  const data = await apiFetch<{ invites: Invite[] }>(`/invites${query}`);
  return data.invites;
}

export async function respondInvite(
  id: string,
  payload: { status: "accepted" | "declined"; message?: string }
) {
  const data = await apiFetch<{ invite: Invite; notificationSent: boolean }>(
    `/invites/${id}/respond`,
    {
      method: "PUT",
      body: JSON.stringify(payload),
    }
  );
  return data.invite;
}

