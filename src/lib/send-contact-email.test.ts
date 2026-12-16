import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { ContactInput } from "./contact-schema";

const input: ContactInput = {
  name: "Anna",
  email: "anna@example.com",
  phone: "",
  topic: "Full-time role",
  company: "",
  message: "We are hiring a frontend engineer.",
  website: "",
};

const send = vi.fn();

vi.mock("resend", () => ({
  Resend: class {
    emails = { send };
  },
}));

describe("sendContactEmail", () => {
  beforeEach(() => {
    send.mockReset();
    vi.resetModules();
    delete process.env.RESEND_API_KEY;
    delete process.env.CONTACT_FROM;
    delete process.env.CONTACT_DRY_RUN;
  });

  afterEach(() => {
    delete process.env.RESEND_API_KEY;
    delete process.env.CONTACT_FROM;
    delete process.env.CONTACT_DRY_RUN;
  });

  it("skips the network when CONTACT_DRY_RUN is set", async () => {
    process.env.CONTACT_DRY_RUN = "1";
    const { sendContactEmail } = await import("./send-contact-email");
    await expect(sendContactEmail(input)).resolves.toEqual({ ok: true });
    expect(send).not.toHaveBeenCalled();
  });

  it("fails clearly when the API key is missing", async () => {
    const { sendContactEmail } = await import("./send-contact-email");
    const result = await sendContactEmail(input);
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.error).toMatch(/not configured/i);
    expect(send).not.toHaveBeenCalled();
  });

  it("sends through Resend with reply-to set to the visitor", async () => {
    process.env.RESEND_API_KEY = "re_test";
    process.env.CONTACT_FROM = "Portfolio <hello@ok-dev.space>";
    send.mockResolvedValue({ data: { id: "1" }, error: null });
    const { sendContactEmail } = await import("./send-contact-email");
    await expect(sendContactEmail(input)).resolves.toEqual({ ok: true });
    expect(send).toHaveBeenCalledWith(
      expect.objectContaining({
        from: "Portfolio <hello@ok-dev.space>",
        to: "kakhnych.oleg@gmail.com",
        replyTo: "anna@example.com",
        subject: "Full-time role: message from Anna",
      }),
    );
  });

  it("returns a soft error when Resend rejects the send", async () => {
    process.env.RESEND_API_KEY = "re_test";
    send.mockResolvedValue({ data: null, error: { message: "boom" } });
    const { sendContactEmail } = await import("./send-contact-email");
    const result = await sendContactEmail(input);
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.error).toMatch(/Could not send/i);
  });
});
