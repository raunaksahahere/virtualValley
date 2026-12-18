import { NextResponse } from "next/server";

import { hasEmailConfig, renderEmailShell, renderRows } from "@/lib/email";
import { resend } from "@/lib/resend";
import { isValidEmail, isValidPhone, isWithinLength, sanitizeFormData } from "@/lib/sanitize";

type Enquiry = Record<
  "name" | "email" | "phone" | "businessName" | "businessType" | "selectedPlan" | "message" | "sellerId",
  string
>;

async function emailEnquiry(enquiry: Enquiry) {
  const title = `New enquiry: ${enquiry.selectedPlan} from ${enquiry.name}`;
  const { error } = await resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL!,
    to: process.env.ADMIN_EMAIL!,
    replyTo: enquiry.email,
    subject: title,
    html: renderEmailShell(
      title,
      renderRows([
        { label: "Plan", value: enquiry.selectedPlan },
        { label: "Name", value: enquiry.name },
        { label: "Phone", value: enquiry.phone },
        { label: "Email", value: enquiry.email },
        { label: "Business", value: `${enquiry.businessName} (${enquiry.businessType})` },
        { label: "Seller / referral ID", value: enquiry.sellerId || "Not provided" },
        { label: "Message", value: enquiry.message },
      ]),
    ),
  });
  if (error) throw new Error(error.message);
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    const parsed = await req.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("Invalid body");
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ success: false, error: "Invalid request body" }, { status: 400 });
  }

  const { name, email, phone, businessName, businessType, selectedPlan, message, sellerId } = body;

  const required = [name, email, phone, businessName, businessType, selectedPlan, message];
  if (!required.every((value) => typeof value === "string" && value.trim())) {
    return NextResponse.json({ success: false, error: "Missing required fields" }, { status: 400 });
  }

  if (!isValidEmail(email as string) || !isValidPhone(phone as string)) {
    return NextResponse.json(
      { success: false, error: "Please provide a valid email address and phone number." },
      { status: 400 },
    );
  }

  if (!(required as string[]).slice(0, 6).every((value) => isWithinLength(value, 150)) || !isWithinLength(message as string, 2000)) {
    return NextResponse.json({ success: false, error: "One or more fields are too long." }, { status: 400 });
  }

  const clean = sanitizeFormData({
    name: name as string,
    email: email as string,
    phone: phone as string,
    businessName: businessName as string,
    businessType: businessType as string,
    selectedPlan: selectedPlan as string,
    message: message as string,
    sellerId: typeof sellerId === "string" ? sellerId : "",
  });

  if (!hasEmailConfig()) {
    return NextResponse.json({ success: false, error: "Email service is not configured." }, { status: 503 });
  }

  try {
    await emailEnquiry(clean);
    return NextResponse.json({ success: true });
  } catch (error) {
    // Email is the only record of an enquiry, so the customer must know to try again
    console.error("Enquiry email failed:", error);
    return NextResponse.json(
      { success: false, error: "We could not send your request. Please try again, or write to contact@thevirtualvalley.com." },
      { status: 502 },
    );
  }
}
