import Link from "next/link";
import type { Service } from "../lib/types";

interface ServiceCardProps {
  service: Service;
}

export default function ServiceCard({ service }: ServiceCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-[#414042]/10 bg-white p-8 transition-all duration-300 hover:border-[#951A28]/20 hover:shadow-lg">
      {/* Icon */}
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#951A28]/8 text-[#951A28] [&>svg]:h-6 [&>svg]:w-6 transition-colors group-hover:bg-[#951A28]/15">
        {service.icon}
      </div>

      {/* Content */}
      <h3
        className="text-xl font-semibold text-[#414042]"
        style={{ fontFamily: "var(--font-fraunces)" }}
      >
        {service.title}
      </h3>
      <p
        className="mt-1 text-xs uppercase tracking-[0.12em] text-[#951A28]"
        style={{ fontFamily: "var(--font-plex-mono)" }}
      >
        {service.subtitle}
      </p>
      <p className="mt-4 text-sm leading-relaxed text-[#414042]/65">
        {service.description}
      </p>

      {/* Features */}
      <ul className="mt-5 space-y-2">
        {service.features.slice(0, 3).map((feature) => (
          <li key={feature} className="flex items-start gap-2 text-sm text-[#414042]/75">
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

      {/* Link */}
      <Link
        href={service.href}
        className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[#951A28] transition-colors hover:text-[#2D110F]"
      >
        Learn more
        <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </Link>
    </div>
  );
}
