import { expect, test, type Page } from "@playwright/test";

import { BRAND, HOME, MODEL_MECHANICAL } from "./fixtures";

/**
 * Finding a watch: search the way a collector types it, the /movements
 * filter, "same base" calibres and the Sold marker. Plus the search dialog's
 * focus handling and two weight checks (hero srcset, GSAP only on desktop).
 */

async function search(page: Page, query: string) {
  await page.goto(HOME);
  await page.getByRole("button", { name: "Search the collection" }).click();
  await page.getByRole("combobox").fill(query);
}

test.describe("search matching", () => {
  test('"as 1130" leads with the A. Schild 1130 calibre', async ({ page }) => {
    await search(page, "as 1130");
    await expect(page.getByRole("option").first().locator("a")).toHaveAttribute(
      "href",
      "/movements/as-1130",
    );
  });

  for (const [query, expected] of [
    ["cortebert", /Cortébert/],
    ["hermes", /Hermès/],
    ["caliber 5", /Calibre 5/],
    ["omega 565", /565/],
  ] as const) {
    test(`"${query}" finds ${expected}`, async ({ page }) => {
      await search(page, query);
      // Past the brand rows, which lead: "hermes" opens with the brand's page.
      await expect(page.locator('[role="option"]:not([data-kind="brand"])').first()).toContainText(
        expected,
      );
    });
  }

  test('"1970" lists watches from that year first', async ({ page }) => {
    await search(page, "1970");
    await expect(page.getByRole("option").first()).toContainText("1970");
  });

  test("a brand's name leads with the brand's page", async ({ page }) => {
    await search(page, "omega");
    const first = page.getByRole("option").first();
    await expect(first.locator("a")).toHaveAttribute("href", BRAND);
    await expect(first).toContainText("Brand");
  });
});

test.describe("from one watch to the next", () => {
  test("the model page links the brand's older and newer watches", async ({ page }) => {
    await page.goto(MODEL_MECHANICAL);
    const pager = page.getByRole("navigation", { name: /^Older and newer Omega/ });
    await expect(pager.locator('a[href^="/collection/Omega/"]').first()).toBeVisible();
    await expect(page.getByRole("heading", { name: "More from Omega" })).toBeVisible();
  });

  test("← and → follow those links", async ({ page }) => {
    await page.goto(MODEL_MECHANICAL);
    const pager = page.getByRole("navigation", { name: /^Older and newer/ });
    const older = pager.getByRole("link", { name: /^← Older/ });
    const [key, link] = (await older.count())
      ? (["ArrowLeft", older] as const)
      : (["ArrowRight", pager.getByRole("link", { name: /Newer →/ })] as const);
    const target = (await link.getAttribute("href"))!;

    // The listener arrives with hydration; a key pressed before it is lost, so
    // press again until it lands. Every press goes to the same page.
    const start = new URL(page.url()).pathname;
    await expect(async () => {
      if (new URL(page.url()).pathname === start) await page.keyboard.press(key);
      expect(new URL(page.url()).pathname).toBe(target);
    }).toPass();
  });

  test("an arrow key typed into a field stays there", async ({ page }) => {
    await page.goto(MODEL_MECHANICAL);
    await page.getByRole("button", { name: "Search the collection" }).click();
    await page.getByRole("combobox").fill("omega");
    await page.keyboard.press("ArrowLeft");
    // A navigation would start at once; give it the time it would take.
    await page.waitForTimeout(1000);
    expect(new URL(page.url()).pathname).toBe(MODEL_MECHANICAL);
  });
});

test.describe("search dialog focus", () => {
  test("Tab stays inside, and Escape returns focus to the search button", async ({ page }) => {
    await search(page, "omega");
    for (let i = 0; i < 4; i++) {
      await page.keyboard.press("Tab");
      const inside = await page.evaluate(
        () => !!document.activeElement?.closest('[role="dialog"]'),
      );
      expect(inside, `Tab ${i + 1} left the dialog`).toBe(true);
    }
    await page.keyboard.press("Escape");
    await expect(page.getByRole("button", { name: "Search the collection" })).toBeFocused();
  });
});

test.describe("the movements filter", () => {
  const tiles = (page: Page) => page.locator('main section[id] a[href^="/movements/"]');

  test("the type chips and the text box narrow the calibres, and the URL keeps them", async ({
    page,
  }) => {
    await page.goto("/movements");
    // The loading skeleton can outlast the load event; count() does not wait.
    await expect(tiles(page).first()).toBeVisible();
    const all = await tiles(page).count();

    await page.getByRole("button", { name: "Automatic", exact: true }).click();
    await expect(page.getByRole("button", { name: "Automatic", exact: true })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    const automatic = await tiles(page).count();
    expect(automatic).toBeGreaterThan(0);
    expect(automatic).toBeLessThan(all);
    for (const meta of await tiles(page).locator("div.num").allTextContents()) {
      expect(meta).toContain("Automatic");
    }

    await page.getByRole("button", { name: "All", exact: true }).click();
    await page.getByLabel("Filter calibres").fill("1130");
    await expect(tiles(page)).toHaveCount(2);
    expect(page.url()).toContain("q=1130");

    // Kept on reload, as on the brand page.
    await page.reload();
    await expect(tiles(page)).toHaveCount(2);
  });

  test("a query that matches nothing offers to clear", async ({ page }) => {
    await page.goto("/movements?q=zzzz");
    await expect(page.getByText("No calibre matches")).toBeVisible();
    await page.getByRole("button", { name: "Clear filters" }).click();
    expect(await tiles(page).count()).toBeGreaterThan(100);
  });

  test("a watch's brand finds the calibres it uses", async ({ page }) => {
    await page.goto("/movements?q=tissot");
    await expect(tiles(page).first()).toBeVisible();
    expect(await tiles(page).count()).toBeGreaterThan(5);
  });
});

test("a calibre page links its same-base calibres", async ({ page }) => {
  await page.goto("/movements/eta-2824");
  await expect(page.getByText("Same base calibre")).toBeVisible();
  await expect(page.locator('main a[href="/movements/tag-heuer-caliber-5"]')).toHaveCount(1);
});

test.describe("the Sold marker", () => {
  test("Hide sold removes the sold tiles, and Back keeps it", async ({ page }) => {
    await page.goto(BRAND);
    const grid = page.locator('main a[href^="/collection/Omega/"]');
    const before = await grid.count();
    // The "Sold" line of its own, under year and movement.
    const soldTiles = grid.filter({ has: page.getByText("Sold", { exact: true }) });
    expect(await soldTiles.count()).toBeGreaterThan(0);

    const chip = page.getByRole("button", { name: /^Hide sold/ });
    await chip.click();
    await expect(chip).toHaveAttribute("aria-pressed", "true");
    await expect(soldTiles).toHaveCount(0);
    const after = await grid.count();
    expect(after).toBeLessThan(before);

    await grid.first().click();
    await page.waitForURL(/\/collection\/Omega\/.+/);
    await page.goBack();
    await expect(page.getByRole("button", { name: /^Hide sold/ })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await expect(grid).toHaveCount(after);
  });
});

test.describe("page weight", () => {
  test("the hero offers size variants", async ({ page }) => {
    await page.goto(HOME);
    const hero = page.locator('img[fetchpriority="high"]').first();
    await expect(hero).toHaveAttribute("srcset", /_1200x1200\.jpg 1200w/);
    await expect(hero).toHaveAttribute("sizes", "100vw");
  });

  test("a model page loads GSAP only on a wide screen", async ({ page, isMobile }) => {
    const scripts: Promise<string>[] = [];
    page.on("response", (res) => {
      if (res.url().endsWith(".js")) scripts.push(res.text().catch(() => ""));
    });
    await page.goto(MODEL_MECHANICAL);
    await page.waitForLoadState("networkidle");
    // "scrollerProxy" is in the GSAP library itself; "ScrollTrigger" would also
    // match the viewer's own chunk, which only names the import.
    const hasGsap = (await Promise.all(scripts)).some((body) => body.includes("scrollerProxy"));
    expect(hasGsap).toBe(!isMobile);
  });
});
