/**
 * Public URL prefix from Astro `base` + `trailingSlash`.
 * With the current config this is `/moeniekyknie/`.
 * A future dedicated domain only needs `site` (and maybe `base`) in astro.config.mjs.
 */
export const basePath: string = import.meta.env.BASE_URL;

/** Prefix a site-root path (`media/og.jpg` or `/media/og.jpg`) with the base. */
export function asset(path: string): string {
  const prefix = basePath.endsWith('/') ? basePath : `${basePath}/`;
  return `${prefix}${path.replace(/^\//, '')}`;
}
