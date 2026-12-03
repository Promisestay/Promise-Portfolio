"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { SITE_CONFIG } from "@/data/portfolio";
import { FadeIn } from "@/components/ui/MotionPrimitives";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const INITIAL_VALUES: FormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [mailtoHref, setMailtoHref] = useState<string>("");

  function validate(data: FormValues): FormErrors {
    const nextErrors: FormErrors = {};
    if (data.name.trim().length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }
    if (!EMAIL_PATTERN.test(data.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (data.subject.trim().length < 3) {
      nextErrors.subject = "Please enter a brief subject.";
    }
    if (data.message.trim().length < 15) {
      nextErrors.message = "Please include a message of at least 15 characters.";
    }
    return nextErrors;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(false);
      return;
    }

    const encodedSubject = encodeURIComponent(
      `[Portfolio] ${values.subject.trim()} — from ${values.name.trim()}`,
    );
    const encodedBody = encodeURIComponent(
      `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`,
    );
    const href = `mailto:${SITE_CONFIG.email}?subject=${encodedSubject}&body=${encodedBody}`;

    setMailtoHref(href);
    setSubmitted(true);
    setValues(INITIAL_VALUES);

    if (typeof window !== "undefined") {
      window.location.href = href;
    }
  }

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-heading" className="py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            id="contact-heading"
            index="06"
            eyebrow="Contact"
            title="Let's build something thoughtful together"
            description="I am open to frontend developer roles, AI engineering opportunities, and meaningful software collaborations."
          />
        </FadeIn>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <FadeIn className="min-w-0 space-y-6 lg:col-span-5">
            <div className="rounded-xl border border-border bg-surface p-6">
              <h3 className="text-base font-semibold text-foreground">
                Direct Channels
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Whether you have a role in mind, want to discuss a frontend or AI project, or simply want to connect, feel free to reach out directly.
              </p>

              <div className="mt-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border bg-background px-3.5 py-2.5">
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="flex min-w-0 items-center gap-2 text-xs text-foreground hover:underline sm:text-[13px]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
                    <span className="break-all">{SITE_CONFIG.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex shrink-0 items-center gap-1 rounded-md border border-border px-2 py-1 font-mono text-[11px] text-muted transition-colors hover:bg-surface-subtle hover:text-foreground"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <a
                  href={SITE_CONFIG.socials.linkedin.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground transition-colors hover:border-border-strong hover:bg-surface-subtle"
                >
                  <span className="flex items-center gap-2.5">
                    <LinkedInIcon className="h-4 w-4 text-muted" />
                    <span>LinkedIn</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-muted" aria-hidden="true" />
                </a>

                <a
                  href={SITE_CONFIG.socials.github.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground transition-colors hover:border-border-strong hover:bg-surface-subtle"
                >
                  <span className="flex items-center gap-2.5">
                    <GitHubIcon className="h-4 w-4 text-muted" />
                    <span>GitHub</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-muted" aria-hidden="true" />
                </a>

                <div className="flex items-center gap-2.5 pt-1 text-xs text-muted">
                  <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{SITE_CONFIG.location}</span>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.06} className="min-w-0 lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-xl border border-border bg-surface p-6 sm:p-7"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium uppercase tracking-wider text-muted"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, name: e.target.value }));
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                    placeholder="Your name"
                    className="mt-2 w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted/60 focus:border-foreground focus:outline-none"
                  />
                  {errors.name ? (
                    <p id="contact-name-error" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium uppercase tracking-wider text-muted"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, email: e.target.value }));
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted/60 focus:border-foreground focus:outline-none"
                  />
                  {errors.email ? (
                    <p id="contact-email-error" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                      {errors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium uppercase tracking-wider text-muted"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={values.subject}
                  onChange={(e) => {
                    setValues((prev) => ({ ...prev, subject: e.target.value }));
                    if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
                  }}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? "contact-subject-error" : undefined}
                  placeholder="Frontend role, collaboration, or project inquiry"
                  className="mt-2 w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted/60 focus:border-foreground focus:outline-none"
                />
                {errors.subject ? (
                  <p id="contact-subject-error" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                    {errors.subject}
                  </p>
                ) : null}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium uppercase tracking-wider text-muted"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={values.message}
                  onChange={(e) => {
                    setValues((prev) => ({ ...prev, message: e.target.value }));
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                  placeholder="Tell me a little about the role, project, or timeline..."
                  className="mt-2 w-full resize-y rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted/60 focus:border-foreground focus:outline-none"
                />
                {errors.message ? (
                  <p id="contact-message-error" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                    {errors.message}
                  </p>
                ) : null}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Send Message</span>
                </button>
                <p className="text-xs text-muted">
                  Opens your default email client with your message pre-filled.
                </p>
              </div>

              <div aria-live="polite" className="mt-4">
                {submitted ? (
                  <div className="rounded-lg border border-border bg-surface-subtle p-4 text-sm text-foreground">
                    <p className="font-medium">
                      Thank you for reaching out! Your message has been prepared.
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      If your email client did not open automatically,{" "}
                      <a href={mailtoHref} className="underline underline-offset-2">
                        click here to send it directly
                      </a>{" "}
                      or email{" "}
                      <a
                        href={`mailto:${SITE_CONFIG.email}`}
                        className="underline underline-offset-2"
                      >
                        {SITE_CONFIG.email}
                      </a>
                      .
                    </p>
                  </div>
                ) : null}
              </div>
            </form>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
