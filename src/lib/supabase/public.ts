import { createClient } from "@supabase/supabase-js";
import { getSupabasePublicConfig } from "./config";

/**
 * Stateless Supabase client for the public enquiry API route. It holds no
 * session and uses the anon/publishable key, so it can only INSERT enquiries
 * permitted by the public Row Level Security policy.
 */
export function createSupabaseAnonClient() {
  const config = getSupabasePublicConfig();
  if (!config) return null;

  return createClient(config.url, config.anonKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });
}
