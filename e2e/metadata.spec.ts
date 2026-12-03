import { expect, test } from "@playwright/test";

import {
  BRAND,
  CALIBRE,
  CANONICAL_ORIGIN,
  CARDS_ORIGIN,
  COLLECTION,
  HOME,
  JOURNAL,
  JOURNAL_ENTRY,
  MODEL_MECHANICAL,
  MODEL_MECHANICAL_FILE,
  MODEL_SLASH,
  MOVEMENTS,
} from "./fixtures";

/**
 * The host the site advertises.
 *
 * This shipped wrong once: three files each hardcoded a `*.vercel.app` literal,
 * so 411 sitemap entries, every canonical and every OG image pointed at a host
 * that is not the site. Nothing failed — the build was green and the pages
 * looked fine. These assertions are the thing that would have caught it.
 */
test.describe("canonical host", () => {
  test("the model page canonical is absolute and on the real host", async ({ page }) => {
    await page.goto(MODEL_MECHANICAL);
    const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
    expect(canonical).toBeTruthy();
    // Compared decoded, because Next percent-encodes when it resolves the
    // relative canonical against metadataBase.
    expect(decodeURIComponent(canonical!)).toBe(
      `${CANONICAL_ORIGIN}/collection/Omega/Omega StayBrite Tank CK3416`,
    );
  });

  // Compared encoded: decoding first is what hid the 32 broken canonicals.
  test("a legend with a slash keeps it encoded in the canonical, which serves", async ({
    page,
    request,
  }) => {
    await page.goto(MODEL_SLASH);
    const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
    expect(canonical).toBe(`${CANONICAL_ORIGIN}${MODEL_SLASH}`);
    expect((await request.get(new URL(canonical!).pathname)).status()).toBe(200);
  });

  test("index pages and calibre pages share the site card", async ({ page }) => {
    for (const path of [COLLECTION, JOURNAL, MOVEMENTS, CALIBRE]) {
      await page.goto(path);
      const og = await page.locator('meta[property="og:image"]').first().getAttribute("content");
      expect(og, `${path} has no og:image`).toContain("/opengraph-image");
    }
  });

  // The cards are pre-made on GitHub raw, never drawn by Vercel (see socialCard
  // in siteConfig.ts). A card URL on our own host would mean a function again.
  test("the model's OG image is its pre-made card on GitHub raw", async ({ page }) => {
    await page.goto(MODEL_MECHANICAL);
    const og = await page.locator('meta[property="og:image"]').first().getAttribute("content");
    expect(og).toBe(`${CARDS_ORIGIN}/Models/${MODEL_MECHANICAL_FILE}.JPG`);
  });

  test("a Journal entry's canonical is on the real host and its OG image is its card", async ({
    page,
  }) => {
    await page.goto(JOURNAL_ENTRY);
    const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
    expect(canonical).toBe(`${CANONICAL_ORIGIN}${JOURNAL_ENTRY}`);

    const og = await page.locator('meta[property="og:image"]').first().getAttribute("content");
    expect(og).toBe(`${CARDS_ORIGIN}/Journal/${JOURNAL_ENTRY.split("/").pop()}.JPG`);
  });

  test("the movements catalogue and a calibre page have canonicals on the real host", async ({
    page,
  }) => {
    for (const path of [MOVEMENTS, CALIBRE]) {
      await page.goto(path);
      const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
      expect(canonical).toBe(`${CANONICAL_ORIGIN}${path}`);
    }
  });

  test("no page mentions a vercel.app host", async ({ page }) => {
    for (const path of [HOME, BRAND, MODEL_MECHANICAL, JOURNAL_ENTRY, MOVEMENTS, CALIBRE]) {
      const res = await page.request.get(path);
      expect(res.ok(), `${path} should serve`).toBe(true);
      expect(await res.text(), `${path} leaks a vercel.app host`).not.toContain("vercel.app");
    }
  });

  test("robots.txt points at the sitemap on the real host", async ({ request }) => {
    const body = await (await request.get("/robots.txt")).text();
    expect(body).toContain(`Sitemap: ${CANONICAL_ORIGIN}/sitemap.xml`);
    expect(body).toContain("Disallow: /admin");
    expect(body).toContain("Disallow: /api");
  });

  test("every sitemap URL is on the real host", async ({ request }) => {
    const xml = await (await request.get("/sitemap.xml")).text();
    const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

    // The catalogue is ~340 models plus the brands and the home page. A wildly
    // different number means the index or the brand filter changed shape.
    expect(locs.length).toBeGreaterThan(300);

    const strays = locs.filter((url) => !url.startsWith(CANONICAL_ORIGIN));
    expect(strays, `off-host sitemap URLs: ${strays.slice(0, 5).join(", ")}`).toHaveLength(0);

    expect(locs).toContain(CANONICAL_ORIGIN);
    expect(locs.some((u) => u.startsWith(`${CANONICAL_ORIGIN}/collection/`))).toBe(true);
    expect(locs).toContain(`${CANONICAL_ORIGIN}/journal`);
    expect(locs).toContain(`${CANONICAL_ORIGIN}${JOURNAL_ENTRY}`);
    expect(locs).toContain(`${CANONICAL_ORIGIN}${MOVEMENTS}`);
    expect(locs).toContain(`${CANONICAL_ORIGIN}${CALIBRE}`);
  });
});
