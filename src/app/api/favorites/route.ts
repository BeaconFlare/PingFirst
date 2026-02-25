import { NextRequest, NextResponse } from "next/server";
import { requireUser } from "@/lib/auth-user";
import { prisma } from "@/lib/db";

export async function GET() {
  const session = await requireUser();
  if (!session) {
    return NextResponse.json({ favorites: [] });
  }

  try {
    const favorites = await prisma.favorite.findMany({
      where: { userId: session.userId },
      select: { botId: true },
    });
    return NextResponse.json({
      favorites: favorites.map((f) => f.botId),
    });
  } catch (error) {
    console.error("Favorites fetch error:", error);
    return NextResponse.json({ favorites: [] });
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

    await prisma.favorite.upsert({
      where: {
        userId_botId: { userId: session.userId, botId },
      },
      create: { userId: session.userId, botId },
      update: {},
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Favorite add error:", error);
    return NextResponse.json(
      { error: "Failed to add favorite" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  const session = await requireUser();
  if (!session) {
    return NextResponse.json({ error: "Login required" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const botId = searchParams.get("botId");
    if (!botId) {
      return NextResponse.json({ error: "botId required" }, { status: 400 });
    }

    await prisma.favorite.deleteMany({
      where: { userId: session.userId, botId },
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Favorite remove error:", error);
    return NextResponse.json(
      { error: "Failed to remove favorite" },
      { status: 500 }
    );
  }
}
