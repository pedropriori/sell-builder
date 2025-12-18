import { db } from "@/lib/db";
import { encrypt } from "@/lib/auth";
import argon2 from "argon2";
import { NextResponse } from "next/server";
import { z } from "zod";

const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, password } = registerSchema.parse(body);

    const existingUser = await db.user.findUnique({ where: { email } });
    if (existingUser) {
      return NextResponse.json(
        { message: "User already exists" },
        { status: 400 }
      );
    }

    const passwordHash = await argon2.hash(password);
    const user = await db.user.create({
      data: { name, email, passwordHash },
    });

    // Create session
    const session = await encrypt({ id: user.id, email: user.email });

    const response = NextResponse.json(
      { message: "User created", user: { id: user.id, name: user.name, email: user.email } },
      { status: 201 }
    );

    response.cookies.set("session", session, {
      httpOnly: true,
      expires: new Date(Date.now() + 24 * 60 * 60 * 1000), // 1 day
    });

    return response;
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Something went wrong" }, { status: 500 });
  }
}
