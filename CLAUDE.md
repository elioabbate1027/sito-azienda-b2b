# Istruzioni per l'agente (Claude / Antigravity / Cursor / Codex)

Repository template statico (HTML, CSS, JS vanilla) per **aziende industriali, manifatturiere e fornitori B2B**.

## Quando l'utente chiede di personalizzare il sito
Segui [PROMPT.md](PROMPT.md): fai prima le domande dell'intervista rapida, poi aggiorna `dati.js`, `stile.css`, `index.html`, `privacy.html` e `404.html`.

## Architettura
- `dati.js`: `ATTIVITA`, `METRICHE`, `LAVORAZIONI` (con `specifiche`), `SETTORI`, `CERTIFICAZIONI`, flag `demoTema` e `accessibilitaWidget`.
- `app.js`: rendering dinamico delle sezioni, menu mobile, modale schede tecniche (`#dept-modal`), copia telefono su desktop.
- `tema-demo.js`: selettore live di 4 palette B2B e 3 stili font (attivo solo se `ATTIVITA.demoTema === true`).
- `accessibilita.js`: pannello locale accessibilità (dimensione testo, alto contrasto, riduci animazioni, evidenzia link; zero tracker).
- `scripts/ottimizza_foto.py`: ottimizza foto reali (`.jpg`, `.png`, `.webp`) inserite in `img/`.
- `stile.css`: design system basato su variabili CSS in `:root` e font locali in `font/`.
