"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Mail } from "lucide-react";
import { siteConfig } from "@/data/site";

type Status = "idle" | "sending" | "success" | "error";

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FormErrors>({});
  const [notice, setNotice] = useState<string | null>(null);
  const [fallback, setFallback] = useState<{
    subject: string;
    body: string;
  } | null>(null);

  function validate(values: {
    name: string;
    email: string;
    subject: string;
    message: string;
  }): FormErrors {
    const next: FormErrors = {};

    if (values.name.length < 2 || values.name.length > 80) {
      next.name = "Please enter your name (2-80 characters).";
    }
    if (!EMAIL_RE.test(values.email)) {
      next.email = "Please enter a valid email address.";
    }
    if (values.subject.trim().length < 2) {
      next.subject = "Please add a short subject.";
    }
    if (values.message.length < 10 || values.message.length > 2000) {
      next.message = "Message should be between 10 and 2000 characters.";
    }

    return next;
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    const data = new FormData(form);

    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const subject = String(data.get("subject") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const company = String(data.get("company") ?? "");

    const nextErrors = validate({ name, email, subject, message });
    setErrors(nextErrors);
    setNotice(null);

    if (Object.keys(nextErrors).length > 0) return;

    setFallback({
      subject,
      body: `${message}\n\n- ${name}\n${email}`,
    });

    setStatus("sending");

    try {
      const response = await fetch(siteConfig.contactEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          // The endpoint has no subject field, so fold it into the message.
          message: `Subject: ${subject}\n\n${message}`,
          company,
        }),
      });

      if (response.ok) {
        setStatus("success");
        form.reset();
        return;
      }

      const payload = (await response.json().catch(() => null)) as {
        error?: string;
        message?: string;
      } | null;

      if (response.status === 429) {
        setNotice(
          "Too many messages sent in a short time. Please wait a few minutes and try again.",
        );
      } else {
        setNotice(
          payload?.error ??
            payload?.message ??
            "The form service rejected this message. Please try again shortly, or email me directly.",
        );
      }
      setStatus("error");
    } catch {
      setNotice(
        "Couldn't reach the form service. Check your connection and try again, or email me directly using the link below.",
      );
      setStatus("error");
    }
  }

  const mailtoHref = fallback
    ? `mailto:${siteConfig.email}?subject=${encodeURIComponent(fallback.subject)}&body=${encodeURIComponent(fallback.body)}`
    : `mailto:${siteConfig.email}?subject=${encodeURIComponent("Website enquiry")}`;

  if (status === "success") {
    return (
      <div
        role="status"
        className="card flex flex-col items-start gap-4 p-8 md:p-10"
      >
        <span
          aria-hidden="true"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-purple-soft text-purple"
        >
          <CheckCircle2 size={22} strokeWidth={1.9} />
        </span>
        <h2 className="display text-[clamp(1.75rem,4vw,2.5rem)]">
          MESSAGE SENT<span className="text-purple">.</span>
        </h2>
        <p className="max-w-[46ch] text-base leading-relaxed text-ink/70">
          Thanks for reaching out — your message is on its way. I&apos;ll get
          back to you as soon as I can, usually within a day.
        </p>
        <button
          type="button"
          className="btn btn-ghost mt-2"
          onClick={() => {
            setStatus("idle");
            setNotice(null);
            setErrors({});
            setFallback(null);
          }}
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="card flex flex-col gap-6 p-6 md:p-9"
    >
      <div className="flex flex-col gap-2">
        <h2 className="display text-[clamp(1.75rem,4vw,2.5rem)]">
          SEND A MESSAGE<span className="text-purple">.</span>
        </h2>
        <p className="text-sm leading-relaxed text-ink/70">
          Tell me about your project, a role, or just say hello.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="contact-name">
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            className="field"
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            disabled={status === "sending"}
          />
          {errors.name ? (
            <p id="contact-name-error" className="field-error">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label className="field-label" htmlFor="contact-email">
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            className="field"
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            disabled={status === "sending"}
          />
          {errors.email ? (
            <p id="contact-email-error" className="field-error">
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <label className="field-label" htmlFor="contact-subject">
          Subject
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          placeholder="What is this about?"
          className="field"
          aria-invalid={errors.subject ? true : undefined}
          aria-describedby={
            errors.subject ? "contact-subject-error" : undefined
          }
          disabled={status === "sending"}
        />
        {errors.subject ? (
          <p id="contact-subject-error" className="field-error">
            {errors.subject}
          </p>
        ) : null}
      </div>

      <div>
        <label className="field-label" htmlFor="contact-message">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={6}
          placeholder="A few lines about what you need..."
          className="field resize-y"
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={
            errors.message ? "contact-message-error" : undefined
          }
          disabled={status === "sending"}
        />
        {errors.message ? (
          <p id="contact-message-error" className="field-error">
            {errors.message}
          </p>
        ) : null}
      </div>

      {/* Honeypot: hidden from people, tempting to bots */}
      <div className="honeypot" aria-hidden="true">
        <label htmlFor="contact-company">Company</label>
        <input
          id="contact-company"
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {notice ? (
        <div
          role="alert"
          className="border border-line bg-purple-soft/60 px-4 py-3.5 text-sm leading-relaxed text-ink"
        >
          <p>{notice}</p>
          <a
            href={mailtoHref}
            className="mt-2 inline-flex items-center gap-1.5 font-semibold text-purple underline-offset-4 hover:underline"
          >
            <Mail aria-hidden="true" size={14} />
            Email {siteConfig.email} instead
          </a>
        </div>
      ) : null}

      <div className="flex flex-wrap items-center gap-5">
        <button
          type="submit"
          className="btn btn-primary"
          disabled={status === "sending"}
        >
          {status === "sending" ? "Sending..." : "Send message"}
          {status === "sending" ? null : (
            <ArrowRight aria-hidden="true" size={15} strokeWidth={2.4} />
          )}
        </button>

        <a
          href={mailtoHref}
          className="text-[0.7rem] font-bold uppercase tracking-[0.16em] text-muted underline-offset-4 transition-colors hover:text-purple hover:underline"
        >
          Or email directly
        </a>
      </div>
    </form>
  );
}
