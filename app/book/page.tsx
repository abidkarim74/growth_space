"use client";

import { useState } from "react";
import AnimatedSection from "../components/AnimatedSection";
import { SERVICES, PROGRAMS, COMPANY } from "../lib/data";
import type { BookingFormData } from "../lib/types";

const allOptions = [
  ...SERVICES.map((s) => ({ group: "Services", label: s.title })),
  ...PROGRAMS.map((p) => ({ group: "Programs", label: p.title })),
];

const timeSlots = [
  "10:00 AM", "11:00 AM", "12:00 PM",
  "2:00 PM", "3:00 PM", "4:00 PM",
  "5:00 PM", "6:00 PM", "7:00 PM",
];

export default function BookPage() {
  const [form, setForm] = useState<BookingFormData>({
    name: "",
    email: "",
    phone: "",
    service: "",
    preferredDate: "",
    preferredTime: "",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    // TODO: wire to backend API endpoint
    await new Promise((r) => setTimeout(r, 1200));
    setStatus("success");
  };

  if (status === "success") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white px-6">
        <AnimatedSection className="max-w-md text-center">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#951A28]/10">
            <svg className="h-10 w-10 text-[#951A28]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-3xl text-[#414042]" style={{ fontFamily: "var(--font-fraunces)" }}>
            Booking Request Sent!
          </h1>
          <p className="mt-4 text-base text-[#414042]/65">
            Thank you, <strong>{form.name}</strong>. We&rsquo;ve received your request and will confirm your session within 24 hours via WhatsApp or email.
          </p>
          <p className="mt-3 text-sm text-[#414042]/45">
            Preferred: {form.preferredDate && new Date(form.preferredDate).toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })} at {form.preferredTime}
          </p>
          <a
            href="/"
            className="mt-8 inline-flex rounded-full bg-[#951A28] px-8 py-3 text-sm font-medium text-white transition hover:bg-[#2D110F]"
          >
            Return Home
          </a>
        </AnimatedSection>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-[#414042]">

      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="border-b border-[#414042]/10 bg-[#FAF8F6]">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:px-10">
          <AnimatedSection>
            <p
              className="text-xs font-medium uppercase tracking-[0.2em] text-[#951A28]"
              style={{ fontFamily: "var(--font-plex-mono)" }}
            >
              Book a Session
            </p>
            <h1
              className="mt-4 max-w-2xl text-4xl leading-tight text-[#414042] sm:text-5xl"
              style={{ fontFamily: "var(--font-fraunces)" }}
            >
              Reserve your space to grow.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#414042]/70">
              Choose your service, pick a time that works, and we&rsquo;ll confirm within 24 hours. First session includes a free 20-minute discovery conversation.
            </p>
          </AnimatedSection>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 sm:px-10">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1.2fr_0.8fr]">

          {/* Booking Form */}
          <AnimatedSection>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Personal info */}
              <div>
                <h2
                  className="mb-5 text-lg font-medium text-[#414042]"
                  style={{ fontFamily: "var(--font-fraunces)" }}
                >
                  Your Details
                </h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-[#414042]">Full Name *</label>
                    <input
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-[#414042]/15 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#951A28]/50 focus:ring-2 focus:ring-[#951A28]/10"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-[#414042]">Email *</label>
                    <input
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-[#414042]/15 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#951A28]/50 focus:ring-2 focus:ring-[#951A28]/10"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-[#414042]">WhatsApp / Phone</label>
                    <input
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+92 XXX XXXXXXX"
                      className="w-full rounded-xl border border-[#414042]/15 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#951A28]/50 focus:ring-2 focus:ring-[#951A28]/10"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-[#414042]">Service / Program *</label>
                    <select
                      name="service"
                      required
                      value={form.service}
                      onChange={handleChange}
                      className="w-full appearance-none rounded-xl border border-[#414042]/15 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#951A28]/50 focus:ring-2 focus:ring-[#951A28]/10"
                    >
                      <option value="">Select...</option>
                      {["Services", "Programs"].map((group) => (
                        <optgroup key={group} label={group}>
                          {allOptions.filter((o) => o.group === group).map((o) => (
                            <option key={o.label} value={o.label}>{o.label}</option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Preferred time */}
              <div className="border-t border-[#414042]/8 pt-6">
                <h2
                  className="mb-5 text-lg font-medium text-[#414042]"
                  style={{ fontFamily: "var(--font-fraunces)" }}
                >
                  Preferred Schedule
                </h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-[#414042]">Preferred Date</label>
                    <input
                      name="preferredDate"
                      type="date"
                      value={form.preferredDate}
                      onChange={handleChange}
                      min={new Date().toISOString().split("T")[0]}
                      className="w-full rounded-xl border border-[#414042]/15 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#951A28]/50 focus:ring-2 focus:ring-[#951A28]/10"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-[#414042]">Preferred Time (PKT)</label>
                    <select
                      name="preferredTime"
                      value={form.preferredTime}
                      onChange={handleChange}
                      className="w-full appearance-none rounded-xl border border-[#414042]/15 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#951A28]/50 focus:ring-2 focus:ring-[#951A28]/10"
                    >
                      <option value="">Select a time...</option>
                      {timeSlots.map((t) => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                </div>
              </div>

              {/* Message */}
              <div className="border-t border-[#414042]/8 pt-6">
                <label className="mb-1.5 block text-sm font-medium text-[#414042]">
                  What would you like to work on? (optional)
                </label>
                <textarea
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Share a little about your situation or what you're hoping to achieve..."
                  className="w-full resize-none rounded-xl border border-[#414042]/15 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-[#414042]/30 focus:border-[#951A28]/50 focus:ring-2 focus:ring-[#951A28]/10"
                />
              </div>

              <button
                type="submit"
                disabled={status === "submitting"}
                className="w-full rounded-full bg-[#951A28] px-8 py-4 text-sm font-medium text-white transition hover:bg-[#2D110F] disabled:opacity-60"
              >
                {status === "submitting" ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Sending Request...
                  </span>
                ) : (
                  "Submit Booking Request"
                )}
              </button>
              <p className="text-center text-xs text-[#414042]/40">
                We&rsquo;ll confirm within 24 hours · Sessions available online &amp; in Lahore
              </p>
            </form>
          </AnimatedSection>

          {/* Sidebar info */}
          <AnimatedSection delay={150}>
            <div className="space-y-5">
              <div className="rounded-2xl border border-[#414042]/10 bg-[#FAF8F6] p-6">
                <h3
                  className="text-lg text-[#414042]"
                  style={{ fontFamily: "var(--font-fraunces)" }}
                >
                  What to expect
                </h3>
                <ul className="mt-4 space-y-3">
                  {[
                    "Free 20-minute discovery call included",
                    "Sessions available via Zoom or in-person (Lahore)",
                    "Confirmation within 24 hours",
                    "First session tailored to your specific situation",
                    "Flexible rescheduling with 24 hours notice",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#414042]/65">
                      <svg className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#951A28]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[#951A28]/15 bg-[#951A28]/5 p-6">
                <h3
                  className="text-base font-medium text-[#414042]"
                  style={{ fontFamily: "var(--font-fraunces)" }}
                >
                  Prefer to book instantly?
                </h3>
                <p className="mt-2 text-sm text-[#414042]/60">
                  Chat directly on WhatsApp for the fastest response.
                </p>
                <a
                  href={COMPANY.phoneLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#22bb5b]"
                >
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Message on WhatsApp
                </a>
              </div>

              <div className="rounded-2xl border border-[#414042]/10 p-6 text-sm text-[#414042]/55">
                <p className="font-medium text-[#414042] mb-2">Session Formats</p>
                <p>🖥 <strong>Online:</strong> Zoom — available globally</p>
                <p className="mt-1">📍 <strong>In-Person:</strong> Lahore, Pakistan</p>
                <p className="mt-1">⏰ <strong>Duration:</strong> 60–90 minutes per session</p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
