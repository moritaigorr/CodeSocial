import { expect, test } from "@playwright/test";

test("roadmap preserves all details across desktop and mobile", async ({
  page,
}) => {
  await page.goto("/trilha");
  await expect(page.locator(".roadmap-group-artwork img")).toHaveCount(3);
  for (const [width, height] of [
    [1440, 900],
    [1024, 768],
    [768, 800],
    [390, 844],
    [320, 640],
  ]) {
    await page.setViewportSize({ width, height });
    await expect(page.locator(".roadmap-group-artwork img")).toHaveCount(3);
    await expect(
      page.locator(".roadmap-group-artwork img").first(),
    ).toBeVisible();
    await page.evaluate(() => window.scrollTo(0, 0));
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
    await expect(page.locator(".module-stop")).toHaveCount(9);
    const illustrationsCentered = await page.evaluate(() =>
      Array.from(document.querySelectorAll(".roadmap-group")).every((group) => {
        const image = group.querySelector(".roadmap-group-artwork")!;
        const heading = group.querySelector("h3")!;
        const imageCenter =
          image.getBoundingClientRect().x +
          image.getBoundingClientRect().width / 2;
        const headingCenter =
          heading.getBoundingClientRect().x +
          heading.getBoundingClientRect().width / 2;
        return Math.abs(imageCenter - headingCenter) < 1;
      }),
    );
    expect(illustrationsCentered).toBe(true);

    const pageHeight = await page.evaluate(
      () => document.documentElement.scrollHeight,
    );
    if (width >= 768) expect(pageHeight).toBeLessThanOrEqual(height);
    else expect(pageHeight).toBeGreaterThan(height);

    const finalStage = page.locator(".module-stop").last();
    if (width < 768) await finalStage.scrollIntoViewIfNeeded();
    await expect(finalStage).toBeInViewport();
    await page.screenshot({
      path: `test-results/roadmap-${width}.png`,
      fullPage: true,
    });
  }
});
