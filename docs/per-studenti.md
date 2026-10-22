# Guida per studenti

## La regola da ricordare

> La branch `modulo/NN-…` è il **punto di partenza** del modulo NN.
> La **soluzione** del modulo NN è nella branch del modulo successivo.

Le branch `modulo/…` sono quelle ufficiali, preparate dai docenti. Tu lavori sempre su una **tua** branch, che chiamiamo `mio/NN-…`.

```
main ── modulo/01-git-bash ── modulo/02-html-css ── modulo/03-database ── … ── completo
              │                       │                      │
              └ mio/01-git-bash       └ mio/02-html-css      └ mio/03-database    ← le tue branch
```

Le branch vengono pubblicate una alla volta: quella di un modulo compare alla fine del modulo precedente.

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
git fetch origin                    # 2. scarica le branch pubblicate dai docenti
git switch modulo/04-javascript     # 3. vai al punto di partenza del modulo
git switch -c mio/04-javascript     # 4. crea la tua branch e lavora qui
```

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

No. Resta nella tua branch e puoi riaprirla quando vuoi con `git switch mio/03-database`. Per il nuovo modulo riparti dalla branch ufficiale, come il resto della classe.

### Voglio confrontare il mio lavoro con la soluzione

```bash
git diff mio/04-javascript modulo/05-nodejs -- frontend/
```

Mostra le differenze tra il tuo lavoro del modulo JavaScript e la soluzione ufficiale, solo nella cartella `frontend/`.

### Voglio continuare dal MIO codice invece che dalla soluzione

Puoi farlo, creando la nuova branch a partire dalla tua:

```bash
git switch mio/04-javascript
git switch -c mio/05-nodejs
```

Il docente del nuovo modulo potrebbe però aver preparato dei file di partenza. Per copiarli dalla branch ufficiale (ad esempio la cartella `backend/`):

```bash
git restore --source modulo/05-nodejs backend/
```

Se qualcosa non torna, riparti dalla branch ufficiale: è fatta apposta.

### Il docente ha corretto un errore in una branch che avevo già scaricato

```bash
git switch modulo/04-javascript
git pull
```

Le branch ufficiali vengono solo aggiornate, mai riscritte: `git pull` funziona sempre. Per portare la correzione anche nella tua branch:

```bash
git switch mio/04-javascript
git merge modulo/04-javascript
```

### Oggi Git proprio non va

Su GitHub scegli la branch dal menu a tendina in alto a sinistra, poi *Code → Download ZIP*. Hai il punto di partenza anche senza Git. Chiedi aiuto al docente appena puoi.

## Strumenti

All'apertura del progetto, VS Code ti propone alcune estensioni consigliate (sono elencate in `.vscode/extensions.json`). Installale: servono durante i moduli.

- **Live Server**: apre le pagine HTML nel browser e le aggiorna a ogni salvataggio. Dal modulo JavaScript in poi serve davvero, perché i moduli ES (`<script type="module">`) non funzionano aprendo il file con un doppio clic.
- **SQLTools** e **SQLTools MySQL/MariaDB**: per guardare il contenuto del database MySQL (modulo 03).
- **Prettier**: formatta il codice in automatico.
