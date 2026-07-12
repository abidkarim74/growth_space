import type { Metadata } from "next";
import Link from "next/link";
import AnimatedSection from "../components/AnimatedSection";
import NewsletterForm from "../components/NewsletterForm";
import { BLOG_POSTS } from "../lib/data";
import type { BlogCategory } from "../lib/types";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Insights on NLP, clinical hypnosis, emotional growth, relational health, and financial mindset. Written by internationally certified practitioners.",
};

const categoryColors: Record<BlogCategory, string> = {
  "Emotional Space": "bg-rose-50 text-rose-700",
  "Relational Space": "bg-blue-50 text-blue-700",
  "Financial Space": "bg-emerald-50 text-emerald-700",
  "NLP": "bg-purple-50 text-purple-700",
  "Hypnosis": "bg-indigo-50 text-indigo-700",
  "Growth Mindset": "bg-amber-50 text-amber-700",
};

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function BlogPage() {
  const featured = BLOG_POSTS.filter((p) => p.featured);
  const rest = BLOG_POSTS.filter((p) => !p.featured);

  return (
    <div className="min-h-screen bg-white text-[#414042]">

      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-[#414042]/10 bg-[#FAF8F6]">
        <div className="pointer-events-none absolute inset-0 [background:radial-gradient(50%_60%_at_100%_0%,rgba(149,26,40,0.06),transparent)]" />
        <div className="mx-auto max-w-6xl px-6 py-24 sm:px-10">
          <AnimatedSection>
            <p
              className="text-xs font-medium uppercase tracking-[0.2em] text-[#951A28]"
              style={{ fontFamily: "var(--font-plex-mono)" }}
            >
              Insights &amp; Perspectives
            </p>
            <h1
              className="mt-4 max-w-2xl text-4xl leading-tight text-[#414042] sm:text-5xl"
              style={{ fontFamily: "var(--font-fraunces)" }}
            >
              Tools for the spaces you&rsquo;re growing in.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#414042]/70">
              Short, practical reads on NLP, hypnosis, emotional regulation, relational health, and financial mindset — written by certified practitioners.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* ── FEATURED POSTS ───────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-6 py-16 sm:px-10">
        <AnimatedSection>
          <p
            className="mb-8 text-xs font-medium uppercase tracking-[0.2em] text-[#414042]/40"
            style={{ fontFamily: "var(--font-plex-mono)" }}
          >
            Featured
          </p>
        </AnimatedSection>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {featured.map((post, i) => (
            <AnimatedSection key={post.id} delay={i * 100} className="group relative overflow-hidden rounded-3xl border border-[#414042]/10 bg-[#FAF8F6] p-8 transition hover:border-[#951A28]/20 hover:shadow-md">
              <div className="flex items-center gap-3 mb-5">
                <span className={`rounded-full px-3 py-1 text-xs font-medium ${categoryColors[post.category]}`}>
                  {post.category}
                </span>
                <span className="text-xs text-[#414042]/40" style={{ fontFamily: "var(--font-plex-mono)" }}>
                  {post.readTime}
                </span>
              </div>
              <h2
                className="text-2xl leading-snug text-[#414042] transition group-hover:text-[#951A28]"
                style={{ fontFamily: "var(--font-fraunces)" }}
              >
                {post.title}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#414042]/60">
                {post.excerpt}
              </p>
              <div className="mt-6 flex items-center justify-between">
                <span className="text-xs text-[#414042]/40" style={{ fontFamily: "var(--font-plex-mono)" }}>
                  {formatDate(post.date)}
                </span>
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#951A28]">
                  Read article
                  <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* ── ALL POSTS ────────────────────────────────────── */}
      <section className="border-t border-[#414042]/10">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:px-10">
          <AnimatedSection>
            <p
              className="mb-8 text-xs font-medium uppercase tracking-[0.2em] text-[#414042]/40"
              style={{ fontFamily: "var(--font-plex-mono)" }}
            >
              All Articles
            </p>
          </AnimatedSection>
          <div className="space-y-4">
            {rest.map((post, i) => (
              <AnimatedSection key={post.id} delay={i * 60} className="group flex flex-col gap-4 overflow-hidden rounded-2xl border border-[#414042]/10 p-6 transition hover:border-[#951A28]/20 hover:shadow-sm sm:flex-row sm:items-center sm:justify-between">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <span className={`rounded-full px-3 py-1 text-xs font-medium ${categoryColors[post.category]}`}>
                      {post.category}
                    </span>
                    <span className="text-xs text-[#414042]/40" style={{ fontFamily: "var(--font-plex-mono)" }}>
                      {formatDate(post.date)} · {post.readTime}
                    </span>
                  </div>
                  <h3
                    className="text-xl font-medium text-[#414042] transition group-hover:text-[#951A28]"
                    style={{ fontFamily: "var(--font-fraunces)" }}
                  >
                    {post.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#414042]/55">
                    {post.excerpt}
                  </p>
                </div>
                <div className="flex-shrink-0">
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-[#951A28]">
                    Read
                    <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── NEWSLETTER ───────────────────────────────────── */}
      <section className="border-t border-[#414042]/10 bg-[#FAF8F6]">
        <div className="mx-auto max-w-3xl px-6 py-20 text-center sm:px-10">
          <AnimatedSection>
            <p
              className="text-xs font-medium uppercase tracking-[0.2em] text-[#951A28]"
              style={{ fontFamily: "var(--font-plex-mono)" }}
            >
              Stay Connected
            </p>
            <h2
              className="mt-4 text-3xl text-[#414042]"
              style={{ fontFamily: "var(--font-fraunces)" }}
            >
              Get new insights delivered.
            </h2>
            <p className="mt-4 text-base text-[#414042]/60">
              Join 458+ people getting weekly tools for emotional, relational, and financial growth.
            </p>
            <NewsletterForm />
            <p className="mt-4 text-xs text-[#414042]/35">
              Or follow{" "}
              <a
                href={`https://instagram.com/growthspaceco`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#951A28] underline underline-offset-2"
              >
                @growthspaceco
              </a>{" "}
              on Instagram for daily insights.
            </p>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
