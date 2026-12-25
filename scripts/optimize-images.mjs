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

  const shotRoot = src("screenshots");
  let slugs = [];
  try {
    slugs = (await readdir(shotRoot, { withFileTypes: true }))
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name)
      .sort();
  } catch {
    slugs = [];
  }

  if (slugs.length === 0) {
    console.log("No project screenshot folders found yet — skipping.");
    return;
  }

  console.log("Project screenshots…");
  for (const slug of slugs) {
    const dir = path.join(shotRoot, slug);
    const files = (await readdir(dir))
      .filter((file) => /\.(png|jpe?g|webp)$/i.test(file))
      .sort();
    if (files.length === 0) continue;

    for (const file of files) {
      const name = file.replace(/\.(png|jpe?g|webp)$/i, "");
      await emit(path.join(dir, file), out("projects", slug, `${name}.webp`), 1600, {
        quality: 82,
      });
    }

    const main =
      files.find((file) => /^desktop-home\./i.test(file)) ?? files[0];
    await emit(
      path.join(dir, main),
      out("projects", slug, "thumbnail.webp"),
      1200,
      { quality: 78 },
    );
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
