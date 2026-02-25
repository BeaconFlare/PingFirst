import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth-admin";
import { prisma } from "@/lib/db";

export async function GET(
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
      include: {
        user: { select: { id: true, name: true, username: true } },
        bot: { select: { id: true, name: true, image: true } },
        messages: {
          orderBy: { createdAt: "asc" },
          take: 100,
          select: {
            id: true,
            message: true,
            imageUrl: true,
            senderType: true,
            createdAt: true,
          },
        },
      },
    });

    if (!chat) {
      return NextResponse.json({ error: "Chat not found" }, { status: 404 });
    }

    // Mark as read for admin
    if (chat.adminUnreadCount > 0) {
      await prisma.chat.update({
        where: { id: chatId },
        data: { adminUnreadCount: 0 },
      });
    }

    const messages = chat.messages.map((m) => ({
      id: m.id,
      message: m.message,
      imageUrl: m.imageUrl,
      senderType: m.senderType,
      createdAt: m.createdAt,
      isFromUser: m.senderType === "user",
    }));

    return NextResponse.json({
      chat: {
        id: chat.id,
        userId: chat.userId,
        botId: chat.botId,
        user: chat.user,
        bot: chat.bot,
        messages,
      },
    });
  } catch (error) {
    console.error("Admin chat get error:", error);
    return NextResponse.json({ error: "Failed to fetch chat" }, { status: 500 });
  }
}
