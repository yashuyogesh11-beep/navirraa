import { AdminShell } from "@/components/admin/AdminShell";
import { requireAdminPage } from "@/lib/supabase/auth";

export default async function AdminDashboardLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  await requireAdminPage();
  return <AdminShell>{children}</AdminShell>;
}
