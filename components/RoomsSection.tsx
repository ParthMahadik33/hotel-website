"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HOTEL_FACTS, ROOMS } from "@/lib/hotel-data";
import type { RoomType } from "@/lib/booking";

gsap.registerPlugin(ScrollTrigger);

interface RoomsSectionProps {
  onBookRoom: (room: RoomType) => void;
}

export function RoomsSection({ onBookRoom }: RoomsSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    const ctx = gsap.context(() => {
      const blocks = gsap.utils.toArray<HTMLElement>(".room-reveal");
      blocks.forEach((block) => {
        gsap.fromTo(
          block,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: block,
              start: "top 84%",
              once: true,
            },
          }
        );
      });

      const parallaxWrappers =
        gsap.utils.toArray<HTMLElement>(".room-parallax-img");
      parallaxWrappers.forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -4 },
          {
            yPercent: 4,
            ease: "none",
            scrollTrigger: {
              trigger: img,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="rooms"
      ref={sectionRef}
      aria-labelledby="rooms-heading"
      className="py-20 md:py-32 max-w-[1360px] mx-auto px-4 sm:px-8"
    >
      {/* Editorial Section Header */}
      <div className="room-reveal flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-hairline mb-16">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.24em] text-gold mb-3">
            Accommodations & Tariff
          </p>
          <h2
            id="rooms-heading"
            className="font-display text-3xl sm:text-5xl font-semibold text-ivory leading-[1.1]"
          >
            Three room categories tailored to your stopover.
          </h2>
        </div>
        <p className="text-sm text-silver max-w-md md:text-right">
          {HOTEL_FACTS.pricingFootnote}
        </p>
      </div>

      {/* Asymmetric Staggered Room Showcases (No 3-card grid) */}
      <div className="flex flex-col gap-20 md:gap-28">
        {ROOMS.map((room, index) => {
          const isReversed = index === 1;
          const isSuite = index === 2;

          return (
            <article
              key={room.id}
              className="room-reveal grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              {/* Image Column */}
              <div
                className={`relative overflow-hidden border border-hairline bg-charcoal ${
                  isSuite
                    ? "lg:col-span-8 aspect-[16/10]"
                    : isReversed
                    ? "lg:col-span-7 lg:order-2 aspect-[4/3]"
                    : "lg:col-span-7 aspect-[4/3]"
                }`}
              >
                <div className="room-parallax-img relative w-full h-[108%] -top-[4%]">
                  <Image
                    src={`${room.imageBase}.webp`}
                    alt={room.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-cover"
                    priority={index === 0}
                  />
                </div>
                <div className="absolute top-4 left-4 bg-obsidian/90 border border-hairline px-3 py-1.5 text-xs uppercase tracking-[0.18em] text-silver">
                  0{index + 1} · {room.capacityLabel}
                </div>
              </div>

              {/* Specification Ledger Column */}
              <div
                className={`bg-charcoal border border-hairline p-7 sm:p-10 flex flex-col justify-between ${
                  isSuite
                    ? "lg:col-span-4"
                    : isReversed
                    ? "lg:col-span-5 lg:order-1"
                    : "lg:col-span-5"
                }`}
              >
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-silver mb-2">
                    {room.tagline}
                  </p>
                  <h3 className="font-display text-3xl sm:text-4xl font-semibold text-ivory mb-4">
                    {room.name}
                  </h3>

                  {/* Tariff Display */}
                  <div className="flex items-baseline gap-2.5 pb-6 mb-6 border-b border-hairline">
                    <span className="font-display text-3xl sm:text-4xl font-semibold text-gold-light">
                      {room.rateFormatted}
                    </span>
                    <span className="text-xs uppercase tracking-[0.14em] text-silver">
                      {room.rateNote}
                    </span>
                  </div>

                  <p className="text-sm text-silver leading-relaxed mb-6">
                    {room.description}
                  </p>

                  {/* 3 Key Features */}
                  <ul className="space-y-3 mb-8">
                    {room.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-center gap-3 text-sm text-ivory"
                      >
                        <span
                          className="w-4 h-[1px] bg-gold shrink-0"
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#availability"
                  onClick={() => onBookRoom(room.name)}
                  className="inline-flex items-center justify-between w-full border border-gold/70 hover:bg-gold hover:text-obsidian text-ivory font-semibold text-sm px-6 py-3.5 transition-all duration-300 ease-editorial group"
                >
                  <span>Book this room</span>
                  <span
                    aria-hidden="true"
                    className="text-gold-light group-hover:text-obsidian transition-transform duration-300 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
