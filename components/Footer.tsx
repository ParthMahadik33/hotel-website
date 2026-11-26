import Image from "next/image";
import { HOTEL_FACTS } from "@/lib/hotel-data";

export function Footer() {
  return (
    <footer className="bg-obsidian border-t border-hairline pt-16 pb-12 text-silver">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-hairline">
          {/* Col 1: Brand Emblem & Identity */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3.5 mb-5">
              <span className="inline-flex items-center justify-center bg-ivory px-2.5 py-1.5 border border-gold/40">
                <Image
                  src="/logo.png"
                  alt="Five Arrowz Hotel emblem"
                  width={84}
                  height={52}
                  className="h-11 w-auto object-contain"
                />
              </span>
              <div>
                <p className="font-display text-2xl font-semibold text-ivory">
                  {HOTEL_FACTS.name}
                </p>
                <p className="text-xs uppercase tracking-[0.2em] text-gold">
                  {HOTEL_FACTS.descriptor}
                </p>
              </div>
            </div>
            <p className="text-sm text-silver leading-relaxed max-w-sm">
              {HOTEL_FACTS.address.full}
            </p>
          </div>

          {/* Col 2: Navigation */}
          <div className="md:col-span-3">
            <p className="text-xs uppercase tracking-[0.2em] text-gold mb-4">
              Sections
            </p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="#availability"
                  className="hover:text-ivory transition-colors"
                >
                  Check Availability
                </a>
              </li>
              <li>
                <a href="#rooms" className="hover:text-ivory transition-colors">
                  Rooms & Nightly Tariff
                </a>
              </li>
              <li>
                <a
                  href="#location"
                  className="hover:text-ivory transition-colors"
                >
                  Airport & Sakinaka Location
                </a>
              </li>
              <li>
                <a
                  href="#amenities"
                  className="hover:text-ivory transition-colors"
                >
                  Amenities & Provisions
                </a>
              </li>
              <li>
                <a
                  href="#gallery"
                  className="hover:text-ivory transition-colors"
                >
                  Interior Gallery
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Direct Desk Contact */}
          <div className="md:col-span-4">
            <p className="text-xs uppercase tracking-[0.2em] text-gold mb-4">
              24-Hour Reservations Desk
            </p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <span className="text-silver/70 mr-2">Phone 1:</span>
                <a
                  href={HOTEL_FACTS.phones[0].href}
                  className="text-ivory hover:text-gold-light transition-colors"
                >
                  {HOTEL_FACTS.phones[0].display}
                </a>
              </li>
              <li>
                <span className="text-silver/70 mr-2">Phone 2:</span>
                <a
                  href={HOTEL_FACTS.phones[1].href}
                  className="text-ivory hover:text-gold-light transition-colors"
                >
                  {HOTEL_FACTS.phones[1].display}
                </a>
              </li>
              <li>
                <span className="text-silver/70 mr-2">Email:</span>
                <a
                  href={`mailto:${HOTEL_FACTS.email}`}
                  className="text-ivory hover:text-gold-light transition-colors"
                >
                  {HOTEL_FACTS.email}
                </a>
              </li>
              <li className="pt-2">
                <a
                  href={HOTEL_FACTS.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs uppercase tracking-[0.16em] text-gold-light hover:text-ivory transition-colors"
                >
                  Directions on Google Maps ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Required Disclosure */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-silver/80">
          <p>
            © {new Date().getFullYear()} {HOTEL_FACTS.name}, Sakinaka, Mumbai.
            All rights reserved.
          </p>
          <p className="text-silver">
            Concept visuals are AI-generated and will be replaced with
            photographs of the property.
          </p>
        </div>
      </div>
    </footer>
  );
}
