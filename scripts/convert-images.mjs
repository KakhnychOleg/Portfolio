// Converts the source JPEG screenshots and founder photos into WebP files under /public/images.
// Usage: npm run images [-- <source dir>]   (default source: ./prototype/assets)
// next/image then serves AVIF or WebP at the requested width; these files are the originals it resizes.
import { mkdir, readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SRC = path.resolve(process.argv[2] ?? "prototype/assets");
const OUT = path.resolve("public/images");
const QUALITY = 78;

async function convert(from, to, width) {
  const info = await sharp(from)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: QUALITY, effort: 6 })
    .toFile(to);
  console.log(
    `${path.relative(process.cwd(), to)}  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)} KB`,
  );
}

await mkdir(path.join(OUT, "shots"), { recursive: true });

for (const file of (await readdir(path.join(SRC, "shots"))).filter((f) => f.endsWith(".jpg"))) {
  const width = file.includes("-mobile") ? 780 : 1440;
  await convert(
    path.join(SRC, "shots", file),
    path.join(OUT, "shots", file.replace(/\.jpg$/, ".webp")),
    width,
  );
}

for (const file of (await readdir(SRC)).filter((f) => /^founder.*\.jpg$/.test(f))) {
  await convert(path.join(SRC, file), path.join(OUT, file.replace(/\.jpg$/, ".webp")), 800);
}
