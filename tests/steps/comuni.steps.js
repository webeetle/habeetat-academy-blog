// Passi usati da più funzionalità
import { expect } from "@playwright/test";
import { Given, Then, When, slugify } from "./fixtures.js";

Given("che sono nella home del blog", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".featured")).toBeVisible();
});

Given("che sono nella pagina di gestione dei post", async ({ page }) => {
  await page.goto("/gestione");
  await expect(page.locator("tbody tr").first()).toBeVisible();
});

// Prepara i dati direttamente con le API: è più veloce che passare dall'interfaccia
Given("che esiste un articolo pubblicato intitolato {string}", async ({ request, createdPosts }, title) => {
  const response = await request.post("/api/posts", {
    data: { title, excerpt: "Creato per un test.", content: "## Prova\n\nTesto di prova.", status: "published" },
  });
  expect(response.status()).toBe(201);
  createdPosts.push((await response.json()).slug);
});

When("apro l'indirizzo {string}", async ({ page }, url) => {
  await page.goto(url);
});

When("clicco su {string}", async ({ page }, name) => {
  await page.getByRole("button", { name, exact: true }).or(page.getByRole("link", { name, exact: true })).click();
});

When("clicco su {string} e confermo", async ({ page }, name) => {
  page.once("dialog", (dialog) => dialog.accept());
  await page.getByRole("button", { name, exact: true }).click();
});

Then("vedo il titolo {string}", async ({ page }, title) => {
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(title);
});

Then("vedo il messaggio {string}", async ({ page }, text) => {
  await expect(page.getByText(text, { exact: true })).toBeVisible();
});

Then("vedo il testo {string}", async ({ page }, text) => {
  await expect(page.getByText(text, { exact: true })).toBeVisible();
});

Then("l'articolo {string} è visibile nel blog", async ({ page }, title) => {
  await page.goto(`/articoli/${slugify(title)}`);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(title);
});

Then("l'articolo {string} non è visibile nel blog", async ({ page }, title) => {
  await page.goto(`/articoli/${slugify(title)}`);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Articolo non trovato");
});
