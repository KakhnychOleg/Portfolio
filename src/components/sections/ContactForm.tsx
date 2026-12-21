"use client";

import { type FormEvent, type ReactNode, useEffect, useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import type { Dictionary } from "@/content/en/dictionary";
import type { Locale } from "@/i18n/config";
import { cn } from "@/lib/cn";
import type { FieldErrors } from "@/lib/contact-schema";
import { fmt } from "@/lib/format";

interface Props {
  email: string;
  locale: Locale;
  t: Dictionary["contact"]["form"];
  /** Photo beside the greeting. */
  avatar: ReactNode;
}

type Topic = keyof Props["t"]["topics"];

type Status = { kind: "idle" | "sending" | "sent" | "error"; text: string };

const input =
  "w-full rounded-2xl border border-solid border-[#8a8a90] bg-white px-4 py-3.5 text-lg text-ink [font-family:inherit] placeholder:text-muted aria-invalid:border-brand";

/** The checks bring a 46 KB library, so they load when someone starts to fill the form in. */
const loadChecks = () => import("@/lib/contact-schema");

/**
 * A form that reads like the start of a chat: greeting, quick answer, message.
 * Validates in the browser, then posts to /api/contact which emails Oleh via Resend.
 */
export function ContactForm({ email, locale, t, avatar }: Props) {
  const [topic, setTopic] = useState<Topic>("build");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle", text: t.idle });
  const sent = fmt(t.sent, { email });
  const failed = fmt(t.failed, { email });

  // An offer button (`a[data-topic]`) anywhere on the page picks the matching answer here.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const picked = (e.target as Element | null)?.closest?.<HTMLElement>("[data-topic]")?.dataset
        .topic;
      if (picked && picked in t.topics) setTopic(picked as Topic);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [t.topics]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const checks = await loadChecks().catch(() => null);
    if (!checks) {
      setStatus({ kind: "error", text: failed });
      return;
    }
    const local = checks.validateContact(data);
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
        body: JSON.stringify({
          ...data,
          message: checks.withTopic(data.message, t.topics[topic]),
          locale,
        }),
      });
      const body = (await res.json()) as {
        ok: boolean;
        errors?: FieldErrors;
        error?: string;
      };
      if (!res.ok || !body.ok) {
        setErrors(body.errors ?? {});
        setStatus({ kind: "error", text: body.error ?? failed });
        return;
      }
      form.reset();
      setStatus({ kind: "sent", text: sent });
    } catch {
      setStatus({ kind: "error", text: failed });
    }
  }

  const field = (name: Exclude<keyof FieldErrors, "website">) => ({
    id: name === "message" ? "f-msg" : `f-${name}`,
    name,
    className: input,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `err-${name}` : undefined,
  });
  const error = (name: Exclude<keyof FieldErrors, "website">) =>
    errors[name] ? (
      <span className="mt-1.5 block text-[0.95rem] text-brand-dark" id={`err-${name}`}>
        {t.errors[name]}
      </span>
    ) : null;
  const label = "mb-1.5 block text-[0.95rem] font-semibold";

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      onFocus={() => void loadChecks().catch(() => {})}
      aria-describedby="form-note"
      className="flex flex-col gap-5 rounded-[1.75rem] bg-white p-5 text-left md:p-8"
    >
      <div className="flex items-end gap-3">
        {avatar}
        <p className="rounded-3xl rounded-bl-md bg-paper px-5 py-3.5 text-lg leading-snug">
          {t.hello}
        </p>
      </div>
      <div className="flex flex-wrap justify-end gap-2" role="group" aria-label={t.topicLabel}>
        {(Object.keys(t.topics) as Topic[]).map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={topic === key}
            onClick={() => setTopic(key)}
            className={cn(
              "min-h-11 cursor-pointer rounded-[1.25rem] rounded-br-md border-[1.5px] border-solid border-ink bg-white px-4 font-semibold text-ink transition-colors",
              topic === key ? "bg-ink text-white" : "hover:bg-paper",
            )}
          >
            {t.topics[key]}
          </button>
        ))}
      </div>
      <div>
        <label className={label} htmlFor="f-msg">
          {t.message}
        </label>
        <textarea {...field("message")} rows={3} required placeholder={t.placeholder} />
        {error("message")}
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="f-name">
            {t.name}
          </label>
          <input {...field("name")} required autoComplete="name" />
          {error("name")}
        </div>
        <div>
          <label className={label} htmlFor="f-email">
            {t.email}
          </label>
          <input {...field("email")} type="email" required autoComplete="email" />
          {error("email")}
        </div>
      </div>
      <div className="hp" aria-hidden="true">
        <label htmlFor="f-website">Website</label>
        <input id="f-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <button
        className={buttonVariants({ size: "lg" })}
        type="submit"
        disabled={status.kind === "sending"}
      >
        {t.submit}
      </button>
      <p
        id="form-note"
        role="status"
        className={cn(
          "text-center text-[0.95rem]",
          status.kind === "error" && "text-brand-dark",
          status.kind === "sent" && "font-semibold text-ok",
          (status.kind === "idle" || status.kind === "sending") && "text-muted",
        )}
      >
        {status.text}
      </p>
    </form>
  );
}
