import { AdminShell } from "@/components/admin/AdminShell";
import { requireAdminPage } from "@/lib/supabase/auth";

export default async function AdminDashboardLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const session = await requireAdminPage();
  return <AdminShell userEmail={session.email}>{children}</AdminShell>;
}
