import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth-admin";
import { prisma } from "@/lib/db";

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = await requireAdmin();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const user = await prisma.user.update({
      where: { id: params.id },
      data: {
        credits: 100,
        lastCreditReset: new Date(),
      },
    });
    return NextResponse.json({
      success: true,
      credits: user.credits,
      lastCreditReset: user.lastCreditReset,
    });
  } catch (error) {
    console.error("Admin user reset credits error:", error);
    return NextResponse.json(
      { error: "Failed to reset credits" },
      { status: 500 }
    );
  }
}
