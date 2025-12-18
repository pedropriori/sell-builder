import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json(null);

  const user = await db.user.findUnique({
    where: { id: session.id },
    select: { id: true, name: true, email: true },
  });

  return NextResponse.json(user);
}
