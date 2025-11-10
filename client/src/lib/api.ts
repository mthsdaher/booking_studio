const API_URL =
  import.meta.env.VITE_API_URL?.replace(/\/$/, "") ||
  "http://localhost:5000/api/v1";

const ACCESS_TOKEN_KEY = "booking.accessToken";
const REFRESH_TOKEN_KEY = "booking.refreshToken";

let accessToken = localStorage.getItem(ACCESS_TOKEN_KEY);
let refreshToken = localStorage.getItem(REFRESH_TOKEN_KEY);

export function setSessionTokens({
  access_token,
  refresh_token,
}: {
  access_token: string;
  refresh_token?: string | null;
}) {
  accessToken = access_token;
  if (access_token) {
    localStorage.setItem(ACCESS_TOKEN_KEY, access_token);
  } else {
    localStorage.removeItem(ACCESS_TOKEN_KEY);
  }

  if (refresh_token) {
    refreshToken = refresh_token;
    localStorage.setItem(REFRESH_TOKEN_KEY, refresh_token);
  }
}

export function clearSessionTokens() {
  accessToken = null;
  refreshToken = null;
  localStorage.removeItem(ACCESS_TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
}

export function getAccessToken() {
  return accessToken;
}

export function getRefreshToken() {
  return refreshToken;
}

type RequestInitExt = RequestInit & {
  raw?: boolean;
};

export async function apiFetch<T = unknown>(
  path: string,
  { raw, headers, ...options }: RequestInitExt = {}
): Promise<T> {
  const url = path.startsWith("http") ? path : `${API_URL}${path}`;

  const response = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(headers ?? {}),
      ...(accessToken
        ? {
            Authorization: `Bearer ${accessToken}`,
          }
        : {}),
    },
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || response.statusText);
  }

  if (raw) {
    return response as unknown as T;
  }

  const text = await response.text();
  return text ? (JSON.parse(text) as T) : (undefined as T);
}

export { API_URL };

