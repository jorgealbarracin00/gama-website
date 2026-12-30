import fs from "node:fs";
import sharp from "sharp";
const records = JSON.parse(fs.readFileSync("registry/products.json"));
fs.mkdirSync("public/thumb", { recursive: true });
for (const p of records) {
  for (const { src } of [...p.images,...(p.poster ? [p.poster] : [])]) {
    await sharp("public" + src)
      .resize({ width: p.id === "qr" ? 360 : 520, withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile("public/thumb/" + src.split("/").pop() + ".webp");
  }
  if (p.icon.endsWith(".jpg"))
    await sharp("public" + p.icon)
      .resize({ width: 240, withoutEnlargement: true })
      .webp({ quality: 88 })
      .toFile("public/thumb/" + p.id + ".webp");
}
for (const file of ["games", "logo"]) {
  await sharp("docs/originals/" + file + ".png")
    .resize({ width: file === "games" ? 750 : 464, withoutEnlargement: true })
    .webp({ quality: 96 })
    .toFile("public/thumb/" + file + ".webp");
}
