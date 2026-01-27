import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const record = await prisma.healthCheck.findFirst({
      orderBy: { checkedAt: "desc" },
    });

    return NextResponse.json({
      status: "ok",
      db: record
        ? { status: record.status, checkedAt: record.checkedAt }
        : null,
    });
  } catch (error) {
    return NextResponse.json(
      { status: "error", message: String(error) },
      { status: 500 },
    );
  }
}
