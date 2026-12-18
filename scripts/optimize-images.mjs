/**
 * Optimises source JPGs in raw-images/ to WebP files in public/images/.
 * Put your original images in raw-images/ first, then run: node scripts/optimize-images.mjs
 * (The raw-images folder is not shipped; only the optimised WebP files in public/images are used.)
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const srcDir = path.join(root, 'raw-images');
const outDir = path.join(root, 'public', 'images');
await fs.mkdir(srcDir, { recursive: true });
await fs.mkdir(outDir, { recursive: true });

const files = (await fs.readdir(srcDir)).filter((f) => /\.(jpe?g|png)$/i.test(f));
for (const file of files) {
  const name = file.replace(/\.(jpe?g|png)$/i, '');
  const out = path.join(outDir, `${name}.webp`);
  const info = await sharp(path.join(srcDir, file))
    .resize({ width: 1400, height: 1400, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 82, effort: 5 })
    .toFile(out);
  console.log(`${name}.webp  ${(info.width)}x${info.height}  ${(info.size / 1024).toFixed(0)} KB`);
}
