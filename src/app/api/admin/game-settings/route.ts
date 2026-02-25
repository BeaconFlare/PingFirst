import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth-admin";
import { prisma } from "@/lib/db";

export async function GET() {
  const session = await requireAdmin();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const bots = await prisma.bot.findMany({
      orderBy: { name: "asc" },
      select: {
        id: true,
        name: true,
        image: true,
        isActive: true,
        inGameProfile: true,
      },
    });
    return NextResponse.json({ bots });
  } catch (error) {
    console.error("Game settings GET error:", error);
    return NextResponse.json(
      { error: "Failed to fetch game settings" },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  const session = await requireAdmin();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { botId, inGameProfile } = body;

    if (!botId || typeof inGameProfile !== "boolean") {
      return NextResponse.json(
        { error: "botId and inGameProfile (boolean) required" },
        { status: 400 }
      );
    }

    const bot = await prisma.bot.update({
      where: { id: botId },
      data: { inGameProfile },
    });

    return NextResponse.json({ bot });
  } catch (error) {
    console.error("Game settings PATCH error:", error);
    return NextResponse.json(
      { error: "Failed to update game settings" },
      { status: 500 }
    );
  }
}
