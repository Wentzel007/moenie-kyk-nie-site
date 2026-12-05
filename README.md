# Moenie Kyk Nie

The public website for the game. It is a static site (plain files, no server yet). It lives on the existing domain, under one path:

- English: [https://soulnine.app/moeniekyknie/](https://soulnine.app/moeniekyknie/)
- Afrikaans: [https://soulnine.app/moeniekyknie/af/](https://soulnine.app/moeniekyknie/af/)
- Press kit: [https://soulnine.app/moeniekyknie/press/](https://soulnine.app/moeniekyknie/press/) and [https://soulnine.app/moeniekyknie/af/press/](https://soulnine.app/moeniekyknie/af/press/)

Every page address ends with a slash. The rest of [soulnine.app](https://soulnine.app/) is a different site and this project does not replace it.

A domain of its own can wait. When you have one, change the `site` line in `astro.config.mjs`. That single line is the official address used for links and previews. Leave `base` as `/moeniekyknie` unless the new domain should show the game at its root instead of under `/moeniekyknie`.

## Look at the site on a computer

You need Node.js 22. In this folder:

```bash
npm install
npm run dev
```

Open the address it prints, then add `/moeniekyknie/`. Usually that is http://localhost:4321/moeniekyknie/

To check the same files Cloudflare will publish:

```bash
npm run build
npx wrangler dev
```

Open http://localhost:8787/moeniekyknie/ . The bare address http://localhost:8787/ should jump there. A missing page under the game, such as http://localhost:8787/moeniekyknie/no-such-page , should show the farm 404 page.

On your computer, Wrangler answers every path, because only this project is running. On the real domain, only addresses that start with `/moeniekyknie` reach this project. https://soulnine.app/ stays the other site.

## Change the words

All visitor-facing copy is in two files:

- English: `src/content/en.json`
- Afrikaans: `src/content/af.json`

Keep the same names on the left in both files. Change only the words on the right. Then rebuild (or leave `npm run dev` running and refresh).

The game title stays **Moenie Kyk Nie** in both languages. The rule in the story is the lowercase words `moenie kyk nie`. The site colours that exact phrase dried-blood red. Do not colour anything else red.

The support address is `supportEmail` in `src/config.ts`. It is a mail link in the footer on every page, on the support page, and under Contact on the press kit. Change that one line if the address moves. The words around it are in the language files.

The player support pages are [https://soulnine.app/moeniekyknie/support/](https://soulnine.app/moeniekyknie/support/) and [https://soulnine.app/moeniekyknie/af/support/](https://soulnine.app/moeniekyknie/af/support/). Steam can use the English address as the game’s support link. Questions, known issues, and the empty-list message are in `src/data/support.en.json` and `src/data/support.af.json`. In Pages CMS those two files are the **Player support** form (`.pages.yml`). The rest of the site copy stays in `src/content/en.json` and `src/content/af.json`, edited as files, so a form cannot drop a field by accident.

## The two switches

Both live in `src/config.ts`. Change them, then rebuild.

**`showNextFestBanner`** — default `false`.

Set it to `true` to show the strip that says “Free demo in Steam Next Fest, February” on the English home page, and the Afrikaans line on `/moeniekyknie/af/`. Set it back to `false` to hide the strip. Nothing else needs to change.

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

This uses Cloudflare Workers static assets. The free plan is enough. You do not type any API keys. The file `wrangler.jsonc` already tells Cloudflare to publish the `dist` folder, and to attach only the path `/moeniekyknie` on soulnine.app.

The project name must be exactly `moenie-kyk-nie-site`, the same name as in `wrangler.jsonc`. If the name in the dashboard does not match that, the build fails.

Use the same Cloudflare account that already has soulnine.app. Do not create a new site for the whole domain, and do not add a route of `soulnine.app/*`. That would replace the site that is already there.

1. On the iPad, open Safari and go to [https://dash.cloudflare.com](https://dash.cloudflare.com). Sign in to the account that owns soulnine.app.
2. Tap **Workers & Pages**. If you do not see it, tap the menu button (three lines) first. It is sometimes listed under **Compute**.
3. If the Worker `moenie-kyk-nie-site` is not there yet, tap **Create**, then **GitHub** (it may say **Import a repository** or **Connect to Git**). Sign in to GitHub if asked. When GitHub asks which repositories Cloudflare may see, choose **Only select repositories**, tick this repository, and approve. Then tap this repository.
4. Fill in the boxes if they are empty. Use these values and nothing else:

   | Box | What to type |
   | --- | --- |
   | Project name | `moenie-kyk-nie-site` |
   | Production branch | `main` |
   | Build command | `npm run build` |
   | Deploy command | `npx wrangler deploy` |

5. If you see a Node.js version box, choose **22**. If you do not see one, leave it. The file `.node-version` in the repo already says 22.
6. Do not add environment variables, a database, or an API token.
7. Tap **Save and Deploy**.
8. Wait for the log to finish. The first build can take a few minutes. A healthy log runs `npm run build`, then `npx wrangler deploy`, then uploads the files. Wrangler also adds the route `soulnine.app/moeniekyknie*` in the zone `soulnine.app`. That is the only path this project takes.
9. Open the link that ends in `.workers.dev`, then add `/moeniekyknie/`. It looks like `https://moenie-kyk-nie-site.<your-name>.workers.dev/moeniekyknie/`. Opening the bare `.workers.dev` address (nothing after the slash) should send you to `/moeniekyknie/`.

Pushing to `main` on GitHub publishes again. Other branches get a separate preview link under **Previews** on the Worker page. Preview links also use `/moeniekyknie/`.

If the build says the Worker name does not match, the dashboard name is not `moenie-kyk-nie-site`. Rename the Worker to that, or change `name` in `wrangler.jsonc` to the dashboard name, and deploy again.

### If the log says the route could not be added

The files can still be on the `.workers.dev` link. The game is not on soulnine.app until the route exists. Add it by hand:

1. Open the Worker `moenie-kyk-nie-site`.
2. Tap **Settings**, then **Domains & Routes**.
3. Tap **Add**, then **Route** (not Custom domain).
4. Route: `soulnine.app/moeniekyknie*`
5. Zone: `soulnine.app`
6. Save.

Do not add `soulnine.app`, `soulnine.app/*`, or a custom domain for soulnine.app. Those would send the whole site to this project.

### Check that the old site is still there

1. Open a private tab and go to [https://soulnine.app/](https://soulnine.app/). It should look the same as it did before this project.
2. Then open [https://soulnine.app/moeniekyknie/](https://soulnine.app/moeniekyknie/). You should see the game.
3. Open [https://soulnine.app/moeniekyknie/af/](https://soulnine.app/moeniekyknie/af/) and [https://soulnine.app/moeniekyknie/press/](https://soulnine.app/moeniekyknie/press/) too.

If step 1 changed, remove the route you just added. The route pattern must be `soulnine.app/moeniekyknie*` and nothing wider.

## What is in the project

| Path | What it is |
| --- | --- |
| `src/content/en.json`, `src/content/af.json` | All the words |
| `src/config.ts` | The two switches, social links, Steam and trailer addresses |
| `src/pages/` | English, Afrikaans, press kit, and the 404 page |
| `public/media/` | Pictures used on the site |
| `public/press/` | Windmill mark and the zip of press images |
| `wrangler.jsonc` | Cloudflare publish settings |
| `astro.config.mjs` | Sets the address to https://soulnine.app and the path to `/moeniekyknie` |

## Fonts, pictures, and the player

Headings use Special Elite (a typewriter face). Body text uses Source Serif 4. Handwritten notes use Caveat. All three are open-source (SIL Open Font License) and are stored with the site, not loaded from Google.

Screenshots and the header image are the official Steam store images, saved in the repo so the page does not depend on Steam for pictures. The trailer still streams from Steam’s network, and only after a tap.

The scrolling colour (afternoon at the top, lamplight at the bottom) is painted with the page sections, so it still works if someone prefers reduced motion. Browsers that allow it also ease the sky from day to night as you scroll. The windmill blades stay still when reduced motion is on.

Two small things near the bottom are quiet on purpose. A line in the story changes if you scroll past it and come back up. In the dark parlour photograph, faint eyes show only if a cursor rests there, or a finger is held down, for a couple of seconds. There is no flash and no autoplaying sound.
