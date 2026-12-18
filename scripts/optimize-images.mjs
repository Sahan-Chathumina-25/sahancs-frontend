import { mkdir, readdir, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const src = (...p) => path.join(root, "assets", "source", ...p);
const out = (...p) => path.join(root, "public", ...p);

const PORTRAIT_WIDTHS = [1440, 960, 640];
const CUTOUT_WIDTHS = [960, 640, 400];

async function emit(input, output, width, options = {}) {
  await mkdir(path.dirname(output), { recursive: true });
  await sharp(input)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: options.quality ?? 80, ...options })
    .toFile(output);
  const { size } = await stat(output);
  console.log(
    `  ✓ ${path.relative(root, output)}  ${width}w  ${(size / 1024).toFixed(0)} KB`,
  );
}

async function main() {
  console.log("Portrait (photo)…");
  for (const width of PORTRAIT_WIDTHS) {
    await emit(
      src("me.png"),
      out("images", `portrait-${width}.webp`),
      width,
      { quality: 82 },
    );
  }

  console.log("Portrait (cut-out)…");
  for (const width of CUTOUT_WIDTHS) {
    await emit(
      src("portrait-cutout.webp"),
      out("images", `portrait-cutout-${width}.webp`),
      width,
      { quality: 86, alphaQuality: 90 },
    );
  }

  const shotDir = src("screenshots");
  let shots = [];
  try {
    shots = (await readdir(shotDir)).filter((f) =>
      /\.(png|jpe?g|webp)$/i.test(f),
    );
  } catch {
    shots = [];
  }

  if (shots.length === 0) {
    console.log("No project screenshots found yet — skipping.");
    return;
  }

  console.log("Project screenshots…");
  for (const file of shots.sort()) {
    const name = file.replace(/\.(png|jpe?g|webp)$/i, "");
    await emit(path.join(shotDir, file), out("images", "projects", `${name}.webp`), 1600, {
      quality: 82,
    });
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
