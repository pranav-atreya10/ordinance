import { NextResponse } from "next/server";
import { z } from "zod";
import { dbEnabled, getSql } from "@/lib/db";

const Body = z.object({
  email: z.string().trim().toLowerCase().email().max(254),
  website: z.string().max(0).optional(), // honeypot: real people leave this empty
});

export async function POST(req: Request) {
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ ok: false, error: "Please enter a valid email." }, { status: 400 });

  // Never pretend to save an email we can't keep.
  const sql = dbEnabled() ? getSql() : null;
  if (!sql) return NextResponse.json({ ok: false, error: "The waitlist isn't connected yet. Please try again soon." }, { status: 503 });

  try {
    await sql`insert into waitlist (email) values (${parsed.data.email}) on conflict do nothing`;
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[waitlist]", e);
    return NextResponse.json({ ok: false, error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
