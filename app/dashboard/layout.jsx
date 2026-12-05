import RequireAuth from "@/components/RequireAuth";
import DashboardShell from "@/components/dashboard/DashboardShell";

export const metadata = { title: "Dashboard" };

export default function DashboardLayout({ children }) {
  return (
    <RequireAuth>
      <DashboardShell>{children}</DashboardShell>
    </RequireAuth>
  );
}