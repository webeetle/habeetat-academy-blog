# Piano di test del blog

## Obiettivo

Verificare che un lettore possa trovare e leggere gli articoli, e che un autore possa scriverli, pubblicarli, archiviarli ed eliminarli senza perdere dati.

## Cosa testiamo, e come

| Livello        | Cosa verifica                                   | Strumento                        | Dove                |
|----------------|-------------------------------------------------|----------------------------------|---------------------|
| Unitario       | le funzioni pure (date, slug, tempo di lettura) | `node:test`                      | `unit/`             |
| API            | le risposte del backend, codici di stato, validazione | `node:test` + `fetch`      | `api/`              |
| End-to-end     | i percorsi dell'utente nel browser              | Playwright + Gherkin             | `features/`, `steps/` |
| Manuale        | quello che è difficile automatizzare: aspetto, usabilità, testi | i casi qui sotto | questo documento |

Più si sale, più il test è realistico ma lento e fragile: per questo la maggior parte dei controlli sta in basso (unitari e API) e gli end-to-end coprono solo i percorsi più importanti.

## Priorità

Si testa prima ciò che, se si rompe, fa più danni.

| Priorità | Funzionalità                                   | Perché                                           |
|----------|------------------------------------------------|--------------------------------------------------|
| Alta     | salvare, pubblicare ed eliminare un articolo   | si possono perdere dati                          |
| Alta     | le bozze non compaiono nel sito pubblico       | si pubblicherebbero contenuti non pronti        |
| Media    | ricerca, filtri, ordinamento, paginazione      | se non funzionano, gli articoli non si trovano   |
| Media    | pagina articolo e articoli suggeriti           | è la pagina più visitata                         |
| Bassa    | aspetto fedele al Figma, schermi piccoli       | importante, ma non blocca l'uso                  |

## Gravità dei bug

| Gravità   | Significato                                                     | Esempio                                   |
|-----------|-----------------------------------------------------------------|-------------------------------------------|
| Bloccante | una funzione principale non si può usare, o si perdono dati     | "Salva" cancella il testo dell'articolo   |
| Alta      | una funzione non fa ciò che deve, ma c'è un modo per aggirarla  | il filtro per tag ignora la ricerca       |
| Media     | un problema fastidioso ma limitato                              | la paginazione mostra una pagina vuota    |
| Bassa     | estetica, testi, dettagli                                       | un bottone non è allineato al Figma       |

I bug si segnalano come issue su GitHub con il modello "Segnalazione di un bug".

## Casi di test manuali

Partono dai criteri "È fatto quando" delle schede dei moduli.

| ID   | Caso                                   | Passi                                                                 | Risultato atteso                                              | Priorità |
|------|----------------------------------------|-----------------------------------------------------------------------|---------------------------------------------------------------|----------|
| M-01 | Home fedele al Figma                   | Apri la home a 1440 px e confrontala con la schermata del Figma       | Stessi blocchi, colori, font e spaziature                     | Bassa    |
| M-02 | Navigazione da tastiera                | Usa solo il tasto Tab per raggiungere un articolo e aprirlo           | Ogni elemento attivo ha un contorno visibile e si apre con Invio | Media |
| M-03 | Link alla stessa ricerca               | Filtra per tag "CSS", copia l'URL, aprilo in un'altra scheda          | Si apre l'archivio già filtrato                               | Media    |
| M-04 | Carica altri articoli fino alla fine   | Clicca "Carica altri articoli" finché c'è                             | Compaiono 18 articoli e il bottone sparisce                   | Media    |
| M-05 | Immagine di copertina                  | Nell'editor carica una foto JPEG, salva, apri l'articolo              | La foto è la copertina nella pagina e nella card             | Alta     |
| M-06 | File troppo grande                     | Carica un'immagine di più di 5 MB                                     | Messaggio "Il file è troppo grande (massimo 5 MB)."           | Media    |
| M-07 | Uscire senza salvare                   | Modifica un titolo e chiudi la scheda                                 | Il browser chiede conferma                                    | Alta     |
| M-08 | Tag nuovo                              | Aggiungi il tag "Docker" a un articolo, salva, torna alla home        | "Docker" compare tra i filtri dell'archivio                   | Media    |
| M-09 | Markdown                               | Scrivi un titolo `##`, un elenco `-` e una citazione `>`, pubblica    | La pagina articolo li mostra formattati                       | Media    |
| M-10 | Schermo piccolo                        | Apri il blog a 390 px di larghezza                                    | Niente scorrimento orizzontale, tutto leggibile               | Bassa    |
| M-11 | Backend spento                         | Spegni il backend e ricarica la home React                            | Messaggio di errore, la pagina non resta bianca               | Media    |
| M-12 | Testo pericoloso                       | Scrivi come titolo `<script>alert(1)</script>` e salva                | Il titolo si vede come testo, nessun popup                    | Alta     |

## Test automatici

Gli scenari Gherkin in `features/` coprono i casi ad alta e media priorità:

- `archivio.feature`: paginazione, filtro per tag, ricerca, ordinamento;
- `articolo.feature`: lettura, riassunto, suggeriti, bozza non visibile;
- `gestione.feature`: tabella, filtro per stato, archiviazione;
- `editor.feature`: validazione, creazione e pubblicazione, eliminazione.

## Quando abbiamo finito

- Tutti i test automatici passano (`npm test`).
- Nessun bug bloccante o alto aperto.
- I casi manuali ad alta priorità sono stati eseguiti almeno una volta.
