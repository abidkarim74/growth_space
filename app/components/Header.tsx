"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { COMPANY } from "../lib/data";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/programs", label: "Programs" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

const bookHref = "/book";

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        mobileOpen 
          ? "bg-white"
          : scrolled
            ? "border-b border-[#414042]/10 bg-white shadow-sm md:bg-white/95 md:backdrop-blur-md"
            : "bg-white md:bg-white/90 md:backdrop-blur"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-10">
        {/* Logo */}
        <Link href="/" className="flex items-center" onClick={() => setMobileOpen(false)}>
          <Image 
            src="/logo.png" 
            alt="Growth Space Co Logo" 
            width={180} 
            height={60} 
            className="h-12 w-auto" 
            priority
          />
        </Link>

        {/* Desktop nav */}
        <div
          className="hidden items-center gap-8 text-sm text-[#414042]/70 md:flex"
          style={{ fontFamily: "var(--font-inter)" }}
        >
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`transition-all hover:text-[#951A28] ${
                  isActive
                    ? "font-medium text-[#951A28] underline decoration-[#951A28] underline-offset-8"
                    : "text-[#414042]/70"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href={bookHref}
            className="rounded-full bg-[#951A28] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#2D110F]"
          >
            Book a Session
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-lg transition hover:bg-[#414042]/5 md:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          <div className="relative h-5 w-5">
            <span
              className={`absolute left-0 block h-0.5 w-5 bg-[#414042] transition-all duration-300 ${
                mobileOpen ? "top-2.5 rotate-45" : "top-0.5"
              }`}
            />
            <span
              className={`absolute left-0 top-2.5 block h-0.5 w-5 bg-[#414042] transition-all duration-300 ${
                mobileOpen ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute left-0 block h-0.5 w-5 bg-[#414042] transition-all duration-300 ${
                mobileOpen ? "top-2.5 -rotate-45" : "top-[18px]"
              }`}
            />
          </div>
        </button>
      </nav>

      {/* Mobile menu overlay */}
      <div
        className={`fixed inset-0 top-[65px] z-40 bg-white transition-all duration-300 md:hidden ${
          mobileOpen
            ? "visible translate-x-0 opacity-100"
            : "invisible translate-x-full opacity-0"
        }`}
      >
        <div className="flex h-full flex-col px-6 py-8">
          <div className="space-y-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block rounded-xl px-4 py-3.5 text-lg transition ${
                    isActive
                      ? "bg-[#951A28]/10 font-bold text-[#951A28]"
                      : "font-medium text-[#414042] hover:bg-[#414042]/5"
                  }`}
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          <div className="mt-8 border-t border-[#414042]/10 pt-8">
            <Link
              href={bookHref}
              onClick={() => setMobileOpen(false)}
              className="block w-full rounded-full bg-[#951A28] px-6 py-3.5 text-center text-sm font-medium text-white transition-colors hover:bg-[#2D110F]"
            >
              Book a Session
            </Link>
            <a
              href={COMPANY.phoneLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 block w-full rounded-full border border-[#414042]/15 px-6 py-3.5 text-center text-sm font-medium text-[#414042] transition hover:border-[#414042]/30"
            >
              Chat on WhatsApp
            </a>
          </div>

          <div className="mt-auto pb-8">
            <p className="text-xs text-[#414042]/40">
              {COMPANY.phone} · {COMPANY.location}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
