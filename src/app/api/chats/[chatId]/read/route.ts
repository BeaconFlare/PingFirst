import { NextRequest, NextResponse } from "next/server";
import { requireUser } from "@/lib/auth-user";
import { prisma } from "@/lib/db";

export async function POST(
  request: NextRequest,
  { params }: { params: { chatId: string } }
) {
  const session = await requireUser();
  if (!session) {
    return NextResponse.json({ error: "Login required" }, { status: 401 });
  }

  const chatId = params.chatId;
  if (!chatId) {
    return NextResponse.json({ error: "chatId required" }, { status: 400 });
  }

  try {
    const chat = await prisma.chat.findFirst({
      where: { id: chatId, userId: session.userId },
    });

    if (!chat) {
      return NextResponse.json({ error: "Chat not found" }, { status: 404 });
    }

    if (chat.userUnreadCount > 0) {
      await prisma.chat.update({
        where: { id: chatId },
        data: { userUnreadCount: 0 },
      });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Chat read error:", error);
    return NextResponse.json({ error: "Failed to mark read" }, { status: 500 });
  }
}
