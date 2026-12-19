import { cache } from "react";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "./server";

export interface AdminSession {
  userId: string;
  email: string;
}

/**
 * Returns the signed-in admin session only when Supabase Auth recognizes the
 * user AND the database allowlist confirms the user is an admin. Authorization
 * is enforced here on the server in addition to Row Level Security.
 */
export const getAdminSession = cache(async (): Promise<AdminSession | null> => {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return null;

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user || !user.email) return null;

  const { data: isAdmin, error: adminError } = await supabase.rpc("is_admin");
  if (adminError || isAdmin !== true) return null;

  return { userId: user.id, email: user.email };
});

/** Server Component guard: redirects unauthenticated or non-admin users. */
export async function requireAdminPage(): Promise<AdminSession> {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");
  return session;
}
