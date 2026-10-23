# Modulo 04 — JavaScript

> **Proposta da validare con il docente.** I task sono ricavati dal Figma e dal programma dell'Academy: il docente li adatta alle proprie lezioni. La soluzione di riferimento è già pronta nella branch indicata qui sotto.

|                   |                                                          |
|-------------------|----------------------------------------------------------|
| Docente           | Gaetano Romano                                           |
| Lezioni           | lun 30 nov, mer 2 dic, ven 4 dic, mer 9 dic, ven 11 dic  |
| Si parte da       | `checkpoint/03-database`                                 |
| La soluzione è in | `checkpoint/04-javascript`                               |

## Cosa trovi già nel progetto

- Le pagine statiche (modulo 02) e il database (modulo 03).
- Starter: `frontend/js/data.js` con gli stessi 24 articoli di `database/seed.sql`, nella forma descritta in [architettura](../architettura.md#forma-dei-dati).

## Obiettivo

Rendere il blog dinamico: le pagine si costruiscono **a partire dai dati**, e ricerca, filtri e navigazione funzionano.

## Task

### Base

- [ ] `js/api.js`: le funzioni di lettura descritte in [architettura](../architettura.md#funzioni-di-frontendjsapijs) (`getPosts`, `getFeaturedPost`, `getPost`, `getSuggestedPosts`, `getCategories`, `getTags`). Sono `async` e lavorano sui dati di `data.js` con `filter`, `sort` e `slice`.
- [ ] `js/utils.js`: `formatDate` ("17 settembre 2026", con `Intl.DateTimeFormat`), `readingTime` ("7 min", circa 200 parole al minuto), `slugify`.
- [ ] Home: In evidenza, Articoli recenti, Sfoglia topic e Archivio generati dai dati, con una funzione per ogni tipo di card riusata ovunque.
- [ ] Archivio: ricerca mentre scrivi, ordinamento, filtro per tag con la pillola attiva evidenziata, "Carica altri articoli" che aggiunge 6 righe e sparisce quando sono finite.
- [ ] Articolo: legge lo slug dall'URL (`URLSearchParams`) e mostra articolo e suggeriti. Se lo slug non esiste, mostra un messaggio.
- [ ] Testo dell'articolo in Markdown convertito in HTML con una libreria (proposta: [marked](https://marked.js.org/)).
- [ ] Gestione post: tabella generata dai dati, con filtri e paginazione.

### Bonus

- [ ] Editor: `createPost`, `updatePost`, `setPostStatus` e `deletePost` in `api.js`, con salvataggio in `localStorage`. Validazione del modulo e conferma prima di eliminare.
- [ ] Indicatore "Salvato" / "Modifiche non salvate" nell'editor.
- [ ] Filtri nell'URL (`index.html?tag=css`), così un link riapre la stessa ricerca.
- [ ] Ricerca con *debounce*.

## È fatto quando

- Se modifichi un articolo in `data.js`, la modifica compare in home, nell'archivio e nella pagina dell'articolo.
- Ricerca, ordinamento e filtro per tag funzionano anche combinati.
- Ogni card porta all'articolo giusto.
- Le pagine usano solo le funzioni di `api.js`, mai `data.js` direttamente.

## Attenzione

I moduli ES (`<script type="module">`) funzionano solo tramite un server: apri le pagine con Live Server, non con un doppio clic sul file.

## Non serve ancora

Il backend vero: nel modulo Node.js cambierà solo `api.js`, il resto del tuo codice resta com'è.
