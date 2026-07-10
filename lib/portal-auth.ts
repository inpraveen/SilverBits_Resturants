import { NextRequest } from "next/server";
import crypto from "crypto";

/* Demo-grade session auth for the owner portal.
   Token = HMAC of a static subject with the portal password as key,
   so restarting the server keeps sessions valid. Swap for a real
   auth provider before onboarding real restaurants. */

export const PORTAL_COOKIE = "rd_portal";
export const DEMO_EMAIL = "owner@osterialumina.co.uk";
const PASSWORD = process.env.PORTAL_DEMO_PASSWORD || "demo2026";

export function sessionToken() {
  return crypto.createHmac("sha256", PASSWORD).update("rd-owner-v1").digest("hex");
}

export function checkLogin(email: string, password: string) {
  return email.trim().toLowerCase() === DEMO_EMAIL && password === PASSWORD;
}

export function isAuthed(req: NextRequest) {
  return req.cookies.get(PORTAL_COOKIE)?.value === sessionToken();
}
