"use client";

import { type FormEvent, useState } from "react";
import { Arrow } from "@/components/ui/Icons";
import type { Dictionary } from "@/content/en/dictionary";
import { type FieldErrors, mailtoHref, validateContact } from "@/lib/contact-schema";
import { fmt } from "@/lib/format";

interface Props {
  services: string[];
  budgets: string[];
  email: string;
  t: Dictionary["contact"]["form"];
}

type Status = { kind: "idle" | "sending" | "sent" | "error"; text: string };

/**
 * Validates in the browser for instant feedback, then on the server (/api/contact).
 * Until an email provider is connected the server answers with a mailto: link that opens the mail app.
 */
export function ContactForm({ services, budgets, email, t }: Props) {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle", text: t.idle });
  const sent = fmt(t.sent, { email });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const local = validateContact(data);
    if (!local.ok) {
      setErrors(local.errors);
      setStatus({ kind: "error", text: t.invalid });
      form.querySelector<HTMLElement>(`[name="${Object.keys(local.errors)[0]}"]`)?.focus();
      return;
    }
    setErrors({});
    setStatus({ kind: "sending", text: t.sending });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = (await res.json()) as {
        ok: boolean;
        mailto?: string;
        errors?: FieldErrors;
        error?: string;
      };
      if (!res.ok || !body.ok) {
        setErrors(body.errors ?? {});
        setStatus({
          kind: "error",
          text: body.error ?? fmt(t.failed, { email }),
        });
        return;
      }
      window.location.href = body.mailto ?? mailtoHref(email, local.data);
      setStatus({ kind: "sent", text: sent });
    } catch {
      // Network down: still let the visitor send the brief from their mail app.
      window.location.href = mailtoHref(email, local.data);
      setStatus({ kind: "sent", text: sent });
    }
  }

  const field = (name: keyof FieldErrors) => ({
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `err-${name}` : undefined,
  });
  const error = (name: keyof FieldErrors) =>
    errors[name] ? (
      <span className="field-error" id={`err-${name}`}>
        {errors[name]}
      </span>
    ) : null;

  return (
    <form noValidate onSubmit={onSubmit} aria-describedby="form-note">
      <div className="field">
        <label htmlFor="f-name">{t.name}</label>
        <input id="f-name" {...field("name")} required autoComplete="name" />
        {error("name")}
      </div>
      <div className="field">
        <label htmlFor="f-email">{t.email}</label>
        <input id="f-email" {...field("email")} type="email" required autoComplete="email" />
        {error("email")}
      </div>
      <div className="field">
        <label htmlFor="f-phone">{t.phone}</label>
        <input id="f-phone" {...field("phone")} autoComplete="tel" />
        {error("phone")}
      </div>
      <div className="field">
        <label htmlFor="f-service">{t.service}</label>
        <select id="f-service" name="service">
          {[t.notSure, ...services].map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>
      <div className="field full">
        <label htmlFor="f-budget">{t.budget}</label>
        <select id="f-budget" name="budget">
          {budgets.map((b) => (
            <option key={b}>{b}</option>
          ))}
        </select>
      </div>
      <div className="field full">
        <label htmlFor="f-msg">{t.message}</label>
        <textarea id="f-msg" {...field("message")} required />
        {error("message")}
      </div>
      <div className="hp" aria-hidden="true">
        <label htmlFor="f-website">Website</label>
        <input id="f-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="form-foot">
        <small id="form-note" role="status">
          {status.text}
        </small>
        <button className="btn btn-accent" type="submit" disabled={status.kind === "sending"}>
          {t.submit} <Arrow />
        </button>
      </div>
    </form>
  );
}
