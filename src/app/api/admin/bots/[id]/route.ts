import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth-admin";
import { prisma } from "@/lib/db";
import { deleteLocalUpload } from "@/lib/upload";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = await requireAdmin();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const bot = await prisma.bot.findUnique({
      where: { id: params.id },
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

    return NextResponse.json({ ...bot, interests });
  } catch (error) {
    console.error("Admin bot get error:", error);
    return NextResponse.json(
      { error: "Failed to fetch bot" },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = await requireAdmin();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { name, age, bio, interests, image, isActive } = body;

    const existingBot = image !== undefined
      ? await prisma.bot.findUnique({
          where: { id: params.id },
          select: { image: true },
        })
      : null;

    const updateData: Record<string, unknown> = {};
    if (name !== undefined) updateData.name = String(name);
    if (age !== undefined) updateData.age = parseInt(String(age), 10);
    if (bio !== undefined) updateData.bio = String(bio);
    if (interests !== undefined) {
      updateData.interests = Array.isArray(interests)
        ? JSON.stringify(interests)
        : typeof interests === "string"
        ? interests
        : "[]";
    }
    if (image !== undefined) updateData.image = image || null;
    if (isActive !== undefined) updateData.isActive = Boolean(isActive);

    const bot = await prisma.bot.update({
      where: { id: params.id },
      data: updateData,
    });

    if (image !== undefined && existingBot?.image?.startsWith("/uploads/bots/")) {
      await deleteLocalUpload(existingBot.image);
    }

    let parsedInterests: string[] = [];
    try {
      parsedInterests = JSON.parse(bot.interests || "[]");
    } catch {
      parsedInterests = [];
    }

    return NextResponse.json({ ...bot, interests: parsedInterests });
  } catch (error) {
    console.error("Admin bot update error:", error);
    return NextResponse.json(
      { error: "Failed to update bot" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = await requireAdmin();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const bot = await prisma.bot.findUnique({
      where: { id: params.id },
      select: { image: true },
    });
    if (bot?.image) {
      await deleteLocalUpload(bot.image);
    }
    await prisma.bot.delete({
      where: { id: params.id },
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Admin bot delete error:", error);
    return NextResponse.json(
      { error: "Failed to delete bot" },
      { status: 500 }
    );
  }
}
