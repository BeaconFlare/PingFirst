import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth-admin";
import { prisma } from "@/lib/db";

export async function GET(request: NextRequest) {
  const session = await requireAdmin();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const botId = searchParams.get("botId");

  try {
    const chats = await prisma.chat.findMany({
      where: botId ? { botId } : undefined,
      include: {
        user: { select: { id: true, name: true, username: true } },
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
      userId: c.userId,
      botId: c.botId,
      user: c.user,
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
      adminUnreadCount: c.adminUnreadCount,
    }));

    return NextResponse.json({ chats: list });
  } catch (error) {
    console.error("Admin chats list error:", error);
    return NextResponse.json({ error: "Failed to fetch chats" }, { status: 500 });
  }
}
