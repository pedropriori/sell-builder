import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";

export async function middleware(request: Request) {
  const session = await getSession();
  const url = new URL(request.url);

  // If trying to access /app without session, redirect to login
  if (url.pathname.startsWith("/app") && !session) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // If trying to access /login or /register with session, redirect to /app
  if ((url.pathname === "/login" || url.pathname === "/register") && session) {
    return NextResponse.redirect(new URL("/app", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/app/:path*", "/login", "/register"],
};
