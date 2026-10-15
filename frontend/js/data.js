// Dati finti del blog, per il modulo JavaScript.
//
// Sono gli stessi dati di database/seed.sql, esportati dal database con la
// query 12 di database/queries.sql, nella forma descritta in docs/architettura.md.
//
// Le pagine non devono usare questo file direttamente: passano sempre da api.js.

export const categories = [
  {
    "id": 1,
    "slug": "git-bash",
    "name": "Git & Bash",
    "description": "Versionare il codice e lavorare da riga di comando.",
    "position": 1,
    "color": "teal"
  },
  {
    "id": 2,
    "slug": "html-css",
    "name": "HTML & CSS",
    "description": "Struttura e stile: le fondamenta di ogni pagina web.",
    "position": 2,
    "color": "secondary"
  },
  {
    "id": 3,
    "slug": "javascript",
    "name": "JavaScript",
    "description": "Il linguaggio che rende interattivo il web.",
    "position": 3,
    "color": "tertiary"
  },
  {
    "id": 4,
    "slug": "database-sql",
    "name": "Database & SQL",
    "description": "Modellare e interrogare i dati con SQL.",
    "position": 4,
    "color": "amber"
  },
  {
    "id": 5,
    "slug": "nodejs",
    "name": "Node.js",
    "description": "Sviluppo server-side: API e logica applicativa.",
    "position": 5,
    "color": "teal"
  },
  {
    "id": 6,
    "slug": "react",
    "name": "React",
    "description": "Costruire interfacce moderne a componenti.",
    "position": 6,
    "color": "secondary"
  },
  {
    "id": 7,
    "slug": "ui-ux",
    "name": "UI/UX",
    "description": "Progettare esperienze utili, accessibili e belle.",
    "position": 7,
    "color": "tertiary"
  },
  {
    "id": 8,
    "slug": "testing",
    "name": "Testing",
    "description": "Verificare che il software faccia ciò che promette.",
    "position": 8,
    "color": "amber"
  },
  {
    "id": 9,
    "slug": "human-skills",
    "name": "Human Skills",
    "description": "Collaborare, comunicare e decidere insieme.",
    "position": 9,
    "color": "teal"
  },
  {
    "id": 10,
    "slug": "generale",
    "name": "Generale",
    "description": "Notizie e racconti dalla vita dell'Academy.",
    "position": 10,
    "color": "secondary"
  }
];

export const tags = [
  {
    "id": 1,
    "slug": "git",
    "name": "Git"
  },
  {
    "id": 2,
    "slug": "bash",
    "name": "Bash"
  },
  {
    "id": 3,
    "slug": "html",
    "name": "HTML"
  },
  {
    "id": 4,
    "slug": "css",
    "name": "CSS"
  },
  {
    "id": 5,
    "slug": "javascript",
    "name": "JavaScript"
  },
  {
    "id": 6,
    "slug": "database",
    "name": "Database"
  },
  {
    "id": 7,
    "slug": "sql",
    "name": "SQL"
  },
  {
    "id": 8,
    "slug": "node",
    "name": "Node"
  },
  {
    "id": 9,
    "slug": "react",
    "name": "React"
  },
  {
    "id": 10,
    "slug": "ui-ux",
    "name": "UI/UX"
  },
  {
    "id": 11,
    "slug": "ux",
    "name": "UX"
  },
  {
    "id": 12,
    "slug": "metodologia",
    "name": "Metodologia"
  },
  {
    "id": 13,
    "slug": "testing",
    "name": "Testing"
  },
  {
    "id": 14,
    "slug": "agile",
    "name": "Agile"
  },
  {
    "id": 15,
    "slug": "carriera",
    "name": "Carriera"
  }
];

export const posts = [
  {
    "id": 1,
    "slug": "il-terminale-non-morde-comandi-bash-di-base",
    "title": "Il terminale non morde: i comandi Bash di base",
    "excerpt": "Schermo nero, cursore che lampeggia, nessun pulsante. Il terminale spaventa all'inizio, ma bastano pochi comandi per sentirsi a casa.",
    "content": "## Perché usare il terminale\n\nAbituati come siamo a icone e finestre, aprire un terminale per la prima volta può sembrare un salto indietro nel tempo. Eppure chi sviluppa software lo usa ogni giorno: per installare strumenti, avviare progetti, usare Git, collegarsi ai server. Il motivo è semplice: con qualche parola scritta si fanno in un secondo operazioni che con il mouse richiederebbero decine di clic, e soprattutto si possono automatizzare.\n\nLa shell che useremo si chiama **Bash**. Su Linux è quasi sempre quella predefinita, su macOS si usa zsh, che per i comandi di base funziona allo stesso modo; su Windows si può usare Git Bash oppure WSL.\n\n## I primi comandi\n\nEcco una piccola sessione di lavoro: creiamo una cartella per un progetto e un file al suo interno.\n\n```bash\npwd                      # dove mi trovo?\nmkdir sito-personale     # crea una cartella\ncd sito-personale        # entra nella cartella\ntouch index.html         # crea un file vuoto\nls -l                    # elenca i file con i dettagli\n```\n\nOgni riga è un comando seguito, a volte, da un **argomento** (su cosa agire) o da un'**opzione** (come agire, di solito preceduta da un trattino, come `-l`). Tutto ciò che segue il simbolo `#` è un commento e la shell lo ignora.\n\n## Muoversi senza perdersi\n\nIl file system è un albero di cartelle. Due scorciatoie da ricordare:\n\n- `cd ..` sale di un livello, verso la cartella che contiene quella attuale;\n- `cd ~` ti riporta nella tua cartella home, ovunque tu sia.\n\nSe non ricordi come funziona un comando, su macOS e Linux `man nome-comando` apre il manuale (si esce premendo `q`). E non dimenticare il tasto **Tab**: completa i nomi di file e cartelle al posto tuo.\n\n## Un avvertimento importante\n\nIl terminale fa esattamente quello che gli chiedi, senza chiedere conferma. Il comando `rm` cancella i file definitivamente, senza passare dal cestino. Prima di premere Invio rileggi sempre il comando: è un'abitudine che ti salverà più di una volta.\n\n> Il terminale non è difficile: è solo molto letterale.\n",
    "coverImage": "assets/img/articoli/lavagna-digitale.jpg",
    "category": {
      "id": 1,
      "slug": "git-bash",
      "name": "Git & Bash"
    },
    "tags": [
      {
        "id": 2,
        "slug": "bash",
        "name": "Bash"
      }
    ],
    "status": "published",
    "featured": false,
    "summary": [
      "Il terminale permette di fare in pochi secondi operazioni che richiederebbero molti clic.",
      "Bash è la shell che useremo; su Windows si può usare Git Bash oppure WSL.",
      "pwd, mkdir, cd, touch e ls bastano per creare e navigare un progetto.",
      "cd .. sale di un livello e cd ~ riporta alla cartella home.",
      "rm cancella definitivamente: rileggi sempre il comando prima di premere Invio."
    ],
    "publishedAt": "2026-02-09T07:00:00.000Z",
    "createdAt": "2026-02-03T15:20:00.000Z",
    "updatedAt": "2026-02-09T07:00:00.000Z"
  },
  {
    "id": 2,
    "slug": "installare-ambiente-di-sviluppo-guida-scorse-edizioni",
    "title": "Installare l'ambiente di sviluppo: la guida delle scorse edizioni",
    "excerpt": "La guida all'installazione usata nelle edizioni di Habeetat School: editor, Git e Node.js. Archiviata in attesa della nuova versione.",
    "content": "## Perché questa guida è archiviata\n\nQuesta pagina raccoglie le istruzioni di installazione usate nelle scorse edizioni, quando il percorso si chiamava ancora Habeetat School. Gli strumenti cambiano in fretta e alcune indicazioni potrebbero non essere più aggiornate: per questo la guida è stata archiviata e verrà sostituita da una nuova versione. I concetti di fondo, però, restano validi.\n\n## Gli strumenti\n\nPer seguire il corso servivano tre strumenti, tutti gratuiti:\n\n1. **un editor di codice**, per scrivere e organizzare i file del progetto;\n2. **Git**, per tenere traccia delle modifiche e collaborare con gli altri;\n3. **Node.js**, per eseguire JavaScript fuori dal browser, insieme a npm, il suo gestore di pacchetti.\n\nPer ognuno conviene scaricare l'installer dal sito ufficiale, evitando siti di terze parti. Per Node.js la scelta consigliata era, ed è ancora, la versione LTS, quella con supporto a lungo termine.\n\n## Verificare che tutto funzioni\n\nDopo l'installazione si apre un nuovo terminale e si controllano le versioni:\n\n```bash\ngit --version\nnode --version\nnpm --version\n```\n\nSe ognuno dei comandi stampa un numero di versione, l'installazione è andata a buon fine. Se invece compare un messaggio come \"command not found\", di solito basta chiudere e riaprire il terminale; se il problema resta, probabilmente lo strumento non è stato installato correttamente oppure non si trova nel PATH, l'elenco delle cartelle in cui la shell cerca i programmi.\n\n## Il primo giorno con Git\n\nUna volta installato Git si configurano nome ed email, che compariranno in ogni commit:\n\n- `git config --global user.name \"Nome Cognome\"`\n- `git config --global user.email \"tu@esempio.it\"`\n\nSi fa una volta sola per computer. Con `git config --list` si controlla che i valori siano stati salvati.\n\n> Un ambiente ben preparato è metà del lavoro: il primo giorno di lezione si comincia subito a scrivere codice.\n",
    "coverImage": "assets/img/articoli/aula-habeetat.jpg",
    "category": {
      "id": 10,
      "slug": "generale",
      "name": "Generale"
    },
    "tags": [
      {
        "id": 1,
        "slug": "git",
        "name": "Git"
      },
      {
        "id": 8,
        "slug": "node",
        "name": "Node"
      }
    ],
    "status": "archived",
    "featured": false,
    "summary": [
      "Guida d'archivio, usata nelle edizioni in cui il percorso si chiamava Habeetat School.",
      "Gli strumenti di base erano un editor di codice, Git e Node.js con npm.",
      "Gli installer vanno scaricati dai siti ufficiali; per Node.js meglio la versione LTS.",
      "git --version, node --version e npm --version verificano l'installazione.",
      "Nome ed email per Git si configurano una sola volta per computer."
    ],
    "publishedAt": "2026-02-16T07:00:00.000Z",
    "createdAt": "2026-02-11T16:45:00.000Z",
    "updatedAt": "2026-07-21T09:15:00.000Z"
  },
  {
    "id": 3,
    "slug": "commit-branch-e-merge-git-senza-paura",
    "title": "Commit, branch e merge: Git senza paura",
    "excerpt": "Git ti permette di tornare indietro nel tempo e di provare idee senza rompere niente. Tre concetti per capirlo davvero: commit, branch e merge.",
    "content": "## Un salvataggio con la memoria\n\nHai mai salvato un file come `relazione-finale-v2-DEFINITIVA.docx`? Git nasce per risolvere proprio questo problema. È un **sistema di controllo di versione**: registra la storia del tuo progetto, ti dice chi ha cambiato cosa e quando, e ti permette di tornare a una versione precedente se qualcosa va storto.\n\nPer usarlo bene bastano tre concetti.\n\n## Commit: una fotografia del progetto\n\nUn **commit** è una fotografia dello stato dei file in un certo momento, accompagnata da un messaggio che spiega cosa è cambiato. Prima di scattarla scegli cosa includere con `git add`: questa zona intermedia si chiama *staging area*.\n\nUn buon messaggio di commit è breve e descrive l'intenzione: \"Aggiunge il modulo di contatto\" è molto più utile di \"modifiche varie\".\n\n## Branch: strade parallele\n\nUn **branch** è una linea di sviluppo separata. Immagina di voler provare un nuovo menu senza rischiare di rompere il sito che funziona: crei un branch, lavori lì e il ramo principale resta intatto.\n\n```bash\ngit switch -c nuovo-menu      # crea il branch e ci si sposta\ngit add index.html\ngit commit -m \"Aggiunge il nuovo menu\"\ngit switch main               # torna al ramo principale\ngit merge nuovo-menu          # porta le modifiche su main\n```\n\nIn alcuni progetti il ramo principale si chiama `master` invece di `main`: il funzionamento è lo stesso.\n\n## Merge: unire il lavoro\n\nIl **merge** unisce il lavoro di un branch in un altro. Quasi sempre Git ci riesce da solo. A volte, però, due persone hanno modificato la stessa riga dello stesso file: è un **conflitto**. Niente panico: Git segna le parti in conflitto nel file, tu scegli quale versione tenere e poi fai un nuovo commit.\n\nRiassumendo:\n\n- **commit** significa salvare una fotografia con un messaggio;\n- **branch** significa lavorare in parallelo senza disturbare gli altri;\n- **merge** significa riunire le strade quando il lavoro è pronto.\n\nUna volta capiti questi tre concetti, il resto di Git è soprattutto pratica.\n",
    "coverImage": "assets/img/articoli/tavolo-post-it.jpg",
    "category": {
      "id": 1,
      "slug": "git-bash",
      "name": "Git & Bash"
    },
    "tags": [
      {
        "id": 1,
        "slug": "git",
        "name": "Git"
      }
    ],
    "status": "published",
    "featured": false,
    "summary": [
      "Git è un sistema di controllo di versione che registra la storia di un progetto.",
      "Un commit è una fotografia dei file con un messaggio che spiega cosa è cambiato.",
      "Un branch permette di provare modifiche senza toccare il ramo principale.",
      "Il merge unisce il lavoro di due branch; i conflitti si risolvono a mano."
    ],
    "publishedAt": "2026-02-23T07:00:00.000Z",
    "createdAt": "2026-02-18T14:10:00.000Z",
    "updatedAt": "2026-02-24T10:30:00.000Z"
  },
  {
    "id": 4,
    "slug": "accessibilita-progettare-per-tutte-le-persone",
    "title": "Accessibilità: progettare per tutte le persone",
    "excerpt": "Un sito accessibile funziona per chi usa uno screen reader, la sola tastiera o uno schermo piccolo. E quasi sempre diventa migliore per tutti.",
    "content": "## Che cosa significa accessibile\n\nUn'interfaccia è **accessibile** quando può essere usata da tutte le persone, comprese quelle con disabilità visive, motorie, uditive o cognitive. Pensa a chi naviga con uno screen reader, un programma che legge ad alta voce il contenuto della pagina; a chi non usa il mouse e si sposta solo con la tastiera; a chi legge da uno smartphone sotto il sole.\n\nL'accessibilità non è un extra da aggiungere alla fine: è una parte della qualità di un prodotto, come la velocità o l'assenza di bug.\n\n## Quattro abitudini da prendere subito\n\n- **Testi alternativi per le immagini.** L'attributo `alt` descrive l'immagine a chi non può vederla. Se l'immagine è solo decorativa, si lascia vuoto.\n- **Contrasto sufficiente.** Un testo grigio chiaro su sfondo bianco può sembrare elegante, ma per molte persone è difficile da leggere.\n- **Etichette per i campi dei moduli.** Ogni campo deve avere un'etichetta collegata, non solo un testo segnaposto che sparisce mentre scrivi.\n- **Navigazione da tastiera.** Prova a usare la tua pagina solo con Tab e Invio: riesci a raggiungere tutto?\n\n## Un esempio concreto\n\n```html\n<img src=\"squadra.jpg\" alt=\"Cinque ragazzi discutono davanti a una lavagna\">\n\n<label for=\"email\">La tua email</label>\n<input type=\"email\" id=\"email\" name=\"email\">\n\n<button type=\"submit\">Iscriviti</button>\n```\n\nL'attributo `for` dell'etichetta corrisponde all'`id` del campo: così lo screen reader sa cosa leggere e, cliccando sul testo, il cursore entra nel campo. Per le azioni si usa `<button>`, non un `<div>` reso cliccabile: il pulsante funziona già con la tastiera, senza codice aggiuntivo.\n\n## Progettare per tutti conviene a tutti\n\n> Quando progetti per chi ha più difficoltà, migliori l'esperienza di chiunque.\n\nI sottotitoli aiutano chi non sente, ma anche chi guarda un video in treno senza cuffie. Un buon contrasto aiuta chi ha problemi di vista, ma anche chi usa il telefono all'aperto. È questo il bello dell'accessibilità: ogni miglioramento si moltiplica.\n",
    "coverImage": "assets/img/articoli/post-it-rossi.jpg",
    "category": {
      "id": 7,
      "slug": "ui-ux",
      "name": "UI/UX"
    },
    "tags": [
      {
        "id": 3,
        "slug": "html",
        "name": "HTML"
      },
      {
        "id": 10,
        "slug": "ui-ux",
        "name": "UI/UX"
      }
    ],
    "status": "published",
    "featured": false,
    "summary": [
      "Un'interfaccia accessibile può essere usata da tutte le persone, anche con disabilità.",
      "Le immagini hanno bisogno di un testo alternativo; quelle decorative di un alt vuoto.",
      "Ogni campo di un modulo deve avere un'etichetta collegata tramite for e id.",
      "Per le azioni si usa button, che funziona già con la tastiera.",
      "I miglioramenti di accessibilità rendono l'esperienza migliore per tutti."
    ],
    "publishedAt": "2026-03-02T07:00:00.000Z",
    "createdAt": "2026-02-25T17:05:00.000Z",
    "updatedAt": "2026-03-02T07:00:00.000Z"
  },
  {
    "id": 5,
    "slug": "html-semantico-perche-un-div-non-basta",
    "title": "HTML semantico: perché un div non basta",
    "excerpt": "I tag semantici come header, main e footer dicono a browser, motori di ricerca e screen reader cosa rappresenta ogni parte della pagina.",
    "content": "## Il problema dei div\n\nCon i `<div>` si può costruire qualsiasi layout. Il problema è che un `<div>` non dice nulla sul suo contenuto: è solo una scatola. Una pagina fatta solo di `<div>` può sembrare perfetta a occhio, ma per un browser, un motore di ricerca o uno screen reader è un elenco di scatole tutte uguali. Un po' come un libro senza capitoli né titoli: il testo c'è, ma orientarsi è faticoso.\n\nL'**HTML semantico** risolve questo problema: usa tag che descrivono il *significato* del contenuto, non il suo aspetto.\n\n## I tag da conoscere\n\n- `<header>`: l'intestazione della pagina o di una sezione, con logo e titolo;\n- `<nav>`: il menu di navigazione principale;\n- `<main>`: il contenuto principale, uno solo per pagina;\n- `<article>`: un contenuto che ha senso anche da solo, come un post del blog;\n- `<section>`: una sezione tematica, di solito con un proprio titolo;\n- `<footer>`: il piè di pagina, con contatti e link utili.\n\nAttenzione: i tag semantici non cambiano l'aspetto della pagina. Un `<nav>` senza CSS si vede esattamente come un `<div>`: la differenza sta nel significato, non nello stile.\n\n## Un esempio: la pagina di un blog\n\n```html\n<header>\n  <h1>Il blog dell'Academy</h1>\n  <nav><a href=\"/\">Home</a> <a href=\"/articoli\">Articoli</a></nav>\n</header>\n<main>\n  <article>\n    <h2>Il terminale non morde</h2>\n    <p>Pochi comandi per iniziare a usare Bash.</p>\n  </article>\n</main>\n<footer>Contatti e informazioni</footer>\n```\n\nLeggendo il codice capisci subito la struttura, anche senza vedere la pagina. Ed è proprio quello che succede a uno screen reader: può saltare direttamente al contenuto principale o elencare i titoli.\n\n## Tre buone ragioni\n\n1. **Accessibilità**: le tecnologie assistive usano i tag semantici per orientarsi.\n2. **SEO**: i motori di ricerca capiscono meglio cosa è importante nella pagina.\n3. **Manutenzione**: chi leggerà il tuo codice tra sei mesi, magari tu stesso, ti ringrazierà.\n\nUna regola pratica: prima di scrivere un `<div>`, chiediti se esiste un tag che descrive meglio quel contenuto. Spesso la risposta è sì. Il `<div>` resta utilissimo, ma come scelta consapevole, non come abitudine.\n",
    "coverImage": "assets/img/articoli/workshop-tavolo.jpg",
    "category": {
      "id": 2,
      "slug": "html-css",
      "name": "HTML & CSS"
    },
    "tags": [
      {
        "id": 3,
        "slug": "html",
        "name": "HTML"
      }
    ],
    "status": "published",
    "featured": false,
    "summary": [
      "Un div è solo una scatola: non dice nulla sul significato del contenuto.",
      "Tag come header, nav, main, article e footer descrivono la struttura della pagina.",
      "Il tag main va usato una sola volta per pagina.",
      "L'HTML semantico migliora accessibilità, SEO e manutenzione del codice."
    ],
    "publishedAt": "2026-03-09T07:00:00.000Z",
    "createdAt": "2026-03-04T16:30:00.000Z",
    "updatedAt": "2026-03-09T07:00:00.000Z"
  },
  {
    "id": 6,
    "slug": "chiedere-aiuto-e-una-competenza",
    "title": "Chiedere aiuto è una competenza",
    "excerpt": "Restare bloccati per ore non fa di te uno sviluppatore migliore. Saper chiedere aiuto nel modo giusto, invece, sì. Ecco come farlo.",
    "content": "## Il mito di chi fa tutto da solo\n\nMolti principianti pensano che chiedere aiuto sia un segno di debolezza. Così passano ore davanti allo stesso errore, si scoraggiano e a volte mollano. Nei team di sviluppo succede l'opposto: chi sa chiedere bene è considerato una risorsa preziosa, perché sblocca il proprio lavoro e spesso anche quello degli altri.\n\nChiedere aiuto non è un ripiego. È una competenza e, come tutte le competenze, si allena.\n\n## Prima di chiedere: la regola dei 20 minuti\n\nUn buon compromesso è darsi un tempo limite. Prova da solo per una ventina di minuti: rileggi il messaggio di errore, cerca nella documentazione, prova a isolare il problema. Se dopo quel tempo sei ancora fermo, chiedi. Non prima, perché tentare ti fa imparare; non molto dopo, perché restare bloccati troppo a lungo spreca energie e motivazione.\n\n## Come fare una buona domanda\n\nUna domanda chiara ottiene una risposta veloce. Prova a includere sempre:\n\n- **cosa stai cercando di fare**, cioè l'obiettivo, non solo il passaggio che non funziona;\n- **cosa succede invece**, con il messaggio di errore copiato per intero;\n- **cosa hai già provato**, così nessuno ti suggerisce le stesse cose;\n- **il codice minimo** necessario per riprodurre il problema.\n\n![Un ragazzo spiega un problema davanti alla lavagna digitale in aula](assets/img/articoli/lavagna-digitale.jpg)\n\nSpesso succede una cosa curiosa: mentre scrivi la domanda in modo ordinato, trovi la soluzione da solo. Gli sviluppatori la chiamano *rubber duck debugging*: spiegare il problema ad alta voce, anche a una paperella di gomma, aiuta a vederlo con occhi nuovi.\n\n## E dopo la risposta\n\n> Una domanda fatta bene aiuta chi la fa, chi risponde e chi la leggerà dopo.\n\nQuando trovi la soluzione, prenditi un minuto per capire *perché* funziona, invece di copiarla e basta. E se qualcun altro ti chiede aiuto, ricorda com'eri tu all'inizio: la pazienza è contagiosa, proprio come il suo contrario.\n",
    "coverImage": "assets/img/articoli/cartellone-territorio.jpg",
    "category": {
      "id": 9,
      "slug": "human-skills",
      "name": "Human Skills"
    },
    "tags": [
      {
        "id": 15,
        "slug": "carriera",
        "name": "Carriera"
      }
    ],
    "status": "published",
    "featured": false,
    "summary": [
      "Chiedere aiuto è una competenza apprezzata nei team di sviluppo, non una debolezza.",
      "Prova da solo per circa 20 minuti, poi chiedi: tentare insegna, bloccarsi troppo no.",
      "Una buona domanda include obiettivo, errore completo, tentativi fatti e codice minimo.",
      "Spiegare il problema ad alta voce spesso porta alla soluzione: è il rubber duck debugging."
    ],
    "publishedAt": "2026-03-16T07:00:00.000Z",
    "createdAt": "2026-03-11T13:45:00.000Z",
    "updatedAt": "2026-03-16T07:00:00.000Z"
  },
  {
    "id": 7,
    "slug": "flexbox-in-cinque-minuti",
    "title": "Flexbox in cinque minuti: allineare senza impazzire",
    "excerpt": "Centrare un elemento con il CSS era un incubo. Con Flexbox bastano poche proprietà: ecco quelle da sapere per costruire i primi layout.",
    "content": "## Il problema dell'allineamento\n\nPer anni centrare un elemento in una pagina web è stato quasi una barzelletta tra sviluppatori. Poi è arrivato **Flexbox**, un modello di layout del CSS pensato per disporre elementi su una riga o su una colonna, distribuendo lo spazio in modo intelligente.\n\nL'idea è semplice: c'è un **contenitore** (il *flex container*) e ci sono i suoi **figli diretti** (i *flex item*). Le proprietà principali si scrivono sul contenitore.\n\n## Le proprietà essenziali\n\n```css\n.menu {\n  display: flex;\n  flex-direction: row;            /* in riga (valore predefinito) */\n  justify-content: space-between; /* distribuzione sull'asse principale */\n  align-items: center;            /* allineamento sull'asse trasversale */\n  gap: 1rem;                      /* spazio tra gli elementi */\n}\n```\n\nCon queste poche righe i link di un menu si dispongono in orizzontale, ben distanziati e centrati verticalmente. Esistono anche proprietà da scrivere sui singoli figli, come `flex-grow`, che indica quanta parte dello spazio libero un elemento può occupare.\n\n## Due assi da non confondere\n\nIl segreto di Flexbox è capire che ci sono due assi:\n\n- l'**asse principale** segue `flex-direction`: orizzontale con `row`, verticale con `column`. Su questo asse lavora `justify-content`;\n- l'**asse trasversale** è perpendicolare al principale. Su questo asse lavora `align-items`.\n\nQuindi, se imposti `flex-direction: column`, i ruoli si scambiano: `justify-content` agisce in verticale e `align-items` in orizzontale. È l'errore più comune all'inizio, e ricordarlo ti farà risparmiare parecchi tentativi.\n\n## Il trucco per centrare tutto\n\nVuoi centrare un elemento sia in orizzontale sia in verticale? Sul contenitore bastano tre dichiarazioni: `display: flex`, `justify-content: center` e `align-items: center`. Ricorda solo che il contenitore deve avere un'altezza, altrimenti non c'è spazio verticale in cui centrare.\n\n> Il modo migliore per imparare Flexbox è giocarci: apri gli strumenti per sviluppatori del browser e cambia i valori in tempo reale.\n\nPer i layout a due dimensioni, con righe e colonne insieme, esiste un altro strumento, **CSS Grid**. Ma questa è un'altra storia.\n",
    "coverImage": "assets/img/articoli/tavolo-post-it.jpg",
    "category": {
      "id": 2,
      "slug": "html-css",
      "name": "HTML & CSS"
    },
    "tags": [
      {
        "id": 4,
        "slug": "css",
        "name": "CSS"
      }
    ],
    "status": "published",
    "featured": false,
    "summary": [
      "Flexbox è un modello di layout CSS per disporre elementi in riga o in colonna.",
      "Le proprietà principali si scrivono sul contenitore, a partire da display: flex.",
      "justify-content agisce sull'asse principale, align-items su quello trasversale.",
      "Con flex-direction: column i due assi si scambiano.",
      "Per centrare tutto bastano display: flex e justify-content e align-items a center."
    ],
    "publishedAt": "2026-03-23T07:00:00.000Z",
    "createdAt": "2026-03-18T15:40:00.000Z",
    "updatedAt": "2026-03-25T08:20:00.000Z"
  },
  {
    "id": 8,
    "slug": "come-si-studia-programmazione-piccoli-passi",
    "title": "Come si studia programmazione: piccoli passi, ogni giorno",
    "excerpt": "Non serve studiare otto ore di fila. Per imparare a programmare funzionano meglio sessioni brevi, regolari e con le mani sulla tastiera.",
    "content": "## Leggere non basta\n\nProgrammare è come suonare uno strumento: puoi leggere tutti i libri del mondo sulla chitarra, ma se non la prendi in mano non impari a suonare. Lo stesso vale per il codice. Guardare un video tutorial dà la sensazione di aver capito, ma la prova vera arriva quando chiudi il video e provi a rifare tutto da solo.\n\n## Il metodo dei piccoli passi\n\nEcco alcune abitudini che funzionano con quasi tutti:\n\n1. **Sessioni brevi e frequenti.** Trenta minuti al giorno valgono più di cinque ore la domenica: il cervello consolida ciò che impara anche mentre riposa.\n2. **Scrivi il codice, non copiarlo.** Anche quando segui un esempio, riscrivilo a mano: le dita imparano insieme alla testa.\n3. **Rompi le cose di proposito.** Cambia un valore, cancella una riga, osserva l'errore. Capire perché qualcosa non funziona insegna moltissimo.\n4. **Spiega a qualcuno.** Se riesci a spiegare un concetto a un amico, l'hai capito davvero.\n5. **Costruisci qualcosa di tuo.** Una pagina per il tuo gruppo musicale, una lista della spesa, un quiz: un progetto personale motiva più di qualsiasi esercizio.\n\n## Gestire la frustrazione\n\nArriverà il momento in cui niente funziona e ti sembrerà di non essere portato. Succede a tutti, anche a chi programma da anni.\n\n> Sentirsi confusi non significa che stai sbagliando: spesso significa che stai imparando qualcosa di nuovo.\n\nQuando succede, fai una pausa, cammina, torna dopo. Molti problemi si risolvono quasi da soli dopo un caffè o una notte di sonno.\n\n## Il ruolo del consolidamento\n\nNel nostro percorso il venerdì pomeriggio alla fine di ogni modulo è dedicato proprio a questo: esercizi per fissare quanto visto a lezione. Non è un esame, è un allenamento. Sfruttalo per fare domande, rifare gli esercizi che ti avevano messo in difficoltà e confrontarti con gli altri. Imparare insieme è più veloce e molto più divertente.\n",
    "coverImage": "assets/img/articoli/cartellone-territorio.jpg",
    "category": {
      "id": 9,
      "slug": "human-skills",
      "name": "Human Skills"
    },
    "tags": [
      {
        "id": 12,
        "slug": "metodologia",
        "name": "Metodologia"
      },
      {
        "id": 15,
        "slug": "carriera",
        "name": "Carriera"
      }
    ],
    "status": "published",
    "featured": false,
    "summary": [
      "Per imparare a programmare bisogna scrivere codice, non solo leggere o guardare video.",
      "Sessioni brevi e quotidiane funzionano meglio di lunghe maratone occasionali.",
      "Rompere il codice di proposito e spiegarlo ad altri aiuta a capirlo davvero.",
      "La confusione fa parte dell'apprendimento: a volte serve solo una pausa.",
      "Il venerdì di consolidamento a fine modulo è un allenamento, non un esame."
    ],
    "publishedAt": "2026-03-30T07:00:00.000Z",
    "createdAt": "2026-03-25T18:10:00.000Z",
    "updatedAt": "2026-03-30T07:00:00.000Z"
  },
  {
    "id": 9,
    "slug": "le-basi-di-javascript-variabili-funzioni-array",
    "title": "Le basi di JavaScript: variabili, funzioni e array",
    "excerpt": "Tre mattoni fondamentali per iniziare con JavaScript: variabili per ricordare, funzioni per riutilizzare, array per gestire liste di dati.",
    "content": "## Il linguaggio del web\n\nJavaScript è il linguaggio che rende interattive le pagine web: apre menu, controlla i moduli, aggiorna i contenuti senza ricaricare la pagina. Grazie a Node.js gira anche fuori dal browser, sui server. Impararlo bene significa poter lavorare su tutte le parti di un'applicazione. Si comincia da tre concetti.\n\n## Variabili: dare un nome ai dati\n\nUna variabile è un'etichetta che diamo a un valore per poterlo riusare. In JavaScript moderno si usano due parole chiave:\n\n- `const` per valori che non verranno riassegnati, ed è la scelta predefinita;\n- `let` per valori che cambieranno nel tempo, come un contatore.\n\nLa vecchia parola chiave `var` si trova ancora in molti tutorial, ma ha comportamenti poco intuitivi: meglio evitarla.\n\n## Funzioni e array\n\nUna **funzione** è un blocco di codice con un nome, che riceve dei dati in ingresso (i parametri) e restituisce un risultato. Un **array** è una lista ordinata di valori. Insieme fanno grandi cose:\n\n```js\nconst voti = [7, 5, 6, 9];\n\nfunction media(numeri) {\n  const somma = numeri.reduce((totale, n) => totale + n, 0);\n  return somma / numeri.length;\n}\n\nconst sufficienti = voti.filter((voto) => voto >= 6);\nconsole.log(media(voti)); // 6.75\nconsole.log(sufficienti); // [7, 6, 9]\n```\n\nIl metodo `filter` crea un nuovo array con i soli elementi che rispettano una condizione; `reduce` \"riduce\" un array a un singolo valore, in questo caso la somma. Le funzioni scritte con `=>` si chiamano **arrow function**: sono un modo compatto per scrivere funzioni brevi.\n\n## Come esercitarsi\n\nPer iniziare non serve installare niente: apri il browser, premi F12 (o Cmd+Option+I su Mac) e vai nella scheda **Console**. Puoi scrivere JavaScript e vedere subito il risultato. Prova a modificare l'esempio: calcola il voto più alto, conta le insufficienze, aggiungi un nuovo voto con `push`. Quando qualcosa non funziona, leggi con calma il messaggio di errore in rosso: indica quasi sempre il tipo di problema e la riga in cui si trova.\n\n> Ogni concetto di JavaScript che imparerai dopo, da Node.js a React, si appoggia su questi tre mattoni.\n",
    "coverImage": "assets/img/articoli/lavagna-digitale.jpg",
    "category": {
      "id": 3,
      "slug": "javascript",
      "name": "JavaScript"
    },
    "tags": [
      {
        "id": 5,
        "slug": "javascript",
        "name": "JavaScript"
      }
    ],
    "status": "published",
    "featured": false,
    "summary": [
      "JavaScript rende interattive le pagine web e, con Node.js, gira anche sui server.",
      "Si usa const per i valori fissi e let per quelli che cambiano; var è da evitare.",
      "Le funzioni ricevono parametri e restituiscono un risultato riutilizzabile.",
      "filter e reduce permettono di lavorare sugli array in modo chiaro e compatto.",
      "La console del browser è il posto più rapido per fare i primi esercizi."
    ],
    "publishedAt": "2026-04-13T07:00:00.000Z",
    "createdAt": "2026-04-08T14:00:00.000Z",
    "updatedAt": "2026-04-13T07:00:00.000Z"
  },
  {
    "id": 10,
    "slug": "il-modello-relazionale-spiegato-con-una-biblioteca",
    "title": "Il modello relazionale spiegato con una biblioteca",
    "excerpt": "Tabelle, righe, chiavi primarie e chiavi esterne: capire i database relazionali è più facile se immagini lo schedario di una biblioteca.",
    "content": "## Perché servono i database\n\nQuasi ogni applicazione deve ricordare qualcosa: gli utenti registrati, i prodotti di un negozio, i post di un blog. Questi dati vivono in un **database**. Il tipo più diffuso è il database **relazionale**, in cui i dati sono organizzati in tabelle collegate tra loro. Il linguaggio per crearle e interrogarle si chiama **SQL**.\n\n## Tabelle, righe e colonne\n\nImmagina lo schedario di una biblioteca, con un cassetto per i libri e uno per i lettori. In un database relazionale ogni cassetto è una **tabella**:\n\n- ogni **colonna** è un'informazione, come titolo, autore o anno;\n- ogni **riga** è un elemento concreto, cioè un libro preciso;\n- la **chiave primaria** è un identificativo unico per ogni riga, come il numero di inventario.\n\nOgni colonna ha anche un **tipo**: testo, numero intero, data. Il tipo aiuta il database a controllare i valori inseriti e a ordinarli nel modo corretto.\n\n## Le relazioni\n\nE se volessimo sapere chi ha preso in prestito un libro? Non copiamo i dati del lettore nella scheda del libro: creiamo una tabella dei prestiti che *rimanda* alle altre due. Questo rimando si chiama **chiave esterna**.\n\n```sql\nCREATE TABLE prestiti (\n  id INTEGER PRIMARY KEY,\n  libro_id INTEGER REFERENCES libri(id),\n  lettore_id INTEGER REFERENCES lettori(id),\n  data_prestito DATE\n);\n\nSELECT lettori.nome, libri.titolo\nFROM prestiti\nJOIN libri ON libri.id = prestiti.libro_id\nJOIN lettori ON lettori.id = prestiti.lettore_id;\n```\n\nLa query con `JOIN` ricompone le informazioni: per ogni prestito recupera il nome del lettore e il titolo del libro.\n\n## Perché non una tabella unica?\n\nSi potrebbe mettere tutto in un'unica tabella, ripetendo nome e telefono del lettore a ogni prestito. Ma se il lettore cambia numero, bisognerebbe aggiornarlo in decine di righe, con il rischio di dimenticarne qualcuna e ritrovarsi con dati contraddittori. Organizzare le tabelle in modo da evitare queste duplicazioni si chiama **normalizzazione** ed è uno dei principi chiave del modello relazionale.\n\n> Ogni informazione in un solo posto: è la regola che rende un database affidabile.\n",
    "coverImage": "assets/img/articoli/tavolo-post-it.jpg",
    "category": {
      "id": 4,
      "slug": "database-sql",
      "name": "Database & SQL"
    },
    "tags": [
      {
        "id": 6,
        "slug": "database",
        "name": "Database"
      },
      {
        "id": 7,
        "slug": "sql",
        "name": "SQL"
      }
    ],
    "status": "published",
    "featured": false,
    "summary": [
      "Un database relazionale organizza i dati in tabelle collegate tra loro.",
      "Ogni tabella ha colonne, righe e una chiave primaria che identifica ogni riga.",
      "Le chiavi esterne collegano le tabelle senza duplicare i dati.",
      "Con JOIN una query SQL ricompone le informazioni di più tabelle.",
      "La normalizzazione evita le duplicazioni: ogni informazione sta in un solo posto."
    ],
    "publishedAt": "2026-04-20T07:00:00.000Z",
    "createdAt": "2026-04-15T16:15:00.000Z",
    "updatedAt": "2026-04-21T09:40:00.000Z"
  },
  {
    "id": 11,
    "slug": "scrum-in-dieci-minuti",
    "title": "Scrum in dieci minuti: sprint, planning e retrospettiva",
    "excerpt": "Sprint, product backlog, daily, review e retrospettiva: le parole di Scrum spiegate in modo semplice, per arrivare preparati alla fase di progetto.",
    "content": "## Cos'è Scrum\n\nScrum è un **framework agile** per organizzare il lavoro di un team. Invece di pianificare tutto all'inizio e consegnare dopo mesi, il lavoro viene diviso in cicli brevi, chiamati **sprint**, che durano al massimo un mese e spesso una o due settimane. Alla fine di ogni sprint il team ha qualcosa di funzionante da mostrare e può correggere la rotta.\n\nÈ molto usato nelle aziende software, ed è anche il modo in cui si lavora nella fase di progetto che chiude il nostro percorso.\n\n## Ruoli ed eventi\n\nI ruoli sono tre:\n\n- **Product Owner**: decide le priorità, cioè cosa conviene costruire prima per dare più valore;\n- **Scrum Master**: aiuta il team a seguire il metodo e a rimuovere gli ostacoli;\n- **Developers**: le persone che costruiscono concretamente il prodotto.\n\nGli eventi scandiscono ogni sprint:\n\n1. **Sprint planning**: il team sceglie dal *product backlog*, la lista ordinata di tutto ciò che serve, le attività da completare;\n2. **Daily scrum**: un incontro di quindici minuti al giorno per allinearsi e far emergere i blocchi;\n3. **Sprint review**: alla fine si mostra il lavoro fatto e si raccolgono feedback;\n4. **Sprint retrospective**: il team riflette su *come* ha lavorato e decide cosa migliorare.\n\n![Post-it colorati raggruppati su un tavolo, come le attività di una board](assets/img/articoli/tavolo-post-it.jpg)\n\n## La board\n\nMolti team visualizzano il lavoro su una board divisa in colonne, per esempio \"Da fare\", \"In corso\" e \"Fatto\". Ogni attività è un post-it, o una card digitale, che si sposta da sinistra a destra. Basta uno sguardo per capire a che punto è lo sprint.\n\n## Perché funziona\n\n> Scrum non elimina i problemi: li rende visibili presto, quando correggerli costa poco.\n\nIl bello di Scrum è che premia la trasparenza: se qualcosa si blocca, lo si dice subito. Per chi è alle prime armi è una lezione preziosa, che vale anche fuori dal codice.\n",
    "coverImage": "assets/img/articoli/workshop-tavolo.jpg",
    "category": {
      "id": 10,
      "slug": "generale",
      "name": "Generale"
    },
    "tags": [
      {
        "id": 12,
        "slug": "metodologia",
        "name": "Metodologia"
      },
      {
        "id": 14,
        "slug": "agile",
        "name": "Agile"
      }
    ],
    "status": "published",
    "featured": false,
    "summary": [
      "Scrum è un framework agile che divide il lavoro in cicli brevi chiamati sprint.",
      "I ruoli sono tre: Product Owner, Scrum Master e Developers.",
      "Gli eventi principali sono sprint planning, daily scrum, sprint review e retrospettiva.",
      "Una board con colonne come Da fare, In corso e Fatto rende visibile il lavoro.",
      "Scrum premia la trasparenza: i problemi emergono presto, quando costano poco."
    ],
    "publishedAt": "2026-04-27T07:00:00.000Z",
    "createdAt": "2026-04-22T11:30:00.000Z",
    "updatedAt": "2026-04-27T07:00:00.000Z"
  },
  {
    "id": 12,
    "slug": "l-event-loop-di-node-js-spiegato-semplice",
    "title": "L'event loop di Node.js spiegato semplice",
    "excerpt": "Node.js esegue il codice su un solo thread eppure gestisce migliaia di richieste. Il segreto è l'event loop: proviamo a capirlo con l'esempio di un bar.",
    "content": "## Un solo cameriere, tanti clienti\n\nImmagina un bar con un solo cameriere. Prende l'ordinazione del primo cliente, la passa alla macchina del caffè e, invece di restare fermo ad aspettare, va subito al tavolo successivo. Quando un caffè è pronto, torna a consegnarlo.\n\nNode.js funziona così. Il codice JavaScript viene eseguito su un **singolo thread**, cioè una cosa alla volta. Le operazioni lente, come leggere un file, interrogare un database o chiamare un'API, vengono delegate al sistema. Quando sono completate, la loro funzione di callback viene messa in coda. L'**event loop** è il meccanismo che controlla continuamente: il codice in corso è finito? C'è qualcosa in coda da eseguire?\n\n## Vediamolo in azione\n\n```js\nconsole.log(\"1. Prendo l'ordinazione\");\n\nsetTimeout(() => {\n  console.log(\"3. Il caffè è pronto\");\n}, 0);\n\nconsole.log(\"2. Servo il tavolo successivo\");\n```\n\nAnche se il timer è di zero millisecondi, l'output sarà 1, 2, 3. La callback di `setTimeout` non viene eseguita subito: va in coda e aspetta che il codice in corso sia terminato. Solo allora l'event loop la prende e la esegue.\n\n## Perché è importante\n\nQuesto modello rende Node.js molto efficiente per le applicazioni che passano gran parte del tempo ad *aspettare*: server web, chat, API. Mentre una richiesta attende il database, Node.js può servirne altre.\n\nC'è però un rovescio della medaglia:\n\n- se scrivi un calcolo molto pesante e sincrono, blocchi il cameriere: nessun altro cliente viene servito finché non hai finito;\n- per questo in Node.js si preferiscono le versioni **asincrone** delle funzioni, che restituiscono subito il controllo all'event loop;\n- le parole chiave `async` e `await` permettono di scrivere codice asincrono che si legge quasi come codice sequenziale.\n\n## In sintesi\n\n> Non bloccare l'event loop: è la regola numero uno di chi scrive codice Node.js.\n\nCapire l'event loop ti aiuta a prevedere l'ordine in cui le cose accadono e a scovare bug che altrimenti sembrerebbero misteriosi. Prova a modificare l'esempio aggiungendo altri `setTimeout` con tempi diversi e indovina l'ordine prima di eseguirlo.\n",
    "coverImage": "assets/img/articoli/post-it-rossi.jpg",
    "category": {
      "id": 5,
      "slug": "nodejs",
      "name": "Node.js"
    },
    "tags": [
      {
        "id": 5,
        "slug": "javascript",
        "name": "JavaScript"
      },
      {
        "id": 8,
        "slug": "node",
        "name": "Node"
      }
    ],
    "status": "published",
    "featured": false,
    "summary": [
      "Node.js esegue il codice JavaScript su un singolo thread, una cosa alla volta.",
      "Le operazioni lente vengono delegate e le loro callback messe in coda.",
      "L'event loop esegue le callback in coda quando il codice in corso è terminato.",
      "Anche un setTimeout di zero millisecondi viene eseguito dopo il codice sincrono.",
      "I calcoli pesanti e sincroni bloccano l'event loop: meglio le funzioni asincrone."
    ],
    "publishedAt": "2026-05-11T07:00:00.000Z",
    "createdAt": "2026-05-06T15:50:00.000Z",
    "updatedAt": "2026-05-11T07:00:00.000Z"
  },
  {
    "id": 13,
    "slug": "il-tuo-primo-server-con-express",
    "title": "Il tuo primo server con Express",
    "excerpt": "Con Express bastano poche righe per creare un server web con Node.js. Installazione, prima rotta e avvio: tutto in un unico esempio.",
    "content": "## Cos'è Express\n\nNode.js permette di creare un server web anche da solo, ma il codice diventa presto lungo e ripetitivo. **Express** è un framework minimale che semplifica il lavoro: gestisce le rotte, le richieste e le risposte con poche righe. È uno dei pacchetti più usati dell'intero ecosistema npm e lo incontrerai nel modulo dedicato a Node.js, insieme all'event loop e a npm.\n\n## Installazione\n\nIn una cartella vuota, dal terminale, creiamo un progetto e installiamo Express:\n\n- `npm init -y` crea il file `package.json`;\n- `npm install express` scarica Express nella cartella `node_modules` e lo aggiunge alle dipendenze del progetto.\n\nNon modificare mai a mano i file dentro `node_modules`: vengono ricreati a ogni installazione. Per lo stesso motivo questa cartella non va salvata nel repository Git, ma elencata nel file `.gitignore`.\n\n## Il primo server\n\nCrea un file `server.js` con questo contenuto:\n\n```js\nconst express = require(\"express\");\nconst app = express();\n\napp.get(\"/\", (req, res) => {\n  res.send(\"Ciao dal mio primo server!\");\n});\n\napp.listen(3000, () => {\n  console.log(\"Server in ascolto su http://localhost:3000\");\n});\n```\n\nAvvialo con `node server.js` e apri il browser all'indirizzo indicato. Ecco cosa succede:\n\n1. `app.get` definisce una **rotta**: quando arriva una richiesta GET all'indirizzo `/`, viene eseguita la funzione;\n2. `req` contiene i dati della richiesta, mentre `res` serve a costruire la risposta;\n3. `app.listen` mette il server in ascolto sulla porta 3000.\n\nProva a cambiare il testo della risposta, riavvia il server e ricarica la pagina: vedere subito l'effetto delle proprie modifiche è il modo migliore per capire come funziona.\n\nMentre il server è acceso, il terminale resta occupato: per fermarlo premi **Ctrl+C**. Ogni volta che modifichi il codice devi riavviarlo, oppure puoi lanciarlo con `node --watch server.js`, che lo riavvia automaticamente a ogni salvataggio.\n\n## Da completare\n\n> Bozza in lavorazione: aggiungere un esempio di rotta che restituisce JSON con `res.json()` e una sezione sui parametri nell'URL.\n\nPrima della pubblicazione, ricordarsi anche di collegare questo articolo a quello sull'event loop: è proprio grazie all'event loop che un server Express riesce a gestire tante richieste contemporaneamente senza bloccarsi.\n",
    "coverImage": "assets/img/articoli/aula-habeetat.jpg",
    "category": {
      "id": 5,
      "slug": "nodejs",
      "name": "Node.js"
    },
    "tags": [
      {
        "id": 5,
        "slug": "javascript",
        "name": "JavaScript"
      },
      {
        "id": 8,
        "slug": "node",
        "name": "Node"
      }
    ],
    "status": "draft",
    "featured": false,
    "summary": [
      "Express è un framework minimale per creare server web con Node.js.",
      "npm init -y e npm install express preparano il progetto.",
      "app.get definisce una rotta, app.listen mette il server in ascolto su una porta.",
      "Il server si ferma con Ctrl+C; node --watch lo riavvia a ogni salvataggio."
    ],
    "publishedAt": null,
    "createdAt": "2026-05-13T15:00:00.000Z",
    "updatedAt": "2026-05-20T17:40:00.000Z"
  },
  {
    "id": 14,
    "slug": "componenti-e-props-pensare-in-react",
    "title": "Componenti e props: pensare in React",
    "excerpt": "In React un'interfaccia è un insieme di mattoncini riutilizzabili. Capire componenti e props è il primo passo per costruire app moderne.",
    "content": "## L'interfaccia come un set di mattoncini\n\nGuarda una pagina qualsiasi: un'intestazione, una lista di articoli, ognuno con titolo, immagine e pulsante. **React**, la libreria JavaScript per costruire interfacce, ti chiede di vederla come un insieme di pezzi riutilizzabili: i **componenti**.\n\nUn componente è una funzione JavaScript che restituisce ciò che deve apparire sullo schermo. Invece di scrivere dieci volte lo stesso HTML per dieci articoli, scrivi un componente `CardArticolo` e lo usi dieci volte.\n\n## Le props: personalizzare i componenti\n\nSe il componente è sempre lo stesso, come fa a mostrare titoli diversi? Con le **props**, i dati che un componente riceve dall'esterno, proprio come i parametri di una funzione.\n\n```js\nfunction CardArticolo({ titolo, autore }) {\n  return (\n    <article className=\"card\">\n      <h2>{titolo}</h2>\n      <p>Scritto da {autore}</p>\n    </article>\n  );\n}\n\nfunction App() {\n  return <CardArticolo titolo=\"Flexbox in cinque minuti\" autore=\"la redazione\" />;\n}\n```\n\nNell'esempio, `App` usa `CardArticolo` come se fosse un tag HTML e le passa due props, `titolo` e `autore`. Cambiando i valori, lo stesso componente mostra contenuti diversi.\n\nQuella sintassi simile all'HTML dentro JavaScript si chiama **JSX**. Due dettagli importanti: si scrive `className` invece di `class`, e le parentesi graffe servono a inserire valori JavaScript nel markup.\n\n## Regole da ricordare\n\n- Il nome di un componente inizia sempre con la **lettera maiuscola**: così React lo distingue dai tag HTML;\n- le props sono **in sola lettura**: un componente non deve mai modificarle;\n- i dati scorrono **dall'alto verso il basso**, dal componente genitore ai figli;\n- un componente può contenere altri componenti, proprio come una scatola può contenere altre scatole.\n\n## Pensare in componenti\n\n> Prima di scrivere codice React, prendi un foglio e disegna un riquadro intorno a ogni parte dell'interfaccia.\n\nOgni riquadro è un possibile componente. Se una parte si ripete, è un ottimo candidato; se un componente diventa troppo grande, probabilmente va diviso. Questo esercizio, apparentemente banale, aiuta a progettare l'interfaccia prima ancora di scrivere codice. E quando i dati devono cambiare nel tempo entra in gioco lo **stato**: ma di questo parleremo in un altro articolo.\n",
    "coverImage": "assets/img/articoli/post-it-rossi.jpg",
    "category": {
      "id": 6,
      "slug": "react",
      "name": "React"
    },
    "tags": [
      {
        "id": 5,
        "slug": "javascript",
        "name": "JavaScript"
      },
      {
        "id": 9,
        "slug": "react",
        "name": "React"
      }
    ],
    "status": "published",
    "featured": false,
    "summary": [
      "In React un'interfaccia è fatta di componenti, funzioni che restituiscono JSX.",
      "Le props sono i dati che un componente riceve, come i parametri di una funzione.",
      "In JSX si usa className e le parentesi graffe inseriscono valori JavaScript.",
      "I nomi dei componenti iniziano con la maiuscola e le props sono in sola lettura.",
      "Disegnare riquadri sull'interfaccia aiuta a individuare i componenti."
    ],
    "publishedAt": "2026-05-25T07:00:00.000Z",
    "createdAt": "2026-05-20T14:25:00.000Z",
    "updatedAt": "2026-05-26T08:10:00.000Z"
  },
  {
    "id": 15,
    "slug": "una-giornata-in-una-software-house",
    "title": "Una giornata in una software house",
    "excerpt": "Cosa fa davvero chi lavora in una software house? Non solo codice: riunioni brevi, revisioni, test e tanta comunicazione con il team.",
    "content": "## Non solo codice\n\nMolti immaginano lo sviluppatore come una persona chiusa in una stanza buia, cuffie in testa, a scrivere codice per otto ore di fila. La realtà è diversa. In una software house il codice è il cuore del lavoro, ma intorno c'è molto altro: confronto con i colleghi, analisi dei problemi, test, documentazione. Ogni azienda ha le sue abitudini, ma alcuni momenti si ritrovano quasi ovunque.\n\n## I momenti tipici della giornata\n\n- **Il daily.** Molti team iniziano con un breve incontro: cosa ho fatto ieri, cosa farò oggi, c'è qualcosa che mi blocca?\n- **Lo sviluppo.** Si lavora su un'attività alla volta, presa dalla board del team, spesso su un branch Git dedicato.\n- **La code review.** Prima di essere unito al progetto, il codice viene letto da un collega che segnala errori e propone miglioramenti. Non è un esame: è il modo in cui il team impara insieme.\n- **I test.** Si verifica che la nuova funzionalità faccia ciò che deve e che non abbia rotto quelle esistenti.\n- **Il confronto con chi usa il prodotto**, per capire se si sta andando nella direzione giusta.\n\n![Ragazzi attorno a un tavolo pieno di post-it colorati durante una sessione di lavoro](assets/img/articoli/workshop-tavolo.jpg)\n\n## Le competenze che contano\n\nSaper programmare è necessario, ma non sufficiente. Chi lavora in un team di sviluppo deve anche saper spiegare un problema, chiedere aiuto al momento giusto, accettare un feedback senza prenderlo sul personale, stimare quanto tempo serve per un'attività.\n\n> Il codice lo scrivi per il computer, ma lo leggono le persone.\n\nNon è un caso che il nostro percorso dedichi un intero modulo alle **human skills** e si concluda con una fase di progetto organizzata con Scrum, proprio come accade in molti team professionali.\n\n## Un consiglio per iniziare\n\nSe un giorno farai uno stage o un colloquio, ricorda che nessuno si aspetta che tu sappia tutto. Ci si aspetta curiosità, voglia di imparare e capacità di lavorare con gli altri. Sono qualità che puoi allenare già da ora, anche nei lavori di gruppo a scuola.\n",
    "coverImage": "assets/img/articoli/aula-habeetat.jpg",
    "category": {
      "id": 10,
      "slug": "generale",
      "name": "Generale"
    },
    "tags": [
      {
        "id": 14,
        "slug": "agile",
        "name": "Agile"
      },
      {
        "id": 15,
        "slug": "carriera",
        "name": "Carriera"
      }
    ],
    "status": "published",
    "featured": false,
    "summary": [
      "In una software house il codice è centrale, ma il lavoro include molta comunicazione.",
      "Momenti tipici: daily, sviluppo su branch, code review, test e confronto con chi usa il prodotto.",
      "La code review non è un esame: è il modo in cui il team impara insieme.",
      "Servono anche human skills: spiegare problemi, chiedere aiuto, accettare feedback.",
      "A chi inizia si chiedono soprattutto curiosità e voglia di imparare."
    ],
    "publishedAt": "2026-06-08T07:00:00.000Z",
    "createdAt": "2026-06-03T10:20:00.000Z",
    "updatedAt": "2026-06-08T07:00:00.000Z"
  },
  {
    "id": 16,
    "slug": "mentalita-qa-test-come-storie",
    "title": "Mentalità QA: scrivere i test come se fossero storie",
    "excerpt": "Testare non vuol dire solo cercare bug. Con la mentalità QA e Gherkin si descrive il comportamento atteso prima ancora di scrivere il codice.",
    "content": "## Pensare come chi rompe le cose\n\nChi si occupa di **Quality Assurance** (QA) ha una domanda fissa in testa: cosa potrebbe andare storto? Un campo lasciato vuoto, un numero negativo, un doppio clic sul pulsante di pagamento. Avere una mentalità QA significa guardare il proprio lavoro con gli occhi di chi lo userà, e anche di chi proverà, volontariamente o no, a romperlo.\n\nNon è sfiducia: è cura. Un bug trovato prima del rilascio costa molto meno di uno scoperto dagli utenti.\n\n## Gherkin: il comportamento in parole semplici\n\n**Gherkin** è un linguaggio strutturato per descrivere come deve comportarsi un software. Si scrive quasi in linguaggio naturale, così lo capiscono sviluppatori, tester e cliente. Ogni scenario segue tre passaggi:\n\n> **Dato** un carrello con un prodotto da 100 euro\n>\n> **Quando** applico un codice sconto del 10%\n>\n> **Allora** il totale è di 90 euro\n\nIn inglese le parole chiave sono *Given*, *When* e *Then*, ma Gherkin le supporta anche in italiano. Scrivere gli scenari prima di sviluppare obbliga il team a chiarire i requisiti: se non riusciamo a scrivere l'\"Allora\", forse non sappiamo ancora cosa vogliamo.\n\n## Dallo scenario al test\n\nLo scenario può diventare un test automatico. Ecco la stessa idea con il test runner integrato in Node.js:\n\n```js\nconst test = require(\"node:test\");\nconst assert = require(\"node:assert/strict\");\n\nfunction applicaSconto(totale, percentuale) {\n  return totale - (totale * percentuale) / 100;\n}\n\ntest(\"uno sconto del 10% su 100 euro dà 90 euro\", () => {\n  assert.equal(applicaSconto(100, 10), 90);\n});\n```\n\nSalvalo in un file `sconto.test.js` e lancialo con `node --test`. Se tutto va bene, il test passa. Se un giorno qualcuno modificherà la funzione rompendo il calcolo, il test fallirà e lo segnalerà subito, prima che il problema arrivi agli utenti.\n\n## Le domande da farsi sempre\n\n- Cosa succede con valori al limite, come zero o un numero molto grande?\n- E con un input sbagliato, come una percentuale negativa o un testo?\n- Cosa succede se l'utente clicca due volte di seguito sullo stesso pulsante?\n- Il messaggio di errore aiuta davvero l'utente a capire cosa fare?\n\nOgni risposta può diventare un nuovo scenario, e ogni scenario un nuovo test.\n",
    "coverImage": "assets/img/articoli/post-it-rossi.jpg",
    "category": {
      "id": 8,
      "slug": "testing",
      "name": "Testing"
    },
    "tags": [
      {
        "id": 12,
        "slug": "metodologia",
        "name": "Metodologia"
      },
      {
        "id": 13,
        "slug": "testing",
        "name": "Testing"
      }
    ],
    "status": "published",
    "featured": false,
    "summary": [
      "La mentalità QA si chiede sempre cosa potrebbe andare storto.",
      "Un bug trovato prima del rilascio costa molto meno di uno scoperto dagli utenti.",
      "Gherkin descrive il comportamento atteso in tre passaggi: Dato, Quando, Allora.",
      "Uno scenario può diventare un test automatico, per esempio con node:test.",
      "Valori al limite e input sbagliati sono ottime fonti di nuovi scenari."
    ],
    "publishedAt": "2026-06-22T07:00:00.000Z",
    "createdAt": "2026-06-17T16:35:00.000Z",
    "updatedAt": "2026-06-22T07:00:00.000Z"
  },
  {
    "id": 17,
    "slug": "usestate-dare-memoria-ai-componenti",
    "title": "useState: dare memoria ai componenti",
    "excerpt": "Le props arrivano dall'esterno, ma come fa un componente React a ricordare un valore che cambia? Con lo stato e l'hook useState.",
    "content": "## Quando i dati cambiano\n\nNell'articolo su componenti e props abbiamo visto come passare dati da un componente all'altro. Ma alcune informazioni nascono e cambiano *dentro* il componente: il numero di like, il testo scritto in un campo, un menu aperto o chiuso. Per queste serve lo **stato**. Le props sono come gli argomenti che ricevi da chi ti chiama; lo stato è come un quaderno personale in cui il componente prende appunti.\n\nIn React lo stato si gestisce con un **hook**, una funzione speciale il cui nome inizia con `use`. Il più importante, e il primo da imparare, è `useState`.\n\n## Un contatore di clic\n\n```js\nimport { useState } from \"react\";\n\nfunction Contatore() {\n  const [conteggio, setConteggio] = useState(0);\n\n  return (\n    <button onClick={() => setConteggio(conteggio + 1)}>\n      Hai cliccato {conteggio} volte\n    </button>\n  );\n}\n```\n\n`useState(0)` restituisce due elementi: il valore attuale, `conteggio`, che parte da 0, e una funzione per aggiornarlo, `setConteggio`. Ogni volta che chiami `setConteggio`, React salva il nuovo valore e **ridisegna** il componente con il dato aggiornato. È questo il meccanismo che rende le interfacce React reattive. Nota che `conteggio` è dichiarato con `const`: non lo riassegni mai tu, è React a fornirti il valore aggiornato a ogni nuovo rendering.\n\n## Gli errori più comuni\n\n- **Modificare lo stato direttamente.** Cambiare il valore senza passare dalla funzione di aggiornamento non funziona: React non se ne accorge e lo schermo non cambia.\n- **Aspettarsi il nuovo valore subito.** Subito dopo `setConteggio`, la variabile `conteggio` contiene ancora il valore vecchio: quello nuovo arriva al rendering successivo.\n- **Chiamare gli hook dentro condizioni o cicli.** Gli hook vanno chiamati sempre al livello più alto del componente, e sempre nello stesso ordine.\n\n## Note per la revisione\n\n> Bozza: aggiungere un esempio con un campo di testo controllato e il link all'articolo su componenti e props.\n\nValutare anche un paragrafo sulla forma con funzione, `setConteggio((c) => c + 1)`, utile quando il nuovo valore dipende da quello precedente.\n",
    "coverImage": "assets/img/articoli/tavolo-post-it.jpg",
    "category": {
      "id": 6,
      "slug": "react",
      "name": "React"
    },
    "tags": [
      {
        "id": 9,
        "slug": "react",
        "name": "React"
      }
    ],
    "status": "draft",
    "featured": false,
    "summary": [
      "Lo stato serve per i dati che nascono e cambiano dentro un componente.",
      "useState restituisce il valore attuale e una funzione per aggiornarlo.",
      "Ogni aggiornamento dello stato fa ridisegnare il componente.",
      "Lo stato non va modificato direttamente e gli hook non vanno messi in condizioni o cicli."
    ],
    "publishedAt": null,
    "createdAt": "2026-06-24T14:20:00.000Z",
    "updatedAt": "2026-07-02T16:50:00.000Z"
  },
  {
    "id": 18,
    "slug": "habeetat-academy-la-sesta-edizione-in-cinque-domande",
    "title": "Habeetat Academy: la sesta edizione in cinque domande",
    "excerpt": "Che cos'è, a chi si rivolge, quanto costa, come si svolge e come si conclude: le risposte essenziali sulla sesta edizione di Habeetat Academy.",
    "content": "## Le prime tre domande\n\n**1. Che cos'è Habeetat Academy?** È un percorso gratuito di 13 settimane organizzato da weBeetle, software house di Angri, in provincia di Salerno, per chi vuole diventare sviluppatore web. Le edizioni precedenti si chiamavano **Habeetat School**: con la sesta edizione, quella 2026/2027, il percorso prende il nome di **Habeetat Academy**.\n\n**2. A chi si rivolge?** A studentesse e studenti delle scuole superiori e a chiunque parta da zero, o quasi. Non servono esperienze precedenti di programmazione: servono curiosità e costanza. Non a caso il primo modulo è un'introduzione, pensata per far partire tutti dallo stesso punto.\n\n**3. Quanto costa?** Niente: il percorso è gratuito.\n\n## Come si svolge il percorso\n\n**4. Quando sono le lezioni e cosa si studia?** Le lezioni si tengono il **lunedì e il mercoledì dalle 17:00 alle 19:00**. Alla fine di ogni modulo c'è un pomeriggio di **consolidamento** il venerdì, dedicato agli esercizi. Ogni modulo si appoggia su quelli precedenti: per questo conviene seguire con regolarità. I moduli coprono tutto ciò che serve per iniziare:\n\n- Introduzione e Human Skills;\n- UI/UX;\n- Git & Bash;\n- HTML & CSS;\n- Database: SQL e modello relazionale;\n- JavaScript;\n- Node.js: event loop, npm ed Express;\n- React;\n- Testing: mentalità QA e Gherkin.\n\n![L'aula dell'Habeetat con tavoli bianchi, uno schermo e pannelli illustrati colorati](assets/img/articoli/aula-habeetat.jpg)\n\n## E dopo le 13 settimane?\n\n**5. Come si conclude?** Con la fase di progetto: quattro settimane all'Habeetat, lo spazio di weBeetle, per sviluppare insieme un progetto open source con Scrum. Ogni settimana si apre il lunedì con il planning e si chiude il venerdì con review e retrospettiva. È il momento in cui tutto quello che si è studiato diventa lavoro di squadra, e il risultato è un progetto reale e pubblico, da mostrare a scuola, in famiglia o a un futuro colloquio.\n\n> Non serve sapere già programmare: serve voglia di imparare insieme.\n",
    "coverImage": "assets/img/articoli/cartellone-territorio.jpg",
    "category": {
      "id": 10,
      "slug": "generale",
      "name": "Generale"
    },
    "tags": [
      {
        "id": 15,
        "slug": "carriera",
        "name": "Carriera"
      }
    ],
    "status": "published",
    "featured": false,
    "summary": [
      "Habeetat Academy è un percorso gratuito di 13 settimane organizzato da weBeetle.",
      "Le edizioni precedenti si chiamavano Habeetat School; la sesta è quella 2026/2027.",
      "È pensato per studenti delle superiori e principianti, senza esperienza richiesta.",
      "Lezioni lunedì e mercoledì 17-19, più un venerdì di consolidamento a fine modulo.",
      "Dopo le lezioni, quattro settimane di progetto open source con Scrum all'Habeetat."
    ],
    "publishedAt": "2026-07-06T07:00:00.000Z",
    "createdAt": "2026-06-29T10:40:00.000Z",
    "updatedAt": "2026-07-08T09:15:00.000Z"
  },
  {
    "id": 19,
    "slug": "checklist-onboarding-studenti",
    "title": "Checklist onboarding studenti",
    "excerpt": "Cosa preparare prima della prima lezione: computer, account, orari e soprattutto l'atteggiamento giusto per affrontare 13 settimane di Academy.",
    "content": "## Prima della prima lezione\n\nIniziare un percorso nuovo emoziona sempre un po'. Per arrivare al primo giorno senza ansia abbiamo preparato una checklist: poche cose concrete da sistemare prima di sederti in aula, così potrai concentrarti su ciò che conta davvero, cioè imparare.\n\n## La checklist tecnica\n\n- **Computer portatile** carico, con il caricabatterie nello zaino;\n- **un editor di codice** installato e aperto almeno una volta;\n- **un browser aggiornato**, che userai anche per i suoi strumenti per sviluppatori;\n- **un indirizzo email personale** che controlli davvero, da usare per gli account del corso;\n- **un account su una piattaforma di hosting Git**, che ti servirà dal modulo Git & Bash in poi.\n\nSe qualcosa non funziona o non sai come installarlo, nessun problema: segnalalo il primo giorno e lo sistemiamo insieme.\n\n## La checklist organizzativa\n\n- Segna in calendario le lezioni: **lunedì e mercoledì dalle 17:00 alle 19:00**;\n- ricorda il **venerdì pomeriggio di consolidamento** alla fine di ogni modulo, con esercizi per fissare quanto visto;\n- prepara un quaderno o un file di appunti: riscrivere i concetti con parole tue aiuta a ricordarli;\n- tieni d'occhio la durata: tredici settimane di lezioni, poi quattro settimane di progetto.\n\n![Un ragazzo davanti alla lavagna digitale in aula, tra i pannelli illustrati dell'Habeetat](assets/img/articoli/lavagna-digitale.jpg)\n\n## La checklist personale\n\nL'ultima parte è la più importante e non si installa:\n\n> Nessuno si aspetta che tu sappia già tutto. Ci si aspetta che tu abbia voglia di provarci.\n\n- **Fai domande**, anche quelle che ti sembrano banali: probabilmente qualcun altro se le sta facendo;\n- **sbaglia senza paura**: un errore nel terminale o nel browser non rompe niente;\n- **presentati agli altri**: le persone sedute accanto a te saranno il tuo primo team;\n- **sii costante**: meglio un po' di pratica ogni giorno che tutto all'ultimo momento.\n\nCon questa lista spuntata sei pronto o pronta per partire. Ci vediamo in aula!\n",
    "coverImage": "assets/img/articoli/aula-habeetat.jpg",
    "category": {
      "id": 9,
      "slug": "human-skills",
      "name": "Human Skills"
    },
    "tags": [
      {
        "id": 1,
        "slug": "git",
        "name": "Git"
      },
      {
        "id": 12,
        "slug": "metodologia",
        "name": "Metodologia"
      }
    ],
    "status": "published",
    "featured": false,
    "summary": [
      "Prima della prima lezione conviene preparare computer, editor, browser ed email.",
      "Serve anche un account su una piattaforma di hosting Git per il modulo Git & Bash.",
      "Le lezioni sono il lunedì e il mercoledì dalle 17:00 alle 19:00.",
      "A fine modulo c'è un venerdì pomeriggio di consolidamento con esercizi.",
      "Nessuno si aspetta che tu sappia già tutto: conta la voglia di provarci."
    ],
    "publishedAt": "2026-07-28T07:00:00.000Z",
    "createdAt": "2026-07-27T15:30:00.000Z",
    "updatedAt": "2026-07-28T07:00:00.000Z"
  },
  {
    "id": 20,
    "slug": "retrospettiva-3a-edizione",
    "title": "Retrospettiva 3a edizione",
    "excerpt": "La retrospettiva della terza edizione, quando il percorso si chiamava ancora Habeetat School: come si conduce e perché ogni percorso dovrebbe chiudersi così.",
    "content": "## Una nota prima di iniziare\n\nQuesto articolo è dedicato alla retrospettiva della terza edizione, quando il percorso si chiamava ancora **Habeetat School**. Lo conserviamo perché racconta uno strumento che usiamo ancora oggi, ogni venerdì della fase di progetto: la retrospettiva.\n\n## Che cos'è una retrospettiva\n\nUna retrospettiva è un momento in cui il team si ferma e guarda indietro, non per cercare colpevoli ma per capire come lavorare meglio. In Scrum chiude ogni sprint; alla fine di un percorso formativo diventa l'occasione per guardare tutte le settimane trascorse insieme.\n\nLa regola d'oro è una sola:\n\n> Si discute dei processi, non delle persone.\n\n## Un formato semplice\n\nUn formato che funziona con qualsiasi gruppo divide lo spazio di un tavolo in tre aree, ognuna con il suo colore di post-it:\n\n- **continuare**: le cose che hanno funzionato e che vale la pena mantenere;\n- **smettere**: le abitudini che hanno rallentato il lavoro;\n- **iniziare**: le idee nuove da provare la volta successiva.\n\nOgnuno scrive in silenzio per qualche minuto, un'idea per post-it. Poi si leggono ad alta voce, si raggruppano quelle simili e si vota quali temi approfondire. Il silenzio iniziale è importante: dà spazio anche a chi di solito parla meno.\n\n![Post-it colorati raggruppati per tema su un tavolo bianco](assets/img/articoli/tavolo-post-it.jpg)\n\n## Dalla discussione alle azioni\n\nUna retrospettiva senza azioni concrete resta una bella chiacchierata. Per questo l'ultimo passo è sempre trasformare i temi più votati in impegni piccoli, chiari e verificabili, ognuno con qualcuno che se ne prende cura.\n\nIl valore più grande, però, sta nel metodo stesso: imparare a dare e ricevere feedback in modo costruttivo è una competenza che serve in qualsiasi team, ben oltre la fine del corso. Ed è per questo che la retrospettiva è rimasta una parte fissa del percorso.\n",
    "coverImage": "assets/img/articoli/workshop-tavolo.jpg",
    "category": {
      "id": 10,
      "slug": "generale",
      "name": "Generale"
    },
    "tags": [
      {
        "id": 12,
        "slug": "metodologia",
        "name": "Metodologia"
      },
      {
        "id": 14,
        "slug": "agile",
        "name": "Agile"
      }
    ],
    "status": "archived",
    "featured": false,
    "summary": [
      "L'articolo riguarda la terza edizione, quando il percorso si chiamava Habeetat School.",
      "La retrospettiva serve a migliorare il modo di lavorare, senza cercare colpevoli.",
      "Un formato semplice divide le idee in continuare, smettere e iniziare.",
      "Scrivere in silenzio prima di discutere dà spazio anche a chi parla meno.",
      "Ogni retrospettiva deve chiudersi con azioni piccole, chiare e verificabili."
    ],
    "publishedAt": "2026-08-01T07:00:00.000Z",
    "createdAt": "2026-07-29T16:20:00.000Z",
    "updatedAt": "2026-09-01T08:30:00.000Z"
  },
  {
    "id": 21,
    "slug": "come-si-conclude-il-percorso",
    "title": "Come si conclude il percorso?",
    "excerpt": "Dopo 13 settimane di lezioni arriva la fase di progetto: quattro settimane all'Habeetat di weBeetle per costruire insieme un progetto open source con Scrum.",
    "content": "## Dopo le lezioni, il progetto\n\nTredici settimane di lezioni sono tante: dall'introduzione alle human skills, da Git all'HTML, dai database a JavaScript, fino a Node.js, React e testing. Ma il percorso di Habeetat Academy non finisce con l'ultima lezione. Subito dopo inizia la **fase di progetto**: quattro settimane in cui si mette in pratica tutto quello che si è imparato, lavorando come in un vero team di sviluppo.\n\nLa fase di progetto si svolge all'Habeetat, lo spazio di weBeetle. Non più esercizi isolati, ma un unico progetto open source da costruire insieme.\n\n![L'aula dell'Habeetat: tavoli bianchi, sedie, uno schermo e pannelli illustrati colorati](assets/img/articoli/aula-habeetat.jpg)\n\n## Come si lavora: Scrum, una settimana alla volta\n\nPer organizzare il lavoro usiamo **Scrum**, uno dei framework agili più diffusi nelle aziende software. Ogni settimana ha un ritmo preciso:\n\n- **lunedì, sprint planning**: il team sceglie su cosa lavorare durante la settimana e divide il lavoro in attività concrete;\n- **durante la settimana, sviluppo**: si scrive codice, si revisiona il lavoro degli altri, ci si confronta quando qualcosa si blocca;\n- **venerdì, review e retrospettiva**: prima si mostra cosa è stato completato, poi ci si chiede come migliorare il modo di lavorare insieme.\n\nQuattro settimane significano quattro cicli completi: abbastanza per sbagliare, correggere il tiro e vedere i progressi.\n\n## Perché open source\n\nLavorare su un progetto open source significa che il codice è pubblico: chiunque può leggerlo, riusarlo e migliorarlo. Per chi studia è un vantaggio enorme, perché alla fine del percorso avrai un lavoro reale da mostrare, con una cronologia di commit che racconta il tuo contributo.\n\nÈ anche un ottimo allenamento a scrivere codice pensando agli altri: nomi chiari, commit leggibili, documentazione essenziale.\n\n## Cosa ti porti a casa\n\n> Il codice che scrivi conta, ma conta anche come lo scrivi insieme agli altri.\n\nAlla fine delle quattro settimane avrai sperimentato il ciclo completo di un progetto software: pianificare, sviluppare, testare, presentare e migliorare. È la parte del percorso in cui competenze tecniche e human skills si incontrano davvero.\n",
    "coverImage": "assets/img/articoli/lavagna-digitale.jpg",
    "category": {
      "id": 10,
      "slug": "generale",
      "name": "Generale"
    },
    "tags": [
      {
        "id": 14,
        "slug": "agile",
        "name": "Agile"
      },
      {
        "id": 15,
        "slug": "carriera",
        "name": "Carriera"
      }
    ],
    "status": "published",
    "featured": false,
    "summary": [
      "Dopo le 13 settimane di lezioni inizia una fase di progetto di quattro settimane.",
      "Si lavora all'Habeetat, lo spazio di weBeetle, su un unico progetto open source.",
      "Il lavoro segue Scrum: planning il lunedì, review e retrospettiva il venerdì.",
      "Un progetto open source è pubblico e diventa un lavoro reale da mostrare.",
      "È la fase in cui competenze tecniche e human skills si incontrano davvero."
    ],
    "publishedAt": "2026-09-16T07:00:00.000Z",
    "createdAt": "2026-09-09T15:45:00.000Z",
    "updatedAt": "2026-09-16T07:00:00.000Z"
  },
  {
    "id": 22,
    "slug": "lean-ux-discovery",
    "title": "Lean UX Discovery: dare un nome alla scoperta",
    "excerpt": "Forse alcune metodologie non ci insegnano nuovi modi di lavorare. Ci aiutano semplicemente a dare un nome a quelli che abbiamo già.",
    "content": "## Prima di disegnare, capire\n\nQuando si parla di UX si pensa subito a schermate, colori e pulsanti. Eppure il lavoro più importante avviene prima di aprire qualsiasi strumento di design: capire chi userà il prodotto, che problema ha e perché quel problema conta. È questo il cuore della **Lean UX Discovery**, una fase in cui il team esplora, fa domande e mette alla prova le proprie ipotesi prima di investire settimane di sviluppo.\n\nNel modulo di UI/UX la sperimentiamo nel modo più concreto possibile: carta, pennarelli e tantissimi post-it.\n\n![Post-it rossi con parole scritte a mano durante un workshop di Lean UX](assets/img/articoli/post-it-rossi.jpg)\n\n## Ipotesi, non certezze\n\nL'idea di fondo è semplice: ogni progetto parte da supposizioni. \"Agli utenti serve un'app\", \"il problema è la mancanza di informazioni\", \"basta una notifica\". La Lean UX ci chiede di scriverle nero su bianco e di trattarle per quello che sono: ipotesi da verificare.\n\nIl processo, in breve:\n\n- **raccogliere** tutto quello che pensiamo di sapere, un post-it per ogni idea;\n- **raggruppare** le idee simili e cercare i temi ricorrenti;\n- **scegliere** le ipotesi più rischiose, quelle che, se fossero sbagliate, farebbero crollare il progetto;\n- **verificare** con esperimenti piccoli e veloci: un'intervista, un prototipo di carta, un breve sondaggio.\n\n![Tavolo bianco con post-it rossi, verdi, azzurri e gialli raggruppati per tema](assets/img/articoli/tavolo-post-it.jpg)\n\n## Dare un nome a ciò che facciamo già\n\nLa cosa più sorprendente non è imparare una tecnica nuova. È accorgersi che molti di noi, in modo spontaneo, fanno già qualcosa di simile: chiedere un parere agli amici prima di lanciare un'idea, provare una bozza prima della versione finale, cambiare strada quando qualcosa non funziona.\n\n> Forse alcune metodologie non ci insegnano nuovi modi di lavorare. Ci aiutano semplicemente a dare un nome a quelli che abbiamo già.\n\nDare un nome a un'abitudine la rende condivisibile. Quando tutto il team sa cosa significa \"validare un'ipotesi\", si discute meglio, si decide più in fretta e si spreca meno lavoro.\n\n## Cosa portarsi a casa\n\nNon serve essere designer per applicare la Lean UX. La prossima volta che avrai un'idea per un progetto, prova a farti tre domande: per chi è? Quale problema risolve? Come posso verificarlo spendendo il meno possibile? Le risposte ti diranno molto più di qualsiasi schermata disegnata troppo presto.\n",
    "coverImage": "assets/img/articoli/workshop-tavolo.jpg",
    "category": {
      "id": 7,
      "slug": "ui-ux",
      "name": "UI/UX"
    },
    "tags": [
      {
        "id": 11,
        "slug": "ux",
        "name": "UX"
      },
      {
        "id": 12,
        "slug": "metodologia",
        "name": "Metodologia"
      }
    ],
    "status": "published",
    "featured": true,
    "summary": [
      "La Lean UX Discovery serve a capire il problema prima di disegnare le soluzioni.",
      "Ogni progetto parte da ipotesi: vanno scritte, raggruppate e verificate con piccoli esperimenti.",
      "I post-it aiutano a raccogliere le idee e a far emergere i temi ricorrenti.",
      "Spesso le metodologie danno un nome a pratiche che usiamo già in modo spontaneo.",
      "Tre domande utili: per chi è, quale problema risolve, come verificarlo spendendo poco."
    ],
    "publishedAt": "2026-09-17T07:00:00.000Z",
    "createdAt": "2026-09-10T14:30:00.000Z",
    "updatedAt": "2026-09-17T07:00:00.000Z"
  },
  {
    "id": 23,
    "slug": "setup-ambiente-javascript-moderno",
    "title": "Setup ambiente JavaScript moderno",
    "excerpt": "Editor, Node.js, npm e un primo progetto: come preparare il computer per scrivere JavaScript moderno senza perdere un pomeriggio.",
    "content": "## Cosa ci serve\n\nPrima di scrivere JavaScript fuori dal browser servono tre strumenti, tutti gratuiti:\n\n1. **un editor di codice**, che evidenzi la sintassi e segnali gli errori mentre scrivi;\n2. **Node.js**, l'ambiente che esegue JavaScript sul tuo computer;\n3. **npm**, il gestore di pacchetti che si installa automaticamente insieme a Node.js.\n\nPer Node.js scegli la versione **LTS** (*Long Term Support*): è quella stabile, che riceve aggiornamenti di sicurezza più a lungo ed è usata nella maggior parte dei progetti. Scaricala sempre dal sito ufficiale, mai da siti di terze parti. Durante l'installazione lascia attive le opzioni predefinite, in particolare quella che aggiunge Node.js al PATH: così il terminale saprà dove trovarlo.\n\n## Verificare e creare il primo progetto\n\nDopo l'installazione apri un nuovo terminale e controlla che tutto risponda, poi crea la cartella del progetto:\n\n```bash\nnode --version\nnpm --version\nmkdir primo-progetto && cd primo-progetto\nnpm init -y\n```\n\nI primi due comandi devono stampare un numero di versione; se invece compare \"command not found\", chiudi e riapri il terminale, perché spesso basta questo. L'ultimo crea il file `package.json`, la carta d'identità del progetto: contiene il nome, la versione, gli script da eseguire e l'elenco delle dipendenze.\n\n## Moduli moderni: import ed export\n\nJavaScript moderno organizza il codice in **moduli**: ogni file esporta ciò che serve agli altri con `export` e importa ciò che gli serve con `import`. In Node.js, per usare questa sintassi, aggiungi al `package.json` la riga `\"type\": \"module\"`. Da quel momento potrai scrivere `import { somma } from \"./matematica.js\"`, ricordandoti di indicare sempre l'estensione del file: con i moduli, Node.js non la aggiunge da solo.\n\n## Ancora da scrivere\n\n- configurazione di un formatter, per avere codice sempre ordinato;\n- differenza tra `dependencies` e `devDependencies`;\n- schermate dell'installazione su Windows, macOS e Linux.\n\n> Nota per la redazione: questo articolo sostituirà la vecchia guida all'installazione, ora archiviata.\n",
    "coverImage": "assets/img/articoli/cartellone-territorio.jpg",
    "category": {
      "id": 3,
      "slug": "javascript",
      "name": "JavaScript"
    },
    "tags": [
      {
        "id": 5,
        "slug": "javascript",
        "name": "JavaScript"
      },
      {
        "id": 8,
        "slug": "node",
        "name": "Node"
      }
    ],
    "status": "draft",
    "featured": false,
    "summary": [
      "Per iniziare servono un editor di codice, Node.js e npm.",
      "Conviene installare la versione LTS di Node.js, scaricandola dal sito ufficiale.",
      "npm init -y crea il package.json, la carta d'identità del progetto.",
      "Con \"type\": \"module\" nel package.json si possono usare import ed export."
    ],
    "publishedAt": null,
    "createdAt": "2026-09-14T09:30:00.000Z",
    "updatedAt": "2026-09-14T11:05:00.000Z"
  },
  {
    "id": 24,
    "slug": "guida-rapida-a-git-e-bash",
    "title": "Guida rapida a Git & Bash",
    "excerpt": "I comandi Bash e Git che userai ogni giorno durante il corso, raccolti in un'unica pagina da tenere sempre a portata di mano.",
    "content": "## Perché una guida rapida\n\nNelle prime settimane il terminale può sembrare un muro di testo. In realtà i comandi che servono davvero sono pochi e, dopo qualche giorno di pratica, diventano automatici. Questa guida raccoglie quelli che userai più spesso, divisi in due gruppi: **Bash** per muoverti tra file e cartelle, **Git** per tenere traccia delle modifiche al codice. Tienila aperta in una scheda durante le lezioni.\n\n## Bash: orientarsi tra file e cartelle\n\n- `pwd` mostra la cartella in cui ti trovi;\n- `ls` elenca i file, e con `ls -la` vedi anche quelli nascosti;\n- `cd nome-cartella` entra in una cartella, `cd ..` torna su di un livello;\n- `mkdir` crea una cartella, `touch` crea un file vuoto;\n- `cp` copia, `mv` sposta o rinomina, `cat` stampa il contenuto di un file.\n\nUsa il tasto **Tab** per completare automaticamente i nomi: risparmi tempo ed eviti errori di battitura. Con le frecce su e giù ritrovi i comandi già scritti. Se un comando sembra bloccato, **Ctrl+C** lo interrompe; `clear` pulisce lo schermo quando c'è troppo testo.\n\n## Git: il flusso di ogni giorno\n\nIl ciclo di lavoro con Git si ripete sempre uguale: modifichi i file, controlli lo stato, prepari le modifiche e le salvi con un commit.\n\n```bash\ngit init                      # crea un nuovo repository\ngit status                    # cosa è cambiato?\ngit add index.html            # prepara il file per il commit\ngit commit -m \"Aggiunge la pagina iniziale\"\ngit log --oneline             # la cronologia, un commit per riga\n```\n\nPer lavorare su una nuova funzionalità senza toccare il ramo principale, crea un branch con `git switch -c nome-branch`. E prima di ogni commit, un `git status` in più non fa mai male: ti mostra esattamente cosa stai per salvare.\n\n## Errori comuni\n\n- **Dimenticare `git add`**: se un file non è nella staging area, non entra nel commit;\n- **scrivere messaggi vaghi** come \"fix\" o \"modifiche\": tra un mese non ricorderai cosa significano;\n- **usare `rm` con leggerezza**: il terminale non ha un cestino, ciò che cancelli è perso.\n\n> Bozza: aggiungere una sezione su `git push` e `git pull` dopo la lezione sui repository remoti.\n",
    "coverImage": "assets/img/articoli/lavagna-digitale.jpg",
    "category": {
      "id": 1,
      "slug": "git-bash",
      "name": "Git & Bash"
    },
    "tags": [
      {
        "id": 1,
        "slug": "git",
        "name": "Git"
      },
      {
        "id": 2,
        "slug": "bash",
        "name": "Bash"
      }
    ],
    "status": "draft",
    "featured": false,
    "summary": [
      "I comandi davvero indispensabili per Bash e Git sono pochi e si imparano con la pratica.",
      "Con pwd, ls, cd, mkdir, touch e cat ci si orienta tra file e cartelle.",
      "Il flusso Git di base: modificare, controllare con status, preparare con add, salvare con commit.",
      "Il tasto Tab completa i nomi ed evita errori di battitura.",
      "Errori tipici: dimenticare git add, scrivere messaggi vaghi, usare rm senza attenzione."
    ],
    "publishedAt": null,
    "createdAt": "2026-09-15T14:10:00.000Z",
    "updatedAt": "2026-09-15T17:25:00.000Z"
  }
];
