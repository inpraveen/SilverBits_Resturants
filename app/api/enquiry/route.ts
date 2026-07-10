import { NextRequest, NextResponse } from "next/server";
import {
  insertEnquiry,
  listEnquiries,
  updateStatus,
  deleteEnquiry,
} from "@/lib/db";

const ADMIN_KEY = process.env.ADMIN_KEY || "silverbits2026";

function authorised(req: NextRequest) {
  const key =
    req.nextUrl.searchParams.get("key") || req.headers.get("x-admin-key");
  return key === ADMIN_KEY;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const name = String(body.name ?? "").trim();
    const email = String(body.email ?? "").trim();
    if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Valid name and email are required." },
        { status: 400 }
      );
    }
    insertEnquiry({
      name,
      email,
      phone: body.phone ? String(body.phone).slice(0, 40) : undefined,
      business: body.business ? String(body.business).slice(0, 200) : undefined,
      interest: body.interest ? String(body.interest).slice(0, 200) : undefined,
      message: body.message ? String(body.message).slice(0, 4000) : undefined,
      source: body.source ? String(body.source).slice(0, 300) : undefined,
    });
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}

export async function GET(req: NextRequest) {
  if (!authorised(req))
    return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
  return NextResponse.json({ enquiries: listEnquiries() });
}

export async function PATCH(req: NextRequest) {
  if (!authorised(req))
    return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
  const { id, status } = await req.json();
  if (!id || !["new", "contacted", "closed"].includes(status)) {
    return NextResponse.json({ error: "Invalid payload." }, { status: 400 });
  }
  updateStatus(Number(id), status);
  return NextResponse.json({ ok: true });
}

export async function DELETE(req: NextRequest) {
  if (!authorised(req))
    return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
  const id = Number(req.nextUrl.searchParams.get("id"));
  if (!id) return NextResponse.json({ error: "Missing id." }, { status: 400 });
  deleteEnquiry(id);
  return NextResponse.json({ ok: true });
}
