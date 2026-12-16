import { describe, expect, it } from "vitest";
import { formatContactEmail, validateContact } from "./contact-schema";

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
    expect(validateContact({ ...valid, website: "http://spam" }).ok).toBe(false);
  });

  it("rejects oversized messages", () => {
    expect(validateContact({ ...valid, message: "x".repeat(5001) }).ok).toBe(false);
  });

  it("formats the subject and body for email", () => {
    const result = validateContact(valid);
    if (!result.ok) throw new Error("expected valid");
    const { subject, text } = formatContactEmail(result.data);
    expect(subject).toBe("Full-time role: message from Anna");
    expect(text).toContain("We are hiring a senior frontend engineer.");
    expect(text).toContain("Topic: Full-time role");
    expect(text).toContain("Company: Acme");
    expect(text.endsWith("anna@example.com")).toBe(true);
  });

  it("leaves the company line out when it is empty", () => {
    const result = validateContact({ ...valid, company: "" });
    if (!result.ok) throw new Error("expected valid");
    expect(formatContactEmail(result.data).text).not.toContain("Company:");
  });
});
