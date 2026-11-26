# Five Arrowz Hotel — Sakinaka, Mumbai (Boutique Concept Website)

A custom-designed Next.js (App Router) website concept for **Five Arrowz Hotel**, located at Ahuja Centre, Safed Pool, Andheri–Kurla Road, Sakinaka, Mumbai – 400072 (close to Mumbai International Airport).

---

## Tech Stack

- **Framework**: Next.js 15 (App Router) + React 19 + TypeScript
- **Styling**: Tailwind CSS 3.4 with custom brand design tokens (`obsidian` `#0A0A09`, `charcoal` `#141412`, `gold` `#C9A24B`, `gold-light` `#E6C877`, `silver` `#B8BCC2`, `ivory` `#F2EEE3`, and hairline borders `rgba(212, 169, 55, 0.18)`)
- **Typography**: `Cormorant Garamond` (display serif headlines) paired with `Plus Jakarta Sans` (UI and body copy) via `next/font/google` (`display: swap`)
- **Animation & Smooth Scroll**: GSAP + ScrollTrigger and Lenis (automatically disabled when `prefers-reduced-motion: reduce` is active)
- **Media Pipeline**: `sharp` + `ffmpeg-static` (`scripts/process-media.mjs`) producing responsive `.jpg`, `.webp`, and `.avif` stills and seamless looping `1080p` / `720p` H.264 `.mp4` and VP9 `.webm` hero videos

---

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Production Build & Start

```bash
npm run build
npm run start
```

### 4. Re-run Media Processing (Optional)

If you update source images or want to re-encode the hero video variants (`hero-1080p.mp4`, `hero-720p.mp4`, `hero-1080p.webm`, `hero-720p.webm`) and `.webp`/`.avif` outputs under `/public/media`:

```bash
npm run prepare-media
```

---

## Architecture & Project Structure

- `app/layout.tsx` — Root layout, font variables, OpenGraph metadata, and `Hotel` (`LocalBusiness`) JSON-LD structured data with verified Sakinaka address and phone numbers
- `app/page.tsx` — Main page orchestrating room selection state between the room showcase and the availability bar
- `components/Header.tsx` — Sticky minimal header with the official `/logo.png` emblem, navigation links, phone shortcut, and gold `"Book"` CTA
- `components/HeroSection.tsx` — Fullscreen looping muted video background (`720p` on mobile viewports, `1080p` on desktop, poster fallback for `prefers-reduced-motion`), architectural SVG arrow line draw-in, headline reveal, and dual CTAs
- `components/AvailabilityBar.tsx` — Overlapping booking bar with date validation (`checkOut > checkIn`) and room preselection support
- `components/RoomsSection.tsx` — Asymmetric alternating 12-column editorial showcase for Standard Room (`₹2,500`), Deluxe Room (`₹3,500`), and Family Suite (`₹5,000`)
- `components/LocationSection.tsx` — Full-bleed charcoal band detailing airport corridor utility and direct coordinates (`tel:`, `mailto:`, Google Maps search URL, WhatsApp)
- `components/AmenitiesSection.tsx` — Numbered editorial specification ledger (`01`–`06`)
- `components/GallerySection.tsx` — Asymmetric 12-column masonry gallery with hover zoom
- `components/Footer.tsx` — Address, phones, email, and AI concept visual disclosure
- `lib/booking.ts` — Isolated booking domain logic, date validation, and WhatsApp inquiry dispatcher (ready to swap for a live booking API)
- `lib/hotel-data.ts` — Single source of truth for hotel facts, room specifications, amenities, and gallery metadata
- `CONTENT_TO_CONFIRM.md` — Checklist of all unconfirmed rates, amenities, and operational policies for client verification
- `ASSETS.md` — Documentation of all generated media assets, prompts, and credit expenditure
