"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AMENITIES } from "@/lib/hotel-data";

gsap.registerPlugin(ScrollTrigger);

export function AmenitiesSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    const ctx = gsap.context(() => {
      const rows = gsap.utils.toArray<HTMLElement>(".amenity-row");
      gsap.fromTo(
        rows,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.08,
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
      id="amenities"
      ref={sectionRef}
      aria-labelledby="amenities-heading"
      className="py-20 md:py-32 max-w-[1360px] mx-auto px-4 sm:px-8"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Sticky Intro */}
        <div className="lg:col-span-4">
          <p className="text-xs uppercase tracking-[0.24em] text-gold mb-3">
            Property Provisions
          </p>
          <h2
            id="amenities-heading"
            className="font-display text-3xl sm:text-5xl font-semibold text-ivory leading-[1.1] mb-4"
          >
            Essential comforts for short stays and layovers.
          </h2>
          <p className="text-sm text-silver leading-relaxed">
            Every provision at Five Arrowz Hotel is focused on practical transit
            hospitality: fast connectivity, quiet air-conditioned sleep, and
            round-the-clock desk support.
          </p>
        </div>

        {/* Right Editorial Specification Ledger (Not Icon Cards) */}
        <div className="lg:col-span-8 border-t border-hairline">
          <ol className="list-none m-0 p-0">
            {AMENITIES.map((item) => (
              <li
                key={item.number}
                className="amenity-row py-7 border-b border-hairline grid grid-cols-1 sm:grid-cols-12 gap-4 items-baseline"
              >
                <div className="sm:col-span-2">
                  <span className="font-display text-xl text-gold">
                    {item.number}
                  </span>
                </div>
                <div className="sm:col-span-4">
                  <h3 className="font-display text-2xl font-semibold text-ivory">
                    {item.title}
                  </h3>
                  <p className="text-xs uppercase tracking-[0.14em] text-gold-light mt-1">
                    {item.detail}
                  </p>
                </div>
                <div className="sm:col-span-6">
                  <p className="text-sm text-silver leading-relaxed">
                    {item.note}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
