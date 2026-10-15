// Test unitari delle funzioni di frontend/js/utils.js, con il test runner integrato in Node.js.
// Una funzione "pura" (stesso input → stesso output) è la cosa più facile da testare.
import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { escapeHtml, formatDate, formatShortDate, postDate, readingTime, slugify } from "../../frontend/js/utils.js";

describe("formatDate", () => {
  test("scrive la data per esteso, in italiano", () => {
    assert.equal(formatDate("2026-09-17T07:00:00.000Z"), "17 settembre 2026");
  });

  test("usa l'ora italiana: le 23:30 UTC del 16 sono già il 17 a Roma", () => {
    assert.equal(formatDate("2026-09-16T23:30:00.000Z"), "17 settembre 2026");
  });
});

test("formatShortDate abbrevia il mese", () => {
  assert.equal(formatShortDate("2026-08-01T07:00:00.000Z"), "1 ago 2026");
});

test("postDate usa la data di pubblicazione, o quella di creazione per le bozze", () => {
  assert.equal(postDate({ publishedAt: "2026-09-17", createdAt: "2026-09-10" }), "2026-09-17");
  assert.equal(postDate({ publishedAt: null, createdAt: "2026-09-10" }), "2026-09-10");
});

describe("readingTime", () => {
  test("conta circa 200 parole al minuto", () => {
    assert.equal(readingTime("parola ".repeat(400)), 2);
  });

  test("non scende mai sotto 1 minuto, nemmeno con un testo vuoto", () => {
    assert.equal(readingTime(""), 1);
    assert.equal(readingTime("ciao"), 1);
  });
});

describe("slugify", () => {
  test("toglie accenti, maiuscole e punteggiatura", () => {
    assert.equal(slugify("Lean UX Discovery: dare un nome alla scoperta"), "lean-ux-discovery-dare-un-nome-alla-scoperta");
    assert.equal(slugify("Perché è già così?"), "perche-e-gia-cosi");
  });

  test("non lascia trattini all'inizio o alla fine", () => {
    assert.equal(slugify("  --Git & Bash!--  "), "git-bash");
  });
});

test("escapeHtml rende innocuo il codice HTML", () => {
  assert.equal(escapeHtml('<img src=x onerror="alert(1)">'), "&lt;img src=x onerror=&quot;alert(1)&quot;&gt;");
});
