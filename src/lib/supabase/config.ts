export interface SupabasePublicConfig {
  url: string;
  anonKey: string;
}

/**
 * Reads the Supabase URL and anon/publishable key from environment variables.
 * Returns null when the project is not configured yet so callers can fail
 * gracefully instead of crashing the whole site.
 */
export function getSupabasePublicConfig(): SupabasePublicConfig | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  if (!url || !anonKey) return null;
  if (!/^https:\/\/[^\s]+$/i.test(url)) return null;
  return { url: url.replace(/\/$/, ""), anonKey };
}
