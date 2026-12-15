import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { z } from "zod";
import { BUDGET_OPTIONS, SERVICE_OPTIONS } from "@/app/lib/siteContent";
import { acquireOnce, limitContact, releaseOnce } from "@/app/lib/server/rateLimit";
import { clientIp, escapeHtml, isSameOrigin, sha256 } from "@/app/lib/server/request";

const MAX_BODY_BYTES = 10_000;
const MIN_FILL_MS = 3_000; // humans need more than 3s to fill the form

const ContactSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.email().max(120),
  company: z.string().trim().max(100).optional().default(""),
  service: z.enum(SERVICE_OPTIONS),
  budget: z.enum(BUDGET_OPTIONS).optional(),
  message: z.string().trim().min(10).max(3000),
  website: z.string().max(0).optional().default(""), // honeypot: must stay empty
  startedAt: z.number().int().positive(),
});

const fail = (error: string, status: number, headers?: HeadersInit) =>
  NextResponse.json({ error }, { status, headers });

export async function POST(req: NextRequest) {
  if (!req.headers.get("content-type")?.includes("application/json")) {
    return fail("Unsupported content type", 415);
  }
  if (!isSameOrigin(req)) {
    return fail("Forbidden", 403);
  }

  const ip = clientIp(req);
  const limit = await limitContact(ip);
  if (!limit.success) {
    const retry = Math.max(1, Math.ceil((limit.reset - Date.now()) / 1000));
    return fail("Too many requests. Please try again later.", 429, { "Retry-After": String(retry) });
  }

  const raw = await req.text();
  if (raw.length > MAX_BODY_BYTES) return fail("Payload too large", 413);

  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch {
    return fail("Invalid request", 400);
  }

  const parsed = ContactSchema.safeParse(json);
  if (!parsed.success) {
    // Honeypot hits also land here; respond the same way to avoid tipping off bots.
    return fail("Please check the form fields and try again.", 400);
  }
  const data = parsed.data;

  if (Date.now() - data.startedAt < MIN_FILL_MS) {
    // Likely a bot. Pretend success so it doesn't retry.
    return NextResponse.json({ success: true });
  }

  const dedupeKey = await sha256(`${data.email.toLowerCase()}|${data.message}`);
  if (!(await acquireOnce(dedupeKey))) {
    return NextResponse.json({ success: true, duplicate: true });
  }

  if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
    console.error("[contact] mail credentials are not configured");
    await releaseOnce(dedupeKey);
    return fail("Messaging is temporarily unavailable. Please email us directly.", 503);
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: process.env.GMAIL_USER, pass: process.env.GMAIL_APP_PASSWORD },
    });

    await transporter.sendMail({
      from: `"MrGFXLab India Website" <${process.env.GMAIL_USER}>`,
      to: process.env.CONTACT_TO_EMAIL || process.env.GMAIL_USER,
      replyTo: data.email,
      subject: `[MrGFXLab India] New inquiry: ${data.service} | ${data.name.replace(/[\r\n]/g, " ")}`,
      text: [
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        `Company: ${data.company || "-"}`,
        `Service: ${data.service}`,
        `Budget: ${data.budget ?? "-"}`,
        "",
        data.message,
      ].join("\n"),
      html: buildEmailHtml(data),
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[contact] send failed", err);
    await releaseOnce(dedupeKey); // allow a retry
    return fail("Failed to send. Please try again.", 500);
  }
}

export function GET() {
  return fail("Method not allowed", 405, { Allow: "POST" });
}

/* ── Email template (all user values escaped) ─────────────── */

function row(label: string, value: string, large = false) {
  return `
    <div style="margin-bottom:20px;">
      <div style="font-size:10px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;color:#ff8a1f;margin-bottom:8px;">${label}</div>
      <div style="background:#fff8ef;border:1px solid #f3dcc0;border-radius:10px;padding:${large ? "16px" : "12px"} 16px;color:#2a1d12;font-size:14px;line-height:1.7;white-space:pre-wrap;">${value}</div>
    </div>`;
}

function buildEmailHtml(d: z.infer<typeof ContactSchema>) {
  const e = escapeHtml;
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>New Inquiry: MrGFXLab India</title></head>
<body style="margin:0;padding:0;background:#f6efe4;font-family:Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="padding:32px 16px;"><tr><td align="center">
    <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">
      <tr><td style="background:linear-gradient(135deg,#ff8a1f,#e0245e);border-radius:16px 16px 0 0;padding:32px 36px;text-align:center;">
        <div style="font-size:11px;font-weight:800;letter-spacing:0.28em;color:rgba(255,255,255,0.75);text-transform:uppercase;">MrGFXLab India</div>
        <div style="font-size:24px;font-weight:800;color:#fff;margin-top:8px;">New Project Inquiry</div>
      </td></tr>
      <tr><td style="background:#ffffff;border-radius:0 0 16px 16px;padding:32px 36px;">
        ${row("Name", e(d.name))}
        ${row("Email", e(d.email))}
        ${d.company ? row("Company", e(d.company)) : ""}
        ${row("Service", e(d.service))}
        ${d.budget ? row("Budget", e(d.budget)) : ""}
        ${row("Message", e(d.message), true)}
      </td></tr>
    </table>
  </td></tr></table>
</body></html>`;
}
