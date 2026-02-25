import { NextRequest, NextResponse } from "next/server";
import { requireUser } from "@/lib/auth-user";
import { prisma } from "@/lib/db";

const DAILY_SWIPE_LIMIT = 5;

export async function POST(request: NextRequest) {
  const session = await requireUser();
  if (!session) {
    return NextResponse.json({ error: "Login required" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { botId, action } = body;

    if (!botId || !action) {
      return NextResponse.json(
        { error: "botId and action (accepted|rejected) required" },
        { status: 400 }
      );
    }

    if (action !== "accepted" && action !== "rejected") {
      return NextResponse.json(
        { error: "action must be accepted or rejected" },
        { status: 400 }
      );
    }

    const user = await prisma.user.findUnique({
      where: { id: session.userId },
      select: { bannedAt: true },
    });

    if (!user || user.bannedAt) {
      return NextResponse.json(
        { error: "Account suspended" },
        { status: 403 }
      );
    }

    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);

    const swipesToday = await prisma.gameSwipe.count({
      where: {
        userId: session.userId,
        createdAt: { gte: startOfToday },
      },
    });

    if (swipesToday >= DAILY_SWIPE_LIMIT) {
      return NextResponse.json(
        {
          error:
            "Come back tomorrow for more profiles and to win more credits.",
        },
        { status: 400 }
      );
    }

    const bot = await prisma.bot.findUnique({
      where: { id: botId, inGameProfile: true, isActive: true },
    });

    if (!bot) {
      return NextResponse.json(
        { error: "Profile not found or not in game" },
        { status: 404 }
      );
    }

    const existing = await prisma.gameSwipe.findUnique({
      where: {
        userId_botId: { userId: session.userId, botId },
      },
    });

    if (existing) {
      return NextResponse.json(
        { error: "Already swiped on this profile" },
        { status: 400 }
      );
    }

    await prisma.gameSwipe.create({
      data: {
        userId: session.userId,
        botId,
        action,
      },
    });

    const newSwipesToday = swipesToday + 1;
    const remainingToday = DAILY_SWIPE_LIMIT - newSwipesToday;

    return NextResponse.json({
      success: true,
      remainingSwipesToday: Math.max(0, remainingToday),
      limitReached: newSwipesToday >= DAILY_SWIPE_LIMIT,
    });
  } catch (error) {
    console.error("Game swipe error:", error);
    return NextResponse.json(
      { error: "Failed to record swipe" },
      { status: 500 }
    );
  }
}
