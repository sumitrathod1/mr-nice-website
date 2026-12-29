/**
 * One-off generator for the logo, app icons and the Open Graph image.
 * Run: node --no-warnings scripts/generate-brand-assets.mjs
 *
 * Reads the owner's files in D:\Rupesh\Images\Logo (read only, never written)
 * and writes:
 *   public/logo/mr-nice-logo-white.{webp,png}  header/footer logo, 2x of 52px tall
 *   src/app/favicon.ico                        16, 32, 48 px (PNG-in-ICO)
 *   src/app/icon.png                           512x512
 *   src/app/apple-icon.png                     180x180, no transparency
 *   src/app/opengraph-image.png                1200x630
 *   src/app/twitter-image.png                  same image
 *   src/app/{opengraph,twitter}-image.alt.txt   alt text for that image
 * Business name and phone come from src/config/site.ts.
 */
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { BUSINESS, OG_IMAGE_ALT } from "../src/config/site.ts";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC_DIR = "D:/Rupesh/Images/Logo";
const FULL_LOGO = path.join(SRC_DIR, "Mr. Nice Sports Car Logo (1).png");
const ICON = path.join(SRC_DIR, "Minimalist White Sports Car Icon.png");

const NAVY = "#0B2545";
const PLATE = "#F5C518";
const out = (...p) => path.join(ROOT, ...p);

/** Full logo with its transparent edges removed (kept in memory). */
async function trimmedLogo() {
  return sharp(FULL_LOGO).trim({ threshold: 1 }).png().toBuffer();
}

/** The white car with the black padding removed (kept in memory). */
async function trimmedCar() {
  return sharp(ICON).trim({ background: "#000000", threshold: 30 }).png().toBuffer();
}

/** Car centred on an opaque black square; the car spans (1 - 2 * pad) of the width. */
async function carSquare(car, size, pad) {
  const carWidth = Math.round(size * (1 - 2 * pad));
  const resized = await sharp(car).resize({ width: carWidth }).toBuffer({ resolveWithObject: true });
  return sharp({ create: { width: size, height: size, channels: 3, background: "#000000" } })
    .composite([
      {
        input: resized.data,
        left: Math.round((size - resized.info.width) / 2),
        top: Math.round((size - resized.info.height) / 2),
      },
    ])
    .removeAlpha()
    .png({ compressionLevel: 9 })
    .toBuffer();
}

/** ICO container holding PNG images (supported by all current browsers). */
function pngsToIco(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  const entries = [];
  let offset = 6 + 16 * images.length;
  for (const { size, data } of images) {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0);
    e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt8(0, 2);
    e.writeUInt8(0, 3);
    e.writeUInt16LE(1, 4);
    e.writeUInt16LE(32, 6);
    e.writeUInt32LE(data.length, 8);
    e.writeUInt32LE(offset, 12);
    offset += data.length;
    entries.push(e);
  }
  return Buffer.concat([header, ...entries, ...images.map((i) => i.data)]);
}

const escapeXml = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

async function main() {
  await mkdir(out("public", "logo"), { recursive: true });

  // 1. Header/footer logo: 2x of the largest display height (52px desktop header).
  const logo = await trimmedLogo();
  const logoSized = sharp(logo).resize({ height: 104 });
  await logoSized.clone().webp({ quality: 90, alphaQuality: 100 }).toFile(out("public", "logo", "mr-nice-logo-white.webp"));
  await logoSized.clone().png({ compressionLevel: 9 }).toFile(out("public", "logo", "mr-nice-logo-white.png"));

  // 2. Icons: car tight-cropped, centred on black with ~8% padding.
  const car = await trimmedCar();
  const PAD = 0.08;
  await writeFile(out("src", "app", "icon.png"), await carSquare(car, 512, PAD));
  await writeFile(out("src", "app", "apple-icon.png"), await carSquare(car, 180, PAD));
  // Favicon sizes: the wide car is only ~1/3 as tall as it is wide, so at 16-48px it gets
  // less padding (3%) to stay recognisable (checked at 32px).
  const FAVICON_PAD = 0.03;
  const icoImages = [];
  for (const size of [16, 32, 48]) {
    // PNGs inside an ICO must be RGBA (Next.js rejects RGB); the background stays opaque black.
    const rgba = await sharp(await carSquare(car, size, FAVICON_PAD)).ensureAlpha().png({ compressionLevel: 9 }).toBuffer();
    icoImages.push({ size, data: rgba });
  }
  await writeFile(out("src", "app", "favicon.ico"), pngsToIco(icoImages));

  // 3. Open Graph / Twitter image: navy, logo in the upper part, tagline and phone below.
  const W = 1200;
  const H = 630;
  const ogLogo = await sharp(logo).resize({ width: 640 }).toBuffer({ resolveWithObject: true });
  const textSvg = `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <style>text{font-family:'Segoe UI',Arial,Helvetica,sans-serif;text-anchor:middle}</style>
  <text x="${W / 2}" y="${H - 175}" font-size="46" font-weight="600" fill="#FFFFFF">${escapeXml("Self-drive cars, bikes & taxi in Nerul, Goa")}</text>
  <text x="${W / 2}" y="${H - 95}" font-size="54" font-weight="700" fill="${PLATE}">${escapeXml(BUSINESS.phoneDisplay)}</text>
</svg>`;
  const og = await sharp({ create: { width: W, height: H, channels: 3, background: NAVY } })
    .composite([
      { input: ogLogo.data, left: Math.round((W - ogLogo.info.width) / 2), top: 90 },
      { input: Buffer.from(textSvg), left: 0, top: 0 },
    ])
    .removeAlpha()
    .png({ compressionLevel: 9 })
    .toBuffer();
  await writeFile(out("src", "app", "opengraph-image.png"), og);
  await writeFile(out("src", "app", "twitter-image.png"), og);
  // Alt text for the image (Next.js reads these files); the name comes from site.ts.
  await writeFile(out("src", "app", "opengraph-image.alt.txt"), OG_IMAGE_ALT);
  await writeFile(out("src", "app", "twitter-image.alt.txt"), OG_IMAGE_ALT);

  console.log("Brand assets written.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
