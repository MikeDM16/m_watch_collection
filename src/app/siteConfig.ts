/**
 * The canonical origin, in one place.
 *
 * Everything that has to emit an absolute URL — canonicals, the sitemap,
 * robots.txt, OG image resolution — reads it from here. Never hardcode a host:
 * a literal in one of those files silently points search engines at the wrong
 * site, and nothing in the build complains.
 *
 * Override with NEXT_PUBLIC_SITE_URL (see .env.example). No trailing slash.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.mwatchcollection.com"
).replace(/\/$/, "");

/**
 * Where every catalogue photo, logo and background lives: the master branch of
 * the MWatchCollectionResources repo, through GitHub raw. getExternalResource
 * builds URLs on it directly by default, and the /img proxy route fetches from
 * it when IMAGE_PROXY_ENABLED is on. No trailing slash.
 *
 * next.config.ts repeats this host and path in `images.remotePatterns` and in
 * its /img redirect. It can't import this file (its module resolution is
 * CommonJS-only), so a change here has to be made there too.
 */
export const RESOURCES_ORIGIN =
  "https://raw.githubusercontent.com/MikeDM16/MWatchCollectionResources/master";

/**
 * Whether photos go through our own /img route handler instead of straight to
 * GitHub raw. Off unless NEXT_PUBLIC_IMAGE_PROXY is exactly "true".
 *
 * Off is the default because the proxy is a Vercel Function, so every photo it
 * serves without a CDN cache hit is billed as Fast Origin Transfer. The Hobby
 * plan includes 10 GB of it. Crawlers walking ~77k photo URLs, plus dev and
 * Playwright runs loading production photos, used 28.6 GB in 30 days, and Vercel
 * paused the whole team on 2026-11-15.
 *
 * What the proxy buys when it is on: our own 30-day Cache-Control instead of
 * GitHub raw's 5-minute one, and no second origin to connect to.
 *
 * NEXT_PUBLIC_ because getExternalResource also runs in the browser. Next
 * inlines the value at build time, so changing it on Vercel needs a redeploy.
 * next.config.ts reads the same variable to decide its /img redirect.
 */
export const IMAGE_PROXY_ENABLED = process.env.NEXT_PUBLIC_IMAGE_PROXY === "true";

/**
 * Social cards: the 1200x630 picture a link to a model or Journal entry shows
 * when it is shared. scripts/cards/make-cards.tsx (`npm run cards`) draws them
 * once, as JPEGs, into this tree of the resources repo, and og:image points
 * straight at GitHub raw. Vercel never serves a card.
 *
 * They used to be opengraph-image.tsx routes drawn on demand. Next's
 * ImageResponse sends `max-age=0, must-revalidate`, so Vercel never cached them:
 * every crawler fetch ran a function and sent 0.5–1 MB, about 420 MB of Fast
 * Origin Transfer a day against the Hobby plan's 10 GB a month. Caching them on
 * the CDN would not have held either, because every deploy purges it.
 *
 * Its own tree, never inside a model folder: the photo scripts and the model
 * editor would take a card there for an original photograph.
 */
export const CARDS_DIR = "public/assets/Cards";

/** Named by the model file, not the legend: legends can contain dots. */
export const modelCardPath = (modelFile: string) => `${CARDS_DIR}/Models/${modelFile}.JPG`;

export const journalCardPath = (slug: string) => `${CARDS_DIR}/Journal/${slug}.JPG`;

/**
 * Named by the brand in plain ASCII letters and digits ("Hermès" → Hermes,
 * "WM of Switzerland" → WM_of_Switzerland): NFD splits off the accents, and
 * only code units below 128 are kept, with no "_" at either end.
 */
export const brandCardPath = (brand: string) => {
  const ascii = [...brand.normalize("NFD")].filter((c) => c.charCodeAt(0) < 128).join("");
  const name = ascii.replace(/[^A-Za-z0-9]+/g, "_").replace(/^_|_$/g, "");
  return `${CARDS_DIR}/Brands/${name}.JPG`;
};

export const CARD_SIZE = { width: 1200, height: 630 };

/**
 * The site-wide card (src/app/opengraph-image.tsx, prerendered). A page that
 * sets its own openGraph loses the inherited card, so such pages name it.
 */
export const SITE_CARD = {
  url: "/opengraph-image",
  ...CARD_SIZE,
  type: "image/png",
  alt: "M Watch Collection",
};

/**
 * The openGraph fields every page shares. Next merges metadata shallowly, so a
 * page that sets its own openGraph drops the root's: each one spreads this in.
 * en_GB: the site spells "calibre" and "jeweller".
 */
export const OG_BASE = { siteName: "M Watch Collection", locale: "en_GB" } as const;

/** The openGraph image for a card. Always GitHub raw, never the /img proxy. */
export function socialCard(cardPath: string, alt: string) {
  return {
    url: `${RESOURCES_ORIGIN}/${encodeURI(cardPath)}`,
    ...CARD_SIZE,
    type: "image/jpeg",
    alt,
  };
}

export type SocialProfileKey = "catawiki" | "instagram" | "vinted";

/**
 * Where to find me off-site. Read by the About Me section and the footer's
 * "Elsewhere" column, so the two can never drift apart.
 */
export const SOCIAL_PROFILES: {
  key: SocialProfileKey;
  label: string;
  href: string;
}[] = [
  {
    key: "catawiki",
    label: "Catawiki",
    href: "https://www.catawiki.com/en/u/10244258-user-0316269",
  },
  {
    key: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/miguel_dm8",
  },
  {
    key: "vinted",
    label: "Vinted",
    href: "https://www.vinted.pt/member/81438201",
  },
];
