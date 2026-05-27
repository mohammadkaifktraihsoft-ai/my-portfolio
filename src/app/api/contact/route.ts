import { NextResponse } from "next/server";
import * as z from "zod";

import { rateLimitCheck } from "@/lib/rateLimit";
import { getEnv } from "@/lib/env";

export const runtime = "edge";

// ✅ Validation schema
const ContactSchema = z.object({
  name: z.string().min(2).max(200),
  email: z.string().email(),
  mobile: z.string().min(10).max(15),
  message: z.string().min(10).max(5000),
});

// (Optional future captcha hook)
async function verifyTurnstile(): Promise<boolean> {
  return true;
}

export async function POST(req: Request) {
  const env = getEnv();

  let body: unknown;

  // ---------------------------
  // 1. Parse JSON
  // ---------------------------
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body" },
      { status: 400 }
    );
  }

  // ---------------------------
  // 2. Validate input
  // ---------------------------
  const parsed = ContactSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Validation failed",
        issues: parsed.error.issues.map((i) => i.message),
      },
      { status: 400 }
    );
  }

  const { name, email, mobile, message } = parsed.data;

  // ---------------------------
  // 3. Rate limiting
  // ---------------------------
  const ip =
    req.headers.get("x-forwarded-for") ||
    req.headers.get("cf-connecting-ip") ||
    "unknown";

  if (rateLimitCheck(ip)) {
    return NextResponse.json(
      { error: "Too many requests" },
      { status: 429 }
    );
  }

  // ---------------------------
  // 4. CAPTCHA (placeholder)
  // ---------------------------
  const captchaOk = await verifyTurnstile();

  if (!captchaOk) {
    return NextResponse.json(
      { error: "Captcha failed" },
      { status: 403 }
    );
  }

  // ---------------------------
  // 5. Send to CRM API
  // ---------------------------
  try {
const upstream = await fetch(
  `${env.RAISUITE_API_BASE}/v1/crm/enquiries/`,
  {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name,
      email,
      mobile,
      phone: null,
      message,
      tenant: env.TENANT_ID,
    }),
  }
);

    if (!upstream.ok) {
      const err = await upstream.text();

      return NextResponse.json(
        {
          error: "Upstream error",
          details: err,
        },
        { status: 502 }
      );
    }
  } catch {
    return NextResponse.json(
      { error: "Network error" },
      { status: 502 }
    );
  }

  // ---------------------------
  // 6. Success response
  // ---------------------------
  return NextResponse.json(
    {
      status: "ok",
      message: "Enquiry submitted successfully",
    },
    { status: 200 }
  );
}