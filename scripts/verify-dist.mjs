/**
 * Confirms the static build contains the pages we ship, under /moeniekyknie,
 * and that the Worker route does not claim the rest of soulnine.app.
 * Runs at the end of `npm run build`.
 */
import { existsSync, readFileSync } from 'node:fs';

const root = 'dist/moeniekyknie';
const required = [
  `${root}/index.html`,
  `${root}/af/index.html`,
  `${root}/press/index.html`,
  `${root}/af/press/index.html`,
  `${root}/support/index.html`,
  `${root}/af/support/index.html`,
  `${root}/404.html`,
  'dist/404.html',
  `${root}/robots.txt`,
  `${root}/sitemap-index.xml`,
  `${root}/sitemap-0.xml`,
  `${root}/favicon.svg`,
  `${root}/media/og.jpg`,
  `${root}/media/header.jpg`,
  `${root}/media/trailer-poster.jpg`,
  `${root}/media/screenshots/01.webp`,
  `${root}/media/screenshots/12.jpg`,
  `${root}/press/moenie-kyk-nie-images.zip`,
  `${root}/press/mark.svg`,
  `${root}/wire.svg`,
  'dist/_redirects',
];

const missing = required.filter((file) => !existsSync(file));
if (missing.length) {
  console.error('Missing build files:\n' + missing.join('\n'));
  process.exit(1);
}

const home = readFileSync(`${root}/index.html`, 'utf8');
const af = readFileSync(`${root}/af/index.html`, 'utf8');
const press = readFileSync(`${root}/press/index.html`, 'utf8');
const pressAf = readFileSync(`${root}/af/press/index.html`, 'utf8');
const support = readFileSync(`${root}/support/index.html`, 'utf8');
const supportAf = readFileSync(`${root}/af/support/index.html`, 'utf8');
const missingPage = readFileSync(`${root}/404.html`, 'utf8');
const robots = readFileSync(`${root}/robots.txt`, 'utf8');
const sitemap = readFileSync(`${root}/sitemap-0.xml`, 'utf8');
const redirects = readFileSync('dist/_redirects', 'utf8');
const config = readFileSync('src/config.ts', 'utf8');
const wrangler = readFileSync('wrangler.jsonc', 'utf8');

function need(html, needle, label) {
  if (!html.includes(needle)) {
    console.error(`${label} is missing "${needle}"`);
    process.exit(1);
  }
}

function forbid(html, needle, label) {
  if (html.includes(needle)) {
    console.error(`${label} still contains "${needle}"`);
    process.exit(1);
  }
}

need(home, 'Wishlist on Steam', 'English home');
need(home, 'store.steampowered.com/widget/5581340', 'English home');
need(home, 'moenie kyk nie', 'English home');
need(home, 'lang="en"', 'English home');
need(home, 'wallpapers and the soundtrack free', 'English home');
need(home, 'https://soulnine.app/moeniekyknie/', 'English home');
need(home, '/moeniekyknie/favicon.svg', 'English home');
need(home, '/moeniekyknie/media/dust.webp', 'English home');
need(home, '/moeniekyknie/af/', 'English home');
need(home, 'https://soulnine.app/moeniekyknie/media/og.jpg', 'English home');
need(af, 'lang="af"', 'Afrikaans home');
need(af, 'Steam-wenslys', 'Afrikaans home');
need(af, 'Jy was nie weer hier vandat jy', 'Afrikaans home');
need(af, 'https://soulnine.app/moeniekyknie/af/', 'Afrikaans home');
need(af, '/moeniekyknie/af/press/', 'Afrikaans home');
need(home, '/moeniekyknie/press/', 'English home');
need(home, '/moeniekyknie/support/', 'English home');
need(af, '/moeniekyknie/af/support/', 'Afrikaans home');
need(support, 'mailto:support-moeniekyknie@soulnine.app', 'English support');
need(support, 'No known issues right now.', 'English support');
need(support, 'Where are the save files?', 'English support');
need(support, 'February 2027', 'English support');
need(support, 'https://soulnine.app/moeniekyknie/support/', 'English support');
need(supportAf, 'Ondersteuning', 'Afrikaans support');
need(supportAf, 'mailto:support-moeniekyknie@soulnine.app', 'Afrikaans support');
need(supportAf, 'Daar is tans geen bekende probleme nie.', 'Afrikaans support');
need(supportAf, 'Waar is die stoorlêers?', 'Afrikaans support');
need(supportAf, 'Februarie 2027', 'Afrikaans support');
forbid(support, 'noindex', 'English support');
need(sitemap, 'https://soulnine.app/moeniekyknie/support/', 'sitemap');
need(sitemap, 'https://soulnine.app/moeniekyknie/af/support/', 'sitemap');
need(press, 'LuminaryFS', 'Press');
need(press, 'Wentzel Johannes Schoeman', 'Press');
need(press, 'mailto:support-moeniekyknie@soulnine.app', 'Press');
need(home, 'mailto:support-moeniekyknie@soulnine.app', 'English home');
need(af, 'mailto:support-moeniekyknie@soulnine.app', 'Afrikaans home');
need(af, '>Hulp</a>', 'Afrikaans home');
need(press, '/moeniekyknie/media/screenshots/01.jpg', 'Press');
need(press, '/moeniekyknie/press/moenie-kyk-nie-images.zip', 'Press');
need(pressAf, 'Feiteblad', 'Afrikaans press');
need(pressAf, 'mailto:support-moeniekyknie@soulnine.app', 'Afrikaans press');
need(pressAf, 'Kontak', 'Afrikaans press');
forbid(press, 'TODO', 'Press');
forbid(pressAf, 'TODO', 'Afrikaans press');
need(missingPage, '/moeniekyknie/', '404');
need(missingPage, '/moeniekyknie/af/', '404');
need(robots, 'Sitemap: https://soulnine.app/moeniekyknie/sitemap-index.xml', 'robots');
need(sitemap, 'https://soulnine.app/moeniekyknie/', 'sitemap');
need(sitemap, 'https://soulnine.app/moeniekyknie/af/', 'sitemap');
need(sitemap, 'https://soulnine.app/moeniekyknie/press/', 'sitemap');
need(sitemap, 'https://soulnine.app/moeniekyknie/af/press/', 'sitemap');
need(redirects, '/ /moeniekyknie/ 302', 'redirects');

for (const [html, label] of [
  [home, 'English home'],
  [af, 'Afrikaans home'],
  [press, 'Press'],
  [pressAf, 'Afrikaans press'],
  [missingPage, '404'],
  [sitemap, 'sitemap'],
  [robots, 'robots'],
]) {
  forbid(html, 'moeniekyknie.com', label);
}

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

// The zone route must be only the game path. "/" on soulnine.app stays the existing site.
const withoutComments = wrangler.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
if (!/"workers_dev"\s*:\s*true/.test(withoutComments)) {
  console.error('workers_dev must stay true.');
  process.exit(1);
}
const patterns = [...withoutComments.matchAll(/"pattern"\s*:\s*"([^"]+)"/g)].map((match) => match[1]);
if (patterns.length !== 1 || patterns[0] !== 'soulnine.app/moeniekyknie*') {
  console.error('Expected exactly one route pattern: soulnine.app/moeniekyknie*', patterns);
  process.exit(1);
}
if (!/"zone_name"\s*:\s*"soulnine\.app"/.test(withoutComments)) {
  console.error('Route zone_name must be soulnine.app.');
  process.exit(1);
}
if (/"custom_domain"\s*:\s*true/.test(withoutComments)) {
  console.error('Do not attach soulnine.app as a custom domain. That would replace the existing site.');
  process.exit(1);
}
const claimedRoot = patterns.some((pattern) => {
  const path = pattern.replace(/^soulnine\.app/, '') || '/';
  return path === '/' || path === '/*' || path === '*';
});
if (claimedRoot) {
  console.error('The route claims the root of soulnine.app.');
  process.exit(1);
}

console.log('dist looks complete under /moeniekyknie, and the zone route does not claim /.');
