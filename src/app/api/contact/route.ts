import { NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  website?: string; // honeypot field
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  // Silently accept honeypot triggers without forwarding
  if (body.website && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true, message: "Received." }, { status: 200 });
  }

  const name = (body.name ?? "").trim();
  const email = (body.email ?? "").trim();
  const subject = (body.subject ?? "General Inquiry").trim();
  const message = (body.message ?? "").trim();

  const fieldErrors: Record<string, string> = {};

  if (name.length < 2 || name.length > 100) {
    fieldErrors.name = "Please enter your name (2–100 characters).";
  }
  if (!EMAIL_REGEX.test(email) || email.length > 254) {
    fieldErrors.email = "Please enter a valid email address.";
  }
  if (message.length < 10 || message.length > 5000) {
    fieldErrors.message = "Please enter a message (10–5000 characters).";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      { ok: false, message: "Validation failed.", fieldErrors },
      { status: 400 }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const contactToEmail = process.env.CONTACT_TO_EMAIL;
  const contactFromEmail = process.env.CONTACT_FROM_EMAIL || "AKIELANCE <onboarding@resend.dev>";

  // Honest handling when email delivery credentials are not configured
  if (!resendApiKey || !contactToEmail) {
    return NextResponse.json(
      {
        ok: false,
        configured: false,
        message:
          "Email delivery is not configured yet on this deployment (missing RESEND_API_KEY or CONTACT_TO_EMAIL). Please reach out directly via email or configure the environment variables documented in README.md.",
      },
      { status: 503 }
    );
  }

  try {
    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: contactFromEmail,
        to: [contactToEmail],
        reply_to: email,
        subject: `[AKIELANCE] ${subject} — from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\nTopic: ${subject}\n\nMessage:\n${message}`,
      }),
    });

    if (!resendResponse.ok) {
      return NextResponse.json(
        {
          ok: false,
          message: "Unable to deliver message at this moment. Please try again or email directly.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        configured: true,
        message: "Thank you. Your message has been delivered to AKIELANCE.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: "Network error while sending message. Please try again later.",
      },
      { status: 500 }
    );
  }
}
