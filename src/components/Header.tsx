"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, Phone, X } from "lucide-react";
import { Logo } from "./Logo";
import { SITE } from "@/lib/site";

// Anchors point at sections of the home page; "/blog" is its own page.
const LINKS = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#properties", label: "Properties" },
  { href: "#plans", label: "Plans" },
  { href: "/blog", label: "Blog" },
];

/** `home` is "/" on pages other than the home page, so the anchors still land on the right section. */
export function Header({ home = "" }: { home?: "" | "/" }) {
  const [open, setOpen] = useState(false);
  const to = (href: string) => (href.startsWith("#") ? `${home}${href}` : href);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b-2 border-gold-400 bg-plum-900">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href={`${home}#top`} className="shrink-0" aria-label="AskBeulah Realty home" onClick={() => setOpen(false)}>
          <Logo />
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={to(l.href)}
              className="whitespace-nowrap text-xs font-bold uppercase tracking-[0.18em] text-white/80 transition-colors hover:text-gold-400"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-6 lg:flex">
          <a
            href={`tel:${SITE.phoneTel}`}
            className="hidden items-center gap-2 text-sm font-bold text-white hover:text-gold-400 min-[1400px]:inline-flex"
          >
            <Phone className="h-4 w-4" />
            {SITE.phoneDisplay}
          </a>
          <Link
            href="/portal/login"
            className="whitespace-nowrap text-xs font-bold uppercase tracking-[0.18em] text-white/80 transition-colors hover:text-gold-400"
          >
            Log in
          </Link>
          <Link
            href={to("#contact")}
            className="whitespace-nowrap bg-gold-400 px-5 py-3 text-xs font-extrabold uppercase tracking-widest text-plum-950 transition-colors hover:bg-gold-300"
          >
            Invest Today
          </Link>
        </div>

        <button
          type="button"
          className="border-2 border-white/30 p-2 text-white lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <nav aria-label="Mobile" className="border-t border-plum-700 bg-plum-900 px-5 pb-8 pt-2 lg:hidden">
          <ul>
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={to(l.href)}
                  onClick={() => setOpen(false)}
                  className="block border-b border-plum-700 py-4 text-lg font-extrabold uppercase tracking-tight text-white"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/portal/login"
            onClick={() => setOpen(false)}
            className="mt-6 block border-2 border-white/40 px-6 py-3.5 text-center text-sm font-extrabold uppercase tracking-widest text-white"
          >
            Consultant log in
          </Link>
          <Link
            href={to("#contact")}
            onClick={() => setOpen(false)}
            className="mt-3 block bg-gold-400 px-6 py-4 text-center text-sm font-extrabold uppercase tracking-widest text-plum-950"
          >
            Invest Today
          </Link>
        </nav>
      )}
    </header>
  );
}
