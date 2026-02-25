import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const bots = await prisma.bot.findMany({
      where: { isActive: true },
      orderBy: { createdAt: "desc" },
    });

    const today = new Date().toDateString();
    const botsWithOnline = bots.map((bot) => {
      const hash = (bot.id + today).split("").reduce((a, b) => {
        a = (a << 5) - a + b.charCodeAt(0);
        return a & a;
      }, 0);
      const online = Math.abs(hash) % 2 === 0;
      return {
        id: bot.id,
        name: bot.name,
        slug: bot.id,
        bio: bot.bio,
        image: bot.image,
        online,
        pulse: online && Math.abs(hash) % 4 === 0,
      };
    });

    return NextResponse.json(botsWithOnline);
  } catch (error) {
    console.error("Bots fetch error:", error);
    return NextResponse.json(
      { error: "Failed to fetch bots" },
      { status: 500 }
    );
  }
}
