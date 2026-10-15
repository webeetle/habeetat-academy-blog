import { expect } from "@playwright/test";
import { Given, Then, When, slugify } from "./fixtures.js";

Given("che sto scrivendo un nuovo articolo", async ({ page }) => {
  await page.goto("/gestione/nuovo");
  await expect(page.getByRole("status")).toHaveText("Nuovo articolo");
});

Given("che sto modificando l'articolo {string}", async ({ page }, title) => {
  await page.goto(`/gestione/${slugify(title)}`);
  await expect(page.getByLabel("Titolo", { exact: true })).toHaveValue(title);
});

When("scrivo il titolo {string}", async ({ page, createdPosts }, title) => {
  await page.getByLabel("Titolo", { exact: true }).fill(title);
  createdPosts.push(slugify(title)); // se lo scenario lo salva, alla fine verrà eliminato
});

When("scrivo l'estratto {string}", async ({ page }, excerpt) => {
  await page.getByLabel("Estratto").fill(excerpt);
});

When("scrivo il testo:", async ({ page }, text) => {
  await page.getByLabel("Testo dell'articolo, in Markdown").fill(text);
});

Then("vedo l'errore {string}", async ({ page }, message) => {
  await expect(page.getByRole("alert")).toHaveText(message);
});

Then("vedo lo stato {string}", async ({ page }, status) => {
  await expect(page.getByRole("status")).toHaveText(status);
});

Then("l'articolo {string} non esiste più", async ({ request }, title) => {
  const response = await request.get(`/api/posts/${slugify(title)}`);
  expect(response.status()).toBe(404);
});
