import { expect, test } from "@playwright/test";

test("course lesson teaches concepts, practice, and available progression", async ({
  page,
}) => {
  await page.goto("/curso");

  await expect(
    page.getByRole("group", { name: "Exemplo de comandos do terminal" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Objetivo da aula" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Entenda o conceito" }),
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: "Pratique" })).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Trilha até o avançado" }),
  ).toBeVisible();
  await expect(page.locator(".roadmap-status")).toHaveCount(9);
  await expect(page.getByText("Disponível", { exact: true })).toHaveCount(9);
  await expect(page.getByText("Planejado", { exact: true })).toHaveCount(0);
  await expect(
    page.getByRole("button", { name: "APIs e bancos de dados" }),
  ).toBeVisible();
  await expect(page.locator(".progress-section")).toContainText(
    /0\s*de 38 aulas/,
  );
  await page.getByRole("button", { name: "Como executar" }).click();
  await expect(page.getByRole("status")).toContainText("não executa Python");
  await page.getByRole("button", { name: "Concluir aula" }).click();
  await expect(
    page.getByRole("heading", { name: "Seu primeiro programa" }),
  ).toBeVisible();
  await expect(page.locator(".progress-section")).toContainText(
    /1\s*de 38 aulas/,
  );
});

test("course fits target widths and supports keyboard disclosure", async ({
  page,
}) => {
  for (const width of [1440, 1024, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/curso");
    const fits = await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    );
    expect(fits, `page should fit at ${width}px`).toBe(true);
    const controlsFit = await page.evaluate(() => {
      const editor = document.querySelector(".editor")!.getBoundingClientRect();
      const run = document
        .querySelector(".run-button")!
        .getBoundingClientRect();
      return run.right <= editor.right + 1;
    });
    expect(controlsFit, `editor controls should fit at ${width}px`).toBe(true);
    await page.screenshot({
      path: `test-results/course-${width}.png`,
      fullPage: true,
    });
  }

  const details = page.locator(".lesson-practice details").first();
  await details.locator("summary").focus();
  await page.keyboard.press("Enter");
  await expect(details).toHaveAttribute("open", "");
});

test("keyboard order starts with the visually first curriculum controls", async ({
  page,
}) => {
  await page.goto("/curso");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await expect(page.locator(".module-heading").first()).toBeFocused();
});
