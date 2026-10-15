# language: it
Funzionalità: Lettura di un articolo
  Come lettore del blog
  voglio leggere un articolo e scoprirne altri simili

  Scenario: Aprire l'articolo in evidenza
    Dato che sono nella home del blog
    Quando apro l'articolo in evidenza
    Allora vedo il titolo "Lean UX Discovery: dare un nome alla scoperta"
    E vedo il riassunto "L'articolo in un minuto" con 5 punti
    E vedo 3 articoli suggeriti

  Scenario: Una bozza non è visibile nel sito pubblico
    Quando apro l'indirizzo "/articoli/guida-rapida-a-git-e-bash"
    Allora vedo il titolo "Articolo non trovato"
