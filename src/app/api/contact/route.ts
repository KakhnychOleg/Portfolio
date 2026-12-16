import { site } from "@/content/site";
import { receiptLocale } from "@/lib/contact-receipt";
import { validateContact } from "@/lib/contact-schema";
import { createRateLimiter } from "@/lib/rate-limit";
import { sendContactEmail } from "@/lib/send-contact-email";

// 5 requests per 10 minutes per client IP.
const limiter = createRateLimiter({ limit: 5, windowMs: 10 * 60 * 1000 });

function clientIp(request: Request): string {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"
  );
}

export async function POST(request: Request) {
  const limit = limiter.check(clientIp(request));
  if (!limit.ok) {
    return Response.json(
      {
        ok: false,
        error: `Too many requests. Try again in ${limit.retryAfter} s, or write to ${site.email}.`,
      },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } },
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot filled in: answer like a success so bots learn nothing, but send nothing.
  if (
    typeof payload === "object" &&
    payload !== null &&
    "website" in payload &&
    (payload as { website: unknown }).website
  ) {
    return Response.json({ ok: true });
  }

  const result = validateContact(payload);
  if (!result.ok) {
    return Response.json(
      { ok: false, errors: result.errors, error: "Check the highlighted fields." },
      { status: 422 },
    );
  }

  const locale =
    typeof payload === "object" && payload !== null && "locale" in payload
      ? receiptLocale((payload as { locale: unknown }).locale)
      : "en";

  const sent = await sendContactEmail(result.data, locale);
  if (!sent.ok) {
    return Response.json({ ok: false, error: sent.error }, { status: 503 });
  }

  return Response.json({ ok: true });
}
