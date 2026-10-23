# Modulo 07 — Testing

> **Proposta da validare con il docente.** I task sono ricavati dal Figma e dal programma dell'Academy: il docente li adatta alle proprie lezioni. La soluzione di riferimento è già pronta nella branch indicata qui sotto.

|                   |                                    |
|-------------------|------------------------------------|
| Docente           | Ciro Tartaglia                     |
| Lezioni           | lun 1, mer 3, ven 5 feb            |
| Si parte da       | `checkpoint/06-react`              |
| La soluzione è in | `checkpoint/07-testing`            |

## Cosa trovi già nel progetto

Il blog completo: frontend in HTML/CSS/JS, backend con le API, frontend in React (moduli 01–06).

## Obiettivo

Verificare che il blog funzioni: piano di test, scenari in **Gherkin** e primi test automatici.

## Task

### Base

- [ ] Un piano di test: quali funzionalità verificare, con quale priorità e in che modo.
- [ ] Casi di test manuali per le funzionalità principali, partendo dai criteri "È fatto quando" dei moduli precedenti.
- [ ] Segnalazione dei bug trovati come issue su GitHub: passi per riprodurre, risultato atteso, risultato ottenuto.
- [ ] Scenari Gherkin in italiano in `tests/features/`: ricerca nell'archivio, filtro per tag, lettura di un articolo, creazione e pubblicazione, archiviazione, eliminazione.
- [ ] Alcuni scenari automatizzati con Playwright sul frontend React (proposta: [playwright-bdd](https://vitalets.github.io/playwright-bdd/), che esegue direttamente i file `.feature`).

Esempio di scenario:

```gherkin
# language: it
Funzionalità: Archivio del blog

  Scenario: Filtrare gli articoli per tag
    Dato che sono nella home del blog
    Quando clicco sul filtro "CSS" nell'archivio
    Allora vedo solo articoli con il tag "CSS"
    E il filtro "CSS" è evidenziato
```

### Bonus

- [ ] Test delle API con `node:test` e `fetch`: codici di stato, validazione, paginazione.
- [ ] Test unitari delle funzioni di `frontend/js/utils.js` (`formatDate`, `readingTime`, `slugify`).
- [ ] Una GitHub Action che esegue i test a ogni push.

## È fatto quando

- `npm test` in `tests/` gira senza errori (Playwright avvia da solo backend e frontend).
- Ci sono almeno 5 scenari Gherkin, e almeno 3 sono automatizzati.

## E dopo?

Il checkpoint `checkpoint/07-testing` contiene il blog finito, con i test: può fare da base per la project phase.
