import { expect, test } from "@playwright/test";

test("every published lesson includes complete guided learning content", async ({
  page,
}) => {
  await page.goto("/curso");
  await expect(page.locator(".curriculum-count")).toHaveText("38 aulas");

  const modules = page.locator(".module");
  for (let index = 0; index < (await modules.count()); index += 1) {
    const module = modules.nth(index);
    const heading = module.locator(".module-heading");
    if ((await heading.getAttribute("aria-expanded")) === "false") {
      await heading.click();
    }
    const lessons = module.locator(".lesson-link");
    const titles = await lessons.allTextContents();

    for (const rawTitle of titles) {
      const title = rawTitle.trim();
      await page.getByRole("button", { name: title, exact: true }).click();
      await expect(page.locator(".lesson-learning")).toBeVisible();
      await expect(page.locator(".lesson-practice")).toBeVisible();
      await expect(page.locator(".lesson-debugging")).toBeVisible();
      await expect(page.getByRole("button", { name: title })).toHaveAttribute(
        "aria-current",
        "step",
      );
    }
  }

  await expect(page.getByText("Planejado", { exact: true })).toHaveCount(0);
});
