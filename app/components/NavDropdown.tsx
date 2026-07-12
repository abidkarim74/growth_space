"use client";

import { useEffect, useRef, useState } from "react";

const pages = [
  { href: "/about", label: "About" },
  { href: "/programs", label: "Programs" },
  { href: "/contact", label: "Contact" },
  { href: "/blog", label: "Blog" },
];

export default function NavDropdown() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={containerRef} className="relative inline-flex text-left">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="inline-flex items-center gap-2 rounded-full border border-[#951A28] bg-white px-4 py-2 text-sm font-medium text-[#951A28] shadow-sm transition hover:bg-[#fff0f2] focus:outline-none focus:ring-2 focus:ring-[#951A28]/40"
        aria-expanded={open}
        aria-haspopup="menu"
      >
        Menu
        <svg
          viewBox="0 0 20 20"
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="M6 8l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open ? (
        <div className="absolute right-0 z-50 mt-2 min-w-[200px] overflow-hidden rounded-2xl border border-[#e5e5e5] bg-white shadow-2xl ring-1 ring-black ring-opacity-5">
          <div className="py-2">
            {pages.map((page) => (
              <a
                key={page.href}
                href={page.href}
                className="block px-4 py-3 text-sm text-[#414042] transition hover:bg-[#fff0f2] hover:text-[#2D110F]"
                onClick={() => setOpen(false)}
              >
                {page.label}
              </a>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
