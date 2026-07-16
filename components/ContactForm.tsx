"use client";

import { useState } from "react";

// Replace YOUR_FORM_ID with the ID from your Formspree form (formspree.io).
const FORMSPREE_ENDPOINT = "https://formspree.io/f/YOUR_FORM_ID";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="rounded-lg bg-skyfield p-8 flex items-center justify-center text-center">
        <div>
          <p className="font-display text-xl font-semibold text-navy mb-2">
            Message sent
          </p>
          <p className="text-muted text-sm">
            Thanks for reaching out &mdash; we&rsquo;ll get back to you within
            one business day.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-ink mb-1.5">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="w-full rounded-md border border-navy/20 px-3.5 py-2.5 text-sm focus:border-blue"
          />
        </div>
        <div>
          <label htmlFor="company" className="block text-sm font-medium text-ink mb-1.5">
            Company
          </label>
          <input
            id="company"
            name="company"
            type="text"
            className="w-full rounded-md border border-navy/20 px-3.5 py-2.5 text-sm focus:border-blue"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-ink mb-1.5">
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            className="w-full rounded-md border border-navy/20 px-3.5 py-2.5 text-sm focus:border-blue"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-ink mb-1.5">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="w-full rounded-md border border-navy/20 px-3.5 py-2.5 text-sm focus:border-blue"
          />
        </div>
      </div>

      <div>
        <label htmlFor="need" className="block text-sm font-medium text-ink mb-1.5">
          How can we help?
        </label>
        <select
          id="need"
          name="need"
          className="w-full rounded-md border border-navy/20 px-3.5 py-2.5 text-sm focus:border-blue bg-white"
        >
          <option>General IT Support</option>
          <option>Cybersecurity</option>
          <option>Custom Development</option>
          <option>Compliance Consulting</option>
          <option>Something else</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-ink mb-1.5">
          Tell us what&rsquo;s going on
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          className="w-full rounded-md border border-navy/20 px-3.5 py-2.5 text-sm focus:border-blue"
        />
      </div>

      <div>
        <label htmlFor="best_time" className="block text-sm font-medium text-ink mb-1.5">
          Best time to reach you
        </label>
        <input
          id="best_time"
          name="best_time"
          type="text"
          placeholder="e.g. weekday mornings"
          className="w-full rounded-md border border-navy/20 px-3.5 py-2.5 text-sm focus:border-blue"
        />
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full rounded-full bg-navy text-white font-medium px-6 py-3 hover:bg-blue transition-colors disabled:opacity-60"
      >
        {status === "sending" ? "Sending..." : "Send Message"}
      </button>

      {status === "error" && (
        <p className="text-sm text-red-600">
          Something went wrong &mdash; please call or email us directly.
        </p>
      )}
    </form>
  );
}
