import { z } from "zod";

// Shared by the form (client-side hints) and the Route Handler (the real check).
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Add your name.").max(100, "Name is too long."),
  email: z.string().trim().email("Add a valid email.").max(200),
  phone: z.string().trim().max(60, "Phone is too long.").optional().default(""),
  service: z.string().trim().max(100).optional().default("Not sure yet"),
  budget: z.string().trim().max(60).optional().default("Not sure yet"),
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

/** mailto: link with the brief filled in. Used until an email provider is chosen. */
export function mailtoHref(to: string, input: ContactInput): string {
  const subject = `${input.service}: request from ${input.name}`;
  const lines = [input.message, "", `Service: ${input.service}`, `Budget: ${input.budget}`, ""];
  lines.push(input.name, input.email);
  if (input.phone) lines.push(input.phone);
  const body = lines.join("\n");
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
