import { expect, test } from "@playwright/test";

test("header opens and closes the FAQ dialog accessibly", async ({ page }) => {
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Dúvidas frequentes" });
  await trigger.click();
  const dialog = page.getByRole("dialog", { name: "Dúvidas frequentes" });
  await expect(dialog).toBeVisible();
  await expect(dialog.locator(".faq-question")).toHaveCount(7);
  const firstQuestion = dialog.locator(".faq-question").first();
  const answer = dialog.locator(".faq-answer").first();
  const transitionFinished = answer.evaluate(
    (element) =>
      new Promise<void>((resolve) =>
        element.addEventListener("transitionend", () => resolve(), {
          once: true,
        }),
      ),
  );
  await firstQuestion.click();
  await expect(firstQuestion).toHaveAttribute("aria-expanded", "true");
  await transitionFinished;
  await expect(answer).toHaveCSS("opacity", "1");
  const imageBounds = await dialog
    .locator(".faq-dialog-illustration")
    .boundingBox();
  const panelBounds = await dialog.locator(".faq-dialog-panel").boundingBox();
  expect(imageBounds!.x + imageBounds!.width).toBeLessThanOrEqual(
    panelBounds!.x,
  );
  for (const width of [1440, 1024, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    const image = await dialog
      .locator(".faq-dialog-illustration")
      .boundingBox();
    const panel = await dialog.locator(".faq-dialog-panel").boundingBox();
    expect(image && panel).toBeTruthy();
    if (width <= 767) {
      expect(image!.y + image!.height).toBeLessThanOrEqual(panel!.y);
    } else {
      expect(image!.x + image!.width).toBeLessThanOrEqual(panel!.x);
    }
  }
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await expect(trigger).toBeFocused();
});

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
