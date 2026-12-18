import { NextResponse } from "next/server";

import { hasEmailConfig, renderEmailShell, renderRows } from "@/lib/email";
import { resend } from "@/lib/resend";
import { isValidEmail, isWithinLength, sanitizeFormData } from "@/lib/sanitize";

// Reviews are emailed to the team. Approved ones are added by hand to data/testimonials.ts.
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    const parsed = await req.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("Invalid body");
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const { name, email, service, review } = body;
  if (
    typeof name !== "string" || typeof email !== "string" || typeof service !== "string" || typeof review !== "string" ||
    !name.trim() || !service.trim() || !isValidEmail(email) || !isWithinLength(name, 150) || !isWithinLength(service, 150)
  ) {
    return NextResponse.json({ error: "Please provide your name, a valid email address and the service." }, { status: 400 });
  }

  if (review.length < 20 || review.length > 800) {
    return NextResponse.json({ error: "Review length must be between 20 and 800 characters" }, { status: 400 });
  }

  if (!hasEmailConfig()) {
    return NextResponse.json({ error: "Email service is not configured." }, { status: 503 });
  }

  const clean = sanitizeFormData({ name, email, service, review });
  const title = `New review from ${clean.name}`;

  try {
    const { error } = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL!,
      to: process.env.ADMIN_EMAIL!,
      replyTo: clean.email,
      subject: title,
      html: renderEmailShell(
        title,
        renderRows([
          { label: "Name", value: clean.name },
          { label: "Email", value: clean.email },
          { label: "Service", value: clean.service },
          { label: "Review", value: clean.review },
        ]),
      ),
    });
    if (error) throw new Error(error.message);

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    console.error("Review email failed:", error);
    return NextResponse.json({ error: "Unable to send your review right now." }, { status: 502 });
  }
}
