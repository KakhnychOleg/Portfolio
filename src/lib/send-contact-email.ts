import { Resend } from "resend";
import { site } from "@/content/site";
import type { Locale } from "@/i18n/config";
import { type ContactInput, formatContactEmail } from "@/lib/contact-schema";
import { formatContactReceipt } from "@/lib/contact-receipt";

type SendResult = { ok: true } | { ok: false; error: string };

function fromAddress(): string {
  return process.env.CONTACT_FROM?.trim() || "Oleh Kakhnych <hello@mail.ok-dev.space>";
}

/**
 * Sends the contact form to Oleh via Resend, then a confirmation receipt to the visitor.
 * Needs RESEND_API_KEY. CONTACT_DRY_RUN=1 skips the network call (Playwright / local without a key).
 * If the receipt fails after the inbox mail succeeds, the form still counts as sent.
 */
export async function sendContactEmail(
  input: ContactInput,
  locale: Locale = "en",
): Promise<SendResult> {
  if (process.env.CONTACT_DRY_RUN === "1") return { ok: true };

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return {
      ok: false,
      error: `Email is not configured. Write to ${site.email}.`,
    };
  }

  const { subject, text } = formatContactEmail(input);
  const from = fromAddress();
  const receipt = formatContactReceipt(input.name, locale);

  try {
    const resend = new Resend(apiKey);
    const inbox = await resend.emails.send({
      from,
      to: site.email,
      replyTo: input.email,
      subject,
      text,
    });
    if (inbox.error) {
      return {
        ok: false,
        error: `Could not send the message. Write to ${site.email}.`,
      };
    }

    // Auto-reply is best-effort: the visitor's brief already reached Oleh.
    await resend.emails.send({
      from,
      to: input.email,
      replyTo: site.email,
      subject: receipt.subject,
      text: receipt.text,
      html: receipt.html,
    });

    return { ok: true };
  } catch {
    return {
      ok: false,
      error: `Could not send the message. Write to ${site.email}.`,
    };
  }
}
