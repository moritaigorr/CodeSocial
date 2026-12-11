import { expect, test } from "@playwright/test";

test("roadmap preserves all details across desktop and mobile", async ({
  page,
}) => {
  await page.goto("/trilha");
  for (const [width, height] of [
    [1440, 900],
    [1024, 768],
    [768, 800],
    [390, 844],
    [320, 640],
  ]) {
    await page.setViewportSize({ width, height });
    await page.evaluate(() => window.scrollTo(0, 0));
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
    await expect(page.locator(".module-stop")).toHaveCount(13);
    await expect(page.locator(".module-journey a")).toHaveCount(13);
    await expect(page.locator(".roadmap-module-content > span")).toHaveCount(
      13,
    );
    await expect(
      page.locator(".roadmap-module-content > span").first(),
    ).toBeVisible();

    const finalStage = page.locator(".module-stop").last();
    await finalStage.scrollIntoViewIfNeeded();
    await expect(finalStage).toBeInViewport();
    await page.screenshot({
      path: `test-results/roadmap-${width}.png`,
      fullPage: true,
    });
  }
});
