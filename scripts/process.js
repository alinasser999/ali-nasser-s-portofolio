// Trim transparent margins, optimize, emit web portrait cutout.
const sharp = require("sharp");

(async () => {
  const src = "scripts/_cutout_raw.png";
  const meta = await sharp(src).metadata();
  console.log("raw:", meta.width + "x" + meta.height);

  // Trim fully-transparent border, then read the trimmed box.
  const trimmed = await sharp(src)
    .trim({ background: { r: 0, g: 0, b: 0, alpha: 0 }, threshold: 10 })
    .toBuffer({ resolveWithObject: true });
  console.log(
    "trimmed:",
    trimmed.info.width + "x" + trimmed.info.height,
    "trimOffset",
    trimmed.info.trimOffsetLeft,
    trimmed.info.trimOffsetTop
  );

  // Cap height for web, keep aspect, high-quality PNG.
  await sharp(trimmed.data)
    .resize({ height: 1300, withoutEnlargement: true })
    .png({ quality: 90, compressionLevel: 9 })
    .toFile("scripts/_portrait_preview.png");

  const pmeta = await sharp("scripts/_portrait_preview.png").metadata();
  console.log("preview:", pmeta.width + "x" + pmeta.height);
})();
