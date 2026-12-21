import { z } from "zod";

// Shared by the form (client-side hints) and the Route Handler (the real check).
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Add your name.").max(100, "Name is too long."),
  email: z.string().trim().email("Add a valid email.").max(200),
  message: z
    .string()
    .trim()
    .min(10, "Write a few words about the project.")
    .max(5000, "Message is too long."),
  /** Honeypot: hidden from people, bots fill it in. Must stay empty. */
  website: z.string().max(0).optional().default(""),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type FieldErrors = Partial<Record<keyof ContactInput, string>>;

export function validateContact(
  data: unknown,
): { ok: true; data: ContactInput } | { ok: false; errors: FieldErrors } {
  const result = contactSchema.safeParse(data);
  if (result.success) return { ok: true, data: result.data };
  const errors: FieldErrors = {};
  for (const issue of result.error.issues) {
    const key = issue.path[0] as keyof ContactInput;
    errors[key] ??= issue.message;
  }
  return { ok: false, errors };
}

/** Plain-text email body and subject for the contact form. */
export function formatContactEmail(input: ContactInput): { subject: string; text: string } {
  const subject = `Message from ${input.name}`;
  const text = [input.message, "", input.name, input.email].join("\n");
  return { subject, text };
}

/** Puts the quick answer picked in the form on the first line, so it reaches the email. */
export function withTopic(message: string, topic: string): string {
  return `${topic}\n\n${message.trim()}`;
}
