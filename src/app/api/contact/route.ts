import { NextResponse } from "next/server";

import { contactInfo, siteConfig } from "@/lib/data";

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface ContactPayload {
  name?: string;
  email?: string;
  message?: string;
  /** Honeypot — real users never fill this. */
  company?: string;
}

/**
 * Contact form endpoint.
 *
 * - Validates input server-side (never trust the client).
 * - If RESEND_API_KEY is configured, delivers the message via Resend.
 * - Otherwise responds with `{ fallback: true }` so the client opens the
 *   visitor's mail client — the form always "works" with zero setup.
 */
export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const name = (body.name ?? "").trim();
  const email = (body.email ?? "").trim();
  const message = (body.message ?? "").trim();

  // Silently accept honeypot hits to avoid tipping off bots.
  if (body.company) {
    return NextResponse.json({ ok: true });
  }

  if (name.length < 2 || !EMAIL_RE.test(email) || message.length < 10) {
    return NextResponse.json(
      { error: "Please complete all fields with valid values." },
      { status: 422 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL ?? contactInfo.email;

  // No mailer configured → tell the client to use the mailto fallback.
  if (!apiKey) {
    return NextResponse.json({ ok: true, fallback: true });
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: `${siteConfig.name} Portfolio <onboarding@resend.dev>`,
        to: [to],
        reply_to: email,
        subject: `New portfolio message from ${name}`,
        text: `${message}\n\n— ${name} (${email})`,
      }),
    });

    if (!res.ok) {
      // Fall back to mailto rather than failing the user outright.
      return NextResponse.json({ ok: true, fallback: true });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: true, fallback: true });
  }
}
