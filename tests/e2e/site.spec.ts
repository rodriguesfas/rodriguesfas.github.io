import { expect, test } from "@playwright/test";

const CORE_ROUTES = [
  "/",
  "/research",
  "/publications",
  "/engineering",
  "/engineering/octor-sereia",
  "/open-source",
  "/ventures",
  "/lab",
  "/knowledge",
  "/disciplinas",
  "/disciplinas/mobile",
  "/disciplinas/cv-docente",
  "/timeline",
  "/cv",
  "/now",
  "/about",
  "/talks",
  "/contact",
  "/en/",
  "/en/publications",
  "/en/research",
  "/en/open-source",
];

test.describe("Core Navigation, Console Health & Responsiveness", () => {
  for (const route of CORE_ROUTES) {
    test(`loads ${route} cleanly without console errors or horizontal overflow`, async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (err) => errors.push(err.message));
      page.on("console", (msg) => {
        if (msg.type() === "error") errors.push(msg.text());
      });

      const res = await page.goto(route, { waitUntil: "networkidle" });
      expect(res?.status()).toBe(200);
      await expect(page.locator("h1").first()).toBeVisible();

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth
      );
      expect(overflow).toBe(false);
      expect(errors).toEqual([]);
    });
  }
});

test.describe("Interactive Features", () => {
  test("theme toggle switches between light and dark and persists", async ({ page }) => {
    await page.goto("/");
    const before = await page.locator("html").getAttribute("data-theme");
    await page.locator("[data-theme-toggle]").click();
    const after = await page.locator("html").getAttribute("data-theme");
    expect(after).not.toBe(before);

    await page.reload();
    const persisted = await page.locator("html").getAttribute("data-theme");
    expect(persisted).toBe(after);
  });

  test("command palette opens with Ctrl+K, filters results, and closes with Escape", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Control+k");
    await expect(page.locator("#cmd-palette")).toBeVisible();
    await page.fill("#cmd-input", "DeepNLPF");
    await page.waitForTimeout(350);
    const items = page.locator("#cmd-results .cmd-item");
    expect(await items.count()).toBeGreaterThan(0);
    await page.keyboard.press("Escape");
    await expect(page.locator("#cmd-palette")).toBeHidden();
  });

  test("publications filter, search, abstract and BibTeX expand cleanly", async ({ page }) => {
    await page.goto("/publications");
    const initialCount = await page.locator("[data-pub-item]:visible").count();
    expect(initialCount).toBeGreaterThanOrEqual(7);

    await page.fill("[data-pub-search]", "DeepNLPF");
    const filteredCount = await page.locator("[data-pub-item]:visible").count();
    expect(filteredCount).toBeGreaterThanOrEqual(2);
    expect(filteredCount).toBeLessThan(initialCount);

    const firstBibBtn = page.locator("[data-pub-item]:visible button", { hasText: "BibTeX" }).first();
    await firstBibBtn.click();
    await expect(page.locator(".bib-pre:visible").first()).toContainText("@");
  });

  test("i18n switcher navigates between PT-BR and EN", async ({ page }) => {
    await page.goto("/");
    await page.locator(".lang-btn").click();
    await expect(page).toHaveURL(/\/en\/?$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.locator("main h1").first()).toContainText("Researcher");
  });

  test("pesquisa restricted gate blocks unauthorized access and emits noindex", async ({ page }) => {
    await page.goto("/pesquisa");
    await expect(page.locator("#pesquisa-gate")).toBeVisible();
    await expect(page.locator("#pesquisa-protected-content")).toBeHidden();
    const robots = await page.locator('meta[name="robots"]').getAttribute("content");
    expect(robots).toContain("noindex");
  });

  test("mobile viewport (390px) has accessible drawer and zero horizontal overflow", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth
    );
    expect(overflow).toBe(false);

    await page.locator("[data-mobile-toggle]").click();
    await expect(page.locator("#mobile-nav-drawer")).toBeVisible();
  });

  test("open-source page filters categories cleanly", async ({ page }) => {
    await page.goto("/open-source");
    const allCount = await page.locator("[data-os-card]:visible").count();
    expect(allCount).toBeGreaterThanOrEqual(20);

    await page.locator('[data-os-filters] [data-cat="research"]').click();
    const researchCount = await page.locator("[data-os-card]:visible").count();
    expect(researchCount).toBeGreaterThanOrEqual(4);
    expect(researchCount).toBeLessThan(allCount);
  });
});
