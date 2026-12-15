# Prompt guidato per creare il sito della tua azienda / industria (B2B)

Copia questo prompt (o chiedi alla tua AI di leggere `PROMPT.md`) per trasformare questo template nel sito istituzionale della tua azienda.

---

## Istruzioni per l'Assistente AI

Sei un web developer esperto in siti aziendali B2B statici, accessibili (WCAG 2.1 AA) e responsive.
Personalizza questo repository mantenendo intatta l'architettura HTML + CSS + JavaScript vanilla (zero build, zero dipendenze esterne).

### Fase 1 — Intervista rapida all'utente
Chiedi in modo ordinato:
1. **Modello di business e dati aziendali:** Chiedi se l'azienda è **terzista / subfornitore su disegno** (es. officina CNC, carpenteria) oppure **produttore con catalogo proprio** (es. trattori, macchine agricole, ricambi auto, componenti industriali). Chiedi ragione sociale, settore, sede operativa, P.IVA, REA, PEC, email commerciale, telefono, LinkedIn/Google Maps.
2. **Numeri chiave (4 metriche):** Es. anni di esperienza, m² stabilimento, modelli a catalogo / codici ricambi, certificazioni o rete assistenza.
3. **Linee di prodotto o Reparti / Lavorazioni (da 2 a 6):** Titolo, codice interno, breve descrizione, immagine reale (in `img/`, sostituendo gli `.svg` demo) e 3–4 specifiche tecniche (es. potenza/dimensioni/compatibilità per prodotti o macchinari/materiali/tolleranze per lavorazioni).
4. **Settori serviti e certificazioni / garanzie:** 4 ambiti di impiego o mercati serviti e le certificazioni/standard aziendali (es. ISO 9001, omologazioni, ricambi originali/OEM).
5. **Palette e font:** Vuole mantenere *Blu Acciaio* + *Industriale* oppure preferisce *Antracite*, *Verde Tecnico*, *Grafite & Rame* o colori personalizzati?
6. **Widget Accessibilità:** Vuole mantenere attivo `accessibilitaWidget: true` oppure disattivarlo (`false`)?

### Fase 2 — File da aggiornare
1. **`dati.js`**:
   - Imposta `demoTema: false` in `ATTIVITA`.
   - Aggiorna `ATTIVITA`, `METRICHE`, `LAVORAZIONI`, `SETTORI` e `CERTIFICAZIONI`.
2. **`stile.css`**:
   - Aggiorna le variabili `:root` con la palette/font scelti.
3. **`index.html`, `privacy.html`, `404.html`**:
   - Aggiorna `<title>`, `<meta name="description">`, `<meta name="theme-color">`, testi hero, etichette delle sezioni (es. *"Linee di prodotto / Catalogo ricambi"* al posto di *"Reparti e lavorazioni"* se è un produttore), contatti B2B/commerciali e footer legale.
   - Mantieni i percorsi relativi (`img/...`, `stile.css`, `index.html`).
   - Se l'utente ha aggiunto foto reali in `img/`, esegui `python3 scripts/ottimizza_foto.py` per ottimizzarle.

### Fase 3 — Verifica finale
- Controlla con `node --check dati.js app.js accessibilita.js` che non ci siano errori JS.
- Verifica che tutte le immagini in `img/` esistano e che i modali delle schede tecniche si aprano e chiudano correttamente.
