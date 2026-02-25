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
    const body = await request.json();
    const { message, imageUrl } = body;

    const chat = await prisma.chat.findFirst({
      where: { id: chatId },
      include: { bot: true },
    });

    if (!chat) {
      return NextResponse.json({ error: "Chat not found" }, { status: 404 });
    }

    const hasContent = (message && String(message).trim()) || imageUrl;
    if (!hasContent) {
      return NextResponse.json({ error: "Message or image required" }, { status: 400 });
    }

    const msg = await prisma.$transaction(async (tx) => {
      const m = await tx.message.create({
        data: {
          chatId,
          senderType: "operator",
          senderId: session.adminId,
          message: message?.trim() || "",
          imageUrl: imageUrl || null,
          creditsDeducted: 0,
        },
      });
      await tx.chat.update({
        where: { id: chatId },
        data: {
          lastMessageAt: new Date(),
          status: "active",
          userUnreadCount: { increment: 1 },
        },
      });
      return m;
    });

    // Broadcast via Socket.io (user sees as from bot)
    const io = (global as unknown as { io?: { to: (r: string) => { emit: (e: string, d: unknown) => void } } }).io;
    if (io) {
      io.to(`chat:${chatId}`).emit("message:new", {
        id: msg.id,
        message: msg.message,
        imageUrl: msg.imageUrl,
        senderType: "operator",
        createdAt: msg.createdAt,
        isFromBot: true,
      });
    }

    return NextResponse.json({
      message: {
        id: msg.id,
        message: msg.message,
        imageUrl: msg.imageUrl,
        senderType: "operator",
        createdAt: msg.createdAt,
        isFromUser: false,
      },
    });
  } catch (error) {
    console.error("Admin message send error:", error);
    return NextResponse.json({ error: "Failed to send message" }, { status: 500 });
  }
}
