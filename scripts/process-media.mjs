import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import sharp from "sharp";
import ffmpegPath from "ffmpeg-static";

const ROOT = process.cwd();
const PUBLIC_DIR = path.join(ROOT, "public");
const MEDIA_DIR = path.join(PUBLIC_DIR, "media");
const ARTIFACT_DIR =
  "C:\\Users\\Dell\\.gemini\\antigravity\\brain\\0c4ab1ca-b9f5-4409-a10e-e98c5516f773";

fs.mkdirSync(MEDIA_DIR, { recursive: true });

// 1. Copy official logo as-is to /public/logo.png
const srcLogo = path.join(ROOT, "logo.png");
const destLogo = path.join(PUBLIC_DIR, "logo.png");
if (fs.existsSync(srcLogo)) {
  fs.copyFileSync(srcLogo, destLogo);
  console.log("Copied official logo.png to /public/logo.png as-is.");
}

const IMAGE_SOURCES = [
  {
    src: path.join(ARTIFACT_DIR, "hero_keyframe_1795688786200.jpg"),
    baseName: "hero-poster",
    width: 1920,
    height: 1080,
  },
  {
    src: path.join(ARTIFACT_DIR, "standard_room_1795688796267.jpg"),
    baseName: "room-standard",
    width: 1440,
    height: 1080,
  },
  {
    src: path.join(ARTIFACT_DIR, "deluxe_room_1795688807070.jpg"),
    baseName: "room-deluxe",
    width: 1440,
    height: 1080,
  },
  {
    src: path.join(ARTIFACT_DIR, "family_suite_1795688821369.jpg"),
    baseName: "room-family-suite",
    width: 1440,
    height: 1080,
  },
  {
    src: path.join(ARTIFACT_DIR, "five_arrowz_lobby_1795688788688.jpg"),
    baseName: "gallery-lobby",
    width: 1200,
    height: 1500,
  },
  {
    src: path.join(ARTIFACT_DIR, "five_arrowz_corridor_1795688798624.jpg"),
    baseName: "gallery-corridor",
    width: 1200,
    height: 1500,
  },
  {
    src: path.join(ARTIFACT_DIR, "five_arrowz_dining_1795688810255.jpg"),
    baseName: "gallery-breakfast",
    width: 1200,
    height: 1500,
  },
];

async function processImages() {
  for (const item of IMAGE_SOURCES) {
    if (!fs.existsSync(item.src)) {
      throw new Error(`Missing source image: ${item.src}`);
    }
    const jpgOut = path.join(MEDIA_DIR, `${item.baseName}.jpg`);
    const webpOut = path.join(MEDIA_DIR, `${item.baseName}.webp`);
    const avifOut = path.join(MEDIA_DIR, `${item.baseName}.avif`);

    const pipeline = sharp(item.src).resize(item.width, item.height, {
      fit: "cover",
      position: "center",
    });

    await pipeline.clone().jpeg({ quality: 82, mozjpeg: true }).toFile(jpgOut);
    await pipeline.clone().webp({ quality: 80 }).toFile(webpOut);
    await pipeline.clone().avif({ quality: 62 }).toFile(avifOut);

    console.log(
      `Processed ${item.baseName} -> .jpg, .webp, .avif (${item.width}x${item.height})`
    );
  }
}

function encodeHeroVideos() {
  if (!ffmpegPath) {
    throw new Error("ffmpeg-static binary path not found");
  }

  const heroInput = path.join(MEDIA_DIR, "hero-poster.jpg");

  // Create a 6-second seamless crossfaded slow camera push-in loop:
  // Generate an 8s slow push-in (zoom 1.0 -> 1.07) at 24fps, then split into [0..6s] and [6..8s]
  // and crossfade the tail into the head over 2s so the resulting 6s clip loops with zero seam.
  const filter1080 = [
    "scale=2304:1296,zoompan=z='1.0+0.065*(on/192)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=192:s=1920x1080:fps=24,format=yuv420p,split=2[main][tail]",
    "[main]trim=0:6,setpts=PTS-STARTPTS[m]",
    "[tail]trim=6:8,setpts=PTS-STARTPTS[t]",
    "[t][m]xfade=transition=fade:duration=2:offset=0,format=yuv420p[outv]",
  ].join(";");

  const filter720 = [
    "scale=1920:1080,zoompan=z='1.0+0.065*(on/192)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=192:s=1280x720:fps=24,format=yuv420p,split=2[main][tail]",
    "[main]trim=0:6,setpts=PTS-STARTPTS[m]",
    "[tail]trim=6:8,setpts=PTS-STARTPTS[t]",
    "[t][m]xfade=transition=fade:duration=2:offset=0,format=yuv420p[outv]",
  ].join(";");

  const mp4_1080 = path.join(MEDIA_DIR, "hero-1080p.mp4");
  const mp4_720 = path.join(MEDIA_DIR, "hero-720p.mp4");
  const webm_1080 = path.join(MEDIA_DIR, "hero-1080p.webm");
  const webm_720 = path.join(MEDIA_DIR, "hero-720p.webm");

  console.log("Encoding hero-1080p.mp4...");
  execFileSync(
    ffmpegPath,
    [
      "-y",
      "-loop",
      "1",
      "-i",
      heroInput,
      "-filter_complex",
      filter1080,
      "-map",
      "[outv]",
      "-t",
      "6",
      "-an",
      "-c:v",
      "libx264",
      "-preset",
      "slow",
      "-crf",
      "23",
      "-movflags",
      "+faststart",
      mp4_1080,
    ],
    { stdio: "inherit" }
  );

  console.log("Encoding hero-720p.mp4 (mobile <3MB target)...");
  execFileSync(
    ffmpegPath,
    [
      "-y",
      "-loop",
      "1",
      "-i",
      heroInput,
      "-filter_complex",
      filter720,
      "-map",
      "[outv]",
      "-t",
      "6",
      "-an",
      "-c:v",
      "libx264",
      "-preset",
      "slow",
      "-crf",
      "25",
      "-movflags",
      "+faststart",
      mp4_720,
    ],
    { stdio: "inherit" }
  );

  console.log("Encoding hero-1080p.webm...");
  execFileSync(
    ffmpegPath,
    [
      "-y",
      "-i",
      mp4_1080,
      "-an",
      "-c:v",
      "libvpx-vp9",
      "-b:v",
      "0",
      "-crf",
      "33",
      webm_1080,
    ],
    { stdio: "inherit" }
  );

  console.log("Encoding hero-720p.webm...");
  execFileSync(
    ffmpegPath,
    [
      "-y",
      "-i",
      mp4_720,
      "-an",
      "-c:v",
      "libvpx-vp9",
      "-b:v",
      "0",
      "-crf",
      "35",
      webm_720,
    ],
    { stdio: "inherit" }
  );

  for (const f of [mp4_1080, mp4_720, webm_1080, webm_720]) {
    const sizeKB = (fs.statSync(f).size / 1024).toFixed(1);
    console.log(`Generated ${path.basename(f)}: ${sizeKB} KB`);
  }
}

await processImages();
encodeHeroVideos();
console.log("All media assets processed successfully.");
