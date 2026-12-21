import { describe, expect, it } from "vitest";
import { formatContactReceipt, receiptLocale } from "./contact-receipt";

describe("contact receipt", () => {
  it("defaults unknown locales to English", () => {
    expect(receiptLocale("pl")).toBe("en");
    expect(receiptLocale("uk")).toBe("uk");
  });

  it("builds an English confirmation with the visitor name", () => {
    const mail = formatContactReceipt("Anna", "en");
    expect(mail.subject).toMatch(/Got your message/);
    expect(mail.text).toContain("Hi Anna,");
    expect(mail.text).toMatch(/write to you personally/);
    // No promised reply time.
    expect(mail.text).not.toMatch(/hours/i);
    expect(mail.html).toContain("Hi Anna,");
    expect(mail.html).toContain("#e2231a");
  });

  it("builds a Ukrainian confirmation", () => {
    const mail = formatContactReceipt("Анна", "uk");
    expect(mail.subject).toMatch(/отримано/);
    expect(mail.text).toContain("Привіт, Анна!");
    expect(mail.text).toMatch(/особисто напишу вам/);
    expect(mail.text).not.toMatch(/годин/);
    expect(mail.html).toContain('lang="uk"');
  });

  it("escapes HTML in the visitor name", () => {
    const mail = formatContactReceipt("<img src=x onerror=alert(1)>", "en");
    expect(mail.html).not.toContain("<img");
    expect(mail.html).toContain("&lt;img");
  });
});
