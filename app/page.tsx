import type { Metadata } from "next";
import Link from "next/link";
import AnimatedSection from "./components/AnimatedSection";
import TestimonialCarousel from "./components/TestimonialCarousel";
import StatsCounter from "./components/StatsCounter";
import ServiceCard from "./components/ServiceCard";
import {
  THREE_SPACES,
  APPROACH_STEPS,
  STATS,
  TESTIMONIALS,
  SERVICES,
  UPCOMING_EVENTS,
  COMPANY,
  FOUNDER,
} from "./lib/data";

export const metadata: Metadata = {
  title: "Growth Space Co | Unlock Your Potential for Growth",
  description:
    "Internationally accredited NLP & Hypnosis training and coaching. Grow your emotional, relational, and financial spaces with certified practitioners.",
};

export default function Home() {
  const event = UPCOMING_EVENTS[0];

  return (
    <div className="min-h-screen bg-white text-[#414042]">

      {/* ── HERO ─────────────────────────────────────────── */}
      <section id="top" className="relative overflow-hidden bg-white">
        {/* Background gradient */}
        <div className="pointer-events-none absolute inset-0 [background:radial-gradient(65%_55%_at_70%_10%,rgba(149,26,40,0.09),transparent)]" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-64 w-64 rounded-full bg-[#951A28]/5 blur-3xl" />

        <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-6 py-24 sm:px-10 sm:py-32 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <AnimatedSection>
              <p
                className="mb-5 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-[#951A28]"
                style={{ fontFamily: "var(--font-plex-mono)" }}
              >
                <span className="h-px w-8 bg-[#951A28]" />
                Internationally Accredited Training &amp; Coaching
              </p>
            </AnimatedSection>
            <AnimatedSection delay={100}>
              <h1
                className="text-4xl leading-[1.1] text-[#414042] sm:text-5xl lg:text-6xl"
                style={{ fontFamily: "var(--font-fraunces)" }}
              >
                Grow the space
                <br />
                you didn&rsquo;t know
                <br />
                <span className="italic text-[#951A28]">you had.</span>
              </h1>
            </AnimatedSection>
            <AnimatedSection delay={200}>
              <p
                className="mt-6 max-w-md text-lg leading-relaxed text-[#414042]/70"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                We coach, train, and provide therapy to help people expand their
                capacity across three spaces &mdash; emotional, relational, and
                financial &mdash; using accredited NLP and hypnosis methods.
              </p>
            </AnimatedSection>
            <AnimatedSection delay={300}>
              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <a
                  href={COMPANY.phoneLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-[#951A28] px-7 py-3.5 text-center text-sm font-medium text-white transition-all hover:bg-[#2D110F] hover:shadow-lg"
                >
                  Book a Discovery Call
                </a>
                <Link
                  href="/services"
                  className="rounded-full border border-[#414042]/20 px-7 py-3.5 text-center text-sm font-medium text-[#414042] transition-all hover:border-[#414042]/40 hover:bg-[#414042]/5"
                >
                  Explore Services
                </Link>
              </div>

              {/* Trust badges */}
              <div className="mt-8 flex flex-wrap gap-4">
                {["ABNLP Accredited", "ABH Certified", "458+ Community"].map((badge) => (
                  <span
                    key={badge}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#414042]/10 bg-[#414042]/3 px-3 py-1 text-xs text-[#414042]/60"
                    style={{ fontFamily: "var(--font-plex-mono)" }}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#951A28]" />
                    {badge}
                  </span>
                ))}
              </div>
            </AnimatedSection>
          </div>

          {/* Three orbit rings — signature element */}
          <AnimatedSection delay={200} className="flex items-center justify-center">
            <div className="relative">
              <svg
                viewBox="0 0 440 440"
                className="h-auto w-full max-w-sm"
                role="img"
                aria-label="Three overlapping rings representing the emotional, relational, and financial spaces"
              >
                <circle cx="180" cy="170" r="118" fill="rgba(149,26,40,0.05)" stroke="#951A28" strokeWidth="1.5" opacity="0.9" />
                <circle cx="260" cy="170" r="118" fill="rgba(45,17,15,0.04)" stroke="#2D110F" strokeWidth="1.5" opacity="0.7" />
                <circle cx="220" cy="250" r="118" fill="rgba(149,26,40,0.04)" stroke="#951A28" strokeWidth="1.5" opacity="0.55" />

                <circle cx="180" cy="170" r="4" fill="#951A28" />
                <circle cx="260" cy="170" r="4" fill="#2D110F" />
                <circle cx="220" cy="250" r="4" fill="#951A28" />

                <circle cx="220" cy="197" r="6" fill="#414042" />

                <text x="55" y="75" fill="#951A28" fontSize="11" letterSpacing="0.1em" style={{ fontFamily: "var(--font-plex-mono)" }}>EMOTIONAL</text>
                <text x="280" y="75" fill="#951A28" fontSize="11" letterSpacing="0.1em" style={{ fontFamily: "var(--font-plex-mono)" }}>RELATIONAL</text>
                <text x="168" y="400" fill="#951A28" fontSize="11" letterSpacing="0.1em" style={{ fontFamily: "var(--font-plex-mono)" }}>FINANCIAL</text>
              </svg>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── ACCREDITATION STRIP ──────────────────────────── */}
      <section className="border-y border-[#414042]/10 bg-[#414042]/[0.03]">
        <div
          className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 py-5 text-center text-xs uppercase tracking-[0.18em] text-[#414042]/45 sm:flex-row sm:justify-between sm:px-10 sm:text-left"
          style={{ fontFamily: "var(--font-plex-mono)" }}
        >
          <span>Internationally Accredited</span>
          <span className="hidden h-1 w-1 rounded-full bg-[#414042]/20 sm:block" />
          <span>ABNLP &amp; ABH Certified Practitioners</span>
          <span className="hidden h-1 w-1 rounded-full bg-[#414042]/20 sm:block" />
          <span>458+ People Growing With Us</span>
          <span className="hidden h-1 w-1 rounded-full bg-[#414042]/20 sm:block" />
          <span>12+ Countries Reached</span>
        </div>
      </section>

      {/* ── THREE SPACES ─────────────────────────────────── */}
      <section id="spaces" className="mx-auto max-w-6xl px-6 py-24 sm:px-10">
        <AnimatedSection>
          <p
            className="text-xs font-medium uppercase tracking-[0.2em] text-[#951A28]"
            style={{ fontFamily: "var(--font-plex-mono)" }}
          >
            The Three Spaces
          </p>
          <h2
            className="mt-4 max-w-xl text-3xl leading-tight text-[#414042] sm:text-4xl"
            style={{ fontFamily: "var(--font-fraunces)" }}
          >
            Growth rarely stays in one room.
          </h2>
        </AnimatedSection>

        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[#414042]/10 bg-[#414042]/10 sm:grid-cols-3">
          {THREE_SPACES.map((space, i) => (
            <AnimatedSection
              key={space.mark}
              delay={i * 100}
              className="bg-white p-8 transition-colors hover:bg-[#FAF8F6]"
            >
              <span
                className="text-xs text-[#414042]/35"
                style={{ fontFamily: "var(--font-plex-mono)" }}
              >
                {space.mark}
              </span>
              <h3
                className="mt-4 text-xl text-[#414042]"
                style={{ fontFamily: "var(--font-fraunces)" }}
              >
                {space.label}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#414042]/65">
                {space.description}
              </p>
              <p
                className="mt-6 text-[11px] uppercase tracking-[0.12em] text-[#951A28]"
                style={{ fontFamily: "var(--font-plex-mono)" }}
              >
                {space.thread}
              </p>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* ── ABOUT / FOUNDER SNIPPET ──────────────────────── */}
      <section className="border-t border-[#414042]/10 bg-[#FAF8F6]">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-6 py-24 sm:px-10 lg:grid-cols-2">
          <AnimatedSection>
            <p
              className="text-xs font-medium uppercase tracking-[0.2em] text-[#951A28]"
              style={{ fontFamily: "var(--font-plex-mono)" }}
            >
              Meet the Founder
            </p>
            <h2
              className="mt-4 text-3xl leading-tight text-[#414042] sm:text-4xl"
              style={{ fontFamily: "var(--font-fraunces)" }}
            >
              {FOUNDER.name}
            </h2>
            <p
              className="mt-2 text-sm font-medium text-[#951A28]"
              style={{ fontFamily: "var(--font-plex-mono)" }}
            >
              {FOUNDER.role}
            </p>
            <p className="mt-5 text-base leading-relaxed text-[#414042]/70">
              {FOUNDER.bio}
            </p>
            <ul className="mt-6 space-y-2">
              {FOUNDER.qualifications.map((q) => (
                <li key={q} className="flex items-center gap-2.5 text-sm text-[#414042]/75">
                  <svg className="h-4 w-4 flex-shrink-0 text-[#951A28]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                  {q}
                </li>
              ))}
            </ul>
            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#951A28] px-6 py-3 text-sm font-medium text-white transition-all hover:bg-[#2D110F]"
            >
              Learn More About Us
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </AnimatedSection>

          {/* Decorative card */}
          <AnimatedSection delay={150} className="flex justify-center">
            <div className="relative w-full max-w-sm">
              {/* Stacked cards effect */}
              <div className="absolute -bottom-3 -right-3 h-full w-full rounded-3xl border border-[#951A28]/20 bg-[#951A28]/5" />
              <div className="absolute -bottom-1.5 -right-1.5 h-full w-full rounded-3xl border border-[#951A28]/15 bg-[#951A28]/3" />
              <div className="relative overflow-hidden rounded-3xl border border-[#414042]/10 bg-white p-8 shadow-lg">
                <div className="mb-6 flex items-center gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#951A28] to-[#2D110F] text-2xl font-bold text-white shadow-md" style={{ fontFamily: "var(--font-fraunces)" }}>
                    AR
                  </div>
                  <div>
                    <p className="font-semibold text-[#414042]" style={{ fontFamily: "var(--font-fraunces)" }}>
                      Areeha Rafique
                    </p>
                    <p className="text-xs text-[#414042]/50" style={{ fontFamily: "var(--font-plex-mono)" }}>
                      Founder, Growth Space Co
                    </p>
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-[#414042]/70 italic" style={{ fontFamily: "var(--font-fraunces)" }}>
                  &ldquo;Your mind holds the key to the life you&rsquo;ve always dreamed of. Imagine releasing fears, breaking old patterns, and unlocking the confidence to step into your true potential.&rdquo;
                </p>
                <div className="mt-6 grid grid-cols-3 gap-4 border-t border-[#414042]/8 pt-6 text-center">
                  {[{ v: "458+", l: "Members" }, { v: "3", l: "Accred." }, { v: "12+", l: "Countries" }].map(s => (
                    <div key={s.l}>
                      <p className="text-lg font-semibold text-[#414042]" style={{ fontFamily: "var(--font-fraunces)" }}>{s.v}</p>
                      <p className="text-[10px] uppercase tracking-wide text-[#414042]/40" style={{ fontFamily: "var(--font-plex-mono)" }}>{s.l}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── SERVICES OVERVIEW ────────────────────────────── */}
      <section id="services" className="mx-auto max-w-6xl px-6 py-24 sm:px-10">
        <AnimatedSection>
          <p
            className="text-xs font-medium uppercase tracking-[0.2em] text-[#951A28]"
            style={{ fontFamily: "var(--font-plex-mono)" }}
          >
            What We Offer
          </p>
          <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2
              className="max-w-lg text-3xl leading-tight text-[#414042] sm:text-4xl"
              style={{ fontFamily: "var(--font-fraunces)" }}
            >
              Therapy, coaching, and training — all under one roof.
            </h2>
            <Link
              href="/services"
              className="flex-shrink-0 text-sm font-medium text-[#951A28] transition hover:text-[#2D110F]"
            >
              View all services →
            </Link>
          </div>
        </AnimatedSection>
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, i) => (
            <AnimatedSection key={service.id} delay={i * 80}>
              <ServiceCard service={service} />
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────────── */}
      <section id="approach" className="border-t border-[#414042]/10 bg-[#FAF8F6]">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-16 px-6 py-24 sm:px-10 lg:grid-cols-2">
          <AnimatedSection>
            <p
              className="text-xs font-medium uppercase tracking-[0.2em] text-[#951A28]"
              style={{ fontFamily: "var(--font-plex-mono)" }}
            >
              How It Works
            </p>
            <h2
              className="mt-4 text-3xl leading-tight text-[#414042] sm:text-4xl"
              style={{ fontFamily: "var(--font-fraunces)" }}
            >
              Four steps.
              <br />
              One lasting shift.
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-[#414042]/65">
              Every program moves through the same sequence, whichever space
              you&rsquo;re working in. It&rsquo;s the order that makes the
              change stick.
            </p>
            <Link
              href="/services"
              className="mt-8 inline-flex items-center gap-2 rounded-full border border-[#414042]/20 px-6 py-3 text-sm font-medium text-[#414042] transition hover:border-[#414042]/40 hover:bg-white"
            >
              See All Services
            </Link>
          </AnimatedSection>

          <ol className="space-y-8">
            {APPROACH_STEPS.map((step, i) => (
              <AnimatedSection key={step.number} delay={i * 100}>
                <li className="flex gap-6">
                  <div className="flex flex-col items-center">
                    <span
                      className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-[#951A28]/10 text-sm font-medium text-[#951A28]"
                      style={{ fontFamily: "var(--font-plex-mono)" }}
                    >
                      {step.number}
                    </span>
                    {i < APPROACH_STEPS.length - 1 && (
                      <span className="mt-2 h-full w-px flex-1 bg-[#414042]/12" />
                    )}
                  </div>
                  <div className="pb-2 pt-1">
                    <h3
                      className="text-lg font-medium text-[#414042]"
                      style={{ fontFamily: "var(--font-fraunces)" }}
                    >
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#414042]/65">
                      {step.description}
                    </p>
                  </div>
                </li>
              </AnimatedSection>
            ))}
          </ol>
        </div>
      </section>

      {/* ── STATS ────────────────────────────────────────── */}
      <section className="border-t border-[#414042]/10">
        <StatsCounter stats={STATS} />
      </section>

      {/* ── UPCOMING EVENT ───────────────────────────────── */}
      {event && (
        <section className="border-t border-[#414042]/10 bg-[#FAF8F6]">
          <div className="mx-auto max-w-6xl px-6 py-20 sm:px-10">
            <AnimatedSection className="overflow-hidden rounded-3xl bg-gradient-to-br from-[#951A28] to-[#2D110F] p-10 md:p-14">
              <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:items-center">
                <div>
                  <span
                    className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.15em] text-white/70"
                    style={{ fontFamily: "var(--font-plex-mono)" }}
                  >
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
                    {event.type}
                  </span>
                  <h2
                    className="mt-5 text-3xl leading-tight text-white sm:text-4xl"
                    style={{ fontFamily: "var(--font-fraunces)" }}
                  >
                    {event.title}
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-white/65">
                    {event.description}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-4 text-sm text-white/70" style={{ fontFamily: "var(--font-plex-mono)" }}>
                    <span className="flex items-center gap-2">
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      {event.date}
                    </span>
                    <span className="flex items-center gap-2">
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {event.time}
                    </span>
                  </div>
                </div>
                <div className="flex flex-col items-start gap-4 md:items-end">
                  <a
                    href={event.registrationLink || COMPANY.phoneLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-white px-8 py-3.5 text-sm font-medium text-[#951A28] transition hover:bg-white/90 hover:shadow-lg"
                  >
                    Register via WhatsApp
                  </a>
                  <p className="text-xs text-white/40" style={{ fontFamily: "var(--font-plex-mono)" }}>
                    Limited seats · Free entry · Zoom
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>
      )}

      {/* ── TESTIMONIALS ─────────────────────────────────── */}
      <section className="border-t border-[#414042]/10">
        <div className="mx-auto max-w-6xl px-6 py-24 sm:px-10">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1fr_1.5fr]">
            <AnimatedSection>
              <p
                className="text-xs font-medium uppercase tracking-[0.2em] text-[#951A28]"
                style={{ fontFamily: "var(--font-plex-mono)" }}
              >
                Client Stories
              </p>
              <h2
                className="mt-4 text-3xl leading-tight text-[#414042] sm:text-4xl"
                style={{ fontFamily: "var(--font-fraunces)" }}
              >
                What growth actually looks like.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#414042]/65">
                Real stories from people who came in for one space and
                discovered how many others were waiting.
              </p>
            </AnimatedSection>
            <AnimatedSection delay={150}>
              <TestimonialCarousel testimonials={TESTIMONIALS} />
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ── CTA BAND ─────────────────────────────────────── */}
      <section id="contact" className="bg-[#951A28]">
        <div className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 [background:radial-gradient(60%_80%_at_80%_50%,rgba(255,255,255,0.05),transparent)]" />
          <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 py-24 text-center sm:px-10">
            <AnimatedSection>
              <p
                className="text-xs font-medium uppercase tracking-[0.2em] text-white/50"
                style={{ fontFamily: "var(--font-plex-mono)" }}
              >
                Start Here
              </p>
              <h2
                className="mt-4 max-w-lg text-3xl leading-tight text-white sm:text-4xl"
                style={{ fontFamily: "var(--font-fraunces)" }}
              >
                Ready to see how much space you actually have?
              </h2>
              <p className="mt-4 max-w-md text-base text-white/65">
                Book a free discovery conversation. No commitment — just an honest look at where you are and where growth could take you.
              </p>
              <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
                <a
                  href={COMPANY.phoneLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-white px-8 py-3.5 text-sm font-medium text-[#951A28] transition hover:bg-white/90 hover:shadow-lg"
                >
                  Book via WhatsApp
                </a>
                <Link
                  href="/contact"
                  className="rounded-full border border-white/30 px-8 py-3.5 text-sm font-medium text-white transition hover:bg-white/10"
                >
                  Send a Message
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </div>
  );
}