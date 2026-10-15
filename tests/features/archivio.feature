# language: it
Funzionalità: Archivio del blog
  Come lettore del blog
  voglio cercare e filtrare gli articoli
  per trovare quelli che mi interessano

  Contesto:
    Dato che sono nella home del blog

  Scenario: L'archivio mostra 6 articoli alla volta
    Allora vedo 6 articoli nell'archivio
    Quando clicco su "Carica altri articoli"
    Allora vedo 12 articoli nell'archivio

  Scenario: Filtrare gli articoli per tag
    Quando clicco sul filtro "CSS"
    Allora vedo 1 articolo nell'archivio
    E il primo articolo dell'archivio è "Flexbox in cinque minuti: allineare senza impazzire"
    E il filtro "CSS" è evidenziato

  Scenario: Cercare un articolo per titolo
    Quando cerco "event loop"
    Allora vedo 1 articolo nell'archivio
    E il primo articolo dell'archivio è "L'event loop di Node.js spiegato semplice"

  Scenario: Una ricerca senza risultati
    Quando cerco "una parola che non esiste"
    Allora vedo il messaggio "Nessun articolo corrisponde alla ricerca."

  Scenario: Ordinare gli articoli per titolo
    Quando ordino l'archivio per "Titolo A–Z"
    Allora il primo articolo dell'archivio è "Accessibilità: progettare per tutte le persone"
