// The top navigation bar on the public site. It's a client component ("use
// client") because it needs to remember whether the mobile menu is open.
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

// The four public pages we link to.
const navLinks = [
  { href: "/", label: "Home" },
  { href: "/gallery", label: "Gallery" },
  { href: "/announcements", label: "Announcements" },
  { href: "/articles", label: "Articles" },
];

export function SiteHeader() {
  // `open` tracks whether the mobile dropdown menu is showing.
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 bg-club-charcoal text-club-bg">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4">
        <Link href="/" className="flex min-w-0 items-center gap-2.5 sm:gap-3" onClick={() => setOpen(false)}>
          <Image
            src="/images/UDBS-logo-mark.png"
            alt=""
            width={144}
            height={144}
            priority
            className="h-10 w-10 shrink-0 sm:h-12 sm:w-12"
          />
          <span className="font-display text-base uppercase leading-tight tracking-wide sm:text-lg">
            University Dirt Bike Society
          </span>
        </Link>

        {/* Desktop navigation — shown only on wider screens (sm and up). */}
        <nav className="hidden gap-x-6 sm:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-display text-sm uppercase tracking-wider text-club-bg/80 transition-colors hover:text-club-orange focus-visible:ring-offset-club-charcoal"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Hamburger button — only on phones. Flips `open` on each tap.
            The SVG draws an "X" when open and three lines when closed. */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          className="-mr-1 flex shrink-0 items-center justify-center p-2 text-club-bg sm:hidden focus-visible:ring-offset-club-charcoal"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile dropdown menu — only rendered when `open` is true. Tapping any
          link closes it again. */}
      {open && (
        <nav id="mobile-nav" className="border-t border-club-bg/15 sm:hidden">
          <ul className="flex flex-col px-4 py-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 font-display text-sm uppercase tracking-wider text-club-bg/80 transition-colors hover:text-club-orange focus-visible:ring-offset-club-charcoal"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <div className="tread-rule text-club-orange/70" />
    </header>
  );
}
