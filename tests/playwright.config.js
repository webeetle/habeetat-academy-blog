// Test end-to-end: Playwright apre un browser vero e segue gli scenari
// scritti in Gherkin nella cartella features/.
//
// Prima dei test vengono avviati, su porte dedicate:
// - il backend (modulo 05), con un database di prova ricreato da zero;
// - il frontend React (modulo 06), collegato a quel backend.
import { fileURLToPath } from "node:url";
import { defineConfig, devices } from "@playwright/test";
import { defineBddConfig } from "playwright-bdd";

const BACKEND_PORT = 3999;
const FRONTEND_PORT = 5999;
const testDatabase = fileURLToPath(new URL("../database/test.db", import.meta.url));
const testUploads = fileURLToPath(new URL("./.uploads", import.meta.url));

const testDir = defineBddConfig({
  features: "features/*.feature",
  steps: "steps/*.js",
  language: "it",
});

export default defineConfig({
  testDir,
  // Gli scenari condividono lo stesso database: li eseguiamo uno alla volta
  workers: 1,
  fullyParallel: false,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: `http://localhost:${FRONTEND_PORT}`,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } }],
  webServer: [
    {
      command: "npm run db:reset && npm start",
      cwd: "../backend",
      url: `http://localhost:${BACKEND_PORT}/api/tags`,
      env: { PORT: String(BACKEND_PORT), DB_PATH: testDatabase, UPLOADS_DIR: testUploads },
      reuseExistingServer: false,
    },
    {
      command: `npm run dev -- --port ${FRONTEND_PORT} --strictPort`,
      cwd: "../frontend-react",
      url: `http://localhost:${FRONTEND_PORT}`,
      env: { BACKEND_URL: `http://localhost:${BACKEND_PORT}` },
      reuseExistingServer: false,
    },
  ],
});
