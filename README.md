# Moenie Kyk Nie

The public website for the game. It is a static site (plain files, no server yet). English is at `/`, Afrikaans is at `/af`, and the press kit is at `/press` and `/af/press`.

The future address is [moeniekyknie.com](https://moeniekyknie.com). Until that domain is connected, Cloudflare gives you a free preview link that ends in `.workers.dev`.

## Look at the site on a computer

You need Node.js 22. In this folder:

```bash
npm install
npm run dev
```

Open the address it prints, usually http://localhost:4321

To check the same files Cloudflare will publish:

```bash
npm run build
npx wrangler dev
```

Open the address Wrangler prints, usually http://localhost:8787. Unknown addresses should show the farm 404 page.

## Change the words

All visitor-facing copy is in two files:

- English: `src/content/en.json`
- Afrikaans: `src/content/af.json`

Keep the same names on the left in both files. Change only the words on the right. Then rebuild (or leave `npm run dev` running and refresh).

The game title stays **Moenie Kyk Nie** in both languages. The rule in the story is the lowercase words `moenie kyk nie`. The site colours that exact phrase dried-blood red. Do not colour anything else red.

On the press page, the contact line works like this:

- While it starts with `TODO`, the page shows a TODO badge and does not pretend there is an email address.
- When you replace the whole line with an email address, for example `press@moeniekyknie.com`, the page turns it into a mail link.

## The two switches

Both live in `src/config.ts`. Change them, then rebuild.

**`showNextFestBanner`** — default `false`.

Set it to `true` to show the strip that says “Free demo in Steam Next Fest, February” on the English home page, and the Afrikaans line on `/af`. Set it back to `false` to hide the strip. Nothing else needs to change.

**`emailSignupEnabled` and `signupEndpoint`** — both off.

The notebook form (“Get Oupa's Notebook, wallpapers and the soundtrack free”) is drawn on the page so you can see it, but it cannot send mail. There is no database and no server code in this project.

TODO: Cloudflare D1 + Resend. When you add a Worker route that saves the address in D1 and sends the mail with Resend, put that path in `signupEndpoint` (for example `"/api/signup"`) and set `emailSignupEnabled` to `true`. Until **both** are set, the fields stay switched off and the page says sign-ups are not open yet. If you turn the flag on but leave the path empty, the page shows a TODO instead of sending anything.

## Social links and the trailer

In `src/config.ts`, `socials` is the list in the footer. Paste a full `https://` address into `href` when the account exists. An empty `href` is shown as the name plus “soon”, not as a broken link.

`trailerHls` is the Steam video address. The Steam store feed for app 5581340 has HLS and DASH, and no plain mp4 or webm file. iPhone and iPad play the HLS link in Safari’s own player. Other browsers load a player only after someone taps **Play trailer**. The video does not autoplay, and there is no sound until that tap.

If you replace the trailer on Steam, paste the new `hls_h264` address into `trailerHls`.

## New screenshots

The gallery and the press kit use files in `public/media/`. The full-size JPGs are the downloadable press images. The WebP files are what the page shows.

To pull the current Steam header, poster and screenshots again (this needs a computer and a network connection):

```bash
npm run media
```

That overwrites `public/media` and rebuilds `public/press/moenie-kyk-nie-images.zip`. Captions for each picture are in the JSON files (`gallery.shots`), matched by the number `01` through `12`.

## Put the site on the internet (iPad)

This uses Cloudflare Workers static assets. The free plan is enough. You do not type any API keys. The file `wrangler.jsonc` already tells Cloudflare to publish the `dist` folder.

The project name must be exactly `moenie-kyk-nie`. If the name in the dashboard does not match that, the build fails.

1. On the iPad, open Safari and go to [https://dash.cloudflare.com](https://dash.cloudflare.com).
2. Sign in, or create a free account.
3. Tap **Workers & Pages**. If you do not see it, tap the menu button (three lines) first. It is sometimes listed under **Compute**.
4. Tap **Create**.
5. Tap **GitHub**. The button may say **Import a repository** or **Connect to Git**.
6. Sign in to GitHub if asked. When GitHub asks which repositories Cloudflare may see, choose **Only select repositories**, tick this repository, and approve.
7. Tap this repository in the list.
8. Fill in the boxes if they are empty. Use these values and nothing else:

   | Box | What to type |
   | --- | --- |
   | Project name | `moenie-kyk-nie` |
   | Production branch | `main` |
   | Build command | `npm run build` |
   | Deploy command | `npx wrangler deploy` |

9. If you see a Node.js version box, choose **22**. If you do not see one, leave it. The file `.node-version` in the repo already says 22.
10. Do not add environment variables, a database, or an API token.
11. Tap **Save and Deploy**.
12. Wait for the log to finish. The first build can take a few minutes. A healthy log runs `npm run build`, then Wrangler uploads the files.
13. Open the link that ends in `.workers.dev`. That is the free preview of the site. It looks like `https://moenie-kyk-nie.<your-name>.workers.dev`.

Pushing to `main` on GitHub publishes again. Other branches get a separate preview link under **Previews** on the Worker page.

If the build says the Worker name does not match, the dashboard name is not `moenie-kyk-nie`. Rename it to that and deploy again.

### If your screen still says “Pages”

Some accounts still show the older Pages button instead of the Workers import above. Use this path. The site will work, and the link will end in `.pages.dev` instead of `.workers.dev`.

1. **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Choose this repository.
3. Build command: `npm run build`
4. Build output directory: `dist`
5. Save and deploy.

`wrangler.jsonc` does not get in the way. Pages ignores it and serves the `dist` folder.

## The address moeniekyknie.com later

Do this only after the `.workers.dev` (or `.pages.dev`) link already works.

1. Open the Worker (or Pages project) in the Cloudflare dashboard.
2. Go to **Settings**, then **Domains & Routes** (Pages calls this **Custom domains**).
3. Tap **Add**, then **Custom domain**.
4. Type `moeniekyknie.com`.
5. If the domain is already on this Cloudflare account, Cloudflare fills in the DNS record for you. Tap **Add domain** / **Activate**.
6. Wait until it says Active. Then open https://moeniekyknie.com.

The site is already built with that address as its official link (page titles, the sitemap, and link previews). Link-preview images point at `moeniekyknie.com`, so they show up properly once the domain is connected.

## What is in the project

| Path | What it is |
| --- | --- |
| `src/content/en.json`, `src/content/af.json` | All the words |
| `src/config.ts` | The two switches, social links, Steam and trailer addresses |
| `src/pages/` | English, Afrikaans, press kit, and the 404 page |
| `public/media/` | Pictures used on the site |
| `public/press/` | Windmill mark and the zip of press images |
| `wrangler.jsonc` | Cloudflare publish settings |
| `astro.config.mjs` | Sets the site address to https://moeniekyknie.com |

## Fonts, pictures, and the player

Headings use Special Elite (a typewriter face). Body text uses Source Serif 4. Handwritten notes use Caveat. All three are open-source (SIL Open Font License) and are stored with the site, not loaded from Google.

Screenshots and the header image are the official Steam store images, saved in the repo so the page does not depend on Steam for pictures. The trailer still streams from Steam’s network, and only after a tap.

The scrolling colour (afternoon at the top, lamplight at the bottom) is painted with the page sections, so it still works if someone prefers reduced motion. Browsers that allow it also ease the sky from day to night as you scroll. The windmill blades stay still when reduced motion is on.

Two small things near the bottom are quiet on purpose. A line in the story changes if you scroll past it and come back up. In the dark parlour photograph, faint eyes show only if a cursor rests there, or a finger is held down, for a couple of seconds. There is no flash and no autoplaying sound.
