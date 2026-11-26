"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { HOTEL_FACTS } from "@/lib/hotel-data";

const NAV_LINKS = [
  { label: "Rooms & Rates", href: "#rooms" },
  { label: "Airport & Location", href: "#location" },
  { label: "Amenities", href: "#amenities" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 32);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ease-editorial ${
        scrolled || mobileOpen
          ? "bg-obsidian/95 backdrop-blur-md border-b border-hairline"
          : "bg-obsidian/40 backdrop-blur-[2px] border-b border-transparent"
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 h-20 flex items-center justify-between gap-4">
        {/* Brand Logo (official ./logo.png used as-is) + Wordmark */}
        <a
          href="#top"
          className="flex items-center gap-3 group focus-visible:outline-gold-light"
          aria-label="Five Arrowz Hotel — Return to top"
        >
          <span className="inline-flex items-center justify-center bg-ivory px-2 py-1 border border-gold/40 shrink-0">
            <Image
              src="/logo.png"
              alt="Five Arrowz Hotel official emblem"
              width={68}
              height={42}
              className="h-9 w-auto object-contain"
              priority
            />
          </span>
          <div className="flex flex-col">
            <span className="font-display text-xl sm:text-2xl font-semibold tracking-wide text-ivory group-hover:text-gold-light transition-colors duration-300">
              {HOTEL_FACTS.name}
            </span>
            <span className="text-[11px] uppercase tracking-[0.2em] text-silver hidden sm:inline">
              Sakinaka · Mumbai Airport Corridor
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-8"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-silver hover:text-ivory transition-colors duration-300 tracking-wide"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <a
            href={HOTEL_FACTS.phones[0].href}
            className="hidden sm:inline-flex items-center text-xs uppercase tracking-[0.16em] text-silver hover:text-gold-light transition-colors duration-300 px-3 py-2"
          >
            {HOTEL_FACTS.phones[0].display}
          </a>
          <a
            href="#availability"
            className="inline-flex items-center justify-center bg-gold hover:bg-gold-light active:translate-y-[1px] text-obsidian font-semibold text-sm px-5 py-2.5 transition-all duration-300 ease-editorial"
          >
            Book
          </a>

          {/* Mobile Hamburger Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="lg:hidden inline-flex flex-col items-center justify-center w-10 h-10 border border-hairline text-ivory hover:border-gold transition-colors duration-300"
          >
            <span
              className={`block w-5 h-[1.5px] bg-ivory transition-transform duration-300 ease-editorial ${
                mobileOpen ? "translate-y-[3px] rotate-45" : "-translate-y-1"
              }`}
            />
            <span
              className={`block w-5 h-[1.5px] bg-gold transition-transform duration-300 ease-editorial ${
                mobileOpen ? "-translate-y-[1px] -rotate-45" : "translate-y-1"
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Full-Height Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile Navigation"
          className="lg:hidden bg-obsidian/98 border-b border-hairline px-6 py-8"
        >
          <ul className="flex flex-col gap-5">
            {NAV_LINKS.map((link) => (
              <li key={link.href} className="border-b border-hairline pb-3">
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block font-display text-2xl text-ivory hover:text-gold-light transition-colors duration-300"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-col gap-3 text-sm text-silver">
            <p className="text-xs uppercase tracking-[0.2em] text-gold">
              24-Hour Front Desk
            </p>
            <a
              href={HOTEL_FACTS.phones[0].href}
              className="text-ivory hover:text-gold-light"
            >
              {HOTEL_FACTS.phones[0].display}
            </a>
            <a
              href={HOTEL_FACTS.phones[1].href}
              className="text-silver hover:text-gold-light"
            >
              {HOTEL_FACTS.phones[1].display}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
