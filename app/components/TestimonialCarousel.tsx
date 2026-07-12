"use client";

import { useState, useEffect, useCallback } from "react";
import type { Testimonial } from "../lib/types";

interface TestimonialCarouselProps {
  testimonials: Testimonial[];
}

export default function TestimonialCarousel({ testimonials }: TestimonialCarouselProps) {
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const goTo = useCallback(
    (index: number) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setCurrent(index);
      setTimeout(() => setIsAnimating(false), 500);
    },
    [isAnimating]
  );

  const next = useCallback(() => {
    goTo((current + 1) % testimonials.length);
  }, [current, testimonials.length, goTo]);

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  const t = testimonials[current];

  return (
    <div className="relative">
      {/* Quote */}
      <div className="min-h-[200px]">
        <div
          key={t.id}
          className="animate-fade-in"
        >
          {/* Large quote mark */}
          <div className="mb-6 text-5xl leading-none text-[#951A28]/20" style={{ fontFamily: "var(--font-fraunces)" }}>
            &ldquo;
          </div>
          <p
            className="text-xl leading-relaxed text-[#414042] sm:text-2xl"
            style={{ fontFamily: "var(--font-fraunces)" }}
          >
            {t.quote}
          </p>
          <div className="mt-8">
            <p className="font-medium text-[#414042]">{t.author}</p>
            <p
              className="mt-1 text-xs uppercase tracking-[0.15em] text-[#951A28]"
              style={{ fontFamily: "var(--font-plex-mono)" }}
            >
              {t.role}
              {t.program && ` · ${t.program}`}
            </p>
          </div>
        </div>
      </div>

      {/* Dots + Arrows */}
      <div className="mt-10 flex items-center gap-4">
        <button
          onClick={() => goTo((current - 1 + testimonials.length) % testimonials.length)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#414042]/15 text-[#414042]/60 transition hover:border-[#951A28]/40 hover:text-[#951A28]"
          aria-label="Previous testimonial"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <div className="flex gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`h-2 rounded-full transition-all ${
                i === current
                  ? "w-8 bg-[#951A28]"
                  : "w-2 bg-[#414042]/20 hover:bg-[#414042]/40"
              }`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>

        <button
          onClick={next}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#414042]/15 text-[#414042]/60 transition hover:border-[#951A28]/40 hover:text-[#951A28]"
          aria-label="Next testimonial"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
}
