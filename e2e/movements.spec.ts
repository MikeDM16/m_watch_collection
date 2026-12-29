import { expect, test, type Page } from "@playwright/test";

import {
  CALIBRE,
  CALIBRE_PDF,
  CALIBRE_SHARED,
  MODEL_MECHANICAL,
  MODEL_QUARTZ,
  MOVEMENTS,
} from "./fixtures";

/**
 * The movements catalogue: calibres grouped by maker, a maker index that
 * follows the scroll, and the links both ways between a calibre and the
 * watches that carry it.
 */

/** The maker sections: the page's sections that hold calibre tiles. */
function makerSections(page: Page) {
  return page.locator("main section[id]").filter({ has: page.locator('a[href^="/movements/"]') });
}

/** The maker index on screen: the column from lg up, the chip rail below. */
function makerIndex(page: Page) {
  return page.getByRole("navigation", { name: "Movement makers" });
}

test.describe("the catalogue", () => {
  test("every maker section has a heading and at least one calibre", async ({ page }) => {
    await page.goto(MOVEMENTS);
    const sections = makerSections(page);
    // The loading skeleton can outlast the load event; count() does not wait.
    await expect(sections.first()).toBeVisible();
    const count = await sections.count();
    expect(count).toBeGreaterThan(10);

    for (let i = 0; i < count; i++) {
      const section = sections.nth(i);
      await expect(section.locator("h2")).toHaveCount(1);
      expect(await section.locator('a[href^="/movements/"]').count()).toBeGreaterThan(0);
    }
  });

  test("it lists every calibre in the search index, once, at a well-formed URL", async ({
    page,
    request,
  }) => {
    const index: Record<string, { kind?: string; href?: string }> = await (
      await request.get("/api/search-index")
    ).json();
    const calibres = Object.values(index)
      .filter((v) => v.kind === "movement")
      .map((v) => v.href);

    await page.goto(MOVEMENTS);
    await expect(makerSections(page).first()).toBeVisible();
    const hrefs = await makerSections(page)
      .locator('a[href^="/movements/"]')
      .evaluateAll((as) => as.map((a) => a.getAttribute("href")));

    expect(new Set(hrefs).size, "a calibre is listed twice").toBe(hrefs.length);
    expect(hrefs.sort()).toEqual(calibres.sort());
    for (const href of hrefs) expect(href).toMatch(/^\/movements\/[a-z0-9-]+$/);
  });

  test("every maker in the index points at a section on the page", async ({ page }) => {
    await page.goto(MOVEMENTS);
    const nav = makerIndex(page);
    await expect(nav).toHaveCount(1);

    const hrefs = await nav.locator("a").evaluateAll((as) => as.map((a) => a.getAttribute("href")));
    expect(hrefs.length).toBe(await makerSections(page).count());
    for (const href of hrefs) {
      expect(href).toMatch(/^#[a-z0-9-]+$/);
      await expect(page.locator(`section[id="${href!.slice(1)}"]`)).toHaveCount(1);
    }
  });

  test("jumping to a maker marks it as the current one", async ({ page }) => {
    await page.goto(MOVEMENTS);
    // ETA sits mid-page, so neither the top nor the bottom-of-page rule decides it.
    const eta = makerIndex(page).locator('a[href="#eta"]');
    await eta.click();
    await expect(eta).toHaveAttribute("aria-current", "location");
    await expect(makerIndex(page).locator('a[aria-current="location"]')).toHaveCount(1);
  });

  test("the header keeps every link on one line at 1024px", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop", "the link row only shows from lg up");
    await page.setViewportSize({ width: 1024, height: 800 });
    await page.goto(MOVEMENTS);

    const bar = page.locator('nav[aria-label="Primary"] > div');
    const fits = await bar.evaluate((el) => el.scrollWidth <= el.clientWidth);
    expect(fits, "the header row overflows").toBe(true);

    const link = page.locator('nav[aria-label="Primary"] ul a', { hasText: "All Brands" });
    const lineHeight = await link.evaluate((el) => parseFloat(getComputedStyle(el).lineHeight));
    expect((await link.boundingBox())!.height).toBeLessThan(lineHeight * 1.5);
  });
});

test.describe("a calibre page", () => {
  test("shows the movement's specification", async ({ page }) => {
    await page.goto(CALIBRE);
    const spec = page
      .locator("section")
      .filter({ has: page.getByRole("heading", { name: "Specification" }) });
    const labels = await spec.locator("dt").allTextContents();
    for (const label of ["Manufacturer", "Model", "Type", "Jewels"]) {
      expect(labels).toContain(label);
    }
  });

  test("lists the watches that carry it, and each of them links back", async ({
    page,
    request,
  }) => {
    await page.goto(CALIBRE_SHARED);
    const hrefs = await page
      .locator("#watches a")
      .evaluateAll((as) => as.map((a) => a.getAttribute("href")));
    expect(hrefs.length).toBeGreaterThan(5);

    for (const href of hrefs) {
      const res = await request.get(href!);
      expect(res.ok(), `${href} should serve`).toBe(true);
      expect(await res.text(), `${href} does not link back`).toContain(`href="${CALIBRE_SHARED}"`);
    }
  });

  test("opens its manuals from the resources repo, not a relative path", async ({ page }) => {
    await page.goto(CALIBRE_PDF);
    await expect(page.locator('a[href^="../"]')).toHaveCount(0);
    await expect(
      page.locator(
        'a[href="https://raw.githubusercontent.com/MikeDM16/MWatchCollectionResources/master/public/assets/Files/2448_AS%201130.pdf"]',
      ),
    ).toHaveCount(1);
  });

  test("an unknown calibre is a real 404", async ({ request }) => {
    const res = await request.get("/movements/no-such-calibre");
    expect(res.status()).toBe(404);
  });
});

test.describe("from a watch", () => {
  test("the movement heading and the Calibre value link to the calibre page", async ({ page }) => {
    await page.goto(MODEL_MECHANICAL);
    await expect(
      page.getByRole("heading", { name: /^Movement/ }).getByRole("link"),
    ).toHaveAttribute("href", CALIBRE);
    // The heading and the at-a-glance Calibre value.
    await expect(page.locator(`main a[href="${CALIBRE}"]`)).toHaveCount(2);
  });

  test("a watch with an inline movement links to no calibre page", async ({ page }) => {
    await page.goto(MODEL_QUARTZ);
    await expect(page.locator('main a[href^="/movements/"]')).toHaveCount(0);
  });
});
