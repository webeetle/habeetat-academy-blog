import { expect } from "@playwright/test";
import { Then, When } from "./fixtures.js";

const rowOf = (page, title) => page.locator("tbody tr", { hasText: title });

When("filtro per stato {string}", async ({ page }, label) => {
  await page.getByLabel("Stato").selectOption({ label });
});

When("clicco su {string} nella riga di {string}", async ({ page }, action, title) => {
  await rowOf(page, title).getByRole("button", { name: action, exact: true }).click();
});

Then("vedo {int} post nella tabella", async ({ page }, count) => {
  await expect(page.locator("tbody tr")).toHaveCount(count);
});

Then("ogni post della tabella ha lo stato {string}", async ({ page }, status) => {
  await expect(page.locator("tbody .status").first()).toHaveText(status);
  for (const badge of await page.locator("tbody .status").all()) {
    await expect(badge).toHaveText(status);
  }
});

Then("la riga di {string} ha lo stato {string}", async ({ page }, title, status) => {
  await expect(rowOf(page, title).locator(".status")).toHaveText(status);
});

Then("sono nella pagina di gestione dei post", async ({ page }) => {
  await expect(page).toHaveURL(/\/gestione$/);
  await expect(page.getByRole("heading", { name: "Gestione post" })).toBeVisible();
});
