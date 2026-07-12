import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  try {
    const { name, email, service, message } = await req.json();

    if (!name || !email || !service || !message) {
      return NextResponse.json({ error: "All fields required" }, { status: 400 });
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    });

    await transporter.sendMail({
      from: `"MrGFXLab Studio" <${process.env.GMAIL_USER}>`,
      to: process.env.GMAIL_USER,
      replyTo: email,
      subject: `[MrGFXLab] New Inquiry — ${service} | ${name}`,
      html: buildEmailHtml({ name, email, service, message }),
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[contact]", err);
    return NextResponse.json({ error: "Failed to send" }, { status: 500 });
  }
}

function field(label: string, value: string, large = false) {
  return `
    <div style="margin-bottom:22px;">
      <div style="font-size:10px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;color:#00b2ff;margin-bottom:8px;">${label}</div>
      <div style="background:rgba(0,140,255,0.06);border:1px solid rgba(0,140,255,0.18);border-radius:10px;padding:${large ? "16px" : "12px"} 16px;color:#e2e8f0;font-size:${large ? "14px" : "15px"};line-height:1.7;white-space:pre-wrap;">${value}</div>
    </div>`;
}

function buildEmailHtml({ name, email, service, message }: { name: string; email: string; service: string; message: string }) {
  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><title>New Inquiry — MrGFXLab</title></head>
<body style="margin:0;padding:0;background:#060c1c;font-family:Inter,Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#060c1c;padding:40px 16px;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">
        <tr><td style="background:linear-gradient(135deg,#0047cc,#0099e6);border-radius:16px 16px 0 0;padding:36px 40px;text-align:center;">
          <div style="font-size:10px;font-weight:800;letter-spacing:0.28em;color:rgba(255,255,255,0.6);text-transform:uppercase;margin-bottom:10px;">MrGFXLab Studio</div>
          <div style="font-size:26px;font-weight:800;color:#ffffff;letter-spacing:0.02em;">New Project Inquiry</div>
          <div style="font-size:13px;color:rgba(255,255,255,0.6);margin-top:8px;">Received via mrgfxlab.com</div>
        </td></tr>
        <tr><td style="background:#0a1220;border:1px solid rgba(0,178,255,0.16);border-top:none;border-radius:0 0 16px 16px;padding:36px 40px;">
          ${field("Client Name", name)}
          ${field("Email Address", `<a href="mailto:${email}" style="color:#00b2ff;text-decoration:none;">${email}</a>`)}
          ${field("Service Requested", `<span style="color:#00dd77;font-weight:600;">${service}</span>`)}
          <div style="height:1px;background:linear-gradient(90deg,transparent,rgba(0,178,255,0.28),transparent);margin:28px 0;"></div>
          ${field("Message", message, true)}
          <div style="margin-top:36px;padding-top:24px;border-top:1px solid rgba(255,255,255,0.06);text-align:center;font-size:11px;font-weight:700;letter-spacing:0.26em;text-transform:uppercase;color:rgba(0,178,255,0.35);">
            Innovate · Create · Scale
          </div>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}
