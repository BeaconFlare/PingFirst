import { NextResponse } from "next/server";
import { requireUser } from "@/lib/auth-user";
import { prisma } from "@/lib/db";

export async function GET() {
  const session = await requireUser();
  if (!session) {
    return NextResponse.json({ botIds: [] });
  }

  try {
    const chats = await prisma.chat.findMany({
      where: { userId: session.userId },
      select: { id: true, botId: true },
    });
    return NextResponse.json({
      botIds: chats.map((c) => c.botId),
      chats: chats.map((c) => ({ chatId: c.id, botId: c.botId })),
    });
  } catch (error) {
    console.error("Chats fetch error:", error);
    return NextResponse.json({ botIds: [] });
  }
}
