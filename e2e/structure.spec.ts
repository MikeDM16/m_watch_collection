import { expect, test } from "@playwright/test";

import {
  BRAND,
  CALIBRE,
  COLLECTION,
  HOME,
  JOURNAL,
  JOURNAL_ENTRY,
  JOURNAL_EVENT,
  MODEL_MECHANICAL,
  MOVEMENTS,
} from "./fixtures";

/**
 * Page chrome, once each.
 *
 * The route groups nest — `(site)` owns the header, and each leaf group owns
 * its own footer — so a layout added at the wrong level renders the header or
 * the footer twice without breaking anything visibly enough to notice.
 */
const PAGES = [
  { name: "home", path: HOME },
  { name: "brand", path: BRAND },
  { name: "model", path: MODEL_MECHANICAL },
  { name: "journal", path: JOURNAL },
  { name: "journal entry", path: JOURNAL_ENTRY },
  { name: "journal event", path: JOURNAL_EVENT },
  { name: "movements", path: MOVEMENTS },
  { name: "calibre", path: CALIBRE },
  { name: "collection", path: COLLECTION },
];

for (const { name, path } of PAGES) {
  test.describe(name, () => {
    test("has exactly one header, one footer and one h1", async ({ page }) => {
      await page.goto(path);
      await expect(page.locator('nav[aria-label="Primary"]')).toHaveCount(1);
      await expect(page.locator("footer")).toHaveCount(1);
      await expect(page.locator("h1")).toHaveCount(1);
    });

    test("the h1 is not empty", async ({ page }) => {
      await page.goto(path);
      await expect(page.locator("h1")).not.toHaveText("");
    });
  });
}

test("the skip link is hidden until focused, then reaches main", async ({ page }) => {
  await page.goto(HOME);
  const skip = page.getByRole("link", { name: "Skip to content" });

  await expect(skip).not.toBeInViewport();
  await skip.focus();
  await expect(skip).toBeInViewport();

  await expect(page.locator("#main")).toHaveCount(1);
});

test("the 404 page has its skip link too", async ({ page }) => {
  await page.goto("/collection/Nobrand");
  await expect(page.getByRole("link", { name: "Skip to content" })).toHaveCount(1);
});

test("the header marks the section you are in", async ({ page, isMobile }) => {
  test.skip(isMobile, "the header links show from lg up");
  await page.goto(BRAND);
  const nav = page.getByRole("navigation", { name: "Primary" });
  await expect(nav.getByRole("link", { name: "Collection", exact: true })).toHaveAttribute(
    "aria-current",
    "true",
  );
  await expect(nav.locator("[aria-current]")).toHaveCount(1);
});

test("the theme toggle says whether dark is on", async ({ page }) => {
  await page.goto(HOME);
  const toggle = page.getByRole("button", { name: "Dark theme" });
  // Unknown on the server; set once the page has hydrated.
  await expect(toggle).toHaveAttribute("aria-pressed", /^(true|false)$/);
  const before = await toggle.getAttribute("aria-pressed");
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-pressed", before === "true" ? "false" : "true");
});

test("the phone menu covers the whole viewport", async ({ page, isMobile }) => {
  test.skip(!isMobile, "the menu button only shows below lg");
  // A model page opens on the solid header, whose backdrop blur once made it
  // the containing block of the fixed sheet: 64px tall, links spilling below.
  await page.goto(MODEL_MECHANICAL);
  await page.getByRole("button", { name: "Open navigation" }).click();
  const box = await page.getByRole("dialog", { name: "Navigation" }).boundingBox();
  expect(box?.height).toBe(page.viewportSize()?.height);
});

test("the model page renders breadcrumbs back to its brand", async ({ page }) => {
  await page.goto(MODEL_MECHANICAL);
  const trail = page.getByRole("navigation", { name: "Breadcrumb" });
  await expect(trail.getByRole("link", { name: "Collection", exact: true })).toHaveAttribute(
    "href",
    "/collection",
  );
  await expect(trail.locator('a[href="/collection/Omega"]')).toBeVisible();
});

/**
 * Unknown collection URLs used to answer 200 with a "not found" panel, and a
 * real model under another brand's URL rendered as a duplicate page.
 */
test.describe("unknown collection URLs show the 404 page", () => {
  test("an unknown brand is a real 404", async ({ request }) => {
    expect((await request.get("/collection/Nobrand")).status()).toBe(404);
  });

  // The model route takes unknown params (the models with "/" in their legend
  // only render that way on Vercel), and loading.tsx streams before notFound()
  // runs: the 404 page goes out as a 200 with noindex.
  for (const path of [
    `${BRAND}/No%20Such%20Model`,
    // A real Omega legend under another brand.
    MODEL_MECHANICAL.replace("/collection/Omega/", "/collection/Tissot/"),
  ]) {
    test(path, async ({ page }) => {
      await page.goto(path);
      await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
      // Next adds a second, identical tag once the 404 page hydrates.
      await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute(
        "content",
        "noindex",
      );
    });
  }
});

/**
 * The old app's links were /WatchDetails?model=<year> <brand> <model>. The
 * not-found page resolves the brand, one or two words, and redirects to it.
 */
test.describe("legacy WatchDetails links", () => {
  for (const [model, brandPath] of [
    ["1934 Omega StayBrite", "/collection/Omega"],
    ["1990 Tag Heuer Formula 1", "/collection/Tag%20Heuer"],
  ]) {
    test(`"${model}" redirects to its brand`, async ({ page }) => {
      await page.goto(`/WatchDetails?model=${encodeURIComponent(model)}`);
      await page.waitForURL((url) => url.pathname === brandPath);
      await expect(page.locator("h1")).toHaveCount(1);
    });
  }

  test("an unknown brand stays on the 404 page", async ({ page }) => {
    await page.goto(`/WatchDetails?model=${encodeURIComponent("1990 Nobrand Thing")}`);
    await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
    expect(new URL(page.url()).pathname).toBe("/WatchDetails");
  });
});
