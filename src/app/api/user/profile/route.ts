import { NextRequest, NextResponse } from "next/server";
import { requireUser } from "@/lib/auth-user";
import { prisma } from "@/lib/db";
import bcrypt from "bcryptjs";

export async function PATCH(request: NextRequest) {
  const session = await requireUser();
  if (!session) {
    return NextResponse.json({ error: "Login required" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { name, email, currentPassword, newPassword } = body;

    const updates: { name?: string; email?: string | null; password?: string } = {};

    if (name !== undefined && typeof name === "string" && name.trim()) {
      updates.name = name.trim();
    }

    if (email !== undefined) {
      updates.email = typeof email === "string" ? (email.trim() || null) : null;
    }

    if (newPassword) {
      if (!currentPassword) {
        return NextResponse.json(
          { error: "Current password required to change password" },
          { status: 400 }
        );
      }
      const user = await prisma.user.findUnique({
        where: { id: session.userId },
        select: { password: true },
      });
      if (!user || !(await bcrypt.compare(currentPassword, user.password))) {
        return NextResponse.json({ error: "Current password is incorrect" }, { status: 400 });
      }
      if (newPassword.length < 6) {
        return NextResponse.json(
          { error: "New password must be at least 6 characters" },
          { status: 400 }
        );
      updates.password = await bcrypt.hash(newPassword, 10);
      }
    }

    if (Object.keys(updates).length === 0) {
      return NextResponse.json({ error: "No valid updates provided" }, { status: 400 });
    }

    const user = await prisma.user.update({
      where: { id: session.userId },
      data: updates,
      select: {
        id: true,
        name: true,
        username: true,
        email: true,
        credits: true,
        lastCreditReset: true,
      },
    });

    return NextResponse.json({
      user: {
        id: user.id,
        name: user.name,
        username: user.username,
        email: user.email,
        credits: user.credits,
        lastCreditReset: user.lastCreditReset,
      },
    });
  } catch (error) {
    console.error("Profile update error:", error);
    return NextResponse.json(
      { error: "Failed to update profile" },
      { status: 500 }
    );
  }
}
