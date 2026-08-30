import { NextResponse } from "next/server";

type LeadPayload = {
  name?: string;
  email?: string;
  phone?: string;
  address?: string;
  propertyType?: string;
  neighborhood?: string;
  condition?: string;
  timeline?: string;
  priceRange?: string;
  contactPreference?: string;
  notes?: string;
  propertyCondition?: string;
  primaryInterest?: string;
  deadline?: string;
  source?: string;
  context?: "seller" | "buyer" | "guide" | "consultation" | "seller_options";
  company?: string;
};

const leadRecipient = process.env.LEAD_TO_EMAIL || "WisdomRacer@gmail.com";
const maximumRequestBytes = 16_384;
const deliveryTimeoutMs = 8_000;
const rateLimitWindowMs = 10 * 60 * 1000;
const rateLimitMaximum = 6;

type RateLimitEntry = {
  count: number;
  resetAt: number;
};

const rateLimits = new Map<string, RateLimitEntry>();

function clean(value: string | undefined, maxLength = 500) {
  return value?.trim().slice(0, maxLength) || "";
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function leadLines(lead: Record<string, string>) {
  return [
    ["Name", lead.name],
    ["Email", lead.email],
    ["Phone", lead.phone],
    ["Preferred contact", lead.contactPreference],
    ["Property address", lead.address],
    ["Property type", lead.propertyType],
    ["Neighborhood / area", lead.neighborhood],
    ["Condition", lead.condition],
    ["Property condition", lead.propertyCondition],
    ["Timeline", lead.timeline],
    ["Price range", lead.priceRange],
    ["Primary interest", lead.primaryInterest],
    ["Important date or deadline", lead.deadline],
    ["Notes", lead.notes],
    ["Context", lead.context],
    ["Source", lead.source],
    ["Received", lead.receivedAt]
  ].filter(([, value]) => value);
}

async function deliverWithResend(lead: Record<string, string>) {
  if (!process.env.RESEND_API_KEY || !process.env.LEAD_FROM_EMAIL) return false;

  const lines = leadLines(lead);
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json"
      },
      signal: AbortSignal.timeout(deliveryTimeoutMs),
      body: JSON.stringify({
        from: process.env.LEAD_FROM_EMAIL,
        to: [leadRecipient],
        ...(lead.email ? { reply_to: lead.email } : {}),
        subject: `New ${lead.context === "seller_options" ? "selling options" : lead.context} website inquiry from ${lead.name}`,
        text: lines.map(([label, value]) => `${label}: ${value}`).join("\n"),
        html: `<h1>New website inquiry</h1>${lines
          .map(([label, value]) => `<p><strong>${escapeHtml(label)}:</strong> ${escapeHtml(value)}</p>`)
          .join("")}`
      })
    });

    return response.ok;
  } catch {
    return false;
  }
}

function requestIp(request: Request) {
  return (
    request.headers.get("cf-connecting-ip") ||
    request.headers.get("x-real-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    null
  );
}

function checkRateLimit(request: Request) {
  const now = Date.now();
  const ip = requestIp(request);
  if (!ip) return null;

  if (rateLimits.size > 5_000) {
    for (const [key, entry] of rateLimits) {
      if (entry.resetAt <= now) rateLimits.delete(key);
    }
    while (rateLimits.size > 5_000) {
      const oldestKey = rateLimits.keys().next().value as string | undefined;
      if (!oldestKey) break;
      rateLimits.delete(oldestKey);
    }
  }

  const current = rateLimits.get(ip);

  if (!current || current.resetAt <= now) {
    rateLimits.set(ip, { count: 1, resetAt: now + rateLimitWindowMs });
    return null;
  }

  current.count += 1;
  if (current.count <= rateLimitMaximum) return null;

  return Math.max(1, Math.ceil((current.resetAt - now) / 1000));
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") || "0");
  if (Number.isFinite(contentLength) && contentLength > maximumRequestBytes) {
    return NextResponse.json({ error: "The request is too large. Please shorten the notes and try again." }, { status: 413 });
  }

  const rawPayload = await request.text().catch(() => "");
  if (new TextEncoder().encode(rawPayload).byteLength > maximumRequestBytes) {
    return NextResponse.json({ error: "The request is too large. Please shorten the notes and try again." }, { status: 413 });
  }

  const payload = (() => {
    try {
      return JSON.parse(rawPayload) as LeadPayload;
    } catch {
      return null;
    }
  })();

  if (!payload) {
    return NextResponse.json({ error: "A valid request is required." }, { status: 400 });
  }

  if (payload.company?.trim()) {
    return NextResponse.json({ ok: true });
  }

  const context =
    payload?.context === "buyer" ||
    payload?.context === "guide" ||
    payload?.context === "consultation" ||
    payload?.context === "seller_options"
      ? payload.context
      : "seller";

  if (
    !payload?.name?.trim() ||
    (context !== "seller_options" && !payload.email?.trim()) ||
    (context === "seller" && (!payload.address?.trim() || !payload.propertyType?.trim())) ||
    (context === "seller_options" &&
      (!payload.phone?.trim() || !payload.address?.trim() || !payload.propertyCondition?.trim() || !payload.timeline?.trim() || !payload.primaryInterest?.trim()))
  ) {
    return NextResponse.json(
      {
        error:
          context === "seller"
            ? "Name, email, property address, and property type are required."
            : context === "seller_options"
              ? "Name, phone, property address, property condition, preferred timeline, and primary interest are required."
              : "Name and email are required."
      },
      { status: 400 }
    );
  }

  if (payload.email?.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email.trim())) {
    return NextResponse.json({ error: "A valid email address is required." }, { status: 400 });
  }

  if (
    (payload.contactPreference === "Phone call" || payload.contactPreference === "Text message") &&
    !payload.phone?.trim()
  ) {
    return NextResponse.json(
      {
        error: `A phone number is required for ${payload.contactPreference === "Phone call" ? "phone" : "text"} follow-up.`
      },
      { status: 400 }
    );
  }

  const retryAfter = checkRateLimit(request);
  if (retryAfter) {
    return NextResponse.json(
      { error: "Too many requests were received. Please wait a few minutes, or contact Josh directly." },
      { status: 429, headers: { "Retry-After": String(retryAfter) } }
    );
  }

  const lead = {
    name: clean(payload.name, 120),
    email: clean(payload.email, 254),
    phone: clean(payload.phone, 40),
    address: clean(payload.address, 240),
    propertyType: clean(payload.propertyType, 80),
    neighborhood: clean(payload.neighborhood, 160),
    condition: clean(payload.condition, 80),
    timeline: clean(payload.timeline, 80),
    priceRange: clean(payload.priceRange, 80),
    contactPreference: clean(payload.contactPreference, 40),
    propertyCondition: clean(payload.propertyCondition, 80),
    primaryInterest: clean(payload.primaryInterest, 80),
    deadline: clean(payload.deadline, 120),
    notes: clean(payload.notes, 2000),
    source: clean(payload.source, 1500) || "website",
    context,
    receivedAt: new Date().toISOString()
  };

  let delivered = false;

  if (process.env.LEAD_WEBHOOK_URL) {
    try {
      const response = await fetch(process.env.LEAD_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(deliveryTimeoutMs),
        body: JSON.stringify(lead)
      });

      delivered = response.ok;
    } catch {
      delivered = false;
    }
  }

  if (!delivered) {
    delivered = await deliverWithResend(lead);
  }

  if (!delivered && process.env.NODE_ENV !== "production") {
    console.info("Josh Wisdom Realtor valuation lead received", {
      source: lead.source,
      context: lead.context,
      neighborhood: lead.neighborhood,
      condition: lead.condition,
      propertyCondition: lead.propertyCondition,
      timeline: lead.timeline,
      priceRange: lead.priceRange,
      primaryInterest: lead.primaryInterest,
      deadline: lead.deadline,
      receivedAt: lead.receivedAt
    });
    return NextResponse.json({ ok: true, delivery: "development-log" });
  }

  if (!delivered) {
    return NextResponse.json(
      { error: "Online delivery is temporarily unavailable. Please call, text, or email Josh directly." },
      { status: 503 }
    );
  }

  return NextResponse.json({ ok: true, delivery: "sent" });
}
