import { NextResponse } from "next/server";
import { requireUser } from "@/lib/auth-user";
import { prisma } from "@/lib/db";

export async function GET() {
  const session = await requireUser();
  if (!session) {
    return NextResponse.json({ error: "Login required" }, { status: 401 });
  }

  try {
    const swipes = await prisma.gameSwipe.findMany({
      where: {
        userId: session.userId,
        action: "accepted",
      },
      orderBy: { createdAt: "desc" },
      include: {
        bot: true,
      },
    });

    const matches = swipes.map((s) => ({
      id: s.bot.id,
      name: s.bot.name,
      age: s.bot.age,
      bio: s.bot.bio,
      image: s.bot.image || "",
      matchedAt: s.createdAt,
    }));

    return NextResponse.json({ matches });
  } catch (error) {
    console.error("Game matches error:", error);
    return NextResponse.json(
      { error: "Failed to fetch matches" },
      { status: 500 }
    );
  }
}
