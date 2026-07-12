import type { Metadata } from "next";
import Link from "next/link";
import {
  Sprout,
  Microscope,
  Handshake,
  Globe,
  Target,
  Star,
  Award,
  Sparkles,
  Brain
} from "lucide-react";
import AnimatedSection from "../components/AnimatedSection";
import { FOUNDER, TIMELINE, COMPANY } from "../lib/data";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Growth Space Co, founded by Areeha Rafique — internationally certified NLP Trainer and Hypnosis Practitioner. Our mission, story, and accreditations.",
};

const values = [
  {
    icon: <Sprout />,
    title: "Growth as a Practice",
    description:
      "We believe growth is not a destination — it's a daily practice of expanding capacity across every space in your life.",
  },
  {
    icon: <Microscope />,
    title: "Evidence-Based Methods",
    description:
      "Every technique we use is backed by internationally recognized research in NLP, clinical hypnosis, and cognitive psychology.",
  },
  {
    icon: <Handshake />,
    title: "Authentic Connection",
    description:
      "We build real relationships with clients. No scripts, no one-size-fits-all answers — just honest, tailored guidance.",
  },
  {
    icon: <Globe />,
    title: "Global Accessibility",
    description:
      "Based in Lahore, serving 12+ countries. We bring internationally accredited training to people wherever they are.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white text-[#414042]">

      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-[#414042]/10 bg-[#FAF8F6]">
        <div className="pointer-events-none absolute inset-0 [background:radial-gradient(50%_60%_at_80%_0%,rgba(149,26,40,0.07),transparent)]" />
        <div className="mx-auto max-w-6xl px-6 py-24 sm:px-10">
          <AnimatedSection>
            <p
              className="text-xs font-medium uppercase tracking-[0.2em] text-[#951A28]"
              style={{ fontFamily: "var(--font-plex-mono)" }}
            >
              About Growth Space Co
            </p>
            <h1
              className="mt-4 max-w-3xl text-4xl leading-tight text-[#414042] sm:text-5xl"
              style={{ fontFamily: "var(--font-fraunces)" }}
            >
              A place to expand what you didn&rsquo;t know was possible.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#414042]/70">
              Growth Space Co was built on a simple belief: every person has more capacity than they&rsquo;ve been given room to discover. We provide the methods, the structure, and the space to unlock it.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* ── FOUNDER ──────────────────────────────────────── */}
      <section id="founder" className="mx-auto max-w-6xl px-6 py-24 sm:px-10">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:items-center">
          {/* Avatar card */}
          <AnimatedSection className="flex justify-center">
            <div className="relative w-full max-w-md">
              <div className="absolute -bottom-4 -right-4 h-full w-full rounded-3xl bg-[#951A28]/8" />
              <div className="relative overflow-hidden rounded-3xl border border-[#414042]/10 bg-white p-10 shadow-lg">
                {/* Initials avatar */}
                <div className="mx-auto mb-6 flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-[#951A28] to-[#2D110F] text-4xl font-bold text-white shadow-lg" style={{ fontFamily: "var(--font-fraunces)" }}>
                  AR
                </div>
                <div className="text-center">
                  <h2 className="text-2xl font-semibold text-[#414042]" style={{ fontFamily: "var(--font-fraunces)" }}>
                    {FOUNDER.name}
                  </h2>
                  <p className="mt-1 text-sm font-medium text-[#951A28]" style={{ fontFamily: "var(--font-plex-mono)" }}>
                    {FOUNDER.role}
                  </p>
                </div>
                {/* Qualifications */}
                <ul className="mt-7 space-y-3">
                  {FOUNDER.qualifications.map((q) => (
                    <li key={q} className="flex items-center gap-3 rounded-xl bg-[#FAF8F6] px-4 py-2.5 text-sm text-[#414042]/75">
                      <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#951A28]" />
                      {q}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={150}>
            <p
              className="text-xs font-medium uppercase tracking-[0.2em] text-[#951A28]"
              style={{ fontFamily: "var(--font-plex-mono)" }}
            >
              The Founder
            </p>
            <h2
              className="mt-4 text-3xl leading-tight text-[#414042] sm:text-4xl"
              style={{ fontFamily: "var(--font-fraunces)" }}
            >
              {FOUNDER.name}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#414042]/70">
              {FOUNDER.bio}
            </p>
            <blockquote className="mt-8 border-l-2 border-[#951A28] pl-6 italic text-[#414042]/75" style={{ fontFamily: "var(--font-fraunces)" }}>
              &ldquo;Your mind holds the key to the life you&rsquo;ve always dreamed of. Imagine releasing fears, breaking old patterns, and unlocking the confidence to step into your true potential. This is what NLP &amp; Hypnosis can do for you.&rdquo;
            </blockquote>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={COMPANY.phoneLink}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#951A28] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#2D110F]"
              >
                Book a Session
              </a>
              <Link
                href="/programs"
                className="rounded-full border border-[#414042]/20 px-6 py-3 text-sm font-medium text-[#414042] transition hover:border-[#414042]/40"
              >
                View Programs
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── MISSION & VISION ─────────────────────────────── */}
      <section className="border-t border-[#414042]/10 bg-[#FAF8F6]">
        <div className="mx-auto max-w-6xl px-6 py-24 sm:px-10">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
            <AnimatedSection className="rounded-2xl border border-[#414042]/10 bg-white p-8">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#951A28]/10 text-[#951A28]">
                <Target />
              </div>
              <h3
                className="text-2xl text-[#414042]"
                style={{ fontFamily: "var(--font-fraunces)" }}
              >
                Our Mission
              </h3>
              <p className="mt-4 text-base leading-relaxed text-[#414042]/65">
                To help people unlock their potential for growth across emotional, relational, and financial spaces — using internationally accredited NLP and clinical hypnosis methods that create lasting change at the root, not just the surface.
              </p>
            </AnimatedSection>
            <AnimatedSection delay={100} className="rounded-2xl border border-[#414042]/10 bg-white p-8">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#951A28]/10 text-[#951A28]">
                <Star />
              </div>
              <h3
                className="text-2xl text-[#414042]"
                style={{ fontFamily: "var(--font-fraunces)" }}
              >
                Our Vision
              </h3>
              <p className="mt-4 text-base leading-relaxed text-[#414042]/65">
                A world where every person has access to the tools, guidance, and community to grow — regardless of where they are. We&rsquo;re building that world from Lahore, reaching 12+ countries and counting.
              </p>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ── VALUES ───────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-6 py-24 sm:px-10">
        <AnimatedSection>
          <p
            className="text-xs font-medium uppercase tracking-[0.2em] text-[#951A28]"
            style={{ fontFamily: "var(--font-plex-mono)" }}
          >
            What We Stand For
          </p>
          <h2
            className="mt-4 max-w-xl text-3xl leading-tight text-[#414042] sm:text-4xl"
            style={{ fontFamily: "var(--font-fraunces)" }}
          >
            Values that shape every session.
          </h2>
        </AnimatedSection>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <AnimatedSection key={v.title} delay={i * 80} className="rounded-2xl border border-[#414042]/10 p-7 transition hover:border-[#951A28]/20 hover:shadow-md">
              <div className="mb-4 text-[#951A28] [&>svg]:h-8 [&>svg]:w-8">{v.icon}</div>
              <h3
                className="text-lg font-medium text-[#414042]"
                style={{ fontFamily: "var(--font-fraunces)" }}
              >
                {v.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#414042]/60">
                {v.description}
              </p>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* ── ACCREDITATIONS ───────────────────────────────── */}
      <section id="accreditations" className="border-t border-[#414042]/10 bg-[#FAF8F6]">
        <div className="mx-auto max-w-6xl px-6 py-24 sm:px-10">
          <AnimatedSection>
            <p
              className="text-xs font-medium uppercase tracking-[0.2em] text-[#951A28]"
              style={{ fontFamily: "var(--font-plex-mono)" }}
            >
              Internationally Recognized
            </p>
            <h2
              className="mt-4 text-3xl leading-tight text-[#414042] sm:text-4xl"
              style={{ fontFamily: "var(--font-fraunces)" }}
            >
              Our accreditations.
            </h2>
            <p className="mt-4 max-w-2xl text-base text-[#414042]/65">
              Our certifications are issued by the world&rsquo;s foremost NLP and hypnosis boards — recognized in over 50 countries.
            </p>
          </AnimatedSection>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {[
              {
                name: "ABNLP",
                full: "American Board of Neuro-Linguistic Programming",
                description: "The world&rsquo;s leading NLP certification body. Our NLP Practitioner program meets ABNLP&rsquo;s rigorous international standards.",
                icon: <Award />,
              },
              {
                name: "ABH",
                full: "American Board of Hypnotherapy",
                description: "One of the most respected hypnotherapy accreditation bodies globally. Our Clinical Hypnosis program is fully ABH-certified.",
                icon: <Sparkles />,
              },
              {
                name: "Psychology",
                full: "Licensed Psychology Practice",
                description: "Our founder holds a recognized psychology degree, blending clinical knowledge with NLP and hypnosis for a truly integrated approach.",
                icon: <Brain />,
              },
            ].map((acc, i) => (
              <AnimatedSection key={acc.name} delay={i * 100} className="rounded-2xl border border-[#414042]/10 bg-white p-8">
                <div className="mb-4 text-[#951A28] [&>svg]:h-8 [&>svg]:w-8">{acc.icon}</div>
                <div>
                  <span
                    className="text-2xl font-bold text-[#951A28]"
                    style={{ fontFamily: "var(--font-fraunces)" }}
                  >
                    {acc.name}
                  </span>
                  <p className="mt-1 text-xs text-[#414042]/50" style={{ fontFamily: "var(--font-plex-mono)" }}>
                    {acc.full}
                  </p>
                </div>
                <p
                  className="mt-4 text-sm leading-relaxed text-[#414042]/65"
                  dangerouslySetInnerHTML={{ __html: acc.description }}
                />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── TIMELINE ─────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-6 py-24 sm:px-10">
        <AnimatedSection>
          <p
            className="text-xs font-medium uppercase tracking-[0.2em] text-[#951A28]"
            style={{ fontFamily: "var(--font-plex-mono)" }}
          >
            Our Journey
          </p>
          <h2
            className="mt-4 text-3xl leading-tight text-[#414042] sm:text-4xl"
            style={{ fontFamily: "var(--font-fraunces)" }}
          >
            From a vision to a global community.
          </h2>
        </AnimatedSection>
        <div className="mt-12 relative">
          <div className="absolute left-[22px] top-0 h-full w-px bg-[#414042]/10 sm:left-1/2" />
          <div className="space-y-12">
            {TIMELINE.map((event, i) => (
              <AnimatedSection key={event.year} delay={i * 100} className={`relative flex gap-8 ${i % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"}`}>
                <div className="flex-1 sm:text-right">
                  {i % 2 === 0 ? (
                    <div className="sm:pr-12">
                      <span
                        className="text-xs font-medium uppercase tracking-[0.15em] text-[#951A28]"
                        style={{ fontFamily: "var(--font-plex-mono)" }}
                      >
                        {event.year}
                      </span>
                      <h3
                        className="mt-2 text-xl text-[#414042]"
                        style={{ fontFamily: "var(--font-fraunces)" }}
                      >
                        {event.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#414042]/60">
                        {event.description}
                      </p>
                    </div>
                  ) : <div />}
                </div>
                <div className="relative z-10 flex-shrink-0">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#951A28] bg-white text-xs font-bold text-[#951A28]" style={{ fontFamily: "var(--font-plex-mono)" }}>
                    {event.year.slice(2)}
                  </div>
                </div>
                <div className="flex-1">
                  {i % 2 !== 0 ? (
                    <div className="sm:pl-12">
                      <span
                        className="text-xs font-medium uppercase tracking-[0.15em] text-[#951A28]"
                        style={{ fontFamily: "var(--font-plex-mono)" }}
                      >
                        {event.year}
                      </span>
                      <h3
                        className="mt-2 text-xl text-[#414042]"
                        style={{ fontFamily: "var(--font-fraunces)" }}
                      >
                        {event.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#414042]/60">
                        {event.description}
                      </p>
                    </div>
                  ) : <div />}
                </div>
              </AnimatedSection>
            ))}
          </div>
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
              Join 458+ people growing with us.
            </h2>
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <a
                href={COMPANY.phoneLink}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-white px-8 py-3.5 text-sm font-medium text-[#951A28] transition hover:bg-white/90"
              >
                Book a Free Discovery Call
              </a>
              <Link
                href="/programs"
                className="rounded-full border border-white/30 px-8 py-3.5 text-sm font-medium text-white transition hover:bg-white/10"
              >
                Browse Programs
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
