import { NextRequest, NextResponse } from "next/server";
import { isAuthed } from "@/lib/portal-auth";
import { summary, listOrders, listMenu } from "@/lib/portal-db";

export async function GET(req: NextRequest) {
  if (!isAuthed(req))
    return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
  return NextResponse.json({
    summary: summary(),
    orders: listOrders(),
    menu: listMenu(),
  });
}
