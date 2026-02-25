import { NextRequest, NextResponse } from "next/server";
import { requireUser } from "@/lib/auth-user";
import { prisma } from "@/lib/db";

const MESSAGE_CREDIT_COST = 1;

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
    const body = await request.json();
    const { message, imageUrl } = body;

    const chat = await prisma.chat.findFirst({
      where: { id: chatId, userId: session.userId },
      include: { bot: true },
    });

    if (!chat) {
      return NextResponse.json({ error: "Chat not found" }, { status: 404 });
    }

    const hasContent = (message && String(message).trim()) || imageUrl;
    if (!hasContent) {
      return NextResponse.json({ error: "Message or image required" }, { status: 400 });
    }

    let creditsDeducted = 0;
    if (message && String(message).trim()) {
      const user = await prisma.user.findUnique({
        where: { id: session.userId },
        select: { credits: true, bannedAt: true },
      });
      if (!user || user.bannedAt) {
        return NextResponse.json({ error: "Account suspended" }, { status: 403 });
      }
      if (user.credits < MESSAGE_CREDIT_COST) {
        return NextResponse.json(
          { error: "Not enough sparks. Come back tomorrow!" },
          { status: 400 }
        );
      }
      creditsDeducted = MESSAGE_CREDIT_COST;
    }

    const { msg, credits: updatedCredits } = await prisma.$transaction(async (tx) => {
      const m = await tx.message.create({
        data: {
          chatId,
          senderType: "user",
          senderId: session.userId,
          message: message?.trim() || "",
          imageUrl: imageUrl || null,
          creditsDeducted,
        },
      });
      await tx.chat.update({
        where: { id: chatId },
        data: {
          lastMessageAt: new Date(),
          status: "active",
          adminUnreadCount: { increment: 1 },
        },
      });
      let credits: number | undefined;
      if (creditsDeducted > 0) {
        const updated = await tx.user.update({
          where: { id: session.userId },
          data: { credits: { decrement: creditsDeducted } },
          select: { credits: true },
        });
        credits = updated.credits;
      }
      return { msg: m, credits };
    });

    // Broadcast via Socket.io
    const io = (global as unknown as { io?: { to: (r: string) => { emit: (e: string, d: unknown) => void } } }).io;
    if (io) {
      io.to(`chat:${chatId}`).emit("message:new", {
        id: msg.id,
        message: msg.message,
        imageUrl: msg.imageUrl,
        senderType: "user",
        createdAt: msg.createdAt,
        isFromBot: false,
      });
    }

    const response: { message: object; credits?: number } = {
      message: {
        id: msg.id,
        message: msg.message,
        imageUrl: msg.imageUrl,
        senderType: "user",
        createdAt: msg.createdAt,
        isFromBot: false,
      },
    };
    if (updatedCredits !== undefined) {
      response.credits = updatedCredits;
    }
    return NextResponse.json(response);
  } catch (error) {
    console.error("Message send error:", error);
    return NextResponse.json({ error: "Failed to send message" }, { status: 500 });
  }
}
