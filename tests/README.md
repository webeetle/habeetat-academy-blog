# Test del blog

Tre livelli di test, tutti in questa cartella. Il piano completo, con priorità e casi manuali, è in [PIANO-DI-TEST.md](PIANO-DI-TEST.md).

| Cartella    | Cosa testa                                  | Comando             |
|-------------|---------------------------------------------|---------------------|
| `unit/`     | le funzioni di `frontend/js/utils.js`       | `npm run test:unit` |
| `api/`      | le API del backend                          | `npm run test:api`  |
| `features/` | il blog nel browser, scenari in Gherkin     | `npm run test:e2e`  |

## Preparazione (una volta sola)

```bash
npm install --prefix backend
npm install --prefix frontend-react
cd tests
npm install
npx playwright install chromium
```

## Eseguire i test

```bash
cd tests
npm test              # tutti
npm run test:e2e      # solo gli scenari Gherkin
npm run report        # apre il report di Playwright dell'ultima esecuzione
```

Basta che MySQL sia acceso, con utente e password in `backend/.env` (vedi [backend/README.md](../backend/README.md)). Il resto parte da solo: i test end-to-end accendono il backend (porta 3999) e il frontend React (porta 5999) e li spengono alla fine. I test usano un database di prova, `blog_test`, ricreato da zero a ogni esecuzione: il database `blog` non viene toccato.

## Come funzionano gli scenari Gherkin

Uno scenario descrive un comportamento con frasi in italiano:

```gherkin
# language: it
Funzionalità: Archivio del blog

  Scenario: Filtrare gli articoli per tag
    Dato che sono nella home del blog
    Quando clicco sul filtro "CSS"
    Allora vedo 1 articolo nell'archivio
```

Ogni frase corrisponde a un **passo** in `steps/`, che dice a Playwright cosa fare nel browser:

```js
When("clicco sul filtro {string}", async ({ page }, name) => {
  await page.locator(".chip-list").getByRole("button", { name, exact: true }).click();
});
```

`{string}` è il testo tra virgolette, `{int}` un numero. [playwright-bdd](https://vitalets.github.io/playwright-bdd/) trasforma i file `.feature` in test di Playwright (nella cartella `.features-gen/`, che non va su Git).

Ogni scenario lascia il database come l'ha trovato: gli articoli creati durante il test vengono eliminati alla fine (vedi la fixture `createdPosts` in `steps/fixtures.js`).

## Test automatici su GitHub

Il file `.github/workflows/test.yml` esegue tutti i test a ogni push: il risultato si vede nella scheda *Actions* del repository.
