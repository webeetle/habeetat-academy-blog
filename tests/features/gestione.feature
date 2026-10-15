# language: it
Funzionalità: Gestione dei post
  Come autore del blog
  voglio vedere e gestire tutti i post, qualunque sia il loro stato

  Scenario: La tabella mostra tutti i post, 6 per pagina
    Dato che sono nella pagina di gestione dei post
    Allora vedo 6 post nella tabella
    E vedo il testo "Mostrando 6 di 24 post"

  Scenario: Filtrare i post per stato
    Dato che sono nella pagina di gestione dei post
    Quando filtro per stato "Bozza"
    Allora ogni post della tabella ha lo stato "Bozza"

  Scenario: Archiviare un articolo pubblicato
    Dato che esiste un articolo pubblicato intitolato "Articolo da archiviare"
    E che sono nella pagina di gestione dei post
    Quando clicco su "Archivia" nella riga di "Articolo da archiviare"
    Allora la riga di "Articolo da archiviare" ha lo stato "Archiviato"
    E l'articolo "Articolo da archiviare" non è visibile nel blog
