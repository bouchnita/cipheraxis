import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validators";
import { prisma } from "@/lib/prisma";
import { rateLimit } from "@/lib/rate-limit";
import { sendMail } from "@/lib/mailer";

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown";
  const limit = await rateLimit({
    key: `contact:${ip}`,
    max: 5,
    windowMs: 10 * 60 * 1000,
  });

  if (!limit.ok) {
    return NextResponse.json(
      { ok: false, error: "Too many requests" },
      { status: 429 },
    );
  }

  const json = await request.json();
  const parsed = contactSchema.safeParse(json);

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Invalid input", issues: parsed.error.flatten() },
      { status: 400 },
    );
  }

  if (parsed.data.honeypot) {
    return NextResponse.json({ ok: true });
  }

  const lead = await prisma.lead.create({
    data: {
      name: parsed.data.name,
      company: parsed.data.company,
      email: parsed.data.email,
      serviceInterest: parsed.data.serviceInterest,
      scope: parsed.data.scope,
      ndaRequired: parsed.data.ndaRequired,
    },
  });

  const notifyEmail = process.env.NOTIFY_EMAIL;
  if (notifyEmail) {
    const lines = [
      "New contact request received.",
      "",
      `Name: ${lead.name}`,
      `Company: ${lead.company}`,
      `Email: ${lead.email}`,
      `Service: ${lead.serviceInterest}`,
      `NDA Required: ${lead.ndaRequired ? "Yes" : "No"}`,
      "",
      "Scope:",
      lead.scope,
    ];

    await sendMail({
      to: notifyEmail,
      subject: "New Contact Submission",
      text: lines.join("\n"),
    });
  }

  if (lead.email) {
    await sendMail({
      to: lead.email,
      subject: "We received your request",
      text:
        "Thank you for reaching out. Our team will review your request and respond within 1-2 business days. All engagements require written authorization and documented rules of engagement.",
    });
  }

  return NextResponse.json({ ok: true });
}
