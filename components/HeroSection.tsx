"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { HOTEL_FACTS } from "@/lib/hotel-data";

export function HeroSection() {
  const heroRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const headlineRef = useRef<HTMLHeadingElement | null>(null);
  const subcopyRef = useRef<HTMLParagraphElement | null>(null);
  const ctaRef = useRef<HTMLDivElement | null>(null);
  const ornamentRef = useRef<SVGSVGElement | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
      if (e.matches && videoRef.current) {
        videoRef.current.pause();
      } else if (!e.matches && videoRef.current) {
        videoRef.current.play().catch(() => {});
      }
    };

    mq.addEventListener("change", handleChange);

    if (!mq.matches) {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        if (ornamentRef.current) {
          const paths = ornamentRef.current.querySelectorAll("path, line");
          paths.forEach((p) => {
            const el = p as SVGGeometryElement;
            if (typeof el.getTotalLength === "function") {
              const len = el.getTotalLength();
              gsap.set(el, { strokeDasharray: len, strokeDashoffset: len });
              tl.to(
                el,
                { strokeDashoffset: 0, duration: 1.2, ease: "power2.out" },
                0.1
              );
            }
          });
        }

        if (headlineRef.current) {
          tl.fromTo(
            headlineRef.current,
            { y: 20 },
            { y: 0, duration: 0.95 },
            0.05
          );
        }

        if (subcopyRef.current) {
          tl.fromTo(
            subcopyRef.current,
            { y: 14 },
            { y: 0, duration: 0.8 },
            0.15
          );
        }

        if (ctaRef.current) {
          tl.fromTo(
            ctaRef.current,
            { y: 12 },
            { y: 0, duration: 0.7 },
            0.25
          );
        }
      }, heroRef);

      return () => {
        ctx.revert();
        mq.removeEventListener("change", handleChange);
      };
    }

    return () => mq.removeEventListener("change", handleChange);
  }, []);

  return (
    <section
      id="top"
      ref={heroRef}
      aria-label="Five Arrowz Hotel Introduction"
      className="relative min-h-[88vh] lg:min-h-[94vh] w-full flex items-end pb-24 md:pb-36 pt-28 overflow-hidden bg-obsidian"
    >
      {/* Background Video or Reduced-Motion Poster */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/media/hero-poster.webp"
          alt="Five Arrowz Hotel entrance at blue-hour dusk in Sakinaka, Mumbai"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {!reducedMotion && (
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/media/hero-poster.webp"
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover object-center"
          >
            <source
              src="/media/hero-720p.webm"
              type="video/webm"
              media="(max-width: 767px)"
            />
            <source
              src="/media/hero-720p.mp4"
              type="video/mp4"
              media="(max-width: 767px)"
            />
            <source src="/media/hero-1080p.webm" type="video/webm" />
            <source src="/media/hero-1080p.mp4" type="video/mp4" />
          </video>
        )}

        {/* High-contrast legibility overlays (strictly black/obsidian, no neon gradients) */}
        <div
          className="absolute inset-0 bg-obsidian/70"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(10,10,9,0.55) 0%, rgba(10,10,9,0.35) 45%, rgba(10,10,9,0.94) 100%)",
          }}
          aria-hidden="true"
        />
      </div>

      {/* Hero Editorial Forecourt Content */}
      <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-8 w-full">
        <div className="max-w-[780px]">
          {/* Location Tag & Architectural Rule Draw-In */}
          <div className="flex items-center gap-4 mb-6">
            <svg
              ref={ornamentRef}
              width="56"
              height="16"
              viewBox="0 0 56 16"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <line
                x1="0"
                y1="8"
                x2="44"
                y2="8"
                stroke="#C9A24B"
                strokeWidth="1.25"
              />
              <path
                d="M38 3L46 8L38 13"
                stroke="#E6C877"
                strokeWidth="1.25"
              />
              <path
                d="M44 4.5L50 8L44 11.5"
                stroke="#B8BCC2"
                strokeWidth="1"
              />
            </svg>
            <p className="text-xs sm:text-sm uppercase tracking-[0.24em] text-silver font-medium">
              Safed Pool · Andheri–Kurla Road · Sakinaka, Mumbai
            </p>
          </div>

          {/* Primary Display Serif Headline (No gradient text, warm ivory #F2EEE3) */}
          <h1
            ref={headlineRef}
            className="font-display text-4xl sm:text-6xl lg:text-7xl font-semibold text-ivory leading-[1.06] tracking-tight text-balance mb-6"
          >
            Rest between flights on Mumbai’s airport corridor.
          </h1>

          {/* One line of specific, grounded support copy */}
          <p
            ref={subcopyRef}
            className="text-base sm:text-lg text-silver leading-relaxed max-w-[62ch] text-pretty mb-8"
          >
            Air-conditioned rooms and suites with a 24-hour front desk at Ahuja
            Centre, Sakinaka, close to Mumbai International Airport for late
            arrivals, early departures, and overnight layovers.
          </p>

          {/* Two Primary CTAs */}
          <div ref={ctaRef} className="flex flex-wrap items-center gap-4">
            <a
              href="#availability"
              className="inline-flex items-center justify-center bg-gold hover:bg-gold-light active:translate-y-[1px] text-obsidian font-semibold text-sm sm:text-base px-7 py-3.5 transition-all duration-300 ease-editorial"
            >
              Check availability
            </a>
            <a
              href={HOTEL_FACTS.phones[0].href}
              className="inline-flex items-center justify-center bg-obsidian/80 hover:bg-charcoal text-ivory border border-gold/60 hover:border-gold-light font-medium text-sm sm:text-base px-7 py-3.5 transition-all duration-300 ease-editorial"
            >
              Call {HOTEL_FACTS.phones[0].display}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
