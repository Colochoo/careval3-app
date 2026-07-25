// Layout wrapped around every /admin page. It adds the admin nav bar (via
// AdminShell, which hides that nav on the login page).
import { AdminNav } from "@/components/admin/admin-nav";
import { AdminShell } from "@/components/admin/admin-shell";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AdminShell nav={<AdminNav />}>{children}</AdminShell>;
}
