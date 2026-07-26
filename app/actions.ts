"use server";

import { headers } from "next/headers";
import { SITE, CONTACT } from "@/lib/constants";

// Discord webhook wiring — same integration as the original site's
// /api/contact.js. Set DISCORD_WEBHOOK_URL (+ optional
// NOTIFY_DISCORD_USER_ID for an @mention) in .env.local / Vercel env.
// Without the env var it logs the brief server-side and still returns
// ok so the form UX works on localhost.

export type FormState = {
  ok: boolean;
  message: string;
};

const OK_MESSAGE = "Brief received. You'll hear back within one business day.";
const FAIL_MESSAGE = `Something went wrong — email ${SITE.email} instead.`;

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 3;
const ipHits = new Map<string, number[]>();

function checkRate(ip: string) {
  const now = Date.now();
  const hits = (ipHits.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  if (hits.length >= RATE_LIMIT_MAX) return false;
  hits.push(now);
  ipHits.set(ip, hits);
  return true;
}

export async function submitBrief(_prev: FormState, formData: FormData): Promise<FormState> {
  // Honeypot — bots fill it, humans never see it. Silently succeed.
  if (formData.get("website")) {
    return { ok: true, message: OK_MESSAGE };
  }

  const hdrs = await headers();
  const ip = hdrs.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (!checkRate(ip)) {
    return { ok: false, message: "Too many requests. Try again in a minute." };
  }

  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const service = String(formData.get("service") ?? "");
  const brief = String(formData.get("brief") ?? "").trim();

  // Same validation rules as the original /api/contact.js
  const errors: string[] = [];
  if (name.length < 2 || name.length > 100) errors.push("name");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) errors.push("email");
  if (brief.length < 10 || brief.length > 5000) errors.push("brief");
  if (errors.length) {
    return { ok: false, message: `Check these fields: ${errors.join(", ")}.` };
  }

  const serviceLabel =
    CONTACT.services.find((s) => s.value === service)?.label ?? "Not specified";

  const webhookUrl = process.env.DISCORD_WEBHOOK_URL;

  if (!webhookUrl) {
    console.log("[brief] (DISCORD_WEBHOOK_URL not set — logging only)", {
      name,
      email,
      service: serviceLabel,
      brief,
    });
    return { ok: true, message: OK_MESSAGE };
  }

  const notifyUserId = process.env.NOTIFY_DISCORD_USER_ID;
  const mention = notifyUserId ? `<@${notifyUserId}> ` : "";

  const discordPayload = {
    content: `${mention}new brief in`,
    embeds: [
      {
        title: `${name} — ${serviceLabel}`,
        color: 0x00d9ff,
        fields: [
          { name: "Email", value: email, inline: true },
          { name: "Service", value: serviceLabel, inline: true },
          { name: "Brief", value: brief.length > 1000 ? brief.slice(0, 1000) + "…" : brief },
        ],
        timestamp: new Date().toISOString(),
      },
    ],
    allowed_mentions: notifyUserId ? { users: [notifyUserId] } : { parse: [] as string[] },
  };

  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(discordPayload),
    });
    if (!res.ok) {
      console.error("Discord webhook error:", res.status, await res.text());
      return { ok: false, message: FAIL_MESSAGE };
    }
  } catch (err) {
    console.error("Discord webhook failed:", err);
    return { ok: false, message: FAIL_MESSAGE };
  }

  return { ok: true, message: OK_MESSAGE };
}
