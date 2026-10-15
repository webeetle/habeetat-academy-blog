# Guida per docenti

## Le 4 regole

1. **`modulo/NN` è il punto di partenza del modulo NN**: contiene la soluzione di tutti i moduli precedenti, più l'eventuale starter del modulo NN.
2. **La documentazione si modifica solo su `main`** (`README.md` e `docs/`); il codice solo sulle branch dei moduli. Così la propagazione delle modifiche non genera conflitti sui documenti.
3. **Mai riscrivere la storia di una branch pubblicata**: niente `rebase`, `commit --amend` o `push --force`. Gli studenti devono poter fare sempre `git pull`.
4. **Un errore si corregge sulla branch più vecchia che lo contiene**, poi si propaga in avanti con `scripts/propaga.sh`.

## La catena delle branch

```
main → modulo/01-git-bash → modulo/02-html-css → modulo/03-database → modulo/04-javascript
     → modulo/05-nodejs → modulo/06-react → modulo/07-testing → completo
```

Ogni branch deriva dalla precedente. Quando una branch cambia, la si unisce (merge) nella successiva, e così via fino a `completo`: è quello che fa `scripts/propaga.sh`.

## Cosa prepara ogni docente

| Cosa                                                   | Dove                                         | Entro                  |
|--------------------------------------------------------|----------------------------------------------|------------------------|
| Scheda del modulo: obiettivi, task, criteri di "fatto" | `docs/moduli/NN-….md`, su `main`             | prima del modulo       |
| Starter kit (facoltativo): file di partenza, TODO      | commit `starter(NN): …` su `modulo/NN-…`     | prima del modulo       |
| Soluzione di riferimento                               | commit `soluzione(NN): …` su `modulo/NN+1-…` | entro la fine del modulo |

Le schede in `docs/moduli` sono una **prima proposta**, ricavata dal Figma: ogni docente le adatta al proprio programma.

**Le soluzioni di riferimento di tutti i moduli sono già pronte**, una branch dopo l'altra fino a `completo`. Ogni docente le rivede, le adatta alle proprie lezioni (con nuovi commit sulla branch giusta, poi `scripts/propaga.sh`) e pubblica la branch secondo il calendario qui sotto.

Esempio: il docente di JavaScript scrive la soluzione del suo modulo sulla branch del modulo successivo.

```bash
scripts/propaga.sh                    # allinea tutte le branch prima di iniziare
git switch modulo/05-nodejs
# ...implementa la soluzione del modulo JavaScript...
git commit -m "soluzione(04): ricerca e filtri dell'archivio"
scripts/propaga.sh modulo/05-nodejs   # porta la soluzione anche nelle branch successive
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
- **studenti** (visibile alla classe): le branch vengono pubblicate una alla volta.

```bash
# una volta sola, nel clone del repository docenti
git remote add studenti git@github.com:<organizzazione>/habeetat-academy-blog.git

# all'inizio del corso
git push studenti main modulo/01-git-bash

# alla fine di ogni modulo, si pubblica la branch del modulo successivo
git push studenti modulo/02-html-css
```

Se nascondere le soluzioni non interessa, basta un solo repository e si pubblica tutto subito.

### Calendario di pubblicazione

| Branch                 | Contiene la soluzione di | Da pubblicare entro |
|------------------------|--------------------------|---------------------|
| `main`, `modulo/01-git-bash` | —                  | 4 nov               |
| `modulo/02-html-css`   | Git & Bash               | 9 nov               |
| `modulo/03-database`   | HTML & CSS               | 16 nov              |
| `modulo/04-javascript` | Database                 | 30 nov              |
| `modulo/05-nodejs`     | JavaScript               | 14 dic              |
| `modulo/06-react`      | Node.js                  | 18 gen              |
| `modulo/07-testing`    | React                    | 1 feb               |
| `completo`             | Testing                  | 15 feb              |

## Correggere un errore in un modulo già pubblicato

Esempio: un link sbagliato nella sidebar, scritto nella soluzione di HTML & CSS e quindi presente da `modulo/03-database` in poi.

```bash
git switch modulo/03-database
# ...correggi...
git commit -am "fix(02): link della sidebar"
scripts/propaga.sh modulo/03-database
git push studenti modulo/03-database modulo/04-javascript   # solo le branch già pubblicate
```

Se la propagazione incontra un conflitto si ferma sulla branch in conflitto: risolvilo, fai commit e rilancia lo script da quella branch (te lo suggerisce lo script stesso).

## Controllare lo stato della catena

```bash
git log --oneline --graph main modulo/01-git-bash modulo/02-html-css modulo/03-database \
  modulo/04-javascript modulo/05-nodejs modulo/06-react modulo/07-testing completo
```
