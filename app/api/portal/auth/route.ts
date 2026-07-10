import { NextRequest, NextResponse } from "next/server";
import {
  PORTAL_COOKIE,
  checkLogin,
  isAuthed,
  sessionToken,
} from "@/lib/portal-auth";

export async function POST(req: NextRequest) {
  const { email, password } = await req.json().catch(() => ({}));
  if (!checkLogin(String(email ?? ""), String(password ?? ""))) {
    return NextResponse.json(
      { error: "Invalid email or password." },
      { status: 401 }
    );
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set(PORTAL_COOKIE, sessionToken(), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 12,
  });
  return res;
}

export async function GET(req: NextRequest) {
  return isAuthed(req)
    ? NextResponse.json({ ok: true })
    : NextResponse.json({ error: "Unauthorised" }, { status: 401 });
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(PORTAL_COOKIE, "", { path: "/", maxAge: 0 });
  return res;
}
