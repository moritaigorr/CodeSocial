import { expect, test } from "@playwright/test";

test("13 modules have their own page and open the selected lesson", async ({
  page,
}) => {
  await page.goto("/trilha");
  const moduleLinks = page.locator(".roadmap-module-link");
  await expect(moduleLinks).toHaveCount(13);
  const paths = await moduleLinks.evaluateAll((links) =>
    links.map((link) => (link as HTMLAnchorElement).href),
  );
  const titles = new Set<string>();

  for (const path of paths) {
    await page.goto(path);
    await expect(page.locator(".module-detail h1")).toBeVisible();
    await expect(page.locator(".module-lessons li").first()).toBeVisible();
    titles.add(await page.locator(".module-detail h1").innerText());
  }
  expect(titles.size).toBe(13);

  await page.goto(paths[0]);
  const lessonTitle = await page
    .locator(".module-lesson-copy strong")
    .first()
    .innerText();
  await page.locator(".module-lessons li > a").first().click();
  await expect(page).toHaveURL(/\/curso\?modulo=fundamentos&aula=0/);
  await expect(page.locator("#lesson-title")).toHaveText(lessonTitle);
});

test("module detail stays readable at every target viewport", async ({
  page,
}) => {
  await page.goto("/modulos/desempenho-e-concorrencia");
  for (const [width, height] of [
    [1440, 900],
    [1024, 768],
    [768, 800],
    [390, 844],
    [320, 640],
  ]) {
    await page.setViewportSize({ width, height });
    await expect(page.locator(".module-detail h1")).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
    await page.screenshot({
      path: `test-results/module-${width}.png`,
      fullPage: true,
    });
  }
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Pyra, início" })).toBeFocused();
});
