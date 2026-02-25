import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth-admin";
import AdminSidebar from "../AdminSidebar";

export default async function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await requireAdmin();
  if (!session) {
    redirect("/admin/login");
  }

  return (
    <div className="flex h-screen overflow-hidden bg-background-light dark:bg-background-dark font-display text-slate-900 antialiased">
      <AdminSidebar />
      <main className="flex-1 overflow-y-auto w-full min-w-0">{children}</main>
    </div>
  );
}
