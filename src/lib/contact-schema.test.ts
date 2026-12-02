import { describe, expect, it } from "vitest";
import { mailtoHref, validateContact } from "./contact-schema";

const valid = {
  name: "Anna",
  email: "anna@example.com",
  phone: "",
  service: "Bug fixing",
  budget: "Not sure yet",
  message: "Our checkout breaks on Safari.",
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
    expect(body).toContain("Our checkout breaks on Safari.");
    expect(body).toContain("Budget: Not sure yet");
    expect(body.endsWith("anna@example.com")).toBe(true);
  });
});
