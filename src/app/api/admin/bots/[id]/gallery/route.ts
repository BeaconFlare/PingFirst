import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth-admin";
import { prisma } from "@/lib/db";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = await requireAdmin();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const botId = params.id;
  if (!botId) {
    return NextResponse.json({ error: "botId required" }, { status: 400 });
  }

  try {
    const bot = await prisma.bot.findUnique({
      where: { id: botId },
    });
    if (!bot) {
      return NextResponse.json({ error: "Bot not found" }, { status: 404 });
    }

    const images = await prisma.botGallery.findMany({
      where: { botId },
      orderBy: { order: "asc" },
      select: { id: true, imageUrl: true, order: true },
    });

    return NextResponse.json({
      images: images.map((i) => ({ id: i.id, imageUrl: i.imageUrl })),
    });
  } catch (error) {
    console.error("Bot gallery get error:", error);
    return NextResponse.json(
      { error: "Failed to fetch gallery" },
      { status: 500 }
    );
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = await requireAdmin();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const botId = params.id;
  if (!botId) {
    return NextResponse.json({ error: "botId required" }, { status: 400 });
  }

  try {
    const body = await request.json();
    const { imageUrl } = body;
    if (!imageUrl || typeof imageUrl !== "string") {
      return NextResponse.json(
        { error: "imageUrl required" },
        { status: 400 }
      );
    }

    const bot = await prisma.bot.findUnique({
      where: { id: botId },
    });
    if (!bot) {
      return NextResponse.json({ error: "Bot not found" }, { status: 404 });
    }

    const maxOrder = await prisma.botGallery.aggregate({
      where: { botId },
      _max: { order: true },
    });
    const order = (maxOrder._max.order ?? -1) + 1;

    const image = await prisma.botGallery.create({
      data: { botId, imageUrl: imageUrl.trim(), order },
    });

    return NextResponse.json({
      image: { id: image.id, imageUrl: image.imageUrl, order: image.order },
    });
  } catch (error) {
    console.error("Bot gallery add error:", error);
    return NextResponse.json(
      { error: "Failed to add image" },
      { status: 500 }
    );
  }
}
