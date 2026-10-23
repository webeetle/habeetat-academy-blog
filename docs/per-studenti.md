# Guida per studenti

## La regola da ricordare

> La branch `checkpoint/NN-…` contiene il **modulo NN fatto**: è la soluzione ufficiale del modulo NN, insieme a tutti quelli prima.
> Il modulo successivo parte da lì.

Le branch `checkpoint/…` sono quelle ufficiali, preparate dai docenti. Tu lavori sempre su una **tua** branch, che chiamiamo `mio/NN-…`, creata dal checkpoint del modulo precedente (per il primo modulo, da `main`).

```
main ─────────── checkpoint/01-git-bash ── checkpoint/02-html-css ── … ── checkpoint/07-testing
  │                     │                         │
  └ mio/01-git-bash     └ mio/02-html-css         └ mio/03-database    ← le tue branch
```

I checkpoint vengono pubblicati uno alla volta: quello di un modulo compare alla fine del modulo.

## La prima volta (modulo Git & Bash)

```bash
git config --global user.name "Nome Cognome"
git config --global user.email "la-tua-email@esempio.it"

git clone <URL del repository>
cd habeetat-academy-blog
```

## All'inizio di ogni modulo

```bash
git status                          # 1. controlla di non avere modifiche in sospeso
git fetch origin                    # 2. scarica i checkpoint pubblicati dai docenti
git switch checkpoint/03-database   # 3. vai al checkpoint del modulo precedente
git switch -c mio/04-javascript     # 4. crea la tua branch per il nuovo modulo e lavora qui
```

Per il primo modulo, Git & Bash, il punto 3 è `git switch main`.

Poi leggi la scheda del modulo in [docs/moduli](moduli).

Durante il modulo salva il lavoro con commit piccoli e frequenti:

```bash
git add .
git commit -m "Aggiungo il filtro per tag nell'archivio"
```

## Domande frequenti

### Git non mi fa cambiare branch: "Your local changes would be overwritten"

Hai modifiche non salvate. Fai un commit sulla tua branch e riprova:

```bash
git add .
git commit -m "Lavoro in corso"
```

### Non ho finito il modulo precedente: ho perso il mio lavoro?

No. Resta nella tua branch e puoi riaprirla quando vuoi con `git switch mio/03-database`. Per il nuovo modulo riparti dal checkpoint ufficiale, come il resto della classe.

### Voglio confrontare il mio lavoro con la soluzione

```bash
git diff mio/04-javascript checkpoint/04-javascript -- frontend/
```

Mostra le differenze tra il tuo lavoro del modulo JavaScript e la soluzione ufficiale, solo nella cartella `frontend/`.

### Voglio continuare dal MIO codice invece che dalla soluzione

Puoi farlo, creando la nuova branch a partire dalla tua:

```bash
git switch mio/04-javascript
git switch -c mio/05-nodejs
```

Il docente del nuovo modulo potrebbe però aver preparato dei file di partenza, che trovi nel checkpoint del modulo precedente. Per copiarli (ad esempio la cartella `backend/`):

```bash
git restore --source checkpoint/04-javascript backend/
```

Se qualcosa non torna, riparti dal checkpoint ufficiale: è fatto apposta.

### Il docente ha corretto un errore in un checkpoint che avevo già scaricato

```bash
git switch checkpoint/03-database
git pull
```

I checkpoint vengono solo aggiornati, mai riscritti: `git pull` funziona sempre. Per portare la correzione anche nella tua branch:

```bash
git switch mio/04-javascript
git merge checkpoint/03-database
```

### Oggi Git proprio non va

Su GitHub scegli il checkpoint dal menu a tendina delle branch, in alto a sinistra, poi *Code → Download ZIP*. Hai il punto di partenza anche senza Git. Chiedi aiuto al docente appena puoi.

## Strumenti

All'apertura del progetto, VS Code ti propone alcune estensioni consigliate (sono elencate in `.vscode/extensions.json`). Installale: servono durante i moduli.

- **Live Server**: apre le pagine HTML nel browser e le aggiorna a ogni salvataggio. Dal modulo JavaScript in poi serve davvero, perché i moduli ES (`<script type="module">`) non funzionano aprendo il file con un doppio clic.
- **SQLTools** e **SQLTools MySQL/MariaDB**: per guardare il contenuto del database MySQL (modulo 03).
- **Prettier**: formatta il codice in automatico.
