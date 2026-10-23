# Habeetat Academy #6 — Il blog

Il progetto pratico comune della sesta edizione di **Habeetat Academy** (2026/2027).

Durante la learning phase costruiamo, un modulo alla volta, il **blog di Habeetat Academy**: si parte dalle pagine in HTML e CSS e si arriva a un'applicazione completa, con database, API in Node.js, interfaccia in React e test automatici.

🎨 Design: [Figma — Habeetat Academy](https://www.figma.com/design/8GSrlBwGCZmVZ5InEOAhKi/Habeetat-Academy?node-id=594-7356&m=dev) · analisi delle schermate in [docs/design](docs/design/README.md)

## Come funziona: un checkpoint per modulo

Alla fine di ogni modulo i docenti pubblicano un **checkpoint**: la branch `checkpoint/NN-…` contiene il blog con il **modulo NN fatto**, insieme a tutti quelli prima.

Ogni modulo parte dal checkpoint del modulo precedente (il primo parte da `main`). Così, anche se non hai finito, riparti dallo stesso punto del resto della classe.

| #  | Modulo     | Quando        | Docente            | Si parte da                | Checkpoint a fine modulo   | Cosa aggiungiamo al blog                              |
|----|------------|---------------|--------------------|----------------------------|----------------------------|-------------------------------------------------------|
| 01 | Git & Bash | 4–6 nov       | Maico Orazio       | `main`                     | `checkpoint/01-git-bash`   | la struttura del progetto e i primi commit            |
| 02 | HTML & CSS | 9–13 nov      | Sergio Figliuolo   | `checkpoint/01-git-bash`   | `checkpoint/02-html-css`   | le pagine statiche, fedeli al Figma                   |
| 03 | Database   | 16–27 nov     | Rosario Esposito   | `checkpoint/02-html-css`   | `checkpoint/03-database`   | lo schema del database e le query SQL                 |
| 04 | JavaScript | 30 nov–11 dic | Gaetano Romano     | `checkpoint/03-database`   | `checkpoint/04-javascript` | pagine dinamiche: ricerca, filtri, dettaglio articolo |
| 05 | Node.js    | 14 dic–15 gen | Angelo Capozzi     | `checkpoint/04-javascript` | `checkpoint/05-nodejs`     | le API REST collegate al database                     |
| 06 | React      | 18–29 gen     | Davide Capriglione | `checkpoint/05-nodejs`     | `checkpoint/06-react`      | il frontend riscritto in React                        |
| 07 | Testing    | 1–5 feb       | Ciro Tartaglia     | `checkpoint/06-react`      | `checkpoint/07-testing`    | scenari Gherkin e test automatici                     |

`checkpoint/07-testing` è il blog finito: dal 15 febbraio fa da base per la project phase.

I moduli Introduzione, Human Skills e UI/UX non hanno un checkpoint. Il modulo UI/UX può usare il Figma del blog come caso di studio.

Obiettivi, task e criteri di completamento di ogni modulo sono in [docs/moduli](docs/moduli).

## Inizio di un modulo, in 3 comandi

```bash
git fetch origin                     # scarica i checkpoint nuovi
git switch checkpoint/03-database    # vai al checkpoint del modulo precedente (qui: Database fatto)
git switch -c mio/04-javascript      # crea la tua branch per il nuovo modulo: i tuoi commit vanno qui
```

Tutti i dettagli (la prima volta, cosa fare se Git si lamenta, come confrontare il tuo lavoro con la soluzione) sono in [docs/per-studenti.md](docs/per-studenti.md).

## Struttura del progetto (a fine percorso)

```
├── frontend/           HTML, CSS e JavaScript                (moduli 01, 02, 04, 05)
│   ├── css/tokens.css  colori, font e spaziature dal Figma
│   └── assets/         foto, loghi e icone dal Figma
├── database/           schema, dati di esempio e query SQL   (modulo 03)
├── backend/            API REST in Node.js + Express         (modulo 05)
├── frontend-react/     il frontend in React                  (modulo 06)
├── tests/              scenari Gherkin e test automatici     (modulo 07)
├── docs/               guide, analisi del design, schede dei moduli
└── scripts/            strumenti per i docenti
```

Su `main` ci sono solo la documentazione e gli asset: le cartelle si riempiono modulo dopo modulo.

## Provare il blog finito

Il checkpoint `checkpoint/07-testing` contiene il risultato di tutti i moduli. Servono Node.js 24 e MySQL 8.4 acceso (come installarlo: [database/README.md](database/README.md#installare-mysql)).

```bash
git switch checkpoint/07-testing

# terminale 1: il backend, che serve anche il frontend HTML e JS → http://localhost:3000
cd backend
npm install
cp .env.example .env    # poi scrivi in .env la password di MySQL (se root non ne ha, salta)
npm run db:reset        # crea il database blog con i dati di esempio
npm run dev

# terminale 2: il frontend React → http://localhost:5173
cd frontend-react
npm install
npm run dev

# tutti i test (backend e frontend si avviano da soli, sul database di prova blog_test)
cd tests
npm install
npx playwright install chromium
npm test
```

## Per i docenti

- [docs/per-docenti.md](docs/per-docenti.md): come preparare la propria branch, pubblicarla e correggere un errore in un modulo già pubblicato.
- [docs/architettura.md](docs/architettura.md): come si collegano i pezzi tra un modulo e l'altro (pagine, forma dei dati, API).
