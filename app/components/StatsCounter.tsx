"use client";

import { useEffect, useRef, useState } from "react";
import type { Stat } from "../lib/types";

interface StatsCounterProps {
  stats: Stat[];
}

export default function StatsCounter({ stats }: StatsCounterProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [displayValues, setDisplayValues] = useState<string[]>(
    stats.map(() => "0")
  );

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          animateCounters();
          observer.unobserve(node);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(node);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasAnimated]);

  const animateCounters = () => {
    const duration = 2000;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);

      setDisplayValues(
        stats.map((stat) => {
          if (stat.numericValue === undefined) return stat.value;
          const current = Math.round(eased * stat.numericValue);
          return `${current}${stat.suffix || ""}`;
        })
      );

      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    };

    requestAnimationFrame(tick);
  };

  return (
    <div
      ref={containerRef}
      className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 py-16 text-center sm:px-10 lg:grid-cols-4"
    >
      {stats.map((stat, i) => (
        <div key={stat.label}>
          <p
            className="text-3xl text-[#414042] sm:text-4xl"
            style={{ fontFamily: "var(--font-fraunces)" }}
          >
            {hasAnimated ? displayValues[i] : stat.value}
          </p>
          <p
            className="mt-2 text-xs uppercase tracking-[0.1em] text-[#414042]/50"
            style={{ fontFamily: "var(--font-plex-mono)" }}
          >
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  );
}
