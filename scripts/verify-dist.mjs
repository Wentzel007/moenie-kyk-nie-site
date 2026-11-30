/**
 * Confirms the static build actually contains the pages we ship.
 * Runs at the end of `npm run build`.
 */
import { existsSync, readFileSync } from 'node:fs';

const required = [
  'dist/index.html',
  'dist/af/index.html',
  'dist/press/index.html',
  'dist/af/press/index.html',
  'dist/404.html',
  'dist/robots.txt',
  'dist/sitemap-index.xml',
  'dist/favicon.svg',
  'dist/media/og.jpg',
  'dist/media/header.jpg',
  'dist/media/trailer-poster.jpg',
  'dist/media/screenshots/01.webp',
  'dist/media/screenshots/12.jpg',
  'dist/press/moenie-kyk-nie-images.zip',
  'dist/press/mark.svg',
];

const missing = required.filter((file) => !existsSync(file));
if (missing.length) {
  console.error('Missing build files:\n' + missing.join('\n'));
  process.exit(1);
}

const home = readFileSync('dist/index.html', 'utf8');
const af = readFileSync('dist/af/index.html', 'utf8');
const press = readFileSync('dist/press/index.html', 'utf8');
const pressAf = readFileSync('dist/af/press/index.html', 'utf8');
const robots = readFileSync('dist/robots.txt', 'utf8');
const config = readFileSync('src/config.ts', 'utf8');

function need(html, needle, label) {
  if (!html.includes(needle)) {
    console.error(`${label} is missing "${needle}"`);
    process.exit(1);
  }
}

need(home, 'Wishlist on Steam', 'English home');
need(home, 'store.steampowered.com/widget/5581340', 'English home');
need(home, 'moenie kyk nie', 'English home');
need(home, 'lang="en"', 'English home');
need(home, 'wallpapers and the soundtrack free', 'English home');
need(af, 'lang="af"', 'Afrikaans home');
need(af, 'Steam-wenslys', 'Afrikaans home');
need(af, 'Jy was nie weer hier vandat jy', 'Afrikaans home');
need(press, 'LuminaryFS', 'Press');
need(press, 'Wentzel Johannes Schoeman', 'Press');
need(press, 'TODO', 'Press');
need(pressAf, 'Feiteblad', 'Afrikaans press');
need(pressAf, 'TODO', 'Afrikaans press');
need(robots, 'Sitemap: https://moeniekyknie.com/sitemap-index.xml', 'robots');

const festOn = /showNextFestBanner:\s*true/.test(config);
if (festOn && !home.includes('Next Fest')) {
  console.error('Next Fest banner is on, but the home page does not mention it.');
  process.exit(1);
}
if (!festOn && home.includes('Next Fest')) {
  console.error('Next Fest banner is off, but the text is still in the home page.');
  process.exit(1);
}

const signupOn =
  /emailSignupEnabled:\s*true/.test(config) && /signupEndpoint:\s*'[^']+'/.test(config);
if (!signupOn && !home.includes('data-signup-disabled')) {
  console.error('Email sign-up should be disabled, but the form is live.');
  process.exit(1);
}

console.log('dist looks complete.');
