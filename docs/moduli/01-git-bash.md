# Modulo 01 — Git & Bash

> **Proposta da validare con il docente.** I task sono ricavati dal Figma e dal programma dell'Academy: il docente li adatta alle proprie lezioni. La soluzione di riferimento è già pronta nella branch indicata qui sotto.

|                   |                                     |
|-------------------|-------------------------------------|
| Docente           | Maico Orazio                        |
| Lezioni           | mer 4 nov (2 h), ven 6 nov (4 h)    |
| Si parte da       | `modulo/01-git-bash`                |
| La soluzione è in | `modulo/02-html-css`                |

## Cosa trovi già nel progetto

- La documentazione (`README.md`, `docs/`).
- Gli asset esportati dal Figma (`frontend/assets/`) e i design token (`frontend/css/tokens.css`).

## Obiettivo

Preparare la struttura del progetto **usando solo il terminale**, e salvarla con Git un passo alla volta.

## Task

### Base

- [ ] Configura Git (`user.name`, `user.email`) e clona il repository.
- [ ] Esplora il progetto dal terminale: `pwd`, `ls -la`, `cd`, `cat README.md`, `find frontend -type f`.
- [ ] Spostati sulla branch del modulo e crea la tua: `git switch modulo/01-git-bash`, poi `git switch -c mio/01-git-bash`.
- [ ] Crea con `mkdir` e `touch` la struttura delle pagine:
  ```
  frontend/
  ├── index.html      Home del blog
  ├── articolo.html   Articolo
  ├── gestione.html   Gestione post
  ├── editor.html     Nuovo articolo / Modifica articolo
  ├── css/style.css
  └── js/
  ```
- [ ] Scopri perché la cartella `js/` non compare in `git status` (Git non salva le cartelle vuote) e risolvi con un file `.gitkeep`.
- [ ] In ogni pagina scrivi lo scheletro HTML minimo, con il `<title>` giusto e i collegamenti a `css/tokens.css` e `css/style.css`.
- [ ] Un commit per ogni passo, con messaggi chiari. Rileggi la storia con `git log --oneline` e le modifiche con `git diff`.

### Bonus

- [ ] Simula un conflitto: due branch che modificano la stessa riga di `README.md`, poi merge e risoluzione.
- [ ] Contribuisci con una pull request: fork del repository, aggiungi il tuo nome in `CLASSE.md`, apri la pull request.
- [ ] Scrivi `scripts/statistiche.sh`, che conta i file HTML, CSS e JS del progetto e le loro righe (`find`, `wc`).

## È fatto quando

- `git log --oneline` sulla tua branch mostra almeno 4 commit con messaggi comprensibili.
- `git status` risponde "nothing to commit, working tree clean".
- Le 4 pagine si aprono nel browser: vuote, ma con il titolo giusto nella scheda.

## Non serve ancora

Il contenuto delle pagine: arriva nel modulo HTML & CSS.
