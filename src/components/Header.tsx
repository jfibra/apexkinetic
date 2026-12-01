"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const NAV = [
  { label: "Home", href: "/" },
  { label: "Programs", href: "/programs" },
  { label: "Classes", href: "/schedule" },
  { label: "Trainers", href: "/trainers" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isHomeTop = pathname === "/" && !scrolled;

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
        isHomeTop
          ? "bg-gradient-to-b from-[#2B2622]/65 to-transparent text-white"
          : "border-b border-[#E2DDD3] bg-[#F7F6F2]/95 text-[#2B2622] backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left Editorial Serif Wordmark (The7 Solis Pilates style) */}
        <Link href="/" className="leading-none">
          <span className="font-athletic block text-3xl font-semibold tracking-wider uppercase">
            APEX
          </span>
          <span
            className={`mt-0.5 block text-[9px] font-semibold uppercase tracking-[0.26em] ${
              isHomeTop ? "text-white/80" : "text-[#7D7165]"
            }`}
          >
            Movement &amp; Recovery
          </span>
        </Link>

        {/* Centered Nav */}
        <nav className="hidden items-center gap-7 lg:flex">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`text-sm font-medium transition ${
                pathname === n.href
                  ? isHomeTop
                    ? "text-white underline underline-offset-8"
                    : "text-[#2B2622] underline underline-offset-8"
                  : isHomeTop
                    ? "text-white/85 hover:text-white"
                    : "text-[#7D7165] hover:text-[#2B2622]"
              }`}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        {/* Right Dual Pill Buttons (Exact The7 fse-pilates signature) */}
        <div className="flex items-center gap-2.5">
          <Link
            href="/schedule"
            className={`hidden rounded-full border px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition sm:inline-block ${
              isHomeTop
                ? "border-white/70 text-white hover:bg-white/15"
                : "border-[#2B2622] text-[#2B2622] hover:bg-[#2B2622] hover:text-white"
            }`}
          >
            Book a Class
          </Link>
          <Link
            href="/membership"
            className={`hidden rounded-full px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition sm:inline-block ${
              isHomeTop
                ? "bg-white text-[#2B2622] hover:bg-[#EBE8E0]"
                : "bg-[#2B2622] text-white hover:bg-[#7D7165]"
            }`}
          >
            Membership
          </Link>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            className="rounded-full border border-current/30 p-2 lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-[#E2DDD3] bg-[#F7F6F2] px-6 py-5 text-[#2B2622] lg:hidden">
          <nav className="flex flex-col space-y-3">
            {[...NAV, { label: "Membership", href: "/membership" }].map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className="text-sm font-medium text-[#2B2622]"
              >
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
