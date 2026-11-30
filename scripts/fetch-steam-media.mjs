/**
 * Redownload the official Steam header, poster and screenshots,
 * write optimised files into public/, and zip the press images.
 *
 * The site build does not call this. Run it when Steam art changes:
 *   npm run media
 */
import { mkdir, writeFile, rm } from 'node:fs/promises';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import path from 'node:path';
import sharp from 'sharp';

const execFileAsync = promisify(execFile);
const root = path.resolve(import.meta.dirname, '..');
const out = path.join(root, 'public');

const headerUrl =
  'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/5581340/3f3c9e3ea0acca7178dfa3fec5d0f204374400d4/header.jpg?t=1795549029';
const posterUrl =
  'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/257496931/43bfe53e43be91015c99e26a1597a2e4fb803268/movie_600x337.jpg?t=1795549028';

const shots = [
  ['01', '6c91ec9b152af5fe63ee8b4166a8bdac7ef08fa9'],
  ['02', '4a433ee402d2467f18ef69e96c051ac0ba22a67d'],
  ['03', '113d567f1e05c5de558710f99a58ec19e0c32e2d'],
  ['04', 'c62e559b5af658d27b68d67a5723e6e6444809ef'],
  ['05', '443ab9053922a14891ad134954318104652159c1'],
  ['06', '970609dbe708e5864fde5a9fdbf8b3facc545c02'],
  ['07', '0ad7e2ed1bcc8b28c527858aa37dd6c3e86dd849'],
  ['08', '111d344ef8cbdf73b2d248d9f78a7ac33679611f'],
  ['09', '02618ebe2f2a10be6c34967d87c87e936a835c67'],
  ['10', '1081ea0b29a475ffb2fc07d1e2b16b6172ef0d7f'],
  ['11', '8dd82fbb52fa6a88fdd217bca3422f2e9ebc5dd1'],
  ['12', '3827e4d8e905cebe4443f3d46d875f2864406355'],
];

async function download(url) {
  const response = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  return Buffer.from(await response.arrayBuffer());
}

function shotUrl(hash) {
  return `https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/5581340/${hash}/ss_${hash}.1920x1080.jpg?t=1795549029`;
}

async function dust() {
  const width = 160;
  const height = 160;
  const raw = Buffer.alloc(width * height * 4);
  for (let i = 0; i < width * height; i += 1) {
    const n = Math.random();
    const offset = i * 4;
    raw[offset] = 92;
    raw[offset + 1] = 70;
    raw[offset + 2] = 48;
    raw[offset + 3] = n > 0.93 ? 40 + Math.floor(Math.random() * 90) : 0;
  }
  await sharp(raw, { raw: { width, height, channels: 4 } })
    .blur(0.4)
    .webp({ quality: 80, alphaQuality: 90 })
    .toFile(path.join(out, 'media/dust.webp'));
}

async function ogImage(sunset) {
  const base = await sharp(sunset)
    .resize(1200, 630, { fit: 'cover', position: 'centre' })
    .toBuffer();
  const shade = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.42" stop-color="rgba(28,20,14,0)"/>
          <stop offset="1" stop-color="rgba(28,20,14,0.82)"/>
        </linearGradient>
      </defs>
      <rect width="1200" height="630" fill="url(#g)"/>
      <text x="56" y="520" fill="#E8DCC4" font-family="Cousine, Liberation Mono, monospace" font-size="54">MOENIE KYK NIE</text>
      <text x="56" y="572" fill="#D9A441" font-family="Liberation Serif, serif" font-size="28">Don't look.</text>
    </svg>`,
  );
  await sharp(base)
    .composite([{ input: shade }])
    .jpeg({ quality: 78, mozjpeg: true })
    .toFile(path.join(out, 'media/og.jpg'));
}

async function main() {
  await mkdir(path.join(out, 'media/screenshots'), { recursive: true });
  await mkdir(path.join(out, 'press'), { recursive: true });

  const [header, poster, ...images] = await Promise.all([
    download(headerUrl),
    download(posterUrl),
    ...shots.map(([, hash]) => download(shotUrl(hash))),
  ]);

  await writeFile(path.join(out, 'media/header.jpg'), header);
  await writeFile(path.join(out, 'media/trailer-poster.jpg'), poster);

  await Promise.all(
    images.map(async (jpg, index) => {
      const id = shots[index][0];
      const dir = path.join(out, 'media/screenshots');
      await writeFile(path.join(dir, `${id}.jpg`), jpg);
      await sharp(jpg).resize(1600, 900, { fit: 'inside' }).webp({ quality: 76 }).toFile(path.join(dir, `${id}.webp`));
      await sharp(jpg).resize(960, 540, { fit: 'inside' }).webp({ quality: 66 }).toFile(path.join(dir, `${id}-thumb.webp`));
    }),
  );

  await sharp(images[0])
    .resize(1600, 900, { fit: 'inside' })
    .modulate({ brightness: 0.12, saturation: 0.55 })
    .linear(1.05, -8)
    .webp({ quality: 72 })
    .toFile(path.join(out, 'media/parlour-dark.webp'));

  await ogImage(images[3]);
  await dust();

  const icon = await sharp(path.join(out, 'favicon.svg'), { density: 384 }).resize(180, 180).png().toBuffer();
  await writeFile(path.join(out, 'apple-touch-icon.png'), icon);

  const zipPath = path.join(out, 'press/moenie-kyk-nie-images.zip');
  await rm(zipPath, { force: true });
  const zipDir = path.join(out, 'media');
  await execFileAsync('zip', [
    '-j',
    '-q',
    zipPath,
    path.join(out, 'media/header.jpg'),
    path.join(out, 'press/mark.svg'),
    path.join(out, 'media/trailer-poster.jpg'),
    ...shots.map(([id]) => path.join(zipDir, 'screenshots', `${id}.jpg`)),
  ]);

  console.log('Wrote public/media and public/press/moenie-kyk-nie-images.zip');
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
