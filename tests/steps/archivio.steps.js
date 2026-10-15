import { expect } from "@playwright/test";
import { Then, When } from "./fixtures.js";

const archiveTitles = (page) => page.locator(".archive-list .list-tile__title");

When("clicco sul filtro {string}", async ({ page }, name) => {
  await page.locator(".chip-list").getByRole("button", { name, exact: true }).click();
});

When("cerco {string}", async ({ page }, text) => {
  await page.getByPlaceholder("Cerca articolo...").fill(text);
});

When("ordino l'archivio per {string}", async ({ page }, label) => {
  await page.getByLabel("Ordina").selectOption({ label });
});

// "articolo/articoli": la stessa frase funziona al singolare e al plurale
Then("vedo {int} articolo/articoli nell'archivio", async ({ page }, count) => {
  await expect(archiveTitles(page)).toHaveCount(count);
});

Then("il primo articolo dell'archivio è {string}", async ({ page }, title) => {
  await expect(archiveTitles(page).first()).toHaveText(title);
});

Then("il filtro {string} è evidenziato", async ({ page }, name) => {
  const chip = page.locator(".chip-list").getByRole("button", { name, exact: true });
  await expect(chip).toHaveAttribute("aria-pressed", "true");
  await expect(chip).toHaveClass(/chip--active/);
});
