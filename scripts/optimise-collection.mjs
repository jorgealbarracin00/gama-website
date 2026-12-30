import sharp from "sharp";
import fs from "node:fs/promises";
const root = "public/collection/";
for (const file of [
  "logo",
  "games",
  "memoirechoes1",
  "memoirechoes2",
  "memoirechoes3",
  "memoirechoes4",
]) {
  const mark = ["logo", "games"].includes(file);
  const source = sharp("docs/originals/" + file + ".png");
  if (!mark) source.resize({ width: 690, withoutEnlargement: true });
  await source
    .webp(mark ? { lossless: true } : { quality: 88 })
    .toFile(root + file + ".webp");
}
