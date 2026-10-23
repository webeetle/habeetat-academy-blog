# Modulo 06 — React

> **Proposta da validare con il docente.** I task sono ricavati dal Figma e dal programma dell'Academy: il docente li adatta alle proprie lezioni. La soluzione di riferimento è già pronta nella branch indicata qui sotto.

|                   |                                                         |
|-------------------|---------------------------------------------------------|
| Docente           | Davide Capriglione                                      |
| Lezioni           | lun 18, mer 20, ven 22, lun 25, mer 27, ven 29 gen      |
| Si parte da       | `checkpoint/05-nodejs`                                  |
| La soluzione è in | `checkpoint/06-react`                                   |

## Cosa trovi già nel progetto

Il blog completo in HTML, CSS e JavaScript, servito da Express insieme alle API (modulo 05).

## Obiettivo

Riscrivere il frontend in **React**, a componenti, usando le stesse API del modulo Node.js.

## Task

### Base

- [ ] Crea il progetto: `npm create vite@latest frontend-react -- --template react`.
- [ ] In `vite.config.js`, inoltra (*proxy*) `/api`, `/uploads` e `/assets` a Express: il frontend React usa il backend del modulo 05.
- [ ] Routing con React Router: `/`, `/articoli/:slug`, `/gestione`, `/gestione/nuovo`, `/gestione/:slug`.
- [ ] Layout comune (`Sidebar`, `Footer`) e i componenti del design system: `Button`, `Badge`, `Panel`, `PostCard`, `TopicTile`, `ListTile`. Riusa `tokens.css` e il CSS del modulo 02.
- [ ] Home e Articolo: dati caricati con `useEffect` e `fetch`, gestendo caricamento ed errori.
- [ ] Archivio: ricerca, ordinamento e filtro per tag con lo stato di React (`useState`), e "Carica altri articoli".
- [ ] Gestione post: tabella, filtri, paginazione, azioni Pubblica / Archivia / Elimina.
- [ ] Editor: form controllato, sia per il nuovo articolo sia per la modifica; azioni Salva, Pubblica, Archivia, Elimina.

### Bonus

- [ ] Un hook personalizzato `usePosts(filtri)`.
- [ ] Indicatore "Pubblicato · Salvato" / "Modifiche non salvate", e avviso se esci dall'editor senza salvare.
- [ ] Filtri sincronizzati con l'URL (`useSearchParams`).
- [ ] Anteprima del Markdown nell'editor (`react-markdown`).
- [ ] Caricamento dei dati con TanStack Query.

## È fatto quando

- Le 5 schermate del Figma funzionano in React con i dati delle API.
- Con il backend avviato e `npm run dev` in `frontend-react/`, la console del browser non mostra errori.
- Nessun componente supera le ~150 righe: se succede, va diviso.

## Non serve ancora

I test automatici: arrivano nel modulo Testing.
