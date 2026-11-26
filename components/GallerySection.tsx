"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GALLERY_ITEMS } from "@/lib/hotel-data";

gsap.registerPlugin(ScrollTrigger);

export function GallerySection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>(".gallery-item");
      items.forEach((item, idx) => {
        gsap.fromTo(
          item,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            delay: (idx % 2) * 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: item,
              start: "top 86%",
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="gallery"
      ref={sectionRef}
      aria-labelledby="gallery-heading"
      className="py-20 md:py-32 max-w-[1360px] mx-auto px-4 sm:px-8 border-t border-hairline"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-gold mb-3">
            Architectural Study
          </p>
          <h2
            id="gallery-heading"
            className="font-display text-3xl sm:text-5xl font-semibold text-ivory leading-[1.1]"
          >
            Inside Five Arrowz Hotel.
          </h2>
        </div>
        <p className="text-sm text-silver max-w-md">
          Obsidian stone, brushed silver details, and warm ambient light across
          our guest rooms, corridors, and dining corner.
        </p>
      </div>

      {/* Asymmetric 12-Column Editorial Masonry Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-start">
        {GALLERY_ITEMS.map((item, idx) => (
          <figure
            key={item.id}
            className={`gallery-item group relative overflow-hidden bg-charcoal border border-hairline ${item.spanClass}`}
          >
            <div className={`relative w-full overflow-hidden ${item.aspectClass}`}>
              <Image
                src={`${item.imageBase}.webp`}
                alt={item.alt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 55vw"
                className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.03]"
              />
              <div
                className="absolute inset-0 bg-obsidian/20 group-hover:bg-obsidian/5 transition-colors duration-500"
                aria-hidden="true"
              />
            </div>
            <figcaption className="p-4 sm:p-5 bg-charcoal border-t border-hairline flex items-baseline justify-between gap-4">
              <div>
                <p className="font-display text-xl text-ivory font-medium">
                  {item.title}
                </p>
                <p className="text-xs text-silver mt-0.5">{item.caption}</p>
              </div>
              <span className="text-xs font-mono text-gold shrink-0">
                0{idx + 1}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
