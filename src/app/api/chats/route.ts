import { NextRequest, NextResponse } from "next/server";
import { requireUser } from "@/lib/auth-user";
import { prisma } from "@/lib/db";

export async function GET() {
  const session = await requireUser();
  if (!session) {
    return NextResponse.json({ error: "Login required" }, { status: 401 });
  }

  try {
    const chats = await prisma.chat.findMany({
      where: { userId: session.userId },
      include: {
        bot: { select: { id: true, name: true, image: true } },
        messages: {
          orderBy: { createdAt: "desc" },
          take: 1,
          select: { message: true, imageUrl: true, createdAt: true, senderType: true },
        },
      },
      orderBy: { lastMessageAt: "desc" },
    });

    const list = chats.map((c) => ({
      id: c.id,
      botId: c.botId,
      bot: c.bot,
      lastMessage: c.messages[0]
        ? {
            message: c.messages[0].message,
            imageUrl: c.messages[0].imageUrl,
            createdAt: c.messages[0].createdAt,
            senderType: c.messages[0].senderType,
          }
        : null,
      lastMessageAt: c.lastMessageAt,
      userUnreadCount: c.userUnreadCount,
    }));

    return NextResponse.json({ chats: list });
  } catch (error) {
    console.error("Chats list error:", error);
    return NextResponse.json({ error: "Failed to fetch chats" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const session = await requireUser();
  if (!session) {
    return NextResponse.json({ error: "Login required" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { botId } = body;
    if (!botId) {
      return NextResponse.json({ error: "botId required" }, { status: 400 });
    }

    const bot = await prisma.bot.findUnique({
      where: { id: botId, isActive: true },
    });
    if (!bot) {
      return NextResponse.json({ error: "Bot not found" }, { status: 404 });
    }

    let chat = await prisma.chat.findUnique({
      where: {
        userId_botId: { userId: session.userId, botId },
      },
    });

    if (!chat) {
      chat = await prisma.chat.create({
        data: {
          userId: session.userId,
          botId,
          status: "active",
          lastMessageAt: new Date(),
        },
      });
    }

    return NextResponse.json({ chat: { id: chat.id, botId: chat.botId } });
  } catch (error) {
    console.error("Chat create error:", error);
    return NextResponse.json({ error: "Failed to create chat" }, { status: 500 });
  }
}
