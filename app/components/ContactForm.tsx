"use client";

import { useState } from "react";
import type { ContactFormData } from "../lib/types";

interface ContactFormProps {
  onSubmit?: (data: ContactFormData) => Promise<void>;
  services?: string[];
  className?: string;
  compact?: boolean;
}

const DEFAULT_SERVICES = [
  "Therapy Sessions",
  "1-on-1 Coaching",
  "Group Sessions",
  "NLP Practitioner Certification",
  "Clinical Hypnosis Training",
  "Corporate Training",
  "Weekly Masterclass",
  "Other",
];

export default function ContactForm({
  onSubmit,
  services = DEFAULT_SERVICES,
  className = "",
  compact = false,
}: ContactFormProps) {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");

    try {
      if (onSubmit) {
        await onSubmit(formData);
      } else {
        // Default: simulate API call (replace with real endpoint)
        await new Promise((resolve) => setTimeout(resolve, 1000));
      }
      setStatus("success");
      setFormData({ name: "", email: "", phone: "", service: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className={`rounded-2xl border border-[#951A28]/20 bg-[#951A28]/5 p-8 text-center ${className}`}>
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#951A28]/10">
          <svg className="h-7 w-7 text-[#951A28]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3
          className="text-xl font-semibold text-[#414042]"
          style={{ fontFamily: "var(--font-fraunces)" }}
        >
          Message Received
        </h3>
        <p className="mt-2 text-sm text-[#414042]/65">
          Thank you for reaching out. We&rsquo;ll get back to you within 24 hours.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm font-medium text-[#951A28] underline underline-offset-4 transition hover:text-[#2D110F]"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={`space-y-5 ${className}`}>
      <div className={compact ? "grid gap-4 sm:grid-cols-2" : "space-y-5"}>
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-[#414042]">
            Full Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={formData.name}
            onChange={handleChange}
            placeholder="Your name"
            className="w-full rounded-xl border border-[#414042]/15 bg-white px-4 py-3 text-sm text-[#414042] outline-none transition placeholder:text-[#414042]/35 focus:border-[#951A28]/50 focus:ring-2 focus:ring-[#951A28]/10"
          />
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-[#414042]">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder="you@example.com"
            className="w-full rounded-xl border border-[#414042]/15 bg-white px-4 py-3 text-sm text-[#414042] outline-none transition placeholder:text-[#414042]/35 focus:border-[#951A28]/50 focus:ring-2 focus:ring-[#951A28]/10"
          />
        </div>
      </div>

      <div className={compact ? "grid gap-4 sm:grid-cols-2" : "space-y-5"}>
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-[#414042]">
            Phone / WhatsApp
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={formData.phone}
            onChange={handleChange}
            placeholder="+92 XXX XXXXXXX"
            className="w-full rounded-xl border border-[#414042]/15 bg-white px-4 py-3 text-sm text-[#414042] outline-none transition placeholder:text-[#414042]/35 focus:border-[#951A28]/50 focus:ring-2 focus:ring-[#951A28]/10"
          />
        </div>
        <div>
          <label htmlFor="service" className="mb-1.5 block text-sm font-medium text-[#414042]">
            I&rsquo;m Interested In
          </label>
          <select
            id="service"
            name="service"
            value={formData.service}
            onChange={handleChange}
            className="w-full appearance-none rounded-xl border border-[#414042]/15 bg-white px-4 py-3 text-sm text-[#414042] outline-none transition focus:border-[#951A28]/50 focus:ring-2 focus:ring-[#951A28]/10"
          >
            <option value="">Select a service...</option>
            {services.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-[#414042]">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={compact ? 3 : 5}
          value={formData.message}
          onChange={handleChange}
          placeholder="Tell us a little about what you're looking for..."
          className="w-full resize-none rounded-xl border border-[#414042]/15 bg-white px-4 py-3 text-sm text-[#414042] outline-none transition placeholder:text-[#414042]/35 focus:border-[#951A28]/50 focus:ring-2 focus:ring-[#951A28]/10"
        />
      </div>

      {status === "error" && (
        <p className="text-sm text-red-600">
          Something went wrong. Please try again or contact us directly via WhatsApp.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full rounded-full bg-[#951A28] px-8 py-3.5 text-sm font-medium text-white transition-all hover:bg-[#2D110F] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {status === "submitting" ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Sending...
          </span>
        ) : (
          "Send Message"
        )}
      </button>
    </form>
  );
}
