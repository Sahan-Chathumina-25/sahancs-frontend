import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = path.join(root, "public");

const BG = "#F5F4F8";
const INK = "#22202B";
const PURPLE = "#7652C5";
const LINE = "#E7E4ED";

const ogSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${BG}"/>
  <rect x="700" y="0" width="500" height="630" fill="${PURPLE}"/>
  <rect x="700" y="0" width="18" height="630" fill="${INK}"/>
  <rect x="64" y="52" width="120" height="8" fill="${PURPLE}"/>
  <text x="64" y="170" font-family="Impact, 'Haettenschweiler', 'Arial Narrow', sans-serif"
        font-size="120" fill="${INK}" letter-spacing="10">SAHAN</text>
  <text x="64" y="245" font-family="Arial, Helvetica, sans-serif" font-size="30"
        font-weight="700" fill="${INK}" letter-spacing="6">FULL-STACK WEB DEVELOPER</text>
  <text x="64" y="315" font-family="Arial, Helvetica, sans-serif" font-size="24"
        fill="#777482">Modern, functional and visually engaging</text>
  <text x="64" y="351" font-family="Arial, Helvetica, sans-serif" font-size="24"
        fill="#777482">digital experiences.</text>
  <rect x="64" y="430" width="330" height="70" rx="4" fill="${INK}"/>
  <text x="229" y="474" text-anchor="middle" font-family="Arial, Helvetica, sans-serif"
        font-size="24" font-weight="700" fill="#FFFFFF" letter-spacing="4">sahancs.dev</text>
  <rect x="64" y="556" width="600" height="2" fill="${LINE}"/>
  <rect x="1040" y="52" width="72" height="72" fill="${INK}"/>
</svg>`;

const appleSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 180 180">
  <rect width="180" height="180" rx="38" fill="${INK}"/>
  <rect x="14" y="14" width="152" height="152" rx="28" fill="${PURPLE}"/>
  <text x="90" y="130" text-anchor="middle"
        font-family="Impact, 'Haettenschweiler', 'Arial Narrow Bold', sans-serif"
        font-size="112" fill="#FFFFFF">S</text>
</svg>`;

async function main() {
  await mkdir(path.join(publicDir, "images"), { recursive: true });

  const background = await sharp(Buffer.from(ogSvg)).png().toBuffer();

  const portrait = await sharp(path.join(root, "assets", "source", "portrait-cutout.webp"))
    .trim({ threshold: 8 })
    .resize({ height: 540, withoutEnlargement: true })
    .png()
    .toBuffer();
  const meta = await sharp(portrait).metadata();

  const left = Math.max(706, 1200 - (meta.width ?? 400) - 56);
  const top = 630 - (meta.height ?? 540);

  await sharp(background)
    .composite([{ input: portrait, left, top }])
    .png({ compressionLevel: 9 })
    .toFile(path.join(publicDir, "images", "og.png"));

  await sharp(Buffer.from(appleSvg))
    .png()
    .toFile(path.join(root, "app", "apple-icon.png"));

  console.log("✓ public/images/og.png (1200×630)");
  console.log("✓ app/apple-icon.png (180×180)");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
