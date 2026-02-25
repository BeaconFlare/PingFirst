import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth-admin";

export async function POST() {
  const session = await getAdminSession();
  session.destroy();
  return NextResponse.json({ success: true });
}
