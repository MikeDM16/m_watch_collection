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

  test("a brand's OG image is its pre-made card on GitHub raw", async ({ page }) => {
    await page.goto(BRAND);
    const og = await page.locator('meta[property="og:image"]').first().getAttribute("content");
    expect(og).toBe(`${CARDS_ORIGIN}/Brands/Omega.JPG`);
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

test.describe("structured data", () => {
  test("a model page's trail is a BreadcrumbList on the real host", async ({ page }) => {
    await page.goto(MODEL_MECHANICAL);
    const ld = JSON.parse(
      (await page.locator('script[type="application/ld+json"]').first().textContent())!,
    ) as {
      "@type": string;
      itemListElement: { position: number; name: string; item?: string }[];
    };
    expect(ld["@type"]).toBe("BreadcrumbList");
    const items = ld.itemListElement;
    expect(items.map((i) => i.position)).toEqual(items.map((_, i) => i + 1));
    // Home without a dangling "#", the brand absolute, the page itself bare.
    expect(items[0].item).toBe(`${CANONICAL_ORIGIN}/`);
    expect(items.at(-2)?.item).toBe(`${CANONICAL_ORIGIN}${BRAND}`);
    expect(items.at(-1)?.item).toBeUndefined();
  });

  test("pages name the site and its language for link previews", async ({ page }) => {
    for (const path of [HOME, MODEL_MECHANICAL, CALIBRE]) {
      await page.goto(path);
      await expect(page.locator('meta[property="og:site_name"]')).toHaveAttribute(
        "content",
        "M Watch Collection",
      );
      await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute("content", "en_GB");
    }
  });
});
