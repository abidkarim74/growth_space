import type { Metadata } from "next";
import Link from "next/link";
import AnimatedSection from "../components/AnimatedSection";
import { SERVICES, FAQS, COMPANY } from "../lib/data";

export const metadata: Metadata = {
  title: "Services",
  description:
    "NLP therapy sessions, 1-on-1 coaching, group sessions, and corporate training. Internationally accredited services for emotional, relational, and financial growth.",
};

const processSteps = [
  {
    step: "01",
    title: "Discovery Call",
    description:
      "A free 20-minute conversation to understand your needs, answer your questions, and confirm we're the right fit.",
  },
  {
    step: "02",
    title: "Assessment Session",
    description:
      "A deep-dive first session to identify the exact pattern driving the issue and map your path forward.",
  },
  {
    step: "03",
    title: "Active Sessions",
    description:
      "Structured sessions using NLP and hypnosis techniques — Awareness, Reframe, Practice, and Integration.",
  },
  {
    step: "04",
    title: "Integration Support",
    description:
      "Follow-up check-ins to ensure changes are holding and deepen the work between sessions.",
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-white text-[#414042]">

      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-[#414042]/10 bg-[#FAF8F6]">
        <div className="pointer-events-none absolute inset-0 [background:radial-gradient(50%_60%_at_100%_0%,rgba(149,26,40,0.07),transparent)]" />
        <div className="mx-auto max-w-6xl px-6 py-24 sm:px-10">
          <AnimatedSection>
            <p
              className="text-xs font-medium uppercase tracking-[0.2em] text-[#951A28]"
              style={{ fontFamily: "var(--font-plex-mono)" }}
            >
              Our Services
            </p>
            <h1
              className="mt-4 max-w-3xl text-4xl leading-tight text-[#414042] sm:text-5xl"
              style={{ fontFamily: "var(--font-fraunces)" }}
            >
              Therapy, coaching, and training — all in one place.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#414042]/70">
              Whether you&rsquo;re working through a specific challenge, building lasting capacity, or training to help others — we have a structured path for you.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={COMPANY.phoneLink}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#951A28] px-7 py-3 text-sm font-medium text-white transition hover:bg-[#2D110F]"
              >
                Book a Free Discovery Call
              </a>
              <Link
                href="#services"
                className="rounded-full border border-[#414042]/20 px-7 py-3 text-sm font-medium text-[#414042] transition hover:border-[#414042]/40"
              >
                Explore Services
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── SERVICES DETAIL ──────────────────────────────── */}
      <section id="services" className="mx-auto max-w-6xl px-6 py-24 sm:px-10">
        <div className="space-y-20">
          {SERVICES.map((service, i) => (
            <AnimatedSection key={service.id} id={service.id}>
              <div className={`grid grid-cols-1 items-start gap-12 lg:grid-cols-2 ${i % 2 !== 0 ? "lg:grid-flow-dense" : ""}`}>
                {/* Text */}
                <div className={i % 2 !== 0 ? "lg:col-start-2" : ""}>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#951A28]/10 text-2xl">
                    {service.icon}
                  </div>
                  <p
                    className="text-xs font-medium uppercase tracking-[0.15em] text-[#951A28]"
                    style={{ fontFamily: "var(--font-plex-mono)" }}
                  >
                    {service.subtitle}
                  </p>
                  <h2
                    className="mt-2 text-3xl leading-tight text-[#414042]"
                    style={{ fontFamily: "var(--font-fraunces)" }}
                  >
                    {service.title}
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-[#414042]/65">
                    {service.description}
                  </p>
                  <ul className="mt-6 space-y-3">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm text-[#414042]/75">
                        <svg
                          className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#951A28]"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={COMPANY.phoneLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#951A28] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#2D110F]"
                  >
                    Book This Service
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                </div>

                {/* Decorative panel */}
                <div className={i % 2 !== 0 ? "lg:col-start-1" : ""}>
                  <div className="overflow-hidden rounded-3xl border border-[#414042]/10 bg-[#FAF8F6] p-10">
                    <div className="text-5xl mb-6">{service.icon}</div>
                    <p
                      className="text-lg font-medium text-[#414042]"
                      style={{ fontFamily: "var(--font-fraunces)" }}
                    >
                      {service.title}
                    </p>
                    <div className="mt-6 space-y-3">
                      {service.features.map((f, fi) => (
                        <div key={fi} className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 text-sm text-[#414042]/70 shadow-sm">
                          <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-[#951A28]/10 text-[10px] font-bold text-[#951A28]" style={{ fontFamily: "var(--font-plex-mono)" }}>
                            {fi + 1}
                          </span>
                          {f}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {i < SERVICES.length - 1 && (
                <hr className="mt-20 border-[#414042]/8" />
              )}
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* ── PROCESS ──────────────────────────────────────── */}
      <section className="border-t border-[#414042]/10 bg-[#FAF8F6]">
        <div className="mx-auto max-w-6xl px-6 py-24 sm:px-10">
          <AnimatedSection>
            <p
              className="text-xs font-medium uppercase tracking-[0.2em] text-[#951A28]"
              style={{ fontFamily: "var(--font-plex-mono)" }}
            >
              How It Works
            </p>
            <h2
              className="mt-4 max-w-xl text-3xl leading-tight text-[#414042] sm:text-4xl"
              style={{ fontFamily: "var(--font-fraunces)" }}
            >
              Your path from first contact to lasting change.
            </h2>
          </AnimatedSection>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, i) => (
              <AnimatedSection key={step.step} delay={i * 100} className="relative rounded-2xl bg-white p-7 shadow-sm border border-[#414042]/8">
                {i < processSteps.length - 1 && (
                  <div className="absolute -right-3 top-1/2 hidden -translate-y-1/2 lg:block">
                    <svg className="h-6 w-6 text-[#414042]/20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                )}
                <span
                  className="text-3xl font-bold text-[#951A28]/20"
                  style={{ fontFamily: "var(--font-fraunces)" }}
                >
                  {step.step}
                </span>
                <h3
                  className="mt-4 text-lg font-medium text-[#414042]"
                  style={{ fontFamily: "var(--font-fraunces)" }}
                >
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#414042]/60">
                  {step.description}
                </p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────── */}
      <section className="mx-auto max-w-4xl px-6 py-24 sm:px-10">
        <AnimatedSection>
          <p
            className="text-xs font-medium uppercase tracking-[0.2em] text-[#951A28]"
            style={{ fontFamily: "var(--font-plex-mono)" }}
          >
            Common Questions
          </p>
          <h2
            className="mt-4 text-3xl leading-tight text-[#414042] sm:text-4xl"
            style={{ fontFamily: "var(--font-fraunces)" }}
          >
            Things you might be wondering.
          </h2>
        </AnimatedSection>
        <div className="mt-10 space-y-4">
          {FAQS.map((faq, i) => (
            <AnimatedSection key={i} delay={i * 50} className="overflow-hidden rounded-2xl border border-[#414042]/10">
              <details className="group">
                <summary className="flex cursor-pointer items-center justify-between px-7 py-5 text-sm font-medium text-[#414042] transition hover:bg-[#FAF8F6]">
                  {faq.question}
                  <svg
                    className="h-5 w-5 flex-shrink-0 text-[#414042]/40 transition-transform group-open:rotate-45"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                  </svg>
                </summary>
                <div className="border-t border-[#414042]/8 px-7 py-5 text-sm leading-relaxed text-[#414042]/65">
                  {faq.answer}
                </div>
              </details>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────── */}
      <section className="bg-[#951A28]">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 py-20 text-center sm:px-10">
          <AnimatedSection>
            <h2
              className="max-w-lg text-3xl leading-tight text-white sm:text-4xl"
              style={{ fontFamily: "var(--font-fraunces)" }}
            >
              Not sure which service is right for you?
            </h2>
            <p className="mt-4 text-base text-white/65">
              Book a free 20-minute discovery call and we&rsquo;ll help you find the right path.
            </p>
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <a
                href={COMPANY.phoneLink}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-white px-8 py-3.5 text-sm font-medium text-[#951A28] transition hover:bg-white/90"
              >
                Chat on WhatsApp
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
      </section>
    </div>
  );
}
