import { describe, expect, it } from "vitest";
import { mailtoHref, validateContact } from "./contact-schema";

const valid = {
  name: "Anna",
  email: "anna@example.com",
  phone: "",
  topic: "Full-time role",
  company: "Acme",
  message: "We are hiring a senior frontend engineer.",
  website: "",
};

describe("contact form validation", () => {
  it("accepts a complete brief and trims fields", () => {
    const result = validateContact({ ...valid, name: "  Anna  " });
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.data.name).toBe("Anna");
  });

  it("reports one message per invalid field", () => {
    const result = validateContact({ ...valid, name: "", email: "nope", message: "hi" });
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(Object.keys(result.errors).sort()).toEqual(["email", "message", "name"]);
      expect(result.errors.email).toBe("Add a valid email.");
    }
  });

  it("rejects a filled honeypot", () => {
    const result = validateContact({ ...valid, website: "http://spam" });
    expect(result.ok).toBe(false);
  });

  it("rejects oversized messages", () => {
    expect(validateContact({ ...valid, message: "x".repeat(5001) }).ok).toBe(false);
  });

  it("builds a mailto link with the brief encoded", () => {
    const result = validateContact(valid);
    if (!result.ok) throw new Error("expected valid");
    const href = mailtoHref("me@example.com", result.data);
    expect(href.startsWith("mailto:me@example.com?subject=")).toBe(true);
    const body = decodeURIComponent(href.split("&body=")[1]);
    expect(body).toContain("We are hiring a senior frontend engineer.");
    expect(body).toContain("Topic: Full-time role");
    expect(body).toContain("Company: Acme");
    expect(body.endsWith("anna@example.com")).toBe(true);
  });

  it("leaves the company line out when it is empty", () => {
    const result = validateContact({ ...valid, company: "" });
    if (!result.ok) throw new Error("expected valid");
    const body = decodeURIComponent(mailtoHref("me@example.com", result.data).split("&body=")[1]);
    expect(body).not.toContain("Company:");
  });
});
