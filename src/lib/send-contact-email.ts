import { Resend } from "resend";
import { site } from "@/content/site";
import { type ContactInput, formatContactEmail } from "@/lib/contact-schema";

/**
 * Sends the contact form to Oleh via Resend.
 * Needs RESEND_API_KEY. Optional CONTACT_FROM (verified domain), default onboarding@resend.dev.
 * CONTACT_DRY_RUN=1 skips the network call (Playwright / local without a key).
 */
export async function sendContactEmail(
  input: ContactInput,
): Promise<{ ok: true } | { ok: false; error: string }> {
  if (process.env.CONTACT_DRY_RUN === "1") return { ok: true };

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return {
      ok: false,
      error: `Email is not configured. Write to ${site.email}.`,
    };
  }

  const { subject, text } = formatContactEmail(input);
  const from =
    process.env.CONTACT_FROM?.trim() || "Oleh Kakhnych <hello@mail.ok-dev.space>";

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to: site.email,
      replyTo: input.email,
      subject,
      text,
    });
    if (error) {
      return {
        ok: false,
        error: `Could not send the message. Write to ${site.email}.`,
      };
    }
    return { ok: true };
  } catch {
    return {
      ok: false,
      error: `Could not send the message. Write to ${site.email}.`,
    };
  }
}
