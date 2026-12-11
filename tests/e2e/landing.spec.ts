import { expect, test } from "@playwright/test";

test("landing page opens the standalone roadmap", async ({ page }) => {
  await page.goto("/");

  await expect(
    page.getByRole("heading", { level: 1, name: /Aprenda Python/ }),
  ).toBeVisible();
  await expect(page.locator(".learning-illustration img")).toBeVisible();

  await expect(page.getByRole("heading", { name: /Trilha do/ })).toHaveCount(0);
  await page.getByRole("link", { name: /Ver trilha completa/ }).click();
  await expect(page).toHaveURL(/\/trilha$/);
  await expect(page.getByRole("link", { name: "Trilha" })).toHaveAttribute(
    "aria-current",
    "page",
  );
  await expect(
    page.getByRole("heading", { level: 1, name: /Trilha do/ }),
  ).toBeVisible();
  await expect(page.locator(".roadmap-group")).toHaveCount(3);
  await expect(
    page.getByRole("heading", { level: 3, name: "Fundamentos", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { level: 3, name: "Intermediário", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { level: 3, name: "Avançado", exact: true }),
  ).toBeVisible();
  await expect(page.locator(".module-stop")).toHaveCount(9);
  await expect(page.locator(".module-level")).toHaveCount(0);
  await expect(page.locator(".roadmap-note")).toBeVisible();
  const noticeSize = Number.parseFloat(
    await page
      .locator(".roadmap-note")
      .evaluate((element) => getComputedStyle(element).fontSize),
  );
  expect(noticeSize).toBeGreaterThanOrEqual(14);
});

test("roadmap stays usable from desktop through narrow mobile", async ({
  page,
}) => {
  await page.goto("/trilha");
  for (const width of [1440, 1024, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    expect(
      await page.locator("body").evaluate((node) => node.scrollWidth),
    ).toBe(width);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.locator(".module-stop")).toHaveCount(9);
  }
});
