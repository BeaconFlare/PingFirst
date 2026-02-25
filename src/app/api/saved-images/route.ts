import { NextRequest, NextResponse } from "next/server";
import { requireUser } from "@/lib/auth-user";
import { prisma } from "@/lib/db";

export async function GET() {
  const session = await requireUser();
  if (!session) {
    return NextResponse.json({ error: "Login required" }, { status: 401 });
  }

  try {
    const saved = await prisma.savedImage.findMany({
      where: { userId: session.userId },
      include: { bot: { select: { id: true, name: true } } },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({
      images: saved.map((s) => ({
        id: s.id,
        imageUrl: s.imageUrl,
        botId: s.botId,
        botName: s.bot.name,
        chatId: s.chatId,
        createdAt: s.createdAt,
      })),
    });
  } catch (error) {
    console.error("Saved images error:", error);
    return NextResponse.json({ error: "Failed to fetch" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const session = await requireUser();
  if (!session) {
    return NextResponse.json({ error: "Login required" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { imageUrl, botId, chatId } = body;
    if (!imageUrl || !botId || !chatId) {
      return NextResponse.json(
        { error: "imageUrl, botId, chatId required" },
        { status: 400 }
      );
    }

    const chat = await prisma.chat.findFirst({
      where: { id: chatId, userId: session.userId, botId },
    });
    if (!chat) {
      return NextResponse.json({ error: "Chat not found" }, { status: 404 });
    }

    await prisma.savedImage.create({
      data: {
        userId: session.userId,
        botId,
        chatId,
        imageUrl,
      },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Save image error:", error);
    return NextResponse.json({ error: "Failed to save" }, { status: 500 });
  }
}
