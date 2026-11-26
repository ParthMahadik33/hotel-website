# Generated Media Assets & Credit Ledger (`ASSETS.md`)

## 1. Higgsfield Credit Verification & Generation Notes

- **Higgsfield CLI Version**: `higgsfield 1.2.2`
- **Connected Account**: `parthmahadik752@gmail.com`
- **Active Workspace ID**: `89ed4a28-cf75-4e2f-87b9-4fba76d3952d` (`plan_type: "free"`, `credits: 0`)
- **Higgsfield Credits Spent**: **`0.00` credits**
  - *Reason*: Prior to submitting jobs, `higgsfield account status --json` reported `0` available credits, and the verification check against `soul_cinematic` returned `{"error_type":"not_enough_credits","plan_type":"free"}`. Per explicit user confirmation (*"yess continue with alternative"*), the 7 architectural photographs were generated via the built-in AI `image-generator` subagent at **`0` Higgsfield credit cost**, and the looping hero video variants (`1080p` and `720p` in MP4 and WebM) were encoded locally from the hero key-frame still via `ffmpeg` (`ffmpeg-static`) with a seamless 2-second crossfade loop (`xfade`) and slow camera push-in (`zoompan`).

---

## 2. Official Brand Logo (Used As-Is)

| File Path | Source | Notes |
| :--- | :--- | :--- |
| `/logo.png` & `/public/logo.png` | User-supplied official visiting-card emblem (`media_1795688605593_9233afd5.png`) | Used strictly as-is without redrawing or approximation. |

---

## 3. Generated Stills & Video Assets under `/public/media`

Every generated visual follows the unified obsidian-black (`#0A0A09`), charcoal (`#141412`), warm gold (`#C9A24B`), and brushed silver (`#B8BCC2`) nocturnal palette, with zero people, zero text, and zero signage in frame.

### A. Hero Key-Frame Poster & Looping Video Suite

- **Base Still**:
  - `/public/media/hero-poster.jpg` (`1920×1080`)
  - `/public/media/hero-poster.webp` (`1920×1080`)
  - `/public/media/hero-poster.avif` (`1920×1080`)
- **Prompt Used**:
  > *"Wide 16:9 architectural photograph of a luxury boutique hotel entrance in Mumbai at blue-hour dusk, polished black marble portico and pillars, warm gold interior architectural light glowing through tall bronze-framed glass doors, soft reflections on dark wet stone forecourt, a single distant commercial aircraft light trail crossing the deep indigo twilight sky far above, shallow depth of field, cinematic lighting, photorealistic, shot on 35mm architectural lens, no people, no text, no signage, no logos."*
- **Encoded Video Variants (6.0s seamless crossfaded slow camera push-in, muted / no audio track)**:
  - `/public/media/hero-1080p.mp4` (H.264, `1920×1080`, 24fps, `-an`, `+faststart`)
  - `/public/media/hero-720p.mp4` (H.264, `1280×720`, 24fps, `-an`, `+faststart`, under 3 MB mobile target)
  - `/public/media/hero-1080p.webm` (VP9, `1920×1080`, 24fps, `-an`)
  - `/public/media/hero-720p.webm` (VP9, `1280×720`, 24fps, `-an`, under 3 MB mobile target)
- **Credits Spent**: `0` Higgsfield credits

---

### B. Room Category Interiors

1. **Standard Room** (`/public/media/room-standard.{jpg,webp,avif}`, `1440×1080`)
   - **Prompt Used**:
     > *"Wide 4:3 interior architectural photograph of a refined boutique hotel Standard Room at night, dark charcoal and black textured wall panelling, crisp warm ivory linen double bed for two guests, brushed silver reading lamps, subtle warm gold cove lighting, glimpse of an attached black marble en-suite bathroom through a glass doorway, quiet climate-controlled luxury atmosphere, photorealistic, no people, no text, no signage."*
   - **Credits Spent**: `0` Higgsfield credits

2. **Deluxe Room** (`/public/media/room-deluxe.{jpg,webp,avif}`, `1440×1080`)
   - **Prompt Used**:
     > *"Wide 4:3 interior architectural photograph of a spacious boutique hotel Deluxe Room at night, plush king bed with warm ivory linens and dark charcoal throw, bespoke black marble and dark walnut executive work desk with brushed brass lamp, sleek wall-mounted Smart TV on dark panelled wall, gleaming silver and gold tea and coffee service tray, warm architectural lighting, photorealistic, no people, no text, no signage."*
   - **Credits Spent**: `0` Higgsfield credits

3. **Family Suite** (`/public/media/room-family-suite.{jpg,webp,avif}`, `1440×1080`)
   - **Prompt Used**:
     > *"Wide 4:3 interior architectural photograph of an expansive luxury boutique hotel Family Suite at night designed for up to four guests, separate lounge sitting area in the foreground with a deep charcoal sofa and brushed silver accent table, bedroom zone in the background with plush beds and warm ivory bedding, black marble and warm gold brass architectural trim, soft warm ambient lighting, photorealistic, no people, no text, no signage."*
   - **Credits Spent**: `0` Higgsfield credits

---

### C. Property & Gallery Spaces

4. **24-Hour Reception Lobby** (`/public/media/gallery-lobby.{jpg,webp,avif}`, `1200×1500`)
   - **Prompt Used**:
     > *"Architectural photograph of an intimate luxury boutique hotel reception lobby in Mumbai at night, honed black marble floors with subtle warm gold light reflections, monolithic dark stone reception desk with brushed brass and silver vertical metal screen behind it, sculptural low seating in dark charcoal fabric, warm museum-grade spotlighting, photorealistic, no people, no text, no signage."*
   - **Credits Spent**: `0` Higgsfield credits

5. **Acoustic Guest Corridor** (`/public/media/gallery-corridor.{jpg,webp,avif}`, `1200×1500`)
   - **Prompt Used**:
     > *"Architectural perspective photograph of a quiet soundproofed boutique hotel corridor, matte charcoal and dark wood panelled walls, dark stone and woven runner floor, warm gold indirect wall sconces casting soft pools of light, brushed silver architectural trim along the doorways, serene late-night atmosphere, photorealistic, no people, no text, no signage."*
   - **Credits Spent**: `0` Higgsfield credits

6. **Morning Breakfast & Dining Corner** (`/public/media/gallery-breakfast.{jpg,webp,avif}`, `1200×1500`)
   - **Prompt Used**:
     > *"Architectural photograph of an intimate boutique hotel breakfast and dining corner, dark Nero Marquina marble tables, warm brushed brass pendant lights casting a golden glow, fine warm ivory ceramic plates and polished silver cutlery neatly set for morning breakfast service, dark charcoal upholstered banquette seating, moody warm lighting, photorealistic, no people, no text, no signage."*
   - **Credits Spent**: `0` Higgsfield credits
