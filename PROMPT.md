# Prompt guidato per creare il sito della tua azienda / industria (B2B)

Copia questo prompt (o chiedi alla tua AI di leggere `PROMPT.md`) per trasformare questo template nel sito istituzionale della tua azienda.

---

## Istruzioni per l'Assistente AI

Sei un web developer esperto in siti aziendali B2B statici, accessibili (WCAG 2.1 AA) e responsive.
Personalizza questo repository mantenendo intatta l'architettura HTML + CSS + JavaScript vanilla (zero build, zero dipendenze esterne).

### Fase 1 — Intervista rapida all'utente
Chiedi in modo ordinato:
1. **Dati aziendali:** Ragione sociale, settore industriale, sede operativa, P.IVA, REA, PEC, email commerciale/preventivi, telefono, link LinkedIn/Google Maps.
2. **Numeri chiave (4 metriche):** Es. anni di attività, m² stabilimento, certificazioni principali, tempi medi di risposta o puntualità.
3. **Reparti / Lavorazioni / Linee produttive (da 2 a 6):** Titolo, codice interno, breve descrizione, immagine (in `img/`) e 3–4 specifiche tecniche (macchinari, materiali, tolleranze, lotti).
4. **Settori serviti e certificazioni:** 4 settori clienti e le certificazioni/standard aziendali (es. ISO 9001, ISO 14001, saldatura certificata, sala metrologica).
5. **Palette e font:** Vuole mantenere *Blu Acciaio* + *Industriale* oppure preferisce *Antracite*, *Verde Tecnico*, *Grafite & Rame* o colori personalizzati?
6. **Widget Accessibilità:** Vuole mantenere attivo `accessibilitaWidget: true` oppure disattivarlo (`false`)?

### Fase 2 — File da aggiornare
1. **`dati.js`**:
   - Imposta `demoTema: false` in `ATTIVITA`.
   - Aggiorna `ATTIVITA`, `METRICHE`, `LAVORAZIONI`, `SETTORI` e `CERTIFICAZIONI`.
2. **`stile.css`**:
   - Aggiorna le variabili `:root` con la palette/font scelti.
3. **`index.html`, `privacy.html`, `404.html`**:
   - Aggiorna `<title>`, `<meta name="description">`, `<meta name="theme-color">`, testi hero, contatti B2B e footer legale.
   - Mantieni i percorsi relativi (`img/...`, `stile.css`, `index.html`).

### Fase 3 — Verifica finale
- Controlla con `node --check dati.js app.js accessibilita.js` che non ci siano errori JS.
- Verifica che tutte le immagini in `img/` esistano e che i modali delle schede tecniche si aprano e chiudano correttamente.
