import { NextRequest, NextResponse } from "next/server";
import { isAuthed } from "@/lib/portal-auth";
import { setOrderStatus, listOrders } from "@/lib/portal-db";

const STATUSES = ["new", "preparing", "ready", "served"];

export async function PATCH(req: NextRequest) {
  if (!isAuthed(req))
    return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
  const { id, status } = await req.json().catch(() => ({}));
  if (!id || !STATUSES.includes(status)) {
    return NextResponse.json({ error: "Invalid payload." }, { status: 400 });
  }
  setOrderStatus(Number(id), status);
  return NextResponse.json({ ok: true, orders: listOrders() });
}
