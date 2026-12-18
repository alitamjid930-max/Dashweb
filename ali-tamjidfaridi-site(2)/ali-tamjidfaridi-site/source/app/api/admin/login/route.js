import { NextResponse } from "next/server";
import { readStore } from "../../../../lib/store";
import { COOKIE, tokenFor } from "../../../../lib/auth";

export async function POST(req) {
  const { password } = await req.json().catch(() => ({}));
  const { adminPassword } = readStore();

  if (!password || password !== adminPassword) {
    return NextResponse.json(
      { ok: false, error: "Wrong password — try again." },
      { status: 401 }
    );
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, tokenFor(adminPassword), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });
  return res;
}
