import { expect } from "@playwright/test";
import { Then, When } from "./fixtures.js";

When("apro l'articolo in evidenza", async ({ page }) => {
  await page.locator(".featured").click();
});

Then("vedo il riassunto {string} con {int} punti", async ({ page }, title, count) => {
  const summary = page.locator(".summary");
  await expect(summary.getByRole("heading")).toHaveText(title);
  await expect(summary.locator("li")).toHaveCount(count);
});

Then("vedo {int} articoli suggeriti", async ({ page }, count) => {
  const section = page.locator("section", { has: page.getByRole("heading", { name: "Articoli suggeriti" }) });
  await expect(section.locator(".card")).toHaveCount(count);
});
