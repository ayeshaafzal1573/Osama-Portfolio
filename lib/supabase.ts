import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let supabaseInstance: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient {
  if (supabaseInstance) return supabaseInstance;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    throw new Error(
      "Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env"
    );
  }

  const options: any = {
    auth: { persistSession: false, autoRefreshToken: false },
  };

  if (typeof window === "undefined") {
    try {
      const ws = require("ws");
      options.realtime = { transport: ws };
    } catch {
      options.realtime = { eventsPerSecond: 10 };
    }
  }

  supabaseInstance = createClient(url, key, options);
  return supabaseInstance;
}
