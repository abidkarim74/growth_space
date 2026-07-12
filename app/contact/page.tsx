import type { Metadata } from "next";
import AnimatedSection from "../components/AnimatedSection";
import ContactForm from "../components/ContactForm";
import { COMPANY } from "../lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Growth Space Co. Book a therapy session, coaching call, or ask about our NLP and hypnosis programs. Based in Lahore, available globally.",
};

const contactDetails = [
  {
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    label: "WhatsApp / Phone",
    value: COMPANY.phone,
    href: COMPANY.phoneLink,
    external: true,
  },
  {
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    label: "Email",
    value: COMPANY.email,
    href: `mailto:${COMPANY.email}`,
    external: false,
  },
  {
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    label: "Location",
    value: `${COMPANY.location} · Serving 12+ Countries Online`,
    href: null,
    external: false,
  },
];

const socialLinks = [
  { name: "LinkedIn", href: COMPANY.social.linkedin, handle: "@growthspaceco" },
  { name: "Instagram", href: COMPANY.social.instagram, handle: "@growthspaceco" },
  { name: "Facebook", href: COMPANY.social.facebook, handle: "@growthspaceco" },
];

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white text-[#414042]">

      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-[#414042]/10 bg-[#FAF8F6]">
        <div className="pointer-events-none absolute inset-0 [background:radial-gradient(50%_70%_at_80%_0%,rgba(149,26,40,0.07),transparent)]" />
        <div className="mx-auto max-w-6xl px-6 py-24 sm:px-10">
          <AnimatedSection>
            <p
              className="text-xs font-medium uppercase tracking-[0.2em] text-[#951A28]"
              style={{ fontFamily: "var(--font-plex-mono)" }}
            >
              Get in Touch
            </p>
            <h1
              className="mt-4 max-w-2xl text-4xl leading-tight text-[#414042] sm:text-5xl"
              style={{ fontFamily: "var(--font-fraunces)" }}
            >
              Let&rsquo;s start the conversation.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#414042]/70">
              Whether you have a question, want to book a session, or aren&rsquo;t sure where to start — reach out. We&rsquo;ll help you find the right path.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* ── CONTACT FORM + INFO ───────────────────────────── */}
      <section className="mx-auto max-w-6xl px-6 py-20 sm:px-10">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1fr_1.1fr]">
          {/* Contact info */}
          <AnimatedSection>
            <h2
              className="text-2xl text-[#414042]"
              style={{ fontFamily: "var(--font-fraunces)" }}
            >
              Reach us directly
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#414042]/60">
              We typically respond within a few hours during business hours (PKT). For fastest response, WhatsApp is preferred.
            </p>

            <div className="mt-8 space-y-5">
              {contactDetails.map((detail) => (
                <div key={detail.label} className="flex items-start gap-4">
                  <div className="mt-0.5 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-[#951A28]/10 text-[#951A28]">
                    {detail.icon}
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#414042]/50" style={{ fontFamily: "var(--font-plex-mono)" }}>
                      {detail.label}
                    </p>
                    {detail.href ? (
                      <a
                        href={detail.href}
                        target={detail.external ? "_blank" : undefined}
                        rel={detail.external ? "noopener noreferrer" : undefined}
                        className="mt-0.5 text-sm font-medium text-[#414042] transition hover:text-[#951A28]"
                      >
                        {detail.value}
                      </a>
                    ) : (
                      <p className="mt-0.5 text-sm text-[#414042]">{detail.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* WhatsApp CTA */}
            <a
              href={COMPANY.phoneLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 flex w-full items-center justify-center gap-3 rounded-2xl bg-[#25D366] px-6 py-4 text-sm font-medium text-white transition hover:bg-[#22bb5b] hover:shadow-md"
            >
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Chat on WhatsApp — {COMPANY.phone}
            </a>

            {/* Social */}
            <div className="mt-10 border-t border-[#414042]/10 pt-8">
              <p className="mb-4 text-xs font-medium uppercase tracking-[0.15em] text-[#414042]/40" style={{ fontFamily: "var(--font-plex-mono)" }}>
                Follow Us
              </p>
              <div className="flex flex-col gap-3">
                {socialLinks.map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border border-[#414042]/10 px-4 py-3 text-sm transition hover:border-[#951A28]/20 hover:bg-[#FAF8F6]"
                  >
                    <span className="font-medium text-[#414042]">{s.name}</span>
                    <span className="text-[#414042]/50" style={{ fontFamily: "var(--font-plex-mono)" }}>{s.handle}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Hours */}
            <div className="mt-8 rounded-2xl border border-[#414042]/10 bg-[#FAF8F6] p-6">
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.15em] text-[#414042]/40" style={{ fontFamily: "var(--font-plex-mono)" }}>
                Business Hours (PKT)
              </p>
              {[
                { day: "Monday – Friday", hours: "10:00 AM – 8:00 PM" },
                { day: "Saturday", hours: "11:00 AM – 6:00 PM" },
                { day: "Sunday", hours: "Masterclass / Special Events" },
              ].map((h) => (
                <div key={h.day} className="flex justify-between py-2 text-sm border-b border-[#414042]/5 last:border-0">
                  <span className="text-[#414042]/60">{h.day}</span>
                  <span className="font-medium text-[#414042]">{h.hours}</span>
                </div>
              ))}
            </div>
          </AnimatedSection>

          {/* Contact form */}
          <AnimatedSection delay={150}>
            <div className="rounded-3xl border border-[#414042]/10 bg-[#FAF8F6] p-8 sm:p-10">
              <h2
                className="mb-2 text-2xl text-[#414042]"
                style={{ fontFamily: "var(--font-fraunces)" }}
              >
                Send us a message
              </h2>
              <p className="mb-8 text-sm text-[#414042]/55">
                Fill in the form and we&rsquo;ll get back to you within 24 hours.
              </p>
              <ContactForm />
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
