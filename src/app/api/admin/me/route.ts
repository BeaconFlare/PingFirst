import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth-admin";

export async function GET() {
  const session = await requireAdmin();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ adminId: session.adminId });
}
