# Analisi del design

File Figma: [Habeetat Academy](https://www.figma.com/design/8GSrlBwGCZmVZ5InEOAhKi/Habeetat-Academy?node-id=594-7356&m=dev). Il design system completo è nella pagina "Design System" dello stesso file.

Le schermate sono disegnate **solo per desktop** (larghezza 1471 px).

## Le 5 schermate

| # | Schermata | Figma | Immagine | Cosa contiene |
|---|-----------|-------|----------|---------------|
| 1 | Home del blog | [594-7356](https://www.figma.com/design/8GSrlBwGCZmVZ5InEOAhKi/Habeetat-Academy?node-id=594-7356&m=dev) | [01-home](schermate/01-home.jpg) | intestazione "Blog", In evidenza, Articoli recenti, Sfoglia topic, Archivio con ricerca e filtri |
| 2 | Articolo | [622-8855](https://www.figma.com/design/8GSrlBwGCZmVZ5InEOAhKi/Habeetat-Academy?node-id=622-8855&m=dev) | [02-articolo](schermate/02-articolo.jpg) | copertina, tag, titolo, "L'articolo in un minuto", testo, Articoli suggeriti |
| 3 | Nuovo articolo | [641-9711](https://www.figma.com/design/8GSrlBwGCZmVZ5InEOAhKi/Habeetat-Academy?node-id=641-9711&m=dev) | [03-nuovo-articolo](schermate/03-nuovo-articolo.jpg) | editor vuoto: categoria, stato, immagine, tag, titolo, testo |
| 4 | Gestione post | [655-899](https://www.figma.com/design/8GSrlBwGCZmVZ5InEOAhKi/Habeetat-Academy?node-id=655-899&m=dev) | [04-gestione-post](schermate/04-gestione-post.jpg) | tabella di tutti i post con filtri, azioni e paginazione |
| 5 | Modifica articolo | [678-929](https://www.figma.com/design/8GSrlBwGCZmVZ5InEOAhKi/Habeetat-Academy?node-id=678-929&m=dev) | [05-modifica-articolo](schermate/05-modifica-articolo.jpg) | editor con un articolo pubblicato e indicatore "Pubblicato · Salvato" |

## Layout comune

Tutte le schermate condividono la stessa cornice:

- **Sidebar a sinistra**: logo Habeetat Academy, 6 card di navigazione colorate (01 Cos'è, 02 A chi si rivolge, 03 Il format, 04 Cosa imparerai, 05 Come partecipare, 06 Blog, attiva), bottone "Unisciti a noi", box con i social (Instagram, Facebook, LinkedIn). Le voci 01–05 portano al sito principale dell'Academy.
- **Contenuto a destra**, organizzato in pannelli bianchi con bordo e angoli arrotondati.
- **Footer verde acqua**: Habeetat Academy, contatti weBeetle, social, Privacy/Cookie Policy.

## Cosa mostra ogni schermata

È l'elenco delle informazioni da gestire: il modulo Database parte da qui per progettare le tabelle.

### 1. Home del blog

- **Barra in alto**: "Gestisci articoli" (porta a Gestione post), "Scrivi" (porta a Nuovo articolo).
- **Intestazione**: titolo "Blog" e testo introduttivo.
- **In evidenza**: un articolo grande su sfondo azzurro: copertina, tag, titolo, estratto, data, tempo di lettura.
- **Articoli recenti**: 3 card con copertina, 2 tag, titolo, estratto, data, tempo di lettura.
- **Sfoglia topic**: card scorrevoli in orizzontale, una per categoria: numero, nome, descrizione, colore del bordo (Git & Bash, HTML & CSS, JavaScript, Database & SQL, Node.js, React…).
- **Archivio**: ricerca per titolo, ordinamento ("Più recenti"), filtri a pillola per tag (Tutto, Git, Bash, Html, CSS, JavaScript, Database, SQL, Node, React, UI/UX), elenco di articoli (titolo, estratto, data, tempo di lettura), bottone "Carica altri articoli".

### 2. Articolo

- "Indietro" e "Modifica" (porta all'editor di quell'articolo).
- Copertina, tag, titolo, estratto, data e tempo di lettura.
- **L'articolo in un minuto**: riassunto a punti in un box con bordo sfumato e la nota "Riassunto generato con l'IA. Potrebbe non essere accurato."
- **Testo**: titoli, paragrafi, immagini, citazione.
- **Articoli suggeriti**: 3 card come quelle della home.

### 3 e 5. Editor (nuovo e modifica)

- Menu **Categoria** (predefinita "Generale") e **Stato** (Bozza, Pubblicato, Archiviato).
- Area **immagine di copertina**: "+ Inserisci immagine" se vuota, "Cambia immagine" se presente.
- Tag con bottone "+", titolo ("Inserisci titolo"), estratto, data.
- Area del testo dell'articolo.
- Azioni: nuovo articolo → **Salva**, **Pubblica**, **Elimina**; articolo pubblicato → **Salva**, **Archivia**, **Elimina**, con l'indicatore "Pubblicato · Salvato".

### 4. Gestione post

- "Indietro", "+ Nuovo post", titolo e sottotitolo.
- Filtri: ricerca per titolo, categoria, stato, ordinamento.
- Tabella: titolo + categoria, stato (badge colorato), data, azioni.
- Le azioni dipendono dallo stato: Pubblicato → Modifica, Archivia, Elimina; Bozza → Modifica, Pubblica, Elimina; Archiviato → Modifica, Elimina.
- Paginazione: "Mostrando 6 di 24 post", pagine 1–4.

## Design token

I valori sono già pronti in [`frontend/css/tokens.css`](../../frontend/css/tokens.css).

| Gruppo | Valori |
|--------|--------|
| Font | **Unbounded** (titoli, 700–800), **Plus Jakarta Sans** (testi, 400–600), da Google Fonts |
| Testo | `--foreground` #1a1512, `--muted-foreground` #6b5f56 |
| Superfici | `--background` #ffffff, `--card` #fffdf9, `--muted` #f4e9e1, `--border` #e4d5c8 |
| Brand | `--teal` #33b3a0, `--tertiary` #4bafe4, `--secondary` #eb6da4, `--amber` #fcc717, `--primary` #0072e3 |
| Stati | Pubblicato = `--teal`, Bozza = `--amber`, Archiviato = `--muted`, Elimina = `--destructive` #c0304a |
| Tipografia | display 104, 6xl 60, 5xl 48, 4xl 36, 3xl 30, xl 20, base 16, sm 14, xs 12 (px) |
| Spaziature | 4, 8, 12, 16, 24, 32, 48, 64, 96 (px) |
| Raggi | 7, 10, 12, 17, 22, 26, 31 px, e 999 px per le pillole |

## Componenti

Il design system usa questi nomi: conviene usarli anche per le classi CSS (modulo 02) e per i componenti React (modulo 06), così il codice dei vari moduli parla la stessa lingua.

| Componente | Dove si vede | Classe CSS suggerita | Componente React |
|------------|--------------|----------------------|------------------|
| Button | Scrivi, Salva, Pubblica, Elimina, Indietro | `.button`, `.button--outline`, `.button--danger` | `<Button>` |
| CtaButton | Unisciti a noi | `.cta-button` | `<CtaButton>` |
| Badge | tag, stato del post | `.badge`, `.badge--published`… | `<Badge>` |
| Card | card degli articoli recenti e suggeriti | `.card` | `<PostCard>` |
| Tile | card dei topic | `.tile` | `<TopicTile>` |
| ListTile | righe dell'archivio | `.list-tile` | `<ListTile>` |
| Panel | i riquadri bianchi del contenuto | `.panel` | `<Panel>` |
| NavLink | card colorate della sidebar | `.nav-link` | `<NavLink>` |
| Field | ricerca e menu a tendina | `.field` | `<Field>` |

## Asset

Esportati dal Figma e pronti in `frontend/assets/`:

| Cartella | Contenuto |
|----------|-----------|
| `img/articoli/` | 6 foto per le copertine e il testo degli articoli (1200 px) |
| `img/logo/` | simbolo e scritta Habeetat Academy (SVG), logo weBeetle bianco per il footer (PNG) |
| `icons/` | icone pixel-art (mano, cerca, indietro, messaggi, robot dell'IA), frecce, chevron, social |

Le altre icone sono nella pagina "Icons" del Figma.

## Dove il design non decide: le scelte fatte

Cose che il Figma non definisce, e come le abbiamo risolte nella soluzione di riferimento.

1. **Mobile e tablet** non sono disegnati: sotto i 900 px la sidebar diventa una fascia in alto con le card scorrevoli (bonus del modulo HTML & CSS).
2. **Link 01–05 della sidebar**: portano alle sezioni del sito dell'Academy, <https://habeetat-academy.webeetle.com>; "Unisciti a noi" porta alla pagina di candidatura.
3. **Login**: nessuno. "Gestisci articoli" e "Scrivi" sono visibili a tutti, come nel design.
4. **Testo dell'articolo nell'editor**: una `textarea` in Markdown.
5. **Ordinamento**: Più recenti, Meno recenti, Titolo A–Z.
6. **Stati vuoti, errori, pagina non trovata**: messaggi semplici con gli stili del design system (`.empty-state`, `.error-message`).
7. **"In evidenza"**: il campo `featured` dell'articolo, uno solo alla volta.
8. **Categoria e tag**: ogni articolo ha 1 categoria (i topic) e più tag (i filtri dell'archivio). Cliccando un topic si filtra l'archivio per categoria.
9. **Bordo sfumato di "L'articolo in un minuto"**: gradiente verticale rosa → azzurro → verde acqua → giallo, con i colori del brand.
10. **"Preferenze cookie"** nel footer: tolto, il blog non usa cookie.
11. **Titoli delle card**: nel Figma "Titolo" è a 30 px, ma con titoli veri la card diventerebbe altissima; usiamo 20 px.
