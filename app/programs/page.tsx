import type { Metadata } from "next";
import Link from "next/link";
import AnimatedSection from "../components/AnimatedSection";
import { PROGRAMS, COMPANY } from "../lib/data";

export const metadata: Metadata = {
  title: "Programs",
  description:
    "ABNLP-accredited NLP Practitioner Certification, ABH-certified Clinical Hypnosis Training, and weekly live masterclasses. Start your transformation today.",
};

export default function ProgramsPage() {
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
              Training Programs
            </p>
            <h1
              className="mt-4 max-w-3xl text-4xl leading-tight text-[#414042] sm:text-5xl"
              style={{ fontFamily: "var(--font-fraunces)" }}
            >
              Get certified. Change your practice. Change your life.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#414042]/70">
              Our internationally accredited programs equip you with the tools to create lasting change — whether for yourself or as a certified practitioner helping others.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              {["ABNLP Accredited", "ABH Certified", "Global Certification", "Online & In-Person"].map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#414042]/10 bg-white px-4 py-1.5 text-xs text-[#414042]/60"
                  style={{ fontFamily: "var(--font-plex-mono)" }}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#951A28]" />
                  {badge}
                </span>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── PROGRAMS ─────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-6 py-24 sm:px-10">
        <div className="space-y-24">
          {PROGRAMS.map((program, i) => (
            <AnimatedSection key={program.id} id={program.id}>
              <div className={`grid grid-cols-1 gap-12 lg:grid-cols-[1.1fr_0.9fr] ${i % 2 !== 0 ? "lg:grid-flow-dense" : ""}`}>
                {/* Info */}
                <div className={i % 2 !== 0 ? "lg:col-start-2" : ""}>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#951A28]/10 text-2xl">
                    {program.icon}
                  </div>
                  <p
                    className="text-xs font-medium uppercase tracking-[0.15em] text-[#951A28]"
                    style={{ fontFamily: "var(--font-plex-mono)" }}
                  >
                    {program.subtitle}
                  </p>
                  <h2
                    className="mt-2 text-3xl leading-tight text-[#414042]"
                    style={{ fontFamily: "var(--font-fraunces)" }}
                  >
                    {program.title}
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-[#414042]/65">
                    {program.description}
                  </p>

                  {/* Program meta */}
                  <div className="mt-6 flex flex-wrap gap-4">
                    <div className="rounded-xl border border-[#414042]/10 bg-[#FAF8F6] px-4 py-3 text-sm">
                      <p className="text-xs text-[#414042]/45" style={{ fontFamily: "var(--font-plex-mono)" }}>Duration</p>
                      <p className="mt-0.5 font-medium text-[#414042]">{program.duration}</p>
                    </div>
                    <div className="rounded-xl border border-[#414042]/10 bg-[#FAF8F6] px-4 py-3 text-sm">
                      <p className="text-xs text-[#414042]/45" style={{ fontFamily: "var(--font-plex-mono)" }}>Certification</p>
                      <p className="mt-0.5 font-medium text-[#414042]">{program.certification}</p>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <a
                      href={COMPANY.phoneLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full bg-[#951A28] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#2D110F]"
                    >
                      Register Now
                    </a>
                    <a
                      href={`mailto:${COMPANY.email}`}
                      className="rounded-full border border-[#414042]/20 px-6 py-3 text-sm font-medium text-[#414042] transition hover:border-[#414042]/40"
                    >
                      Ask a Question
                    </a>
                  </div>
                </div>

                {/* Modules */}
                <div className={i % 2 !== 0 ? "lg:col-start-1" : ""}>
                  <div className="rounded-3xl border border-[#414042]/10 bg-[#FAF8F6] p-8">
                    <h3
                      className="mb-6 text-sm font-medium uppercase tracking-[0.12em] text-[#414042]/50"
                      style={{ fontFamily: "var(--font-plex-mono)" }}
                    >
                      Program Modules
                    </h3>
                    <ol className="space-y-5">
                      {program.modules.map((mod, mi) => (
                        <li key={mi} className="flex gap-4">
                          <span
                            className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-[#951A28]/10 text-xs font-medium text-[#951A28]"
                            style={{ fontFamily: "var(--font-plex-mono)" }}
                          >
                            {String(mi + 1).padStart(2, "0")}
                          </span>
                          <div>
                            <p className="font-medium text-[#414042] text-sm">{mod.title}</p>
                            <p className="mt-0.5 text-xs leading-relaxed text-[#414042]/55">{mod.description}</p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </div>

              {i < PROGRAMS.length - 1 && (
                <hr className="mt-24 border-[#414042]/8" />
              )}
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* ── LIMITED SEATS BANNER ─────────────────────────── */}
      <section className="border-t border-[#414042]/10 bg-[#2D110F]">
        <div className="mx-auto max-w-6xl px-6 py-12 sm:px-10">
          <AnimatedSection className="flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
            <div>
              <p
                className="text-xs uppercase tracking-[0.15em] text-white/40"
                style={{ fontFamily: "var(--font-plex-mono)" }}
              >
                Limited Seats · Global Certification
              </p>
              <p
                className="mt-2 text-xl text-white"
                style={{ fontFamily: "var(--font-fraunces)" }}
              >
                Register &amp; say YES to growth.
              </p>
            </div>
            <a
              href={COMPANY.phoneLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-shrink-0 rounded-full bg-[#951A28] px-8 py-3.5 text-sm font-medium text-white transition hover:bg-[#951A28]/80"
            >
              Secure Your Seat
            </a>
          </AnimatedSection>
        </div>
      </section>

      {/* ── CONTACT / QUESTIONS ──────────────────────────── */}
      <section className="mx-auto max-w-4xl px-6 py-20 text-center sm:px-10">
        <AnimatedSection>
          <h2
            className="text-3xl text-[#414042]"
            style={{ fontFamily: "var(--font-fraunces)" }}
          >
            Have questions about a program?
          </h2>
          <p className="mt-4 text-base text-[#414042]/60">
            Reach out via WhatsApp or email and we&rsquo;ll help you choose the right starting point.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href={COMPANY.phoneLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#22bb5b]"
            >
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Chat on WhatsApp
            </a>
            <Link
              href="/contact"
              className="rounded-full border border-[#414042]/20 px-6 py-3 text-sm font-medium text-[#414042] transition hover:border-[#414042]/40"
            >
              Send a Message
            </Link>
          </div>
        </AnimatedSection>
      </section>
    </div>
  );
}
