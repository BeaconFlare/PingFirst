import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth-admin";
import { prisma } from "@/lib/db";

export async function POST(
  request: NextRequest,
  { params }: { params: { chatId: string } }
) {
  const session = await requireAdmin();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const chatId = params.chatId;
  if (!chatId) {
    return NextResponse.json({ error: "chatId required" }, { status: 400 });
  }

  try {
    const chat = await prisma.chat.findFirst({
      where: { id: chatId },
    });

    if (!chat) {
      return NextResponse.json({ error: "Chat not found" }, { status: 404 });
    }

    if (chat.adminUnreadCount > 0) {
      await prisma.chat.update({
        where: { id: chatId },
        data: { adminUnreadCount: 0 },
      });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Admin chat read error:", error);
    return NextResponse.json({ error: "Failed to mark read" }, { status: 500 });
  }
}
