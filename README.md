# Sito Azienda & Industria B2B (AI-Ready Starter)

Template statico open source (HTML, CSS, JavaScript vanilla) pensato per **aziende industriali, officine meccaniche, produttori di macchinari/ricambi e fornitori B2B** — pronto per essere personalizzato a mano oppure **direttamente da un'AI** (Claude, ChatGPT, Antigravity, Cursor).

- **Demo live (GitHub Pages):** https://elioabbate1027.github.io/sito-azienda-b2b/

## Caratteristiche principali
- **Pensato per l'industria (su disegno o a catalogo):** metriche chiave aziendali, linee di prodotto o reparti con **schede tecniche modali** (specifiche, materiali, compatibilità, tolleranze), settori serviti, certificazioni e contatti commerciali/ufficio tecnico (email, telefono, PEC, LinkedIn).
- **Foto reali pronte per il web:** sostituisci gli `.svg` segnaposto in [`img/`](img/) con le foto reali di prodotti, mezzi, ricambi o stabilimento ed esegui `python3 scripts/ottimizza_foto.py`.
- **Zero dipendenze / zero tracker:** 100% file statici, font locali in [`font/`](font/), nessun cookie di profilazione.
- **Un solo posto per nome e contatti (`compila.js`):** i valori in [`dati.js`](dati.js) — nome, indirizzo, telefono, PEC, P.IVA — sono riportati in tutte le pagine da [`compila.js`](compila.js): non serve ricopiarli nell'HTML.
- **Selettore Tema demo (`tema-demo.js`):** 4 palette B2B (WCAG AA) e 3 stili tipografici con pulsante *"Copia CSS :root"* (disattivabile con `demoTema: false` in [`dati.js`](dati.js)).
- **Pannello Accessibilità locale (`accessibilita.js`):** dimensione testo, alto contrasto, riduci animazioni, evidenzia link (disattivabile con `accessibilitaWidget: false`).
- **Pronto per l'AI:** include [`PROMPT.md`](PROMPT.md) e [`CLAUDE.md`](CLAUDE.md) per personalizzare l'intero sito tramite intervista guidata.

## Come usarlo con l'AI
1. Clona il repository:
   ```bash
   git clone https://github.com/elioabbate1027/sito-azienda-b2b.git
   cd sito-azienda-b2b
   ```
2. Apri la cartella con la tua AI preferita e chiedi:
   > *"Leggi `PROMPT.md` e personalizza questo sito per la mia azienda."*

## Anteprima locale
```bash
python3 -m http.server 8000
```

## Licenza
Distribuito con licenza [MIT](LICENSE) per il codice.
I font in [`font/`](font/) sono di terze parti e usano la SIL Open Font License 1.1:
vedi [`font/LICENZE-FONT.txt`](font/LICENZE-FONT.txt).

---

## Tutti i template della suite
| Caso d'uso | Repository | Demo live |
|---|---|---|
| **Attività locali, negozi, ristoranti e laboratori** | [sito-della-tua-attivita](https://github.com/elioabbate1027/sito-della-tua-attivita) | [Demo](https://elioabbate1027.github.io/sito-della-tua-attivita/) |
| **Aziende & Industrie B2B** *(questo repo)* | [sito-azienda-b2b](https://github.com/elioabbate1027/sito-azienda-b2b) | [Demo](https://elioabbate1027.github.io/sito-azienda-b2b/) |
| **Studi Professionali & Casi Studio** | [sito-studio-portfolio](https://github.com/elioabbate1027/sito-studio-portfolio) | [Demo](https://elioabbate1027.github.io/sito-studio-portfolio/) |
| **Portfolio Personale** | [sito-portfolio-personale](https://github.com/elioabbate1027/sito-portfolio-personale) | [Demo](https://elioabbate1027.github.io/sito-portfolio-personale/) |
