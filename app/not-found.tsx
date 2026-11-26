import Link from "next/link";
import { HOTEL_FACTS } from "@/lib/hotel-data";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-obsidian text-ivory flex flex-col justify-between p-6 md:p-16">
      <div className="border-b border-hairline pb-6 flex items-center justify-between">
        <span className="font-display text-2xl tracking-wide text-ivory">
          {HOTEL_FACTS.name}
        </span>
        <span className="text-xs uppercase tracking-[0.2em] text-silver">
          Sakinaka · Mumbai
        </span>
      </div>

      <div className="max-w-xl my-auto py-16">
        <p className="text-xs uppercase tracking-[0.24em] text-gold mb-4">
          Error 404 · Page Not Found
        </p>
        <h1 className="font-display text-4xl md:text-6xl font-semibold text-ivory mb-6">
          This corridor leads nowhere.
        </h1>
        <p className="text-silver text-base leading-relaxed mb-8">
          The page you requested does not exist. Return to the main reception
          page to check room availability or contact our 24-hour front desk in
          Sakinaka.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link
            href="/"
            className="inline-flex items-center justify-center bg-gold hover:bg-gold-light text-obsidian font-semibold text-sm px-6 py-3 transition-colors duration-300"
          >
            Return to Reception
          </Link>
          <a
            href={HOTEL_FACTS.phones[0].href}
            className="inline-flex items-center justify-center border border-gold/60 hover:border-gold-light text-ivory text-sm px-6 py-3 transition-colors duration-300"
          >
            Call {HOTEL_FACTS.phones[0].display}
          </a>
        </div>
      </div>

      <div className="border-t border-hairline pt-6 text-xs text-silver">
        {HOTEL_FACTS.address.full}
      </div>
    </main>
  );
}
