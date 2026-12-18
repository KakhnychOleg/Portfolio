import { site } from "@/content/site";
import type { Locale } from "@/i18n/config";
import { isLocale } from "@/i18n/config";

export type ReceiptCopy = {
  subject: string;
  greeting: string;
  lead: string;
  timing: string;
  note: string;
  cta: string;
  signOff: string;
  footer: string;
};

const copy: Record<Locale, ReceiptCopy> = {
  en: {
    subject: "Got your message - Oleh Kakhnych",
    greeting: "Hi {name},",
    lead: "Thanks for writing. Your message landed safely in my inbox.",
    timing:
      "I'm reading it now and will get back to you within 48 hours - usually sooner.",
    note: "No need to resend. If anything urgent comes up, just reply to this email.",
    cta: "Open the portfolio",
    signOff: "Talk soon,\nOleh",
    footer: "Oleh Kakhnych · Full-Stack Web Engineer",
  },
  uk: {
    subject: "Ваше повідомлення отримано - Oleh Kakhnych",
    greeting: "Привіт, {name}!",
    lead: "Дякую за лист. Ваше повідомлення вже в мене в inbox.",
    timing:
      "Я його переглядаю і зв’яжуся з вами протягом 48 годин - зазвичай це відбувається швидше.",
    note: "Надсилати повторно не потрібно. Якщо щось термінове - просто відповідайте на цей лист.",
    cta: "Відкрити портфоліо",
    signOff: "До скорого,\nОлег",
    footer: "Oleh Kakhnych · Full-Stack Web Engineer",
  },
};

export function receiptLocale(value: unknown): Locale {
  return typeof value === "string" && isLocale(value) ? value : "en";
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function fill(template: string, name: string): string {
  return template.replaceAll("{name}", name);
}

/** Plain-text + HTML auto-reply for the person who submitted the contact form. */
export function formatContactReceipt(
  name: string,
  locale: Locale,
): { subject: string; text: string; html: string } {
  const t = copy[locale];
  const safeName = name.trim() || (locale === "uk" ? "друже" : "there");
  const greeting = fill(t.greeting, safeName);
  const subject = t.subject;
  const text = [greeting, "", t.lead, t.timing, "", t.note, "", t.signOff, "", site.url].join(
    "\n",
  );

  const [signLine, signName] = t.signOff.split("\n");
  const html = `<!DOCTYPE html>
<html lang="${locale === "uk" ? "uk" : "en"}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(subject)}</title>
</head>
<body style="margin:0;padding:0;background:#f3f3f1;color:#0e0e0f;font-family:Manrope,Helvetica,Arial,sans-serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f3f3f1;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;background:#ffffff;border-radius:20px;overflow:hidden;border:1px solid rgba(14,14,15,0.08);">
          <tr>
            <td style="background:#0e0e0f;padding:28px 32px;">
              <p style="margin:0;font-size:20px;font-weight:800;letter-spacing:-0.04em;color:#ffffff;">
                OK<span style="color:#e2231a;">.</span>
                <span style="display:inline-block;margin-left:8px;font-size:14px;font-weight:600;color:rgba(255,255,255,0.62);">${escapeHtml(t.footer)}</span>
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding:36px 32px 8px;">
              <div style="width:36px;height:4px;border-radius:99px;background:#e2231a;margin-bottom:24px;"></div>
              <p style="margin:0 0 16px;font-size:22px;line-height:1.25;font-weight:700;letter-spacing:-0.03em;">
                ${escapeHtml(greeting)}
              </p>
              <p style="margin:0 0 14px;font-size:16px;line-height:1.6;color:#1a1a1c;">
                ${escapeHtml(t.lead)}
              </p>
              <p style="margin:0 0 14px;font-size:16px;line-height:1.6;color:#1a1a1c;">
                ${escapeHtml(t.timing)}
              </p>
              <p style="margin:0 0 28px;font-size:15px;line-height:1.6;color:#5f5f66;">
                ${escapeHtml(t.note)}
              </p>
              <a href="${escapeHtml(site.url)}" style="display:inline-block;padding:14px 22px;border-radius:999px;background:#e2231a;color:#ffffff;text-decoration:none;font-size:13px;font-weight:700;letter-spacing:0.04em;text-transform:uppercase;">
                ${escapeHtml(t.cta)}
              </a>
              <p style="margin:36px 0 0;font-size:16px;line-height:1.5;color:#0e0e0f;white-space:pre-line;">
                ${escapeHtml(signLine)}<br />
                <strong>${escapeHtml(signName)}</strong>
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding:24px 32px 32px;border-top:1px solid rgba(14,14,15,0.08);">
              <p style="margin:0;font-size:12px;line-height:1.5;color:#5f5f66;">
                ${escapeHtml(t.footer)}<br />
                <a href="${escapeHtml(site.url)}" style="color:#e2231a;text-decoration:none;">${escapeHtml(site.url.replace(/^https?:\/\//, ""))}</a>
                ·
                <a href="mailto:${escapeHtml(site.email)}" style="color:#5f5f66;text-decoration:none;">${escapeHtml(site.email)}</a>
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  return { subject, text, html };
}
