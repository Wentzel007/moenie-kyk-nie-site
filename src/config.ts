import { asset, basePath } from './lib/paths';

/**
 * Switches and Steam facts. Change this file, then rebuild.
 *
 * showNextFestBanner
 *   The home-page strip that says "Free demo in Steam Next Fest, February".
 *   Off by default. Set it to true when the demo is public.
 *
 * emailSignupEnabled + signupEndpoint
 *   TODO: Cloudflare D1 + Resend.
 *   The notebook form is drawn on the page, but it does not send anywhere.
 *   There is no server code in this repo. When you add a Worker route that
 *   stores addresses in D1 and sends mail with Resend, put that path in
 *   signupEndpoint (for example "/api/signup") and set emailSignupEnabled
 *   to true. Until both are set, the form stays switched off.
 *
 * socials
 *   TODO: paste a profile URL into href when the account exists.
 *   An empty href is shown as text, not a dead link.
 *
 * trailerHls
 *   Steam's appdetails feed for app 5581340 has HLS and DASH, and no
 *   progressive mp4 or webm. iPhone and iPad play the HLS address in the
 *   built-in video player. Other browsers load hls.js only after a tap.
 *   Replace this if you upload a new trailer.
 */
export const flags = {
  showNextFestBanner: false,
  emailSignupEnabled: false,
  signupEndpoint: '',
} as const;

export const signupLive =
  flags.emailSignupEnabled && flags.signupEndpoint.length > 0;

/** Support and press mail. Cloudflare Email Routing. Change this one line if the address moves. */
export const supportEmail = 'support-moeniekyknie@soulnine.app';

export const socials: { label: string; href: string }[] = [
  { label: 'YouTube', href: '' },
  { label: 'X', href: '' },
  { label: 'Instagram', href: '' },
  { label: 'TikTok', href: '' },
];

export const steam = {
  appId: 5581340,
  storeUrl: 'https://store.steampowered.com/app/5581340/Moenie_Kyk_Nie/',
  widgetUrl: 'https://store.steampowered.com/widget/5581340/',
  trailerName: 'Moenie Kyk Nie Trailer',
  trailerHls:
    'https://video.akamai.steamstatic.com/store_trailers/5581340/672632919/35a5fe6a98b8e509d3c7f9d363b5ac986ee9a29a/1794083746/hls_264_master.m3u8?t=1795549028',
  trailerDash:
    'https://video.akamai.steamstatic.com/store_trailers/5581340/672632919/35a5fe6a98b8e509d3c7f9d363b5ac986ee9a29a/1794083746/dash_h264.mpd?t=1795549028',
} as const;

export type Lang = 'en' | 'af';
export type PageId = 'home' | 'press' | 'support' | 'missing';

export const routes: Record<'en' | 'af', { home: string; press: string; support: string }> = {
  en: { home: basePath, press: asset('press/'), support: asset('support/') },
  af: { home: asset('af/'), press: asset('af/press/'), support: asset('af/support/') },
};
