import { NextRequest, NextResponse } from "next/server";
import { requireUser } from "@/lib/auth-user";
import { prisma } from "@/lib/db";

const WYNK_COST = 10;
const WYNK_MESSAGE = "😉"; // wink emoji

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

    const user = await prisma.user.findUnique({
      where: { id: session.userId },
      select: { credits: true, lastCreditReset: true, bannedAt: true },
    });

    if (!user || user.bannedAt) {
      return NextResponse.json({ error: "Account suspended" }, { status: 403 });
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const lastReset = new Date(user.lastCreditReset);
    lastReset.setHours(0, 0, 0, 0);

    let credits = user.credits;
    if (today > lastReset) {
      credits = 100;
      await prisma.user.update({
        where: { id: session.userId },
        data: { credits: 100, lastCreditReset: today },
      });
    }

    if (credits < WYNK_COST) {
      return NextResponse.json(
        { error: "You've used today's sparks ✨ Come back tomorrow." },
        { status: 400 }
      );
    }

    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);
    const wynkCount = await prisma.message.count({
      where: {
        message: WYNK_MESSAGE,
        senderType: "user",
        createdAt: { gte: startOfToday },
        chat: { userId: session.userId },
      },
    });
    if (wynkCount >= 2) {
      return NextResponse.json(
        { error: "You can only send 2 Wynks per day. Come back tomorrow! 😉" },
        { status: 400 }
      );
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

    const { msg, updatedUser } = await prisma.$transaction(async (tx) => {
      await tx.user.update({
        where: { id: session.userId },
        data: { credits: { decrement: WYNK_COST } },
      });
      const m = await tx.message.create({
        data: {
          chatId: chat.id,
          senderType: "user",
          senderId: session.userId,
          message: WYNK_MESSAGE,
          creditsDeducted: WYNK_COST,
        },
      });
      await tx.chat.update({
        where: { id: chat.id },
        data: { lastMessageAt: new Date(), status: "active", adminUnreadCount: { increment: 1 } },
      });
      const u = await tx.user.findUnique({
        where: { id: session.userId },
        select: { credits: true },
      });
      return { msg: m, updatedUser: u };
    });

    // Broadcast to chat room so it appears in real-time
    const io = (global as unknown as { io?: { to: (r: string) => { emit: (e: string, d: unknown) => void } } }).io;
    if (io) {
      io.to(`chat:${chat.id}`).emit("message:new", {
        id: msg.id,
        message: msg.message,
        imageUrl: null,
        senderType: "user",
        createdAt: msg.createdAt,
        isFromBot: false,
      });
    }

    return NextResponse.json({
      success: true,
      credits: updatedUser?.credits ?? credits - WYNK_COST,
      chatId: chat.id,
    });
  } catch (error) {
    console.error("Wynk error:", error);
    return NextResponse.json(
      { error: "Failed to send Wynk" },
      { status: 500 }
    );
  }
}
