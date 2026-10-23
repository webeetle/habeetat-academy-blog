# Guida per docenti

## Le 4 regole

1. **`checkpoint/NN` è il modulo NN fatto**: contiene la soluzione dei moduli fino a NN, più l'eventuale starter del modulo successivo. Il modulo NN parte dal checkpoint precedente (il modulo 01 parte da `main`).
2. **La documentazione si modifica solo su `main`** (`README.md` e `docs/`); il codice solo sui checkpoint. Così la propagazione delle modifiche non genera conflitti sui documenti.
3. **Mai riscrivere la storia di una branch pubblicata**: niente `rebase`, `commit --amend` o `push --force`. Gli studenti devono poter fare sempre `git pull`.
4. **Un errore si corregge sulla branch più vecchia che lo contiene**, poi si propaga in avanti con `scripts/propaga.sh`.

## La catena delle branch

```
main → checkpoint/01-git-bash → checkpoint/02-html-css → checkpoint/03-database → checkpoint/04-javascript
     → checkpoint/05-nodejs → checkpoint/06-react → checkpoint/07-testing
```

Ogni branch deriva dalla precedente. Quando una branch cambia, la si unisce (merge) nella successiva, e così via fino a `checkpoint/07-testing`: è quello che fa `scripts/propaga.sh`.

## Cosa prepara ogni docente

| Cosa                                                   | Dove                                                                      | Entro                    |
|--------------------------------------------------------|---------------------------------------------------------------------------|--------------------------|
| Scheda del modulo: obiettivi, task, criteri di "fatto" | `docs/moduli/NN-….md`, su `main`                                          | prima del modulo         |
| Starter kit (facoltativo): file di partenza, TODO      | commit `starter(NN): …` sul checkpoint precedente, da cui parte il modulo | prima del modulo         |
| Soluzione di riferimento                               | commit `soluzione(NN): …` su `checkpoint/NN-…`                            | entro la fine del modulo |

Le schede in `docs/moduli` sono una **prima proposta**, ricavata dal Figma: ogni docente le adatta al proprio programma.

**Le soluzioni di riferimento di tutti i moduli sono già pronte**, un checkpoint dopo l'altro fino a `checkpoint/07-testing`. Ogni docente le rivede, le adatta alle proprie lezioni (con nuovi commit sulla branch giusta, poi `scripts/propaga.sh`) e pubblica la branch secondo il calendario qui sotto.

Esempio: il docente di JavaScript scrive la soluzione del suo modulo sul checkpoint del suo modulo.

```bash
scripts/propaga.sh                             # allinea tutte le branch prima di iniziare
git switch checkpoint/04-javascript
# ...implementa la soluzione del modulo JavaScript...
git commit -m "soluzione(04): ricerca e filtri dell'archivio"
scripts/propaga.sh checkpoint/04-javascript    # porta la soluzione anche nei checkpoint successivi
```

### Messaggi di commit

| Prefisso          | Uso                                       |
|-------------------|-------------------------------------------|
| `starter(NN): …`  | file di partenza per il modulo NN         |
| `soluzione(NN): …`| soluzione del modulo NN                   |
| `fix(NN): …`      | correzione al codice scritto nel modulo NN |
| `docs: …`         | documentazione (solo su `main`)           |

Così `git log --oneline --grep "soluzione(04)"` mostra tutta la soluzione di un modulo.

### Dipendenze tra moduli

- La soluzione di **HTML & CSS** definisce i nomi delle classi CSS e la struttura delle pagine che JavaScript e React riprendono.
- I **dati finti** dello starter di JavaScript (`frontend/js/data.js`) devono essere gli stessi del `seed.sql` del modulo Database e avere la forma descritta in [architettura.md](architettura.md).
- Node.js sostituisce solo `frontend/js/api.js`: se JavaScript rispetta il contratto, il resto del frontend non cambia.
- React e Testing usano le API di Node.js descritte in [architettura.md](architettura.md).

## Due repository: preparazione e pubblicazione

Per non mostrare le soluzioni in anticipo servono due repository:

- **docenti** (privato): contiene tutte le branch, anche quelle in preparazione. È qui che si lavora.
- **studenti** (visibile alla classe): i checkpoint vengono pubblicati uno alla volta.

```bash
# una volta sola, nel clone del repository docenti
git remote add studenti git@github.com:<organizzazione>/habeetat-academy-blog.git

# all'inizio del corso
git push studenti main

# alla fine di ogni modulo, si pubblica il suo checkpoint
git push studenti checkpoint/01-git-bash
```

Se nascondere le soluzioni non interessa, basta un solo repository e si pubblica tutto subito.

### Calendario di pubblicazione

| Branch                     | Contiene la soluzione di | Da pubblicare entro |
|----------------------------|--------------------------|---------------------|
| `main`                     | —                        | 4 nov               |
| `checkpoint/01-git-bash`   | Git & Bash               | 9 nov               |
| `checkpoint/02-html-css`   | HTML & CSS               | 16 nov              |
| `checkpoint/03-database`   | Database                 | 30 nov              |
| `checkpoint/04-javascript` | JavaScript               | 14 dic              |
| `checkpoint/05-nodejs`     | Node.js                  | 18 gen              |
| `checkpoint/06-react`      | React                    | 1 feb               |
| `checkpoint/07-testing`    | Testing                  | 15 feb              |

## Correggere un errore in un modulo già pubblicato

Esempio: un link sbagliato nella sidebar, scritto nella soluzione di HTML & CSS e quindi presente da `checkpoint/02-html-css` in poi.

```bash
git switch checkpoint/02-html-css
# ...correggi...
git commit -am "fix(02): link della sidebar"
scripts/propaga.sh checkpoint/02-html-css
git push studenti checkpoint/02-html-css checkpoint/03-database   # solo i checkpoint già pubblicati
```

Se la propagazione incontra un conflitto si ferma sulla branch in conflitto: risolvilo, fai commit e rilancia lo script da quella branch (te lo suggerisce lo script stesso).

## Controllare lo stato della catena

```bash
git log --oneline --graph main checkpoint/01-git-bash checkpoint/02-html-css checkpoint/03-database \
  checkpoint/04-javascript checkpoint/05-nodejs checkpoint/06-react checkpoint/07-testing
```
