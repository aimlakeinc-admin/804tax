import { NextResponse } from "next/server";
import { business } from "@/config/business";
import { consultationSchema } from "@/lib/validation/consultation";

const rateStore = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 60 * 60 * 1000;

function rateLimit(ip: string) {
  const now = Date.now();
  const entry = rateStore.get(ip);
  if (!entry || entry.resetAt < now) {
    rateStore.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_LIMIT) return false;
  entry.count += 1;
  return true;
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "unknown";

  if (!rateLimit(ip)) {
    return NextResponse.json(
      { ok: false, message: "Too many requests. Please try again later." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid JSON" }, { status: 400 });
  }

  const raw = body as Record<string, unknown>;
  if (raw.website) {
    return NextResponse.json({ ok: true });
  }

  const parsed = consultationSchema.safeParse({
    ...raw,
    consent: raw.consent === true || raw.consent === "true",
    clientType: raw.clientType,
  });

  if (!parsed.success) {
    const message = parsed.error.issues[0]?.message ?? "Validation failed";
    return NextResponse.json({ ok: false, message }, { status: 400 });
  }

  const data = parsed.data;

  const emailPayload = {
    to: business.consultationEmail,
    subject: `Consultation request — ${data.fullName}`,
    body: [
      `Name: ${data.fullName}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone}`,
      `Service: ${data.service}`,
      `Client type: ${data.clientType}`,
      `Preferred date: ${data.preferredDate ?? "—"}`,
      `Location: ${data.locationPreference ?? "—"}`,
      `Message: ${data.message ?? "—"}`,
      `UTM: ${[data.utmSource, data.utmMedium, data.utmCampaign].filter(Boolean).join(" / ") || "—"}`,
    ].join("\n"),
  };

  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    const send = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.RESEND_FROM ?? "consultations@804tax.ca",
        to: business.consultationEmail,
        reply_to: data.email,
        subject: emailPayload.subject,
        text: emailPayload.body,
      }),
    });
    if (!send.ok) {
      console.error("Resend error", await send.text());
      return NextResponse.json(
        { ok: false, message: "Email delivery failed" },
        { status: 502 },
      );
    }
  } else {
    console.info("[consultation]", emailPayload);
  }

  return NextResponse.json({ ok: true });
}