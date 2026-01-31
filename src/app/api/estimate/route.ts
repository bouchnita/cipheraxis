import { NextResponse } from "next/server";
import { rateLimit } from "@/lib/rate-limit";
import { prisma } from "@/lib/prisma";
import { computeEstimate } from "@/lib/estimate";
import { estimateSchema } from "@/lib/validators";
import { sendMail } from "@/lib/mailer";

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown";
  const limit = await rateLimit({
    key: `estimate:${ip}`,
    max: 6,
    windowMs: 10 * 60 * 1000,
  });

  if (!limit.ok) {
    return NextResponse.json(
      { ok: false, error: "Too many requests" },
      { status: 429 },
    );
  }

  const json = await request.json();
  const parsed = estimateSchema.safeParse(json);

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Invalid input", issues: parsed.error.flatten() },
      { status: 400 },
    );
  }

  if (parsed.data.honeypot) {
    return NextResponse.json({ ok: true });
  }

  const { honeypot: _honeypot, ...input } = parsed.data;
  void _honeypot;
  const result = computeEstimate(input);

  await prisma.estimate.create({
    data: {
      email: input.email,
      inputsJson: input,
      resultJson: result,
    },
  });

  const notifyEmail = process.env.NOTIFY_EMAIL;
  if (notifyEmail) {
    const lines = [
      "New estimate request received.",
      "",
      `Service: ${input.serviceType}`,
      `Org Size: ${input.orgSize}`,
      `Environment: ${input.environment}`,
      `Assets: ${input.assets}`,
      `Timeline: ${input.timeline}`,
      `Compliance: ${(input.compliance || []).join(", ") || "None"}`,
      `Flags: ${JSON.stringify(input.flags)}`,
      "",
      `Estimated Effort (days): ${result.effortDaysRange.join("-")}`,
      `Complexity: ${result.complexity}`,
      `Suggestion: ${result.engagementTypeSuggestion}`,
    ];

    await sendMail({
      to: notifyEmail,
      subject: "New Estimate Submission",
      text: lines.join("\n"),
    });
  }

  return NextResponse.json({ ok: true, result });
}
