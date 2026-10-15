# language: it
Funzionalità: Scrivere un articolo
  Come autore del blog
  voglio scrivere, pubblicare ed eliminare articoli

  Scenario: Il titolo è obbligatorio
    Dato che sto scrivendo un nuovo articolo
    Quando clicco su "Salva"
    Allora vedo l'errore "Il titolo è obbligatorio."

  Scenario: Per pubblicare serve un estratto
    Dato che sto scrivendo un nuovo articolo
    Quando scrivo il titolo "Articolo senza estratto"
    E clicco su "Pubblica"
    Allora vedo l'errore "Per pubblicare serve un estratto."

  Scenario: Scrivere e pubblicare un articolo
    Dato che sto scrivendo un nuovo articolo
    Quando scrivo il titolo "Il mio articolo di prova"
    E scrivo l'estratto "Un articolo scritto durante i test automatici."
    E scrivo il testo:
      """
      ## Ciao

      Questo articolo è stato scritto da **Playwright**.
      """
    E clicco su "Pubblica"
    Allora vedo lo stato "Pubblicato · Salvato"
    E l'articolo "Il mio articolo di prova" è visibile nel blog

  Scenario: Eliminare un articolo
    Dato che esiste un articolo pubblicato intitolato "Articolo da eliminare"
    E che sto modificando l'articolo "Articolo da eliminare"
    Quando clicco su "Elimina" e confermo
    Allora sono nella pagina di gestione dei post
    E l'articolo "Articolo da eliminare" non esiste più
