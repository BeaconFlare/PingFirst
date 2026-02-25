import { NextRequest, NextResponse } from "next/server";
import { requireUser } from "@/lib/auth-user";
import { prisma } from "@/lib/db";

export async function GET(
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
      include: {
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

    // Mark as read for user
    if (chat.userUnreadCount > 0) {
      await prisma.chat.update({
        where: { id: chatId },
        data: { userUnreadCount: 0 },
      });
    }

    const messages = chat.messages.map((m) => ({
      id: m.id,
      message: m.message,
      imageUrl: m.imageUrl,
      senderType: m.senderType,
      createdAt: m.createdAt,
      isFromBot: m.senderType === "operator",
    }));

    return NextResponse.json({
      chat: {
        id: chat.id,
        botId: chat.botId,
        bot: chat.bot,
        messages,
      },
    });
  } catch (error) {
    console.error("Chat get error:", error);
    return NextResponse.json({ error: "Failed to fetch chat" }, { status: 500 });
  }
}
