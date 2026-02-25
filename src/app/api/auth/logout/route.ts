import { NextResponse } from "next/server";
import { getUserSession } from "@/lib/auth-user";

export async function POST() {
  const session = await getUserSession();
  session.destroy();
  return NextResponse.json({ success: true });
}
