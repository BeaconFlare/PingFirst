import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth-user";

export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await requireUser();
  if (session) {
    redirect("/");
  }
  return <>{children}</>;
}
