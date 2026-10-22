-- =============================================================================
-- Dati di esempio del blog: 10 categorie, 15 tag e 24 articoli
-- (18 pubblicati, 4 bozze, 2 archiviati, come nella schermata Gestione post).
--
-- Si esegue dopo schema.sql:
--   mysql -u root -p blog < database/seed.sql
--
-- Nelle stringhe SQL l'apostrofo si scrive due volte: 'l''articolo'.
-- In MySQL anche la barra rovesciata: '\\' diventa \.
-- Le date sono in UTC, nel formato 'AAAA-MM-GG hh:mm:ss.mmm'.
-- =============================================================================


-- -----------------------------------------------------------------------------
-- Categorie (i "topic")
-- -----------------------------------------------------------------------------
INSERT INTO categories (id, position, slug, name, description, color) VALUES
  (1, 1, 'git-bash', 'Git & Bash', 'Versionare il codice e lavorare da riga di comando.', 'teal'),
  (2, 2, 'html-css', 'HTML & CSS', 'Struttura e stile: le fondamenta di ogni pagina web.', 'secondary'),
  (3, 3, 'javascript', 'JavaScript', 'Il linguaggio che rende interattivo il web.', 'tertiary'),
  (4, 4, 'database-sql', 'Database & SQL', 'Modellare e interrogare i dati con SQL.', 'amber'),
  (5, 5, 'nodejs', 'Node.js', 'Sviluppo server-side: API e logica applicativa.', 'teal'),
  (6, 6, 'react', 'React', 'Costruire interfacce moderne a componenti.', 'secondary'),
  (7, 7, 'ui-ux', 'UI/UX', 'Progettare esperienze utili, accessibili e belle.', 'tertiary'),
  (8, 8, 'testing', 'Testing', 'Verificare che il software faccia ciò che promette.', 'amber'),
  (9, 9, 'human-skills', 'Human Skills', 'Collaborare, comunicare e decidere insieme.', 'teal'),
  (10, 10, 'generale', 'Generale', 'Notizie e racconti dalla vita dell''Academy.', 'secondary');


-- -----------------------------------------------------------------------------
-- Tag (i filtri dell'archivio)
-- -----------------------------------------------------------------------------
INSERT INTO tags (id, slug, name) VALUES
  (1, 'git', 'Git'),
  (2, 'bash', 'Bash'),
  (3, 'html', 'HTML'),
  (4, 'css', 'CSS'),
  (5, 'javascript', 'JavaScript'),
  (6, 'database', 'Database'),
  (7, 'sql', 'SQL'),
  (8, 'node', 'Node'),
  (9, 'react', 'React'),
  (10, 'ui-ux', 'UI/UX'),
  (11, 'ux', 'UX'),
  (12, 'metodologia', 'Metodologia'),
  (13, 'testing', 'Testing'),
  (14, 'agile', 'Agile'),
  (15, 'carriera', 'Carriera');


-- -----------------------------------------------------------------------------
-- Articoli, dal più vecchio al più recente.
-- summary è un array JSON con i punti di "L'articolo in un minuto".
-- -----------------------------------------------------------------------------

-- 1. Il terminale non morde: i comandi Bash di base
INSERT INTO posts (id, slug, title, excerpt, cover_image, category_id, status, featured, summary, published_at, created_at, updated_at, content)
VALUES (
  1,
  'il-terminale-non-morde-comandi-bash-di-base',
  'Il terminale non morde: i comandi Bash di base',
  'Schermo nero, cursore che lampeggia, nessun pulsante. Il terminale spaventa all''inizio, ma bastano pochi comandi per sentirsi a casa.',
  'assets/img/articoli/lavagna-digitale.jpg',
  1,  -- Git & Bash
  'published',
  0,
  '["Il terminale permette di fare in pochi secondi operazioni che richiederebbero molti clic.", "Bash è la shell che useremo; su Windows si può usare Git Bash oppure WSL.", "pwd, mkdir, cd, touch e ls bastano per creare e navigare un progetto.", "cd .. sale di un livello e cd ~ riporta alla cartella home.", "rm cancella definitivamente: rileggi sempre il comando prima di premere Invio."]',
  '2026-02-09 07:00:00.000',
  '2026-02-03 15:20:00.000',
  '2026-02-09 07:00:00.000',
  '## Perché usare il terminale

Abituati come siamo a icone e finestre, aprire un terminale per la prima volta può sembrare un salto indietro nel tempo. Eppure chi sviluppa software lo usa ogni giorno: per installare strumenti, avviare progetti, usare Git, collegarsi ai server. Il motivo è semplice: con qualche parola scritta si fanno in un secondo operazioni che con il mouse richiederebbero decine di clic, e soprattutto si possono automatizzare.

La shell che useremo si chiama **Bash**. Su Linux è quasi sempre quella predefinita, su macOS si usa zsh, che per i comandi di base funziona allo stesso modo; su Windows si può usare Git Bash oppure WSL.

## I primi comandi

Ecco una piccola sessione di lavoro: creiamo una cartella per un progetto e un file al suo interno.

```bash
pwd                      # dove mi trovo?
mkdir sito-personale     # crea una cartella
cd sito-personale        # entra nella cartella
touch index.html         # crea un file vuoto
ls -l                    # elenca i file con i dettagli
```

Ogni riga è un comando seguito, a volte, da un **argomento** (su cosa agire) o da un''**opzione** (come agire, di solito preceduta da un trattino, come `-l`). Tutto ciò che segue il simbolo `#` è un commento e la shell lo ignora.

## Muoversi senza perdersi

Il file system è un albero di cartelle. Due scorciatoie da ricordare:

- `cd ..` sale di un livello, verso la cartella che contiene quella attuale;
- `cd ~` ti riporta nella tua cartella home, ovunque tu sia.

Se non ricordi come funziona un comando, su macOS e Linux `man nome-comando` apre il manuale (si esce premendo `q`). E non dimenticare il tasto **Tab**: completa i nomi di file e cartelle al posto tuo.

## Un avvertimento importante

Il terminale fa esattamente quello che gli chiedi, senza chiedere conferma. Il comando `rm` cancella i file definitivamente, senza passare dal cestino. Prima di premere Invio rileggi sempre il comando: è un''abitudine che ti salverà più di una volta.

> Il terminale non è difficile: è solo molto letterale.
'
);

-- 2. Installare l'ambiente di sviluppo: la guida delle scorse edizioni
INSERT INTO posts (id, slug, title, excerpt, cover_image, category_id, status, featured, summary, published_at, created_at, updated_at, content)
VALUES (
  2,
  'installare-ambiente-di-sviluppo-guida-scorse-edizioni',
  'Installare l''ambiente di sviluppo: la guida delle scorse edizioni',
  'La guida all''installazione usata nelle edizioni di Habeetat School: editor, Git e Node.js. Archiviata in attesa della nuova versione.',
  'assets/img/articoli/aula-habeetat.jpg',
  10,  -- Generale
  'archived',
  0,
  '["Guida d''archivio, usata nelle edizioni in cui il percorso si chiamava Habeetat School.", "Gli strumenti di base erano un editor di codice, Git e Node.js con npm.", "Gli installer vanno scaricati dai siti ufficiali; per Node.js meglio la versione LTS.", "git --version, node --version e npm --version verificano l''installazione.", "Nome ed email per Git si configurano una sola volta per computer."]',
  '2026-02-16 07:00:00.000',
  '2026-02-11 16:45:00.000',
  '2026-07-21 09:15:00.000',
  '## Perché questa guida è archiviata

Questa pagina raccoglie le istruzioni di installazione usate nelle scorse edizioni, quando il percorso si chiamava ancora Habeetat School. Gli strumenti cambiano in fretta e alcune indicazioni potrebbero non essere più aggiornate: per questo la guida è stata archiviata e verrà sostituita da una nuova versione. I concetti di fondo, però, restano validi.

## Gli strumenti

Per seguire il corso servivano tre strumenti, tutti gratuiti:

1. **un editor di codice**, per scrivere e organizzare i file del progetto;
2. **Git**, per tenere traccia delle modifiche e collaborare con gli altri;
3. **Node.js**, per eseguire JavaScript fuori dal browser, insieme a npm, il suo gestore di pacchetti.

Per ognuno conviene scaricare l''installer dal sito ufficiale, evitando siti di terze parti. Per Node.js la scelta consigliata era, ed è ancora, la versione LTS, quella con supporto a lungo termine.

## Verificare che tutto funzioni

Dopo l''installazione si apre un nuovo terminale e si controllano le versioni:

```bash
git --version
node --version
npm --version
```

Se ognuno dei comandi stampa un numero di versione, l''installazione è andata a buon fine. Se invece compare un messaggio come "command not found", di solito basta chiudere e riaprire il terminale; se il problema resta, probabilmente lo strumento non è stato installato correttamente oppure non si trova nel PATH, l''elenco delle cartelle in cui la shell cerca i programmi.

## Il primo giorno con Git

Una volta installato Git si configurano nome ed email, che compariranno in ogni commit:

- `git config --global user.name "Nome Cognome"`
- `git config --global user.email "tu@esempio.it"`

Si fa una volta sola per computer. Con `git config --list` si controlla che i valori siano stati salvati.

> Un ambiente ben preparato è metà del lavoro: il primo giorno di lezione si comincia subito a scrivere codice.
'
);

-- 3. Commit, branch e merge: Git senza paura
INSERT INTO posts (id, slug, title, excerpt, cover_image, category_id, status, featured, summary, published_at, created_at, updated_at, content)
VALUES (
  3,
  'commit-branch-e-merge-git-senza-paura',
  'Commit, branch e merge: Git senza paura',
  'Git ti permette di tornare indietro nel tempo e di provare idee senza rompere niente. Tre concetti per capirlo davvero: commit, branch e merge.',
  'assets/img/articoli/tavolo-post-it.jpg',
  1,  -- Git & Bash
  'published',
  0,
  '["Git è un sistema di controllo di versione che registra la storia di un progetto.", "Un commit è una fotografia dei file con un messaggio che spiega cosa è cambiato.", "Un branch permette di provare modifiche senza toccare il ramo principale.", "Il merge unisce il lavoro di due branch; i conflitti si risolvono a mano."]',
  '2026-02-23 07:00:00.000',
  '2026-02-18 14:10:00.000',
  '2026-02-24 10:30:00.000',
  '## Un salvataggio con la memoria

Hai mai salvato un file come `relazione-finale-v2-DEFINITIVA.docx`? Git nasce per risolvere proprio questo problema. È un **sistema di controllo di versione**: registra la storia del tuo progetto, ti dice chi ha cambiato cosa e quando, e ti permette di tornare a una versione precedente se qualcosa va storto.

Per usarlo bene bastano tre concetti.

## Commit: una fotografia del progetto

Un **commit** è una fotografia dello stato dei file in un certo momento, accompagnata da un messaggio che spiega cosa è cambiato. Prima di scattarla scegli cosa includere con `git add`: questa zona intermedia si chiama *staging area*.

Un buon messaggio di commit è breve e descrive l''intenzione: "Aggiunge il modulo di contatto" è molto più utile di "modifiche varie".

## Branch: strade parallele

Un **branch** è una linea di sviluppo separata. Immagina di voler provare un nuovo menu senza rischiare di rompere il sito che funziona: crei un branch, lavori lì e il ramo principale resta intatto.

```bash
git switch -c nuovo-menu      # crea il branch e ci si sposta
git add index.html
git commit -m "Aggiunge il nuovo menu"
git switch main               # torna al ramo principale
git merge nuovo-menu          # porta le modifiche su main
```

In alcuni progetti il ramo principale si chiama `master` invece di `main`: il funzionamento è lo stesso.

## Merge: unire il lavoro

Il **merge** unisce il lavoro di un branch in un altro. Quasi sempre Git ci riesce da solo. A volte, però, due persone hanno modificato la stessa riga dello stesso file: è un **conflitto**. Niente panico: Git segna le parti in conflitto nel file, tu scegli quale versione tenere e poi fai un nuovo commit.

Riassumendo:

- **commit** significa salvare una fotografia con un messaggio;
- **branch** significa lavorare in parallelo senza disturbare gli altri;
- **merge** significa riunire le strade quando il lavoro è pronto.

Una volta capiti questi tre concetti, il resto di Git è soprattutto pratica.
'
);

-- 4. Accessibilità: progettare per tutte le persone
INSERT INTO posts (id, slug, title, excerpt, cover_image, category_id, status, featured, summary, published_at, created_at, updated_at, content)
VALUES (
  4,
  'accessibilita-progettare-per-tutte-le-persone',
  'Accessibilità: progettare per tutte le persone',
  'Un sito accessibile funziona per chi usa uno screen reader, la sola tastiera o uno schermo piccolo. E quasi sempre diventa migliore per tutti.',
  'assets/img/articoli/post-it-rossi.jpg',
  7,  -- UI/UX
  'published',
  0,
  '["Un''interfaccia accessibile può essere usata da tutte le persone, anche con disabilità.", "Le immagini hanno bisogno di un testo alternativo; quelle decorative di un alt vuoto.", "Ogni campo di un modulo deve avere un''etichetta collegata tramite for e id.", "Per le azioni si usa button, che funziona già con la tastiera.", "I miglioramenti di accessibilità rendono l''esperienza migliore per tutti."]',
  '2026-03-02 07:00:00.000',
  '2026-02-25 17:05:00.000',
  '2026-03-02 07:00:00.000',
  '## Che cosa significa accessibile

Un''interfaccia è **accessibile** quando può essere usata da tutte le persone, comprese quelle con disabilità visive, motorie, uditive o cognitive. Pensa a chi naviga con uno screen reader, un programma che legge ad alta voce il contenuto della pagina; a chi non usa il mouse e si sposta solo con la tastiera; a chi legge da uno smartphone sotto il sole.

L''accessibilità non è un extra da aggiungere alla fine: è una parte della qualità di un prodotto, come la velocità o l''assenza di bug.

## Quattro abitudini da prendere subito

- **Testi alternativi per le immagini.** L''attributo `alt` descrive l''immagine a chi non può vederla. Se l''immagine è solo decorativa, si lascia vuoto.
- **Contrasto sufficiente.** Un testo grigio chiaro su sfondo bianco può sembrare elegante, ma per molte persone è difficile da leggere.
- **Etichette per i campi dei moduli.** Ogni campo deve avere un''etichetta collegata, non solo un testo segnaposto che sparisce mentre scrivi.
- **Navigazione da tastiera.** Prova a usare la tua pagina solo con Tab e Invio: riesci a raggiungere tutto?

## Un esempio concreto

```html
<img src="squadra.jpg" alt="Cinque ragazzi discutono davanti a una lavagna">

<label for="email">La tua email</label>
<input type="email" id="email" name="email">

<button type="submit">Iscriviti</button>
```

L''attributo `for` dell''etichetta corrisponde all''`id` del campo: così lo screen reader sa cosa leggere e, cliccando sul testo, il cursore entra nel campo. Per le azioni si usa `<button>`, non un `<div>` reso cliccabile: il pulsante funziona già con la tastiera, senza codice aggiuntivo.

## Progettare per tutti conviene a tutti

> Quando progetti per chi ha più difficoltà, migliori l''esperienza di chiunque.

I sottotitoli aiutano chi non sente, ma anche chi guarda un video in treno senza cuffie. Un buon contrasto aiuta chi ha problemi di vista, ma anche chi usa il telefono all''aperto. È questo il bello dell''accessibilità: ogni miglioramento si moltiplica.
'
);

-- 5. HTML semantico: perché un div non basta
INSERT INTO posts (id, slug, title, excerpt, cover_image, category_id, status, featured, summary, published_at, created_at, updated_at, content)
VALUES (
  5,
  'html-semantico-perche-un-div-non-basta',
  'HTML semantico: perché un div non basta',
  'I tag semantici come header, main e footer dicono a browser, motori di ricerca e screen reader cosa rappresenta ogni parte della pagina.',
  'assets/img/articoli/workshop-tavolo.jpg',
  2,  -- HTML & CSS
  'published',
  0,
  '["Un div è solo una scatola: non dice nulla sul significato del contenuto.", "Tag come header, nav, main, article e footer descrivono la struttura della pagina.", "Il tag main va usato una sola volta per pagina.", "L''HTML semantico migliora accessibilità, SEO e manutenzione del codice."]',
  '2026-03-09 07:00:00.000',
  '2026-03-04 16:30:00.000',
  '2026-03-09 07:00:00.000',
  '## Il problema dei div

Con i `<div>` si può costruire qualsiasi layout. Il problema è che un `<div>` non dice nulla sul suo contenuto: è solo una scatola. Una pagina fatta solo di `<div>` può sembrare perfetta a occhio, ma per un browser, un motore di ricerca o uno screen reader è un elenco di scatole tutte uguali. Un po'' come un libro senza capitoli né titoli: il testo c''è, ma orientarsi è faticoso.

L''**HTML semantico** risolve questo problema: usa tag che descrivono il *significato* del contenuto, non il suo aspetto.

## I tag da conoscere

- `<header>`: l''intestazione della pagina o di una sezione, con logo e titolo;
- `<nav>`: il menu di navigazione principale;
- `<main>`: il contenuto principale, uno solo per pagina;
- `<article>`: un contenuto che ha senso anche da solo, come un post del blog;
- `<section>`: una sezione tematica, di solito con un proprio titolo;
- `<footer>`: il piè di pagina, con contatti e link utili.

Attenzione: i tag semantici non cambiano l''aspetto della pagina. Un `<nav>` senza CSS si vede esattamente come un `<div>`: la differenza sta nel significato, non nello stile.

## Un esempio: la pagina di un blog

```html
<header>
  <h1>Il blog dell''Academy</h1>
  <nav><a href="/">Home</a> <a href="/articoli">Articoli</a></nav>
</header>
<main>
  <article>
    <h2>Il terminale non morde</h2>
    <p>Pochi comandi per iniziare a usare Bash.</p>
  </article>
</main>
<footer>Contatti e informazioni</footer>
```

Leggendo il codice capisci subito la struttura, anche senza vedere la pagina. Ed è proprio quello che succede a uno screen reader: può saltare direttamente al contenuto principale o elencare i titoli.

## Tre buone ragioni

1. **Accessibilità**: le tecnologie assistive usano i tag semantici per orientarsi.
2. **SEO**: i motori di ricerca capiscono meglio cosa è importante nella pagina.
3. **Manutenzione**: chi leggerà il tuo codice tra sei mesi, magari tu stesso, ti ringrazierà.

Una regola pratica: prima di scrivere un `<div>`, chiediti se esiste un tag che descrive meglio quel contenuto. Spesso la risposta è sì. Il `<div>` resta utilissimo, ma come scelta consapevole, non come abitudine.
'
);

-- 6. Chiedere aiuto è una competenza
INSERT INTO posts (id, slug, title, excerpt, cover_image, category_id, status, featured, summary, published_at, created_at, updated_at, content)
VALUES (
  6,
  'chiedere-aiuto-e-una-competenza',
  'Chiedere aiuto è una competenza',
  'Restare bloccati per ore non fa di te uno sviluppatore migliore. Saper chiedere aiuto nel modo giusto, invece, sì. Ecco come farlo.',
  'assets/img/articoli/cartellone-territorio.jpg',
  9,  -- Human Skills
  'published',
  0,
  '["Chiedere aiuto è una competenza apprezzata nei team di sviluppo, non una debolezza.", "Prova da solo per circa 20 minuti, poi chiedi: tentare insegna, bloccarsi troppo no.", "Una buona domanda include obiettivo, errore completo, tentativi fatti e codice minimo.", "Spiegare il problema ad alta voce spesso porta alla soluzione: è il rubber duck debugging."]',
  '2026-03-16 07:00:00.000',
  '2026-03-11 13:45:00.000',
  '2026-03-16 07:00:00.000',
  '## Il mito di chi fa tutto da solo

Molti principianti pensano che chiedere aiuto sia un segno di debolezza. Così passano ore davanti allo stesso errore, si scoraggiano e a volte mollano. Nei team di sviluppo succede l''opposto: chi sa chiedere bene è considerato una risorsa preziosa, perché sblocca il proprio lavoro e spesso anche quello degli altri.

Chiedere aiuto non è un ripiego. È una competenza e, come tutte le competenze, si allena.

## Prima di chiedere: la regola dei 20 minuti

Un buon compromesso è darsi un tempo limite. Prova da solo per una ventina di minuti: rileggi il messaggio di errore, cerca nella documentazione, prova a isolare il problema. Se dopo quel tempo sei ancora fermo, chiedi. Non prima, perché tentare ti fa imparare; non molto dopo, perché restare bloccati troppo a lungo spreca energie e motivazione.

## Come fare una buona domanda

Una domanda chiara ottiene una risposta veloce. Prova a includere sempre:

- **cosa stai cercando di fare**, cioè l''obiettivo, non solo il passaggio che non funziona;
- **cosa succede invece**, con il messaggio di errore copiato per intero;
- **cosa hai già provato**, così nessuno ti suggerisce le stesse cose;
- **il codice minimo** necessario per riprodurre il problema.

![Un ragazzo spiega un problema davanti alla lavagna digitale in aula](assets/img/articoli/lavagna-digitale.jpg)

Spesso succede una cosa curiosa: mentre scrivi la domanda in modo ordinato, trovi la soluzione da solo. Gli sviluppatori la chiamano *rubber duck debugging*: spiegare il problema ad alta voce, anche a una paperella di gomma, aiuta a vederlo con occhi nuovi.

## E dopo la risposta

> Una domanda fatta bene aiuta chi la fa, chi risponde e chi la leggerà dopo.

Quando trovi la soluzione, prenditi un minuto per capire *perché* funziona, invece di copiarla e basta. E se qualcun altro ti chiede aiuto, ricorda com''eri tu all''inizio: la pazienza è contagiosa, proprio come il suo contrario.
'
);

-- 7. Flexbox in cinque minuti: allineare senza impazzire
INSERT INTO posts (id, slug, title, excerpt, cover_image, category_id, status, featured, summary, published_at, created_at, updated_at, content)
VALUES (
  7,
  'flexbox-in-cinque-minuti',
  'Flexbox in cinque minuti: allineare senza impazzire',
  'Centrare un elemento con il CSS era un incubo. Con Flexbox bastano poche proprietà: ecco quelle da sapere per costruire i primi layout.',
  'assets/img/articoli/tavolo-post-it.jpg',
  2,  -- HTML & CSS
  'published',
  0,
  '["Flexbox è un modello di layout CSS per disporre elementi in riga o in colonna.", "Le proprietà principali si scrivono sul contenitore, a partire da display: flex.", "justify-content agisce sull''asse principale, align-items su quello trasversale.", "Con flex-direction: column i due assi si scambiano.", "Per centrare tutto bastano display: flex e justify-content e align-items a center."]',
  '2026-03-23 07:00:00.000',
  '2026-03-18 15:40:00.000',
  '2026-03-25 08:20:00.000',
  '## Il problema dell''allineamento

Per anni centrare un elemento in una pagina web è stato quasi una barzelletta tra sviluppatori. Poi è arrivato **Flexbox**, un modello di layout del CSS pensato per disporre elementi su una riga o su una colonna, distribuendo lo spazio in modo intelligente.

L''idea è semplice: c''è un **contenitore** (il *flex container*) e ci sono i suoi **figli diretti** (i *flex item*). Le proprietà principali si scrivono sul contenitore.

## Le proprietà essenziali

```css
.menu {
  display: flex;
  flex-direction: row;            /* in riga (valore predefinito) */
  justify-content: space-between; /* distribuzione sull''asse principale */
  align-items: center;            /* allineamento sull''asse trasversale */
  gap: 1rem;                      /* spazio tra gli elementi */
}
```

Con queste poche righe i link di un menu si dispongono in orizzontale, ben distanziati e centrati verticalmente. Esistono anche proprietà da scrivere sui singoli figli, come `flex-grow`, che indica quanta parte dello spazio libero un elemento può occupare.

## Due assi da non confondere

Il segreto di Flexbox è capire che ci sono due assi:

- l''**asse principale** segue `flex-direction`: orizzontale con `row`, verticale con `column`. Su questo asse lavora `justify-content`;
- l''**asse trasversale** è perpendicolare al principale. Su questo asse lavora `align-items`.

Quindi, se imposti `flex-direction: column`, i ruoli si scambiano: `justify-content` agisce in verticale e `align-items` in orizzontale. È l''errore più comune all''inizio, e ricordarlo ti farà risparmiare parecchi tentativi.

## Il trucco per centrare tutto

Vuoi centrare un elemento sia in orizzontale sia in verticale? Sul contenitore bastano tre dichiarazioni: `display: flex`, `justify-content: center` e `align-items: center`. Ricorda solo che il contenitore deve avere un''altezza, altrimenti non c''è spazio verticale in cui centrare.

> Il modo migliore per imparare Flexbox è giocarci: apri gli strumenti per sviluppatori del browser e cambia i valori in tempo reale.

Per i layout a due dimensioni, con righe e colonne insieme, esiste un altro strumento, **CSS Grid**. Ma questa è un''altra storia.
'
);

-- 8. Come si studia programmazione: piccoli passi, ogni giorno
INSERT INTO posts (id, slug, title, excerpt, cover_image, category_id, status, featured, summary, published_at, created_at, updated_at, content)
VALUES (
  8,
  'come-si-studia-programmazione-piccoli-passi',
  'Come si studia programmazione: piccoli passi, ogni giorno',
  'Non serve studiare otto ore di fila. Per imparare a programmare funzionano meglio sessioni brevi, regolari e con le mani sulla tastiera.',
  'assets/img/articoli/cartellone-territorio.jpg',
  9,  -- Human Skills
  'published',
  0,
  '["Per imparare a programmare bisogna scrivere codice, non solo leggere o guardare video.", "Sessioni brevi e quotidiane funzionano meglio di lunghe maratone occasionali.", "Rompere il codice di proposito e spiegarlo ad altri aiuta a capirlo davvero.", "La confusione fa parte dell''apprendimento: a volte serve solo una pausa.", "Il venerdì di consolidamento a fine modulo è un allenamento, non un esame."]',
  '2026-03-30 07:00:00.000',
  '2026-03-25 18:10:00.000',
  '2026-03-30 07:00:00.000',
  '## Leggere non basta

Programmare è come suonare uno strumento: puoi leggere tutti i libri del mondo sulla chitarra, ma se non la prendi in mano non impari a suonare. Lo stesso vale per il codice. Guardare un video tutorial dà la sensazione di aver capito, ma la prova vera arriva quando chiudi il video e provi a rifare tutto da solo.

## Il metodo dei piccoli passi

Ecco alcune abitudini che funzionano con quasi tutti:

1. **Sessioni brevi e frequenti.** Trenta minuti al giorno valgono più di cinque ore la domenica: il cervello consolida ciò che impara anche mentre riposa.
2. **Scrivi il codice, non copiarlo.** Anche quando segui un esempio, riscrivilo a mano: le dita imparano insieme alla testa.
3. **Rompi le cose di proposito.** Cambia un valore, cancella una riga, osserva l''errore. Capire perché qualcosa non funziona insegna moltissimo.
4. **Spiega a qualcuno.** Se riesci a spiegare un concetto a un amico, l''hai capito davvero.
5. **Costruisci qualcosa di tuo.** Una pagina per il tuo gruppo musicale, una lista della spesa, un quiz: un progetto personale motiva più di qualsiasi esercizio.

## Gestire la frustrazione

Arriverà il momento in cui niente funziona e ti sembrerà di non essere portato. Succede a tutti, anche a chi programma da anni.

> Sentirsi confusi non significa che stai sbagliando: spesso significa che stai imparando qualcosa di nuovo.

Quando succede, fai una pausa, cammina, torna dopo. Molti problemi si risolvono quasi da soli dopo un caffè o una notte di sonno.

## Il ruolo del consolidamento

Nel nostro percorso il venerdì pomeriggio alla fine di ogni modulo è dedicato proprio a questo: esercizi per fissare quanto visto a lezione. Non è un esame, è un allenamento. Sfruttalo per fare domande, rifare gli esercizi che ti avevano messo in difficoltà e confrontarti con gli altri. Imparare insieme è più veloce e molto più divertente.
'
);

-- 9. Le basi di JavaScript: variabili, funzioni e array
INSERT INTO posts (id, slug, title, excerpt, cover_image, category_id, status, featured, summary, published_at, created_at, updated_at, content)
VALUES (
  9,
  'le-basi-di-javascript-variabili-funzioni-array',
  'Le basi di JavaScript: variabili, funzioni e array',
  'Tre mattoni fondamentali per iniziare con JavaScript: variabili per ricordare, funzioni per riutilizzare, array per gestire liste di dati.',
  'assets/img/articoli/lavagna-digitale.jpg',
  3,  -- JavaScript
  'published',
  0,
  '["JavaScript rende interattive le pagine web e, con Node.js, gira anche sui server.", "Si usa const per i valori fissi e let per quelli che cambiano; var è da evitare.", "Le funzioni ricevono parametri e restituiscono un risultato riutilizzabile.", "filter e reduce permettono di lavorare sugli array in modo chiaro e compatto.", "La console del browser è il posto più rapido per fare i primi esercizi."]',
  '2026-04-13 07:00:00.000',
  '2026-04-08 14:00:00.000',
  '2026-04-13 07:00:00.000',
  '## Il linguaggio del web

JavaScript è il linguaggio che rende interattive le pagine web: apre menu, controlla i moduli, aggiorna i contenuti senza ricaricare la pagina. Grazie a Node.js gira anche fuori dal browser, sui server. Impararlo bene significa poter lavorare su tutte le parti di un''applicazione. Si comincia da tre concetti.

## Variabili: dare un nome ai dati

Una variabile è un''etichetta che diamo a un valore per poterlo riusare. In JavaScript moderno si usano due parole chiave:

- `const` per valori che non verranno riassegnati, ed è la scelta predefinita;
- `let` per valori che cambieranno nel tempo, come un contatore.

La vecchia parola chiave `var` si trova ancora in molti tutorial, ma ha comportamenti poco intuitivi: meglio evitarla.

## Funzioni e array

Una **funzione** è un blocco di codice con un nome, che riceve dei dati in ingresso (i parametri) e restituisce un risultato. Un **array** è una lista ordinata di valori. Insieme fanno grandi cose:

```js
const voti = [7, 5, 6, 9];

function media(numeri) {
  const somma = numeri.reduce((totale, n) => totale + n, 0);
  return somma / numeri.length;
}

const sufficienti = voti.filter((voto) => voto >= 6);
console.log(media(voti)); // 6.75
console.log(sufficienti); // [7, 6, 9]
```

Il metodo `filter` crea un nuovo array con i soli elementi che rispettano una condizione; `reduce` "riduce" un array a un singolo valore, in questo caso la somma. Le funzioni scritte con `=>` si chiamano **arrow function**: sono un modo compatto per scrivere funzioni brevi.

## Come esercitarsi

Per iniziare non serve installare niente: apri il browser, premi F12 (o Cmd+Option+I su Mac) e vai nella scheda **Console**. Puoi scrivere JavaScript e vedere subito il risultato. Prova a modificare l''esempio: calcola il voto più alto, conta le insufficienze, aggiungi un nuovo voto con `push`. Quando qualcosa non funziona, leggi con calma il messaggio di errore in rosso: indica quasi sempre il tipo di problema e la riga in cui si trova.

> Ogni concetto di JavaScript che imparerai dopo, da Node.js a React, si appoggia su questi tre mattoni.
'
);

-- 10. Il modello relazionale spiegato con una biblioteca
INSERT INTO posts (id, slug, title, excerpt, cover_image, category_id, status, featured, summary, published_at, created_at, updated_at, content)
VALUES (
  10,
  'il-modello-relazionale-spiegato-con-una-biblioteca',
  'Il modello relazionale spiegato con una biblioteca',
  'Tabelle, righe, chiavi primarie e chiavi esterne: capire i database relazionali è più facile se immagini lo schedario di una biblioteca.',
  'assets/img/articoli/tavolo-post-it.jpg',
  4,  -- Database & SQL
  'published',
  0,
  '["Un database relazionale organizza i dati in tabelle collegate tra loro.", "Ogni tabella ha colonne, righe e una chiave primaria che identifica ogni riga.", "Le chiavi esterne collegano le tabelle senza duplicare i dati.", "Con JOIN una query SQL ricompone le informazioni di più tabelle.", "La normalizzazione evita le duplicazioni: ogni informazione sta in un solo posto."]',
  '2026-04-20 07:00:00.000',
  '2026-04-15 16:15:00.000',
  '2026-04-21 09:40:00.000',
  '## Perché servono i database

Quasi ogni applicazione deve ricordare qualcosa: gli utenti registrati, i prodotti di un negozio, i post di un blog. Questi dati vivono in un **database**. Il tipo più diffuso è il database **relazionale**, in cui i dati sono organizzati in tabelle collegate tra loro. Il linguaggio per crearle e interrogarle si chiama **SQL**.

## Tabelle, righe e colonne

Immagina lo schedario di una biblioteca, con un cassetto per i libri e uno per i lettori. In un database relazionale ogni cassetto è una **tabella**:

- ogni **colonna** è un''informazione, come titolo, autore o anno;
- ogni **riga** è un elemento concreto, cioè un libro preciso;
- la **chiave primaria** è un identificativo unico per ogni riga, come il numero di inventario.

Ogni colonna ha anche un **tipo**: testo, numero intero, data. Il tipo aiuta il database a controllare i valori inseriti e a ordinarli nel modo corretto.

## Le relazioni

E se volessimo sapere chi ha preso in prestito un libro? Non copiamo i dati del lettore nella scheda del libro: creiamo una tabella dei prestiti che *rimanda* alle altre due. Questo rimando si chiama **chiave esterna**.

```sql
CREATE TABLE prestiti (
  id INTEGER PRIMARY KEY,
  libro_id INTEGER REFERENCES libri(id),
  lettore_id INTEGER REFERENCES lettori(id),
  data_prestito DATE
);

SELECT lettori.nome, libri.titolo
FROM prestiti
JOIN libri ON libri.id = prestiti.libro_id
JOIN lettori ON lettori.id = prestiti.lettore_id;
```

La query con `JOIN` ricompone le informazioni: per ogni prestito recupera il nome del lettore e il titolo del libro.

## Perché non una tabella unica?

Si potrebbe mettere tutto in un''unica tabella, ripetendo nome e telefono del lettore a ogni prestito. Ma se il lettore cambia numero, bisognerebbe aggiornarlo in decine di righe, con il rischio di dimenticarne qualcuna e ritrovarsi con dati contraddittori. Organizzare le tabelle in modo da evitare queste duplicazioni si chiama **normalizzazione** ed è uno dei principi chiave del modello relazionale.

> Ogni informazione in un solo posto: è la regola che rende un database affidabile.
'
);

-- 11. Scrum in dieci minuti: sprint, planning e retrospettiva
INSERT INTO posts (id, slug, title, excerpt, cover_image, category_id, status, featured, summary, published_at, created_at, updated_at, content)
VALUES (
  11,
  'scrum-in-dieci-minuti',
  'Scrum in dieci minuti: sprint, planning e retrospettiva',
  'Sprint, product backlog, daily, review e retrospettiva: le parole di Scrum spiegate in modo semplice, per arrivare preparati alla fase di progetto.',
  'assets/img/articoli/workshop-tavolo.jpg',
  10,  -- Generale
  'published',
  0,
  '["Scrum è un framework agile che divide il lavoro in cicli brevi chiamati sprint.", "I ruoli sono tre: Product Owner, Scrum Master e Developers.", "Gli eventi principali sono sprint planning, daily scrum, sprint review e retrospettiva.", "Una board con colonne come Da fare, In corso e Fatto rende visibile il lavoro.", "Scrum premia la trasparenza: i problemi emergono presto, quando costano poco."]',
  '2026-04-27 07:00:00.000',
  '2026-04-22 11:30:00.000',
  '2026-04-27 07:00:00.000',
  '## Cos''è Scrum

Scrum è un **framework agile** per organizzare il lavoro di un team. Invece di pianificare tutto all''inizio e consegnare dopo mesi, il lavoro viene diviso in cicli brevi, chiamati **sprint**, che durano al massimo un mese e spesso una o due settimane. Alla fine di ogni sprint il team ha qualcosa di funzionante da mostrare e può correggere la rotta.

È molto usato nelle aziende software, ed è anche il modo in cui si lavora nella fase di progetto che chiude il nostro percorso.

## Ruoli ed eventi

I ruoli sono tre:

- **Product Owner**: decide le priorità, cioè cosa conviene costruire prima per dare più valore;
- **Scrum Master**: aiuta il team a seguire il metodo e a rimuovere gli ostacoli;
- **Developers**: le persone che costruiscono concretamente il prodotto.

Gli eventi scandiscono ogni sprint:

1. **Sprint planning**: il team sceglie dal *product backlog*, la lista ordinata di tutto ciò che serve, le attività da completare;
2. **Daily scrum**: un incontro di quindici minuti al giorno per allinearsi e far emergere i blocchi;
3. **Sprint review**: alla fine si mostra il lavoro fatto e si raccolgono feedback;
4. **Sprint retrospective**: il team riflette su *come* ha lavorato e decide cosa migliorare.

![Post-it colorati raggruppati su un tavolo, come le attività di una board](assets/img/articoli/tavolo-post-it.jpg)

## La board

Molti team visualizzano il lavoro su una board divisa in colonne, per esempio "Da fare", "In corso" e "Fatto". Ogni attività è un post-it, o una card digitale, che si sposta da sinistra a destra. Basta uno sguardo per capire a che punto è lo sprint.

## Perché funziona

> Scrum non elimina i problemi: li rende visibili presto, quando correggerli costa poco.

Il bello di Scrum è che premia la trasparenza: se qualcosa si blocca, lo si dice subito. Per chi è alle prime armi è una lezione preziosa, che vale anche fuori dal codice.
'
);

-- 12. L'event loop di Node.js spiegato semplice
INSERT INTO posts (id, slug, title, excerpt, cover_image, category_id, status, featured, summary, published_at, created_at, updated_at, content)
VALUES (
  12,
  'l-event-loop-di-node-js-spiegato-semplice',
  'L''event loop di Node.js spiegato semplice',
  'Node.js esegue il codice su un solo thread eppure gestisce migliaia di richieste. Il segreto è l''event loop: proviamo a capirlo con l''esempio di un bar.',
  'assets/img/articoli/post-it-rossi.jpg',
  5,  -- Node.js
  'published',
  0,
  '["Node.js esegue il codice JavaScript su un singolo thread, una cosa alla volta.", "Le operazioni lente vengono delegate e le loro callback messe in coda.", "L''event loop esegue le callback in coda quando il codice in corso è terminato.", "Anche un setTimeout di zero millisecondi viene eseguito dopo il codice sincrono.", "I calcoli pesanti e sincroni bloccano l''event loop: meglio le funzioni asincrone."]',
  '2026-05-11 07:00:00.000',
  '2026-05-06 15:50:00.000',
  '2026-05-11 07:00:00.000',
  '## Un solo cameriere, tanti clienti

Immagina un bar con un solo cameriere. Prende l''ordinazione del primo cliente, la passa alla macchina del caffè e, invece di restare fermo ad aspettare, va subito al tavolo successivo. Quando un caffè è pronto, torna a consegnarlo.

Node.js funziona così. Il codice JavaScript viene eseguito su un **singolo thread**, cioè una cosa alla volta. Le operazioni lente, come leggere un file, interrogare un database o chiamare un''API, vengono delegate al sistema. Quando sono completate, la loro funzione di callback viene messa in coda. L''**event loop** è il meccanismo che controlla continuamente: il codice in corso è finito? C''è qualcosa in coda da eseguire?

## Vediamolo in azione

```js
console.log("1. Prendo l''ordinazione");

setTimeout(() => {
  console.log("3. Il caffè è pronto");
}, 0);

console.log("2. Servo il tavolo successivo");
```

Anche se il timer è di zero millisecondi, l''output sarà 1, 2, 3. La callback di `setTimeout` non viene eseguita subito: va in coda e aspetta che il codice in corso sia terminato. Solo allora l''event loop la prende e la esegue.

## Perché è importante

Questo modello rende Node.js molto efficiente per le applicazioni che passano gran parte del tempo ad *aspettare*: server web, chat, API. Mentre una richiesta attende il database, Node.js può servirne altre.

C''è però un rovescio della medaglia:

- se scrivi un calcolo molto pesante e sincrono, blocchi il cameriere: nessun altro cliente viene servito finché non hai finito;
- per questo in Node.js si preferiscono le versioni **asincrone** delle funzioni, che restituiscono subito il controllo all''event loop;
- le parole chiave `async` e `await` permettono di scrivere codice asincrono che si legge quasi come codice sequenziale.

## In sintesi

> Non bloccare l''event loop: è la regola numero uno di chi scrive codice Node.js.

Capire l''event loop ti aiuta a prevedere l''ordine in cui le cose accadono e a scovare bug che altrimenti sembrerebbero misteriosi. Prova a modificare l''esempio aggiungendo altri `setTimeout` con tempi diversi e indovina l''ordine prima di eseguirlo.
'
);

-- 13. Il tuo primo server con Express
INSERT INTO posts (id, slug, title, excerpt, cover_image, category_id, status, featured, summary, published_at, created_at, updated_at, content)
VALUES (
  13,
  'il-tuo-primo-server-con-express',
  'Il tuo primo server con Express',
  'Con Express bastano poche righe per creare un server web con Node.js. Installazione, prima rotta e avvio: tutto in un unico esempio.',
  'assets/img/articoli/aula-habeetat.jpg',
  5,  -- Node.js
  'draft',
  0,
  '["Express è un framework minimale per creare server web con Node.js.", "npm init -y e npm install express preparano il progetto.", "app.get definisce una rotta, app.listen mette il server in ascolto su una porta.", "Il server si ferma con Ctrl+C; node --watch lo riavvia a ogni salvataggio."]',
  NULL,
  '2026-05-13 15:00:00.000',
  '2026-05-20 17:40:00.000',
  '## Cos''è Express

Node.js permette di creare un server web anche da solo, ma il codice diventa presto lungo e ripetitivo. **Express** è un framework minimale che semplifica il lavoro: gestisce le rotte, le richieste e le risposte con poche righe. È uno dei pacchetti più usati dell''intero ecosistema npm e lo incontrerai nel modulo dedicato a Node.js, insieme all''event loop e a npm.

## Installazione

In una cartella vuota, dal terminale, creiamo un progetto e installiamo Express:

- `npm init -y` crea il file `package.json`;
- `npm install express` scarica Express nella cartella `node_modules` e lo aggiunge alle dipendenze del progetto.

Non modificare mai a mano i file dentro `node_modules`: vengono ricreati a ogni installazione. Per lo stesso motivo questa cartella non va salvata nel repository Git, ma elencata nel file `.gitignore`.

## Il primo server

Crea un file `server.js` con questo contenuto:

```js
const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Ciao dal mio primo server!");
});

app.listen(3000, () => {
  console.log("Server in ascolto su http://localhost:3000");
});
```

Avvialo con `node server.js` e apri il browser all''indirizzo indicato. Ecco cosa succede:

1. `app.get` definisce una **rotta**: quando arriva una richiesta GET all''indirizzo `/`, viene eseguita la funzione;
2. `req` contiene i dati della richiesta, mentre `res` serve a costruire la risposta;
3. `app.listen` mette il server in ascolto sulla porta 3000.

Prova a cambiare il testo della risposta, riavvia il server e ricarica la pagina: vedere subito l''effetto delle proprie modifiche è il modo migliore per capire come funziona.

Mentre il server è acceso, il terminale resta occupato: per fermarlo premi **Ctrl+C**. Ogni volta che modifichi il codice devi riavviarlo, oppure puoi lanciarlo con `node --watch server.js`, che lo riavvia automaticamente a ogni salvataggio.

## Da completare

> Bozza in lavorazione: aggiungere un esempio di rotta che restituisce JSON con `res.json()` e una sezione sui parametri nell''URL.

Prima della pubblicazione, ricordarsi anche di collegare questo articolo a quello sull''event loop: è proprio grazie all''event loop che un server Express riesce a gestire tante richieste contemporaneamente senza bloccarsi.
'
);

-- 14. Componenti e props: pensare in React
INSERT INTO posts (id, slug, title, excerpt, cover_image, category_id, status, featured, summary, published_at, created_at, updated_at, content)
VALUES (
  14,
  'componenti-e-props-pensare-in-react',
  'Componenti e props: pensare in React',
  'In React un''interfaccia è un insieme di mattoncini riutilizzabili. Capire componenti e props è il primo passo per costruire app moderne.',
  'assets/img/articoli/post-it-rossi.jpg',
  6,  -- React
  'published',
  0,
  '["In React un''interfaccia è fatta di componenti, funzioni che restituiscono JSX.", "Le props sono i dati che un componente riceve, come i parametri di una funzione.", "In JSX si usa className e le parentesi graffe inseriscono valori JavaScript.", "I nomi dei componenti iniziano con la maiuscola e le props sono in sola lettura.", "Disegnare riquadri sull''interfaccia aiuta a individuare i componenti."]',
  '2026-05-25 07:00:00.000',
  '2026-05-20 14:25:00.000',
  '2026-05-26 08:10:00.000',
  '## L''interfaccia come un set di mattoncini

Guarda una pagina qualsiasi: un''intestazione, una lista di articoli, ognuno con titolo, immagine e pulsante. **React**, la libreria JavaScript per costruire interfacce, ti chiede di vederla come un insieme di pezzi riutilizzabili: i **componenti**.

Un componente è una funzione JavaScript che restituisce ciò che deve apparire sullo schermo. Invece di scrivere dieci volte lo stesso HTML per dieci articoli, scrivi un componente `CardArticolo` e lo usi dieci volte.

## Le props: personalizzare i componenti

Se il componente è sempre lo stesso, come fa a mostrare titoli diversi? Con le **props**, i dati che un componente riceve dall''esterno, proprio come i parametri di una funzione.

```js
function CardArticolo({ titolo, autore }) {
  return (
    <article className="card">
      <h2>{titolo}</h2>
      <p>Scritto da {autore}</p>
    </article>
  );
}

function App() {
  return <CardArticolo titolo="Flexbox in cinque minuti" autore="la redazione" />;
}
```

Nell''esempio, `App` usa `CardArticolo` come se fosse un tag HTML e le passa due props, `titolo` e `autore`. Cambiando i valori, lo stesso componente mostra contenuti diversi.

Quella sintassi simile all''HTML dentro JavaScript si chiama **JSX**. Due dettagli importanti: si scrive `className` invece di `class`, e le parentesi graffe servono a inserire valori JavaScript nel markup.

## Regole da ricordare

- Il nome di un componente inizia sempre con la **lettera maiuscola**: così React lo distingue dai tag HTML;
- le props sono **in sola lettura**: un componente non deve mai modificarle;
- i dati scorrono **dall''alto verso il basso**, dal componente genitore ai figli;
- un componente può contenere altri componenti, proprio come una scatola può contenere altre scatole.

## Pensare in componenti

> Prima di scrivere codice React, prendi un foglio e disegna un riquadro intorno a ogni parte dell''interfaccia.

Ogni riquadro è un possibile componente. Se una parte si ripete, è un ottimo candidato; se un componente diventa troppo grande, probabilmente va diviso. Questo esercizio, apparentemente banale, aiuta a progettare l''interfaccia prima ancora di scrivere codice. E quando i dati devono cambiare nel tempo entra in gioco lo **stato**: ma di questo parleremo in un altro articolo.
'
);

-- 15. Una giornata in una software house
INSERT INTO posts (id, slug, title, excerpt, cover_image, category_id, status, featured, summary, published_at, created_at, updated_at, content)
VALUES (
  15,
  'una-giornata-in-una-software-house',
  'Una giornata in una software house',
  'Cosa fa davvero chi lavora in una software house? Non solo codice: riunioni brevi, revisioni, test e tanta comunicazione con il team.',
  'assets/img/articoli/aula-habeetat.jpg',
  10,  -- Generale
  'published',
  0,
  '["In una software house il codice è centrale, ma il lavoro include molta comunicazione.", "Momenti tipici: daily, sviluppo su branch, code review, test e confronto con chi usa il prodotto.", "La code review non è un esame: è il modo in cui il team impara insieme.", "Servono anche human skills: spiegare problemi, chiedere aiuto, accettare feedback.", "A chi inizia si chiedono soprattutto curiosità e voglia di imparare."]',
  '2026-06-08 07:00:00.000',
  '2026-06-03 10:20:00.000',
  '2026-06-08 07:00:00.000',
  '## Non solo codice

Molti immaginano lo sviluppatore come una persona chiusa in una stanza buia, cuffie in testa, a scrivere codice per otto ore di fila. La realtà è diversa. In una software house il codice è il cuore del lavoro, ma intorno c''è molto altro: confronto con i colleghi, analisi dei problemi, test, documentazione. Ogni azienda ha le sue abitudini, ma alcuni momenti si ritrovano quasi ovunque.

## I momenti tipici della giornata

- **Il daily.** Molti team iniziano con un breve incontro: cosa ho fatto ieri, cosa farò oggi, c''è qualcosa che mi blocca?
- **Lo sviluppo.** Si lavora su un''attività alla volta, presa dalla board del team, spesso su un branch Git dedicato.
- **La code review.** Prima di essere unito al progetto, il codice viene letto da un collega che segnala errori e propone miglioramenti. Non è un esame: è il modo in cui il team impara insieme.
- **I test.** Si verifica che la nuova funzionalità faccia ciò che deve e che non abbia rotto quelle esistenti.
- **Il confronto con chi usa il prodotto**, per capire se si sta andando nella direzione giusta.

![Ragazzi attorno a un tavolo pieno di post-it colorati durante una sessione di lavoro](assets/img/articoli/workshop-tavolo.jpg)

## Le competenze che contano

Saper programmare è necessario, ma non sufficiente. Chi lavora in un team di sviluppo deve anche saper spiegare un problema, chiedere aiuto al momento giusto, accettare un feedback senza prenderlo sul personale, stimare quanto tempo serve per un''attività.

> Il codice lo scrivi per il computer, ma lo leggono le persone.

Non è un caso che il nostro percorso dedichi un intero modulo alle **human skills** e si concluda con una fase di progetto organizzata con Scrum, proprio come accade in molti team professionali.

## Un consiglio per iniziare

Se un giorno farai uno stage o un colloquio, ricorda che nessuno si aspetta che tu sappia tutto. Ci si aspetta curiosità, voglia di imparare e capacità di lavorare con gli altri. Sono qualità che puoi allenare già da ora, anche nei lavori di gruppo a scuola.
'
);

-- 16. Mentalità QA: scrivere i test come se fossero storie
INSERT INTO posts (id, slug, title, excerpt, cover_image, category_id, status, featured, summary, published_at, created_at, updated_at, content)
VALUES (
  16,
  'mentalita-qa-test-come-storie',
  'Mentalità QA: scrivere i test come se fossero storie',
  'Testare non vuol dire solo cercare bug. Con la mentalità QA e Gherkin si descrive il comportamento atteso prima ancora di scrivere il codice.',
  'assets/img/articoli/post-it-rossi.jpg',
  8,  -- Testing
  'published',
  0,
  '["La mentalità QA si chiede sempre cosa potrebbe andare storto.", "Un bug trovato prima del rilascio costa molto meno di uno scoperto dagli utenti.", "Gherkin descrive il comportamento atteso in tre passaggi: Dato, Quando, Allora.", "Uno scenario può diventare un test automatico, per esempio con node:test.", "Valori al limite e input sbagliati sono ottime fonti di nuovi scenari."]',
  '2026-06-22 07:00:00.000',
  '2026-06-17 16:35:00.000',
  '2026-06-22 07:00:00.000',
  '## Pensare come chi rompe le cose

Chi si occupa di **Quality Assurance** (QA) ha una domanda fissa in testa: cosa potrebbe andare storto? Un campo lasciato vuoto, un numero negativo, un doppio clic sul pulsante di pagamento. Avere una mentalità QA significa guardare il proprio lavoro con gli occhi di chi lo userà, e anche di chi proverà, volontariamente o no, a romperlo.

Non è sfiducia: è cura. Un bug trovato prima del rilascio costa molto meno di uno scoperto dagli utenti.

## Gherkin: il comportamento in parole semplici

**Gherkin** è un linguaggio strutturato per descrivere come deve comportarsi un software. Si scrive quasi in linguaggio naturale, così lo capiscono sviluppatori, tester e cliente. Ogni scenario segue tre passaggi:

> **Dato** un carrello con un prodotto da 100 euro
>
> **Quando** applico un codice sconto del 10%
>
> **Allora** il totale è di 90 euro

In inglese le parole chiave sono *Given*, *When* e *Then*, ma Gherkin le supporta anche in italiano. Scrivere gli scenari prima di sviluppare obbliga il team a chiarire i requisiti: se non riusciamo a scrivere l''"Allora", forse non sappiamo ancora cosa vogliamo.

## Dallo scenario al test

Lo scenario può diventare un test automatico. Ecco la stessa idea con il test runner integrato in Node.js:

```js
const test = require("node:test");
const assert = require("node:assert/strict");

function applicaSconto(totale, percentuale) {
  return totale - (totale * percentuale) / 100;
}

test("uno sconto del 10% su 100 euro dà 90 euro", () => {
  assert.equal(applicaSconto(100, 10), 90);
});
```

Salvalo in un file `sconto.test.js` e lancialo con `node --test`. Se tutto va bene, il test passa. Se un giorno qualcuno modificherà la funzione rompendo il calcolo, il test fallirà e lo segnalerà subito, prima che il problema arrivi agli utenti.

## Le domande da farsi sempre

- Cosa succede con valori al limite, come zero o un numero molto grande?
- E con un input sbagliato, come una percentuale negativa o un testo?
- Cosa succede se l''utente clicca due volte di seguito sullo stesso pulsante?
- Il messaggio di errore aiuta davvero l''utente a capire cosa fare?

Ogni risposta può diventare un nuovo scenario, e ogni scenario un nuovo test.
'
);

-- 17. useState: dare memoria ai componenti
INSERT INTO posts (id, slug, title, excerpt, cover_image, category_id, status, featured, summary, published_at, created_at, updated_at, content)
VALUES (
  17,
  'usestate-dare-memoria-ai-componenti',
  'useState: dare memoria ai componenti',
  'Le props arrivano dall''esterno, ma come fa un componente React a ricordare un valore che cambia? Con lo stato e l''hook useState.',
  'assets/img/articoli/tavolo-post-it.jpg',
  6,  -- React
  'draft',
  0,
  '["Lo stato serve per i dati che nascono e cambiano dentro un componente.", "useState restituisce il valore attuale e una funzione per aggiornarlo.", "Ogni aggiornamento dello stato fa ridisegnare il componente.", "Lo stato non va modificato direttamente e gli hook non vanno messi in condizioni o cicli."]',
  NULL,
  '2026-06-24 14:20:00.000',
  '2026-07-02 16:50:00.000',
  '## Quando i dati cambiano

Nell''articolo su componenti e props abbiamo visto come passare dati da un componente all''altro. Ma alcune informazioni nascono e cambiano *dentro* il componente: il numero di like, il testo scritto in un campo, un menu aperto o chiuso. Per queste serve lo **stato**. Le props sono come gli argomenti che ricevi da chi ti chiama; lo stato è come un quaderno personale in cui il componente prende appunti.

In React lo stato si gestisce con un **hook**, una funzione speciale il cui nome inizia con `use`. Il più importante, e il primo da imparare, è `useState`.

## Un contatore di clic

```js
import { useState } from "react";

function Contatore() {
  const [conteggio, setConteggio] = useState(0);

  return (
    <button onClick={() => setConteggio(conteggio + 1)}>
      Hai cliccato {conteggio} volte
    </button>
  );
}
```

`useState(0)` restituisce due elementi: il valore attuale, `conteggio`, che parte da 0, e una funzione per aggiornarlo, `setConteggio`. Ogni volta che chiami `setConteggio`, React salva il nuovo valore e **ridisegna** il componente con il dato aggiornato. È questo il meccanismo che rende le interfacce React reattive. Nota che `conteggio` è dichiarato con `const`: non lo riassegni mai tu, è React a fornirti il valore aggiornato a ogni nuovo rendering.

## Gli errori più comuni

- **Modificare lo stato direttamente.** Cambiare il valore senza passare dalla funzione di aggiornamento non funziona: React non se ne accorge e lo schermo non cambia.
- **Aspettarsi il nuovo valore subito.** Subito dopo `setConteggio`, la variabile `conteggio` contiene ancora il valore vecchio: quello nuovo arriva al rendering successivo.
- **Chiamare gli hook dentro condizioni o cicli.** Gli hook vanno chiamati sempre al livello più alto del componente, e sempre nello stesso ordine.

## Note per la revisione

> Bozza: aggiungere un esempio con un campo di testo controllato e il link all''articolo su componenti e props.

Valutare anche un paragrafo sulla forma con funzione, `setConteggio((c) => c + 1)`, utile quando il nuovo valore dipende da quello precedente.
'
);

-- 18. Habeetat Academy: la sesta edizione in cinque domande
INSERT INTO posts (id, slug, title, excerpt, cover_image, category_id, status, featured, summary, published_at, created_at, updated_at, content)
VALUES (
  18,
  'habeetat-academy-la-sesta-edizione-in-cinque-domande',
  'Habeetat Academy: la sesta edizione in cinque domande',
  'Che cos''è, a chi si rivolge, quanto costa, come si svolge e come si conclude: le risposte essenziali sulla sesta edizione di Habeetat Academy.',
  'assets/img/articoli/cartellone-territorio.jpg',
  10,  -- Generale
  'published',
  0,
  '["Habeetat Academy è un percorso gratuito di 13 settimane organizzato da weBeetle.", "Le edizioni precedenti si chiamavano Habeetat School; la sesta è quella 2026/2027.", "È pensato per studenti delle superiori e principianti, senza esperienza richiesta.", "Lezioni lunedì e mercoledì 17-19, più un venerdì di consolidamento a fine modulo.", "Dopo le lezioni, quattro settimane di progetto open source con Scrum all''Habeetat."]',
  '2026-07-06 07:00:00.000',
  '2026-06-29 10:40:00.000',
  '2026-07-08 09:15:00.000',
  '## Le prime tre domande

**1. Che cos''è Habeetat Academy?** È un percorso gratuito di 13 settimane organizzato da weBeetle, software house di Angri, in provincia di Salerno, per chi vuole diventare sviluppatore web. Le edizioni precedenti si chiamavano **Habeetat School**: con la sesta edizione, quella 2026/2027, il percorso prende il nome di **Habeetat Academy**.

**2. A chi si rivolge?** A studentesse e studenti delle scuole superiori e a chiunque parta da zero, o quasi. Non servono esperienze precedenti di programmazione: servono curiosità e costanza. Non a caso il primo modulo è un''introduzione, pensata per far partire tutti dallo stesso punto.

**3. Quanto costa?** Niente: il percorso è gratuito.

## Come si svolge il percorso

**4. Quando sono le lezioni e cosa si studia?** Le lezioni si tengono il **lunedì e il mercoledì dalle 17:00 alle 19:00**. Alla fine di ogni modulo c''è un pomeriggio di **consolidamento** il venerdì, dedicato agli esercizi. Ogni modulo si appoggia su quelli precedenti: per questo conviene seguire con regolarità. I moduli coprono tutto ciò che serve per iniziare:

- Introduzione e Human Skills;
- UI/UX;
- Git & Bash;
- HTML & CSS;
- Database: SQL e modello relazionale;
- JavaScript;
- Node.js: event loop, npm ed Express;
- React;
- Testing: mentalità QA e Gherkin.

![L''aula dell''Habeetat con tavoli bianchi, uno schermo e pannelli illustrati colorati](assets/img/articoli/aula-habeetat.jpg)

## E dopo le 13 settimane?

**5. Come si conclude?** Con la fase di progetto: quattro settimane all''Habeetat, lo spazio di weBeetle, per sviluppare insieme un progetto open source con Scrum. Ogni settimana si apre il lunedì con il planning e si chiude il venerdì con review e retrospettiva. È il momento in cui tutto quello che si è studiato diventa lavoro di squadra, e il risultato è un progetto reale e pubblico, da mostrare a scuola, in famiglia o a un futuro colloquio.

> Non serve sapere già programmare: serve voglia di imparare insieme.
'
);

-- 19. Checklist onboarding studenti
INSERT INTO posts (id, slug, title, excerpt, cover_image, category_id, status, featured, summary, published_at, created_at, updated_at, content)
VALUES (
  19,
  'checklist-onboarding-studenti',
  'Checklist onboarding studenti',
  'Cosa preparare prima della prima lezione: computer, account, orari e soprattutto l''atteggiamento giusto per affrontare 13 settimane di Academy.',
  'assets/img/articoli/aula-habeetat.jpg',
  9,  -- Human Skills
  'published',
  0,
  '["Prima della prima lezione conviene preparare computer, editor, browser ed email.", "Serve anche un account su una piattaforma di hosting Git per il modulo Git & Bash.", "Le lezioni sono il lunedì e il mercoledì dalle 17:00 alle 19:00.", "A fine modulo c''è un venerdì pomeriggio di consolidamento con esercizi.", "Nessuno si aspetta che tu sappia già tutto: conta la voglia di provarci."]',
  '2026-07-28 07:00:00.000',
  '2026-07-27 15:30:00.000',
  '2026-07-28 07:00:00.000',
  '## Prima della prima lezione

Iniziare un percorso nuovo emoziona sempre un po''. Per arrivare al primo giorno senza ansia abbiamo preparato una checklist: poche cose concrete da sistemare prima di sederti in aula, così potrai concentrarti su ciò che conta davvero, cioè imparare.

## La checklist tecnica

- **Computer portatile** carico, con il caricabatterie nello zaino;
- **un editor di codice** installato e aperto almeno una volta;
- **un browser aggiornato**, che userai anche per i suoi strumenti per sviluppatori;
- **un indirizzo email personale** che controlli davvero, da usare per gli account del corso;
- **un account su una piattaforma di hosting Git**, che ti servirà dal modulo Git & Bash in poi.

Se qualcosa non funziona o non sai come installarlo, nessun problema: segnalalo il primo giorno e lo sistemiamo insieme.

## La checklist organizzativa

- Segna in calendario le lezioni: **lunedì e mercoledì dalle 17:00 alle 19:00**;
- ricorda il **venerdì pomeriggio di consolidamento** alla fine di ogni modulo, con esercizi per fissare quanto visto;
- prepara un quaderno o un file di appunti: riscrivere i concetti con parole tue aiuta a ricordarli;
- tieni d''occhio la durata: tredici settimane di lezioni, poi quattro settimane di progetto.

![Un ragazzo davanti alla lavagna digitale in aula, tra i pannelli illustrati dell''Habeetat](assets/img/articoli/lavagna-digitale.jpg)

## La checklist personale

L''ultima parte è la più importante e non si installa:

> Nessuno si aspetta che tu sappia già tutto. Ci si aspetta che tu abbia voglia di provarci.

- **Fai domande**, anche quelle che ti sembrano banali: probabilmente qualcun altro se le sta facendo;
- **sbaglia senza paura**: un errore nel terminale o nel browser non rompe niente;
- **presentati agli altri**: le persone sedute accanto a te saranno il tuo primo team;
- **sii costante**: meglio un po'' di pratica ogni giorno che tutto all''ultimo momento.

Con questa lista spuntata sei pronto o pronta per partire. Ci vediamo in aula!
'
);

-- 20. Retrospettiva 3a edizione
INSERT INTO posts (id, slug, title, excerpt, cover_image, category_id, status, featured, summary, published_at, created_at, updated_at, content)
VALUES (
  20,
  'retrospettiva-3a-edizione',
  'Retrospettiva 3a edizione',
  'La retrospettiva della terza edizione, quando il percorso si chiamava ancora Habeetat School: come si conduce e perché ogni percorso dovrebbe chiudersi così.',
  'assets/img/articoli/workshop-tavolo.jpg',
  10,  -- Generale
  'archived',
  0,
  '["L''articolo riguarda la terza edizione, quando il percorso si chiamava Habeetat School.", "La retrospettiva serve a migliorare il modo di lavorare, senza cercare colpevoli.", "Un formato semplice divide le idee in continuare, smettere e iniziare.", "Scrivere in silenzio prima di discutere dà spazio anche a chi parla meno.", "Ogni retrospettiva deve chiudersi con azioni piccole, chiare e verificabili."]',
  '2026-08-01 07:00:00.000',
  '2026-07-29 16:20:00.000',
  '2026-09-01 08:30:00.000',
  '## Una nota prima di iniziare

Questo articolo è dedicato alla retrospettiva della terza edizione, quando il percorso si chiamava ancora **Habeetat School**. Lo conserviamo perché racconta uno strumento che usiamo ancora oggi, ogni venerdì della fase di progetto: la retrospettiva.

## Che cos''è una retrospettiva

Una retrospettiva è un momento in cui il team si ferma e guarda indietro, non per cercare colpevoli ma per capire come lavorare meglio. In Scrum chiude ogni sprint; alla fine di un percorso formativo diventa l''occasione per guardare tutte le settimane trascorse insieme.

La regola d''oro è una sola:

> Si discute dei processi, non delle persone.

## Un formato semplice

Un formato che funziona con qualsiasi gruppo divide lo spazio di un tavolo in tre aree, ognuna con il suo colore di post-it:

- **continuare**: le cose che hanno funzionato e che vale la pena mantenere;
- **smettere**: le abitudini che hanno rallentato il lavoro;
- **iniziare**: le idee nuove da provare la volta successiva.

Ognuno scrive in silenzio per qualche minuto, un''idea per post-it. Poi si leggono ad alta voce, si raggruppano quelle simili e si vota quali temi approfondire. Il silenzio iniziale è importante: dà spazio anche a chi di solito parla meno.

![Post-it colorati raggruppati per tema su un tavolo bianco](assets/img/articoli/tavolo-post-it.jpg)

## Dalla discussione alle azioni

Una retrospettiva senza azioni concrete resta una bella chiacchierata. Per questo l''ultimo passo è sempre trasformare i temi più votati in impegni piccoli, chiari e verificabili, ognuno con qualcuno che se ne prende cura.

Il valore più grande, però, sta nel metodo stesso: imparare a dare e ricevere feedback in modo costruttivo è una competenza che serve in qualsiasi team, ben oltre la fine del corso. Ed è per questo che la retrospettiva è rimasta una parte fissa del percorso.
'
);

-- 21. Come si conclude il percorso?
INSERT INTO posts (id, slug, title, excerpt, cover_image, category_id, status, featured, summary, published_at, created_at, updated_at, content)
VALUES (
  21,
  'come-si-conclude-il-percorso',
  'Come si conclude il percorso?',
  'Dopo 13 settimane di lezioni arriva la fase di progetto: quattro settimane all''Habeetat di weBeetle per costruire insieme un progetto open source con Scrum.',
  'assets/img/articoli/lavagna-digitale.jpg',
  10,  -- Generale
  'published',
  0,
  '["Dopo le 13 settimane di lezioni inizia una fase di progetto di quattro settimane.", "Si lavora all''Habeetat, lo spazio di weBeetle, su un unico progetto open source.", "Il lavoro segue Scrum: planning il lunedì, review e retrospettiva il venerdì.", "Un progetto open source è pubblico e diventa un lavoro reale da mostrare.", "È la fase in cui competenze tecniche e human skills si incontrano davvero."]',
  '2026-09-16 07:00:00.000',
  '2026-09-09 15:45:00.000',
  '2026-09-16 07:00:00.000',
  '## Dopo le lezioni, il progetto

Tredici settimane di lezioni sono tante: dall''introduzione alle human skills, da Git all''HTML, dai database a JavaScript, fino a Node.js, React e testing. Ma il percorso di Habeetat Academy non finisce con l''ultima lezione. Subito dopo inizia la **fase di progetto**: quattro settimane in cui si mette in pratica tutto quello che si è imparato, lavorando come in un vero team di sviluppo.

La fase di progetto si svolge all''Habeetat, lo spazio di weBeetle. Non più esercizi isolati, ma un unico progetto open source da costruire insieme.

![L''aula dell''Habeetat: tavoli bianchi, sedie, uno schermo e pannelli illustrati colorati](assets/img/articoli/aula-habeetat.jpg)

## Come si lavora: Scrum, una settimana alla volta

Per organizzare il lavoro usiamo **Scrum**, uno dei framework agili più diffusi nelle aziende software. Ogni settimana ha un ritmo preciso:

- **lunedì, sprint planning**: il team sceglie su cosa lavorare durante la settimana e divide il lavoro in attività concrete;
- **durante la settimana, sviluppo**: si scrive codice, si revisiona il lavoro degli altri, ci si confronta quando qualcosa si blocca;
- **venerdì, review e retrospettiva**: prima si mostra cosa è stato completato, poi ci si chiede come migliorare il modo di lavorare insieme.

Quattro settimane significano quattro cicli completi: abbastanza per sbagliare, correggere il tiro e vedere i progressi.

## Perché open source

Lavorare su un progetto open source significa che il codice è pubblico: chiunque può leggerlo, riusarlo e migliorarlo. Per chi studia è un vantaggio enorme, perché alla fine del percorso avrai un lavoro reale da mostrare, con una cronologia di commit che racconta il tuo contributo.

È anche un ottimo allenamento a scrivere codice pensando agli altri: nomi chiari, commit leggibili, documentazione essenziale.

## Cosa ti porti a casa

> Il codice che scrivi conta, ma conta anche come lo scrivi insieme agli altri.

Alla fine delle quattro settimane avrai sperimentato il ciclo completo di un progetto software: pianificare, sviluppare, testare, presentare e migliorare. È la parte del percorso in cui competenze tecniche e human skills si incontrano davvero.
'
);

-- 22. Lean UX Discovery: dare un nome alla scoperta
INSERT INTO posts (id, slug, title, excerpt, cover_image, category_id, status, featured, summary, published_at, created_at, updated_at, content)
VALUES (
  22,
  'lean-ux-discovery',
  'Lean UX Discovery: dare un nome alla scoperta',
  'Forse alcune metodologie non ci insegnano nuovi modi di lavorare. Ci aiutano semplicemente a dare un nome a quelli che abbiamo già.',
  'assets/img/articoli/workshop-tavolo.jpg',
  7,  -- UI/UX
  'published',
  1,
  '["La Lean UX Discovery serve a capire il problema prima di disegnare le soluzioni.", "Ogni progetto parte da ipotesi: vanno scritte, raggruppate e verificate con piccoli esperimenti.", "I post-it aiutano a raccogliere le idee e a far emergere i temi ricorrenti.", "Spesso le metodologie danno un nome a pratiche che usiamo già in modo spontaneo.", "Tre domande utili: per chi è, quale problema risolve, come verificarlo spendendo poco."]',
  '2026-09-17 07:00:00.000',
  '2026-09-10 14:30:00.000',
  '2026-09-17 07:00:00.000',
  '## Prima di disegnare, capire

Quando si parla di UX si pensa subito a schermate, colori e pulsanti. Eppure il lavoro più importante avviene prima di aprire qualsiasi strumento di design: capire chi userà il prodotto, che problema ha e perché quel problema conta. È questo il cuore della **Lean UX Discovery**, una fase in cui il team esplora, fa domande e mette alla prova le proprie ipotesi prima di investire settimane di sviluppo.

Nel modulo di UI/UX la sperimentiamo nel modo più concreto possibile: carta, pennarelli e tantissimi post-it.

![Post-it rossi con parole scritte a mano durante un workshop di Lean UX](assets/img/articoli/post-it-rossi.jpg)

## Ipotesi, non certezze

L''idea di fondo è semplice: ogni progetto parte da supposizioni. "Agli utenti serve un''app", "il problema è la mancanza di informazioni", "basta una notifica". La Lean UX ci chiede di scriverle nero su bianco e di trattarle per quello che sono: ipotesi da verificare.

Il processo, in breve:

- **raccogliere** tutto quello che pensiamo di sapere, un post-it per ogni idea;
- **raggruppare** le idee simili e cercare i temi ricorrenti;
- **scegliere** le ipotesi più rischiose, quelle che, se fossero sbagliate, farebbero crollare il progetto;
- **verificare** con esperimenti piccoli e veloci: un''intervista, un prototipo di carta, un breve sondaggio.

![Tavolo bianco con post-it rossi, verdi, azzurri e gialli raggruppati per tema](assets/img/articoli/tavolo-post-it.jpg)

## Dare un nome a ciò che facciamo già

La cosa più sorprendente non è imparare una tecnica nuova. È accorgersi che molti di noi, in modo spontaneo, fanno già qualcosa di simile: chiedere un parere agli amici prima di lanciare un''idea, provare una bozza prima della versione finale, cambiare strada quando qualcosa non funziona.

> Forse alcune metodologie non ci insegnano nuovi modi di lavorare. Ci aiutano semplicemente a dare un nome a quelli che abbiamo già.

Dare un nome a un''abitudine la rende condivisibile. Quando tutto il team sa cosa significa "validare un''ipotesi", si discute meglio, si decide più in fretta e si spreca meno lavoro.

## Cosa portarsi a casa

Non serve essere designer per applicare la Lean UX. La prossima volta che avrai un''idea per un progetto, prova a farti tre domande: per chi è? Quale problema risolve? Come posso verificarlo spendendo il meno possibile? Le risposte ti diranno molto più di qualsiasi schermata disegnata troppo presto.
'
);

-- 23. Setup ambiente JavaScript moderno
INSERT INTO posts (id, slug, title, excerpt, cover_image, category_id, status, featured, summary, published_at, created_at, updated_at, content)
VALUES (
  23,
  'setup-ambiente-javascript-moderno',
  'Setup ambiente JavaScript moderno',
  'Editor, Node.js, npm e un primo progetto: come preparare il computer per scrivere JavaScript moderno senza perdere un pomeriggio.',
  'assets/img/articoli/cartellone-territorio.jpg',
  3,  -- JavaScript
  'draft',
  0,
  '["Per iniziare servono un editor di codice, Node.js e npm.", "Conviene installare la versione LTS di Node.js, scaricandola dal sito ufficiale.", "npm init -y crea il package.json, la carta d''identità del progetto.", "Con \\"type\\": \\"module\\" nel package.json si possono usare import ed export."]',
  NULL,
  '2026-09-14 09:30:00.000',
  '2026-09-14 11:05:00.000',
  '## Cosa ci serve

Prima di scrivere JavaScript fuori dal browser servono tre strumenti, tutti gratuiti:

1. **un editor di codice**, che evidenzi la sintassi e segnali gli errori mentre scrivi;
2. **Node.js**, l''ambiente che esegue JavaScript sul tuo computer;
3. **npm**, il gestore di pacchetti che si installa automaticamente insieme a Node.js.

Per Node.js scegli la versione **LTS** (*Long Term Support*): è quella stabile, che riceve aggiornamenti di sicurezza più a lungo ed è usata nella maggior parte dei progetti. Scaricala sempre dal sito ufficiale, mai da siti di terze parti. Durante l''installazione lascia attive le opzioni predefinite, in particolare quella che aggiunge Node.js al PATH: così il terminale saprà dove trovarlo.

## Verificare e creare il primo progetto

Dopo l''installazione apri un nuovo terminale e controlla che tutto risponda, poi crea la cartella del progetto:

```bash
node --version
npm --version
mkdir primo-progetto && cd primo-progetto
npm init -y
```

I primi due comandi devono stampare un numero di versione; se invece compare "command not found", chiudi e riapri il terminale, perché spesso basta questo. L''ultimo crea il file `package.json`, la carta d''identità del progetto: contiene il nome, la versione, gli script da eseguire e l''elenco delle dipendenze.

## Moduli moderni: import ed export

JavaScript moderno organizza il codice in **moduli**: ogni file esporta ciò che serve agli altri con `export` e importa ciò che gli serve con `import`. In Node.js, per usare questa sintassi, aggiungi al `package.json` la riga `"type": "module"`. Da quel momento potrai scrivere `import { somma } from "./matematica.js"`, ricordandoti di indicare sempre l''estensione del file: con i moduli, Node.js non la aggiunge da solo.

## Ancora da scrivere

- configurazione di un formatter, per avere codice sempre ordinato;
- differenza tra `dependencies` e `devDependencies`;
- schermate dell''installazione su Windows, macOS e Linux.

> Nota per la redazione: questo articolo sostituirà la vecchia guida all''installazione, ora archiviata.
'
);

-- 24. Guida rapida a Git & Bash
INSERT INTO posts (id, slug, title, excerpt, cover_image, category_id, status, featured, summary, published_at, created_at, updated_at, content)
VALUES (
  24,
  'guida-rapida-a-git-e-bash',
  'Guida rapida a Git & Bash',
  'I comandi Bash e Git che userai ogni giorno durante il corso, raccolti in un''unica pagina da tenere sempre a portata di mano.',
  'assets/img/articoli/lavagna-digitale.jpg',
  1,  -- Git & Bash
  'draft',
  0,
  '["I comandi davvero indispensabili per Bash e Git sono pochi e si imparano con la pratica.", "Con pwd, ls, cd, mkdir, touch e cat ci si orienta tra file e cartelle.", "Il flusso Git di base: modificare, controllare con status, preparare con add, salvare con commit.", "Il tasto Tab completa i nomi ed evita errori di battitura.", "Errori tipici: dimenticare git add, scrivere messaggi vaghi, usare rm senza attenzione."]',
  NULL,
  '2026-09-15 14:10:00.000',
  '2026-09-15 17:25:00.000',
  '## Perché una guida rapida

Nelle prime settimane il terminale può sembrare un muro di testo. In realtà i comandi che servono davvero sono pochi e, dopo qualche giorno di pratica, diventano automatici. Questa guida raccoglie quelli che userai più spesso, divisi in due gruppi: **Bash** per muoverti tra file e cartelle, **Git** per tenere traccia delle modifiche al codice. Tienila aperta in una scheda durante le lezioni.

## Bash: orientarsi tra file e cartelle

- `pwd` mostra la cartella in cui ti trovi;
- `ls` elenca i file, e con `ls -la` vedi anche quelli nascosti;
- `cd nome-cartella` entra in una cartella, `cd ..` torna su di un livello;
- `mkdir` crea una cartella, `touch` crea un file vuoto;
- `cp` copia, `mv` sposta o rinomina, `cat` stampa il contenuto di un file.

Usa il tasto **Tab** per completare automaticamente i nomi: risparmi tempo ed eviti errori di battitura. Con le frecce su e giù ritrovi i comandi già scritti. Se un comando sembra bloccato, **Ctrl+C** lo interrompe; `clear` pulisce lo schermo quando c''è troppo testo.

## Git: il flusso di ogni giorno

Il ciclo di lavoro con Git si ripete sempre uguale: modifichi i file, controlli lo stato, prepari le modifiche e le salvi con un commit.

```bash
git init                      # crea un nuovo repository
git status                    # cosa è cambiato?
git add index.html            # prepara il file per il commit
git commit -m "Aggiunge la pagina iniziale"
git log --oneline             # la cronologia, un commit per riga
```

Per lavorare su una nuova funzionalità senza toccare il ramo principale, crea un branch con `git switch -c nome-branch`. E prima di ogni commit, un `git status` in più non fa mai male: ti mostra esattamente cosa stai per salvare.

## Errori comuni

- **Dimenticare `git add`**: se un file non è nella staging area, non entra nel commit;
- **scrivere messaggi vaghi** come "fix" o "modifiche": tra un mese non ricorderai cosa significano;
- **usare `rm` con leggerezza**: il terminale non ha un cestino, ciò che cancelli è perso.

> Bozza: aggiungere una sezione su `git push` e `git pull` dopo la lezione sui repository remoti.
'
);


-- -----------------------------------------------------------------------------
-- Collegamenti articolo ↔ tag
-- -----------------------------------------------------------------------------
INSERT INTO post_tags (post_id, tag_id) VALUES
  (1, 2),  -- il-terminale-non-morde-comandi-bash-di-base: Bash
  (2, 1),  -- installare-ambiente-di-sviluppo-guida-scorse-edizioni: Git
  (2, 8),  -- installare-ambiente-di-sviluppo-guida-scorse-edizioni: Node
  (3, 1),  -- commit-branch-e-merge-git-senza-paura: Git
  (4, 10),  -- accessibilita-progettare-per-tutte-le-persone: UI/UX
  (4, 3),  -- accessibilita-progettare-per-tutte-le-persone: HTML
  (5, 3),  -- html-semantico-perche-un-div-non-basta: HTML
  (6, 15),  -- chiedere-aiuto-e-una-competenza: Carriera
  (7, 4),  -- flexbox-in-cinque-minuti: CSS
  (8, 12),  -- come-si-studia-programmazione-piccoli-passi: Metodologia
  (8, 15),  -- come-si-studia-programmazione-piccoli-passi: Carriera
  (9, 5),  -- le-basi-di-javascript-variabili-funzioni-array: JavaScript
  (10, 6),  -- il-modello-relazionale-spiegato-con-una-biblioteca: Database
  (10, 7),  -- il-modello-relazionale-spiegato-con-una-biblioteca: SQL
  (11, 14),  -- scrum-in-dieci-minuti: Agile
  (11, 12),  -- scrum-in-dieci-minuti: Metodologia
  (12, 8),  -- l-event-loop-di-node-js-spiegato-semplice: Node
  (12, 5),  -- l-event-loop-di-node-js-spiegato-semplice: JavaScript
  (13, 8),  -- il-tuo-primo-server-con-express: Node
  (13, 5),  -- il-tuo-primo-server-con-express: JavaScript
  (14, 9),  -- componenti-e-props-pensare-in-react: React
  (14, 5),  -- componenti-e-props-pensare-in-react: JavaScript
  (15, 15),  -- una-giornata-in-una-software-house: Carriera
  (15, 14),  -- una-giornata-in-una-software-house: Agile
  (16, 13),  -- mentalita-qa-test-come-storie: Testing
  (16, 12),  -- mentalita-qa-test-come-storie: Metodologia
  (17, 9),  -- usestate-dare-memoria-ai-componenti: React
  (18, 15),  -- habeetat-academy-la-sesta-edizione-in-cinque-domande: Carriera
  (19, 12),  -- checklist-onboarding-studenti: Metodologia
  (19, 1),  -- checklist-onboarding-studenti: Git
  (20, 14),  -- retrospettiva-3a-edizione: Agile
  (20, 12),  -- retrospettiva-3a-edizione: Metodologia
  (21, 14),  -- come-si-conclude-il-percorso: Agile
  (21, 15),  -- come-si-conclude-il-percorso: Carriera
  (22, 11),  -- lean-ux-discovery: UX
  (22, 12),  -- lean-ux-discovery: Metodologia
  (23, 5),  -- setup-ambiente-javascript-moderno: JavaScript
  (23, 8),  -- setup-ambiente-javascript-moderno: Node
  (24, 1),  -- guida-rapida-a-git-e-bash: Git
  (24, 2);  -- guida-rapida-a-git-e-bash: Bash
