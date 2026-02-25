import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const bot = await prisma.bot.findUnique({
      where: { id: params.id, isActive: true },
    });

    if (!bot) {
      return NextResponse.json({ error: "Bot not found" }, { status: 404 });
    }

    let interests: string[] = [];
    try {
      interests = JSON.parse(bot.interests || "[]");
    } catch {
      interests = [];
    }

    const today = new Date().toDateString();
    const hash = (bot.id + today).split("").reduce((a, b) => {
      a = (a << 5) - a + b.charCodeAt(0);
      return a & a;
    }, 0);
    const online = Math.abs(hash) % 2 === 0;

    return NextResponse.json({
      id: bot.id,
      name: bot.name,
      age: bot.age,
      bio: bot.bio,
      interests,
      image: bot.image,
      online,
    });
  } catch (error) {
    console.error("Bot fetch error:", error);
    return NextResponse.json(
      { error: "Failed to fetch bot" },
      { status: 500 }
    );
  }
}
