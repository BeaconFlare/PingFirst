import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth-admin";
import { prisma } from "@/lib/db";

export async function GET(request: NextRequest) {
  const session = await requireAdmin();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search") || "";
    const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10));
    const limit = Math.min(50, Math.max(10, parseInt(searchParams.get("limit") || "20", 10)));
    const skip = (page - 1) * limit;

    const where = search
      ? { name: { contains: search } }
      : {};

    const [bots, total] = await Promise.all([
      prisma.bot.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip,
        take: limit,
      }),
      prisma.bot.count({ where }),
    ]);

    const botsWithInterests = bots.map((b) => {
      let interests: string[] = [];
      try {
        interests = JSON.parse(b.interests || "[]");
      } catch {
        interests = [];
      }
      return { ...b, interests };
    });

    return NextResponse.json({
      bots: botsWithInterests,
      pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
    });
  } catch (error) {
    console.error("Admin bots list error:", error);
    return NextResponse.json(
      { error: "Failed to fetch bots" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  const session = await requireAdmin();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { name, age, bio, interests, image, isActive } = body;

    if (!name || age == null) {
      return NextResponse.json(
        { error: "Name and age are required" },
        { status: 400 }
      );
    }

    const interestsStr = Array.isArray(interests)
      ? JSON.stringify(interests)
      : typeof interests === "string"
      ? interests
      : "[]";

    const bot = await prisma.bot.create({
      data: {
        name: String(name),
        age: parseInt(String(age), 10) || 0,
        bio: String(bio || ""),
        interests: interestsStr,
        image: image || null,
        isActive: isActive !== false,
      },
    });

    let parsedInterests: string[] = [];
    try {
      parsedInterests = JSON.parse(bot.interests || "[]");
    } catch {
      parsedInterests = [];
    }

    return NextResponse.json({ ...bot, interests: parsedInterests });
  } catch (error) {
    console.error("Admin bot create error:", error);
    return NextResponse.json(
      { error: "Failed to create bot" },
      { status: 500 }
    );
  }
}
