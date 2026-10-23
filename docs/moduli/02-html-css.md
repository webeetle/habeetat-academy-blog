# Modulo 02 — HTML & CSS

> **Proposta da validare con il docente.** I task sono ricavati dal Figma e dal programma dell'Academy: il docente li adatta alle proprie lezioni. La soluzione di riferimento è già pronta nella branch indicata qui sotto.

|                   |                                                    |
|-------------------|----------------------------------------------------|
| Docente           | Sergio Figliuolo                                   |
| Lezioni           | lun 9 nov (2 h), mer 11 nov (2 h), ven 13 nov (4 h) |
| Si parte da       | `checkpoint/01-git-bash`                           |
| La soluzione è in | `checkpoint/02-html-css`                           |
| Schermate         | [Home](../design/schermate/01-home.jpg), [Articolo](../design/schermate/02-articolo.jpg); bonus: [Gestione post](../design/schermate/04-gestione-post.jpg), [Editor](../design/schermate/03-nuovo-articolo.jpg) |

## Cosa trovi già nel progetto

- La struttura di `frontend/` con le 4 pagine vuote (soluzione del modulo 01).
- I design token in `frontend/css/tokens.css` e gli asset in `frontend/assets/`.
- L'[analisi del design](../design/README.md): cosa contiene ogni schermata, componenti, token.

## Obiettivo

Realizzare le pagine del blog in HTML e CSS, **fedeli al Figma**, con i contenuti scritti a mano.

## Task

### Base

- [ ] La cornice comune a tutte le pagine: sidebar, area del contenuto, footer. HTML semantico (`<aside>`, `<nav>`, `<main>`, `<article>`, `<footer>`) e layout con CSS Grid.
- [ ] `index.html` — Home: intestazione "Blog", In evidenza, Articoli recenti (3 card), Sfoglia topic (scorrimento orizzontale), Archivio (ricerca, ordinamento, filtri a pillola, 6 righe, bottone "Carica altri articoli").
- [ ] `articolo.html` — Articolo: copertina, tag, titolo, data, "L'articolo in un minuto", testo (titoli, paragrafi, immagini, citazione), Articoli suggeriti.
- [ ] Colori, font, spaziature e raggi presi solo dalle variabili di `css/tokens.css`.
- [ ] Classi con i nomi dei componenti del design system (`.button`, `.badge`, `.card`, `.tile`, `.list-tile`, `.panel`…): vedi la [tabella dei componenti](../design/README.md#componenti).
- [ ] Pagine collegate tra loro: le card portano all'articolo, "Indietro" alla home, "Gestisci articoli" a `gestione.html`, "Scrivi" a `editor.html`.

### Bonus

- [ ] `gestione.html`: tabella dei post con badge di stato, filtri e paginazione.
- [ ] `editor.html`: menu Categoria e Stato, area immagine, titolo, estratto, `textarea` per il testo.
- [ ] Stati hover e focus di bottoni e card (pagina "Design System" del Figma).
- [ ] Versione mobile: sotto i 900 px la sidebar diventa una barra in alto. Non è nel Figma: proponila tu.

## È fatto quando

- Home e Articolo, aperte a 1440 px di larghezza, assomigliano al Figma.
- Il codice passa il [validatore W3C](https://validator.w3.org/) senza errori.
- Non ci sono stili inline (`style="…"`) né colori scritti a mano nel CSS.
- Tutte le immagini hanno un `alt` sensato.

## Consiglio per chi viene dopo

Nel modulo JavaScript le card verranno generate dal codice. Se tutte le card dello stesso tipo hanno **lo stesso HTML** (stesse classi, stesso ordine), sarà facile trasformarle in un modello.

## Non serve ancora

Dati veri, ricerca e filtri funzionanti: per ora è tutto scritto a mano. Arrivano nel modulo JavaScript.
