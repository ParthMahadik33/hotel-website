"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HOTEL_FACTS } from "@/lib/hotel-data";

gsap.registerPlugin(ScrollTrigger);

export function LocationSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>(".loc-reveal");
      gsap.fromTo(
        items,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="location"
      ref={sectionRef}
      aria-labelledby="location-heading"
      className="w-full bg-charcoal border-y border-hairline py-20 md:py-32"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Why Sakinaka Works for Flights */}
        <div className="lg:col-span-6 loc-reveal">
          <p className="text-xs uppercase tracking-[0.24em] text-gold mb-3">
            Airport Corridor · Sakinaka, Mumbai
          </p>
          <h2
            id="location-heading"
            className="font-display text-3xl sm:text-5xl font-semibold text-ivory leading-[1.1] mb-6"
          >
            Positioned for red-eye arrivals and pre-dawn departures.
          </h2>
          <p className="text-base text-silver leading-relaxed mb-8">
            Set along Andheri–Kurla Road at Safed Pool, Five Arrowz Hotel gives
            transit passengers, visiting executives, and families direct road
            access to Mumbai’s International Airport without crossing South
            Mumbai traffic corridors.
          </p>

          <div className="space-y-6 border-t border-hairline pt-8">
            <div className="flex gap-4">
              <span className="font-display text-xl text-gold-light shrink-0">
                I.
              </span>
              <div>
                <h3 className="text-base font-semibold text-ivory mb-1">
                  24-Hour Check-In Readiness
                </h3>
                <p className="text-sm text-silver leading-relaxed">
                  International schedules rarely align with midday check-in
                  clocks. Our front desk at Ahuja Centre stays staffed round the
                  clock to receive late-night landings and dispatch early
                  departures.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <span className="font-display text-xl text-gold-light shrink-0">
                II.
              </span>
              <div>
                <h3 className="text-base font-semibold text-ivory mb-1">
                  Airport Pickup Arrangement
                </h3>
                <p className="text-sm text-silver leading-relaxed">
                  Share your flight number or arrival terminal with our desk in
                  advance and ask us to arrange a cab pickup directly to the
                  hotel entrance.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <span className="font-display text-xl text-gold-light shrink-0">
                III.
              </span>
              <div>
                <h3 className="text-base font-semibold text-ivory mb-1">
                  Andheri–Kurla Commercial Axis
                </h3>
                <p className="text-sm text-silver leading-relaxed">
                  Located opposite Dattani Plaza near the MTNL junction at Safed
                  Pool, placing Sakinaka, Marol, and BKC-bound arterial roads
                  within immediate reach.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Structured Address, Phone, Email, Maps & WhatsApp Ledger */}
        <div
          id="contact"
          className="lg:col-span-6 loc-reveal bg-obsidian border border-hairline p-8 sm:p-12"
        >
          <div className="flex items-center justify-between pb-6 mb-8 border-b border-hairline">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-gold">
                Coordinates & Direct Desk
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-ivory mt-1">
                {HOTEL_FACTS.name}
              </h3>
            </div>
            <span className="text-xs uppercase tracking-[0.18em] text-silver border border-hairline px-3 py-1">
              PIN 400072
            </span>
          </div>

          <div className="space-y-6 text-sm">
            <div className="pb-6 border-b border-hairline">
              <p className="text-xs uppercase tracking-[0.18em] text-silver mb-2">
                Street Address
              </p>
              <p className="text-base text-ivory leading-relaxed">
                {HOTEL_FACTS.address.full}
              </p>
            </div>

            <div className="pb-6 border-b border-hairline grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-silver mb-2">
                  Primary Desk & WhatsApp
                </p>
                <p>
                  <a
                    href={HOTEL_FACTS.phones[0].href}
                    className="font-display text-2xl text-gold-light hover:text-ivory transition-colors"
                  >
                    {HOTEL_FACTS.phones[0].display}
                  </a>
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-silver mb-2">
                  Secondary Line
                </p>
                <p>
                  <a
                    href={HOTEL_FACTS.phones[1].href}
                    className="font-display text-2xl text-ivory hover:text-gold-light transition-colors"
                  >
                    {HOTEL_FACTS.phones[1].display}
                  </a>
                </p>
              </div>
            </div>

            <div className="pb-6 border-b border-hairline">
              <p className="text-xs uppercase tracking-[0.18em] text-silver mb-2">
                Electronic Mail
              </p>
              <p>
                <a
                  href={`mailto:${HOTEL_FACTS.email}`}
                  className="text-base text-ivory hover:text-gold-light underline underline-offset-4 decoration-gold/50 transition-colors"
                >
                  {HOTEL_FACTS.email}
                </a>
              </p>
            </div>
          </div>

          {/* Direct Action Links */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <a
              href={HOTEL_FACTS.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-gold hover:bg-gold-light text-obsidian font-semibold text-sm px-6 py-3.5 transition-all duration-300 ease-editorial"
            >
              Message on WhatsApp
            </a>
            <a
              href={HOTEL_FACTS.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center border border-gold/60 hover:border-gold-light text-ivory font-medium text-sm px-6 py-3.5 transition-all duration-300 ease-editorial"
            >
              Open in Google Maps ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
