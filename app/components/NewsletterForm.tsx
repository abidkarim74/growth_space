"use client";

import { COMPANY } from "../lib/data";

export default function NewsletterForm() {
  return (
    <form
      className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center"
      onSubmit={(e) => e.preventDefault()}
    >
      <input
        type="email"
        placeholder="Enter your email"
        className="w-full rounded-full border border-[#414042]/15 bg-white px-5 py-3 text-sm text-[#414042] outline-none transition focus:border-[#951A28]/40 focus:ring-2 focus:ring-[#951A28]/10 sm:max-w-xs"
      />
      <a
        href={COMPANY.phoneLink}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-full bg-[#951A28] px-7 py-3 text-sm font-medium text-white transition hover:bg-[#2D110F]"
      >
        Subscribe via WhatsApp
      </a>
    </form>
  );
}
