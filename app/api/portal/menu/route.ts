import { NextRequest, NextResponse } from "next/server";
import { isAuthed } from "@/lib/portal-auth";
import { upsertMenuItem, listMenu } from "@/lib/portal-db";

function clean(body: Record<string, unknown>) {
  const out: Record<string, unknown> = {};
  if (body.id) out.id = Number(body.id);
  if (typeof body.name === "string" && body.name.trim())
    out.name = String(body.name).slice(0, 120);
  if (typeof body.category === "string" && body.category.trim())
    out.category = String(body.category).slice(0, 60);
  if (body.price_p !== undefined) {
    const p = Math.round(Number(body.price_p));
    if (Number.isFinite(p) && p >= 0 && p <= 100000) out.price_p = p;
  }
  if (body.stock !== undefined) {
    const s = Math.round(Number(body.stock));
    if (Number.isFinite(s) && s >= 0 && s <= 100000) out.stock = s;
  }
  if (body.active !== undefined) out.active = body.active ? 1 : 0;
  return out;
}

export async function POST(req: NextRequest) {
  if (!isAuthed(req))
    return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
  const body = clean(await req.json().catch(() => ({})));
  if (!body.name || body.price_p === undefined || !body.category) {
    return NextResponse.json(
      { error: "Name, category and price are required." },
      { status: 400 }
    );
  }
  upsertMenuItem(body);
  return NextResponse.json({ ok: true, menu: listMenu() }, { status: 201 });
}

export async function PATCH(req: NextRequest) {
  if (!isAuthed(req))
    return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
  const body = clean(await req.json().catch(() => ({})));
  if (!body.id)
    return NextResponse.json({ error: "Missing id." }, { status: 400 });
  upsertMenuItem(body);
  return NextResponse.json({ ok: true, menu: listMenu() });
}
