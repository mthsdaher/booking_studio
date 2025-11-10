import { createClient } from "@supabase/supabase-js";
import { env } from "./env";
import { logger } from "./logger";

function normalizeSupabaseUrl(input: string) {
  try {
    const parsed = new URL(input);
    // Supabase REST endpoints live at the project root; strip any dashboard path.
    const base = `${parsed.protocol}//${parsed.host}`;
    if (base !== input) {
      logger.warn(
        `[supabase] Normalised SUPABASE_URL from "${input}" to "${base}". ` +
          "If you copied the dashboard URL, prefer the Project API URL instead."
      );
    }
    return base.replace(/\/+$/, "");
  } catch {
    return input.replace(/\/+$/, "");
  }
}

const SUPABASE_URL = normalizeSupabaseUrl(env.SUPABASE_URL);

export const supabaseClient = createClient(
  SUPABASE_URL,
  env.SUPABASE_SERVICE_ROLE_KEY,
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
    global: {
      headers: {
        "x-client-info": "booking-backend",
      },
    },
  }
);

export const supabaseAnonClient = createClient(
  SUPABASE_URL,
  env.SUPABASE_ANON_KEY,
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  }
);

