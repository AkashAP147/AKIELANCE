"use client";

import React, { useState } from "react";
import { Loader2, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { siteConfig } from "@/config/site";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string;
}

export function ContactFormClient() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "Engineering Collaboration",
    message: "",
    website: "",
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error" | "unconfigured">(
    "idle"
  );
  const [feedback, setFeedback] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFieldErrors({});
    setFeedback("");

    // Client-side pre-validation
    const errors: Record<string, string> = {};
    if (form.name.trim().length < 2) {
      errors.name = "Please enter your name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      errors.email = "Please enter a valid email address.";
    }
    if (form.message.trim().length < 10) {
      errors.message = "Please enter a message of at least 10 characters.";
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setStatus("submitting");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = (await res.json()) as {
        ok: boolean;
        configured?: boolean;
        message: string;
        fieldErrors?: Record<string, string>;
      };

      if (res.ok && data.ok) {
        setStatus("success");
        setFeedback(data.message);
        setForm({
          name: "",
          email: "",
          subject: "Engineering Collaboration",
          message: "",
          website: "",
        });
        return;
      }

      if (data.fieldErrors) {
        setFieldErrors(data.fieldErrors);
      }

      if (res.status === 503 && data.configured === false) {
        setStatus("unconfigured");
        setFeedback(data.message);
        return;
      }

      setStatus("error");
      setFeedback(data.message || "Something went wrong. Please try again.");
    } catch {
      setStatus("error");
      setFeedback("Unable to reach the server. Please try again or send an email directly.");
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => setForm({ ...form, website: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="name" className="block font-mono text-xs uppercase tracking-[0.14em] text-ink-silver">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Your name"
            className="w-full border border-white/15 bg-obsidian px-4 py-3 text-sm text-ink-light placeholder:text-ink-silver/40 focus:border-sky-accent focus:outline-none"
          />
          {fieldErrors.name && (
            <p className="text-xs text-red-400" role="alert">
              {fieldErrors.name}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label htmlFor="email" className="block font-mono text-xs uppercase tracking-[0.14em] text-ink-silver">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@domain.com"
            className="w-full border border-white/15 bg-obsidian px-4 py-3 text-sm text-ink-light placeholder:text-ink-silver/40 focus:border-sky-accent focus:outline-none"
          />
          {fieldErrors.email && (
            <p className="text-xs text-red-400" role="alert">
              {fieldErrors.email}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="subject" className="block font-mono text-xs uppercase tracking-[0.14em] text-ink-silver">
          Topic
        </label>
        <select
          id="subject"
          name="subject"
          value={form.subject}
          onChange={(e) => setForm({ ...form, subject: e.target.value })}
          className="w-full border border-white/15 bg-obsidian px-4 py-3 text-sm text-ink-light focus:border-sky-accent focus:outline-none"
        >
          <option value="Engineering Collaboration">Engineering Collaboration</option>
          <option value="Product Inquiry">Product Inquiry</option>
          <option value="Opportunities / Roles">Opportunities / Roles</option>
          <option value="General Message">General Message</option>
        </select>
      </div>

      <div className="space-y-2">
        <label htmlFor="message" className="block font-mono text-xs uppercase tracking-[0.14em] text-ink-silver">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Share context, ideas, or what you are building..."
          className="w-full border border-white/15 bg-obsidian px-4 py-3 text-sm text-ink-light placeholder:text-ink-silver/40 focus:border-sky-accent focus:outline-none"
        />
        {fieldErrors.message && (
          <p className="text-xs text-red-400" role="alert">
            {fieldErrors.message}
          </p>
        )}
      </div>

      {status === "success" && (
        <div
          role="status"
          className="flex items-start gap-3 border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-200"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-emerald-400" />
          <span>{feedback}</span>
        </div>
      )}

      {(status === "error" || status === "unconfigured") && (
        <div
          role="alert"
          className="flex items-start gap-3 border border-amber-400/30 bg-amber-400/10 p-4 text-sm text-amber-100"
        >
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-amber-300" />
          <div className="space-y-1">
            <p>{feedback}</p>
            {status === "unconfigured" && (
              <p className="text-xs text-amber-200/80">
                Direct fallback:{" "}
                <a
                  href={`mailto:${siteConfig.links.email}`}
                  className="underline hover:text-white"
                >
                  {siteConfig.links.email}
                </a>
              </p>
            )}
          </div>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex items-center gap-2 rounded-full bg-ink-light px-7 py-3 text-sm font-medium text-obsidian transition-colors hover:bg-sky-accent disabled:opacity-60"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending...
          </>
        ) : (
          <>
            Send Message
            <Send className="h-4 w-4" />
          </>
        )}
      </button>
    </form>
  );
}
