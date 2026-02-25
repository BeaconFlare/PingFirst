import { NextResponse } from "next/server";
import { requireUser } from "@/lib/auth-user";
import { prisma } from "@/lib/db";

const DAILY_SWIPE_LIMIT = 5;

export async function GET() {
  const session = await requireUser();
  if (!session) {
    return NextResponse.json({ error: "Login required" }, { status: 401 });
  }

  try {
    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);

    const swipesToday = await prisma.gameSwipe.count({
      where: {
        userId: session.userId,
        createdAt: { gte: startOfToday },
      },
    });

    if (swipesToday >= DAILY_SWIPE_LIMIT) {
      return NextResponse.json({
        profiles: [],
        limitReached: true,
        swipesToday,
        remainingToday: 0,
      });
    }

    const swipedBotIds = await prisma.gameSwipe
      .findMany({
        where: { userId: session.userId },
        select: { botId: true },
      })
      .then((rows) => rows.map((r) => r.botId));

    const remaining = DAILY_SWIPE_LIMIT - swipesToday;

    const [allBots, inGameCount] = await Promise.all([
      prisma.bot.findMany({
        where: {
          inGameProfile: true,
          isActive: true,
          id: { notIn: swipedBotIds },
        },
      }),
      prisma.bot.count({
        where: { inGameProfile: true, isActive: true },
      }),
    ]);

    const shuffled = [...allBots].sort(() => Math.random() - 0.5);
    const bots = shuffled.slice(0, remaining);

    const allSwiped = inGameCount > 0 && allBots.length === 0;

    const profiles = bots.map((bot) => ({
      id: bot.id,
      name: bot.name,
      age: bot.age,
      bio: bot.bio,
      image: bot.image || "",
    }));

    return NextResponse.json({
      profiles,
      limitReached: false,
      allSwiped,
      swipesToday,
      remainingToday: remaining - profiles.length,
    });
  } catch (error) {
    console.error("Game profiles error:", error);
    return NextResponse.json(
      { error: "Failed to fetch profiles" },
      { status: 500 }
    );
  }
}
