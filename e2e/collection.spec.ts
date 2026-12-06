import { expect, test, type APIRequestContext, type Page } from "@playwright/test";

import { BRAND, COLLECTION, HOME } from "./fixtures";

/**
 * /collection: every watch across brands, filtered from a column of dropdowns
 * (Brand, Series, Movement, Years from/to), Show available and a search box, each
 * offering only the options that exist; rendered a batch at a time.
 */

const BATCH = 48;

const tiles = (page: Page) => page.locator("main [data-legend]");

/** "N of T watches" or "T watches", as numbers. */
async function readCount(page: Page) {
  const text = (await page.getByText(/^\d+( of \d+)? watches$/).textContent()) ?? "";
  const [shown, total = shown] = (text.match(/\d+/g) ?? []).map(Number);
  return { shown, total };
}

/** The non-empty options of a dropdown: value and the count in its label. */
async function options(page: Page, id: string) {
  return page.locator(`#${id} option`).evaluateAll((els) =>
    els
      .map((o) => ({
        value: (o as HTMLOptionElement).value,
        count: Number(/\((\d+)\)$/.exec(o.textContent ?? "")?.[1] ?? -1),
      }))
      .filter((o) => o.value),
  );
}

/**
 * Below lg the dropdowns and Show available sit behind a "Filters" button. Opens it
 * where it shows, waiting out hydration: a click before it is lost.
 */
async function openFilters(page: Page) {
  const toggle = page.getByRole("button", { name: /^Filters/ });
  if (!(await toggle.isVisible())) return;
  await expect(async () => {
    if ((await toggle.getAttribute("aria-expanded")) !== "true") await toggle.click();
    await expect(toggle).toHaveAttribute("aria-expanded", "true", { timeout: 1000 });
  }).toPass();
}

/** The watches in the catalogue, from the search index. */
async function catalogue(request: APIRequestContext) {
  const index: Record<string, { kind?: string; brand: string }> = await (
    await request.get("/api/search-index")
  ).json();
  return Object.values(index).filter((v) => !v.kind);
}

/**
 * Scroll to the last tile until at least `count` are rendered, the way a
 * reader does. Clicking "Show more" races the automatic loading: scrolling to
 * the button already loads the next batch, which moves the button away.
 */
async function scrollUntil(page: Page, count: number) {
  for (let i = 0; i < 10 && (await tiles(page).count()) < count; i++) {
    await tiles(page).last().scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
  }
  expect(await tiles(page).count()).toBeGreaterThanOrEqual(count);
}

test("starts with one batch of tiles, and renders more as you scroll", async ({
  page,
  request,
}) => {
  await page.goto(COLLECTION);
  const total = (await catalogue(request)).length;
  await expect(page.getByText(`${total} watches`, { exact: true })).toBeVisible();
  await expect(tiles(page)).toHaveCount(BATCH);
  await scrollUntil(page, BATCH + 1);
});

test("a brand narrows the grid, offers its series, and the URL keeps it", async ({
  page,
  request,
}) => {
  const omega = (await catalogue(request)).filter((w) => w.brand === "Omega").length;
  await page.goto(COLLECTION);
  await expect(page.locator("#filter-series")).toHaveCount(0);

  await openFilters(page);
  await page.locator("#filter-brand").selectOption("Omega");
  await expect(page).toHaveURL(/brand=Omega/);
  expect((await readCount(page)).shown).toBe(omega);

  // Omega has series, so the Series dropdown appears, and only Omega's.
  await expect(page.locator("#filter-series")).toBeVisible();
  for (const o of await options(page, "filter-series")) expect(o.count).toBeGreaterThan(0);

  await page.reload();
  await expect(page.locator("#filter-brand")).toHaveValue("Omega");
  expect((await readCount(page)).shown).toBe(omega);
});

test("each dropdown offers only what exists under the other filters", async ({ page }) => {
  await page.goto(`${COLLECTION}?type=automatic`);
  // The prerender is unfiltered; wait for the URL's filter to apply.
  await expect(page.getByText(/^\d+ of \d+ watches$/)).toBeVisible();
  const { shown } = await readCount(page);

  // Every brand listed has automatics, and together they are all of them.
  const brands = await options(page, "filter-brand");
  for (const o of brands) expect(o.count).toBeGreaterThan(0);
  expect(brands.reduce((n, o) => n + o.count, 0)).toBe(shown);

  // The movement counts ignore the movement filter itself.
  const kinds = await options(page, "filter-type");
  expect(kinds.map((o) => o.value)).toEqual(["manual", "automatic", "quartz"]);
  expect(kinds.find((o) => o.value === "automatic")!.count).toBe(shown);
});

test("a From–To range filters by decade, and To never offers a decade before From", async ({
  page,
}) => {
  await page.goto(COLLECTION);
  await openFilters(page);
  await page.locator("#filter-from").selectOption("1940s");
  await page.locator("#filter-to").selectOption("1960s");
  await expect(page).toHaveURL(/from=1940s&to=1960s/);

  for (const year of await tiles(page).locator(".num").allTextContents()) {
    expect(Number(year)).toBeGreaterThanOrEqual(1940);
    expect(Number(year)).toBeLessThan(1970);
  }
  for (const o of await options(page, "filter-to")) expect(o.value >= "1940s").toBe(true);
  await expect(page.getByRole("button", { name: "Remove filter: 1940s–1960s" })).toBeVisible();
});

test("search within matches the way search does", async ({ page }) => {
  await page.goto(COLLECTION);
  await page.getByLabel("Search within").fill("as 1130");
  const { shown } = await readCount(page);
  expect(shown).toBeGreaterThan(2);
  await expect(tiles(page)).toHaveCount(shown);
  for (const line of await tiles(page).locator(".truncate").allTextContents()) {
    expect(line).toMatch(/1130/);
  }
});

test("Show available removes every sold watch, and counts what is left", async ({ page }) => {
  await page.goto(COLLECTION);
  const sold = tiles(page).filter({ has: page.getByText("Sold", { exact: true }) });
  expect(await sold.count()).toBeGreaterThan(0);

  await openFilters(page);
  const available = page.getByLabel(/^Show available/);
  const label = Number(/\((\d+)\)/.exec((await available.locator("..").textContent()) ?? "")?.[1]);
  await available.check();
  await expect(sold).toHaveCount(0);
  const { shown, total } = await readCount(page);
  expect(shown).toBeLessThan(total);
  expect(shown).toBe(label);
});

test("an active filter's chip removes it, and Clear removes them all", async ({ page }) => {
  await page.goto(`${COLLECTION}?brand=Omega&type=quartz`);
  await page.getByRole("button", { name: "Remove filter: Omega" }).click();
  await expect(page).not.toHaveURL(/brand=/);
  await expect(page.locator("#filter-brand")).toHaveValue("");

  await page.getByRole("button", { name: "Clear", exact: true }).click();
  await expect(page).not.toHaveURL(/type=/);
  await expect(tiles(page)).toHaveCount(BATCH);
});

test("a query that matches nothing offers to clear", async ({ page }) => {
  await page.goto(`${COLLECTION}?q=zzzz`);
  await expect(page.getByText("Nothing matches these filters")).toBeVisible();
  await page.getByRole("button", { name: "Clear filters" }).click();
  await expect(tiles(page)).toHaveCount(BATCH);
});

test("Back from a watch returns to it, with the filters intact", async ({ page }) => {
  await page.goto(`${COLLECTION}?type=quartz`);
  await scrollUntil(page, BATCH + 11);

  // Deep in the list, past the first batch.
  const tile = tiles(page).nth(BATCH + 10);
  const legend = (await tile.getAttribute("data-legend"))!;
  await tile.scrollIntoViewIfNeeded();
  await tile.locator("a").click();
  await page.waitForURL((url) => url.pathname.startsWith("/collection/"));

  await page.goBack();
  await expect(page).toHaveURL(/type=quartz/);
  await expect(page.locator(`main [data-legend="${legend}"]`)).toBeInViewport();
});

test("the header's Collection link and the home hero lead here", async ({ page }) => {
  await page.goto(HOME);
  await expect(
    page.locator('nav[aria-label="Primary"] a', { hasText: /^Collection$/ }).first(),
  ).toHaveAttribute("href", COLLECTION);
  // Exact: the footer's "All Watches" points here too.
  await expect(page.getByRole("link", { name: "All watches", exact: true })).toHaveAttribute(
    "href",
    COLLECTION,
  );
});

test("on a phone the dropdowns fold behind Filters, which counts them", async ({ page }) => {
  await page.goto(`${COLLECTION}?brand=Omega&type=quartz&q=seamaster`);
  const toggle = page.getByRole("button", { name: /^Filters/ });
  if (!(await toggle.isVisible())) {
    // From lg up the column is always open and there is no button.
    await expect(page.locator("#filter-brand")).toBeVisible();
    return;
  }
  // The search box stays out, so it is not counted.
  await expect(toggle).toHaveText("Filters (2)");
  await expect(page.locator("#filter-brand")).toBeHidden();
  await expect(page.getByLabel("Search within")).toBeVisible();
  await openFilters(page);
  await expect(page.locator("#filter-brand")).toBeVisible();
});

test("search's See all opens the same watches here", async ({ page }) => {
  await page.goto(HOME);
  await page.getByRole("button", { name: "Search the collection" }).click();
  await page.getByRole("combobox").fill("tissot");

  const seeAll = page.getByRole("link", { name: /^See all \d+ watches in the collection/ });
  await expect(seeAll).toBeVisible();
  const n = Number(((await seeAll.textContent()) ?? "").match(/\d+/)![0]);
  await seeAll.click();

  await page.waitForURL(/\/collection\?q=tissot/);
  expect((await readCount(page)).shown).toBe(n);
});

test("the brand page's filter bar is solid, not blurred", async ({ page }) => {
  await page.goto(BRAND);
  const bar = page.locator("main .sticky").first();
  const style = await bar.evaluate((el) => {
    const s = getComputedStyle(el);
    return { blur: s.backdropFilter, background: s.backgroundColor };
  });
  expect(style.blur === "none" || style.blur === "").toBe(true);
  expect(style.background).not.toMatch(/rgba\(.*,\s*0(\.\d+)?\)$/);
});
