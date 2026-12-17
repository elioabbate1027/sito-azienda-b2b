/* ==========================================================================
   DATI E CONFIGURAZIONE AZIENDA B2B / INDUSTRIA
   Modifica questo file (o chiedi all'AI seguendo PROMPT.md) per adattare
   il sito alla tua azienda.
   ========================================================================== */

const ATTIVITA = Object.freeze({
  demoTema: true, // Imposta false sul sito reale per nascondere il selettore "Tema demo"
  accessibilitaWidget: true, // Imposta false per nascondere il pannello Accessibilità locale
  nome: "Officine Meccaniche Rossi",
  ragioneSociale: "Officine Meccaniche Rossi S.r.l.",
  sottotitolo: "Lavorazioni Meccaniche di Precisione",
  titoloPagina: "Officine Meccaniche Rossi | Sito Demo Industria B2B",
  indirizzo: "Via dell'Industria 24, 43122 Parma (PR)",
  telefonoDisplay: "+39 0521 000 000",
  telefonoHref: "tel:+390521000000",
  whatsappHref: "", // metti il link wa.me (es. "https://wa.me/390521000000") per far comparire il pulsante WhatsApp nei contatti
  emailPreventivi: "preventivi@esempio-industria.it",
  pec: "pec@pec.esempio-industria.it",
  piva: "IT00000000000",
  rea: "PR-000000",
  mapsHref: "https://www.google.com/maps/search/?api=1&query=Parma",
  linkedinHref: "https://www.linkedin.com/",
});

const METRICHE = [
  { valore: "35+", etichetta: "Anni di esperienza industriale" },
  { valore: "4.200 m²", etichetta: "Area produttiva coperta" },
  { valore: "ISO 9001", etichetta: "Sistema qualità certificato" },
  { valore: "99,2%", etichetta: "Puntualità sulle consegne" },
];

const LAVORAZIONI = [
  {
    id: "cnc",
    codice: "REP-01",
    titolo: "Tornitura e Fresatura CNC",
    riassunto: "Lavorazioni multiasse da barra e da ripresa per piccoli e medi lotti con tolleranze centesimali.",
    immagine: "img/cnc.svg",
    specifiche: [
      ["Centri di lavoro", "3, 4 e 5 assi in continuo"],
      ["Materiali lavorati", "Acciai legati, Inox, Alluminio, Ottone, Tecnopolimeri"],
      ["Tolleranze", "Fino a ±0,01 mm con controllo in macchina"],
      ["Lotti", "Da prototipazione rapida a 10.000+ pezzi/anno"],
    ],
  },
  {
    id: "carpenteria",
    codice: "REP-02",
    titolo: "Carpenteria Metallica",
    riassunto: "Taglio laser, piegatura CNC e saldatura certificata per telai, protezioni e strutture industriali.",
    immagine: "img/carpenteria.svg",
    specifiche: [
      ["Taglio e piega", "Lamiere fino a 20 mm di spessore"],
      ["Saldatura", "TIG, MIG/MAG con operatori qualificati"],
      ["Dimensioni max", "Strutture fino a 4.000 × 2.000 mm"],
      ["Documentazione", "Distinte base e disegni costruttivi 3D"],
    ],
  },
  {
    id: "assemblaggio",
    codice: "REP-03",
    titolo: "Assemblaggio e Collaudo",
    riassunto: "Montaggio di sottogruppi meccanici ed elettromeccanici pronti per la linea del cliente.",
    immagine: "img/assemblaggio.svg",
    specifiche: [
      ["Servizio", "Montaggio gruppi, cablaggio base e kit ricambi"],
      ["Collaudo", "Prove funzionali, tenuta e coppia controllata"],
      ["Tracciabilità", "Codifica lotti, marcatura laser e report"],
      ["Logistica", "Confezionamento dedicato e consegne Kanban"],
    ],
  },
  {
    id: "trattamenti",
    codice: "REP-04",
    titolo: "Trattamenti e Finiture",
    riassunto: "Gestione completa di trattamenti termici e superficiali tramite partner qualificati e certificati.",
    immagine: "img/trattamenti.svg",
    specifiche: [
      ["Termici", "Tempra, cementazione, nitrurazione, distensione"],
      ["Superficiali", "Anodizzazione, zincatura, nichelatura, verniciatura"],
      ["Fornitura", "Pezzo finito chiavi in mano con unico referente"],
      ["Certificati", "Dichiarazioni di conformità e certificati 3.1"],
    ],
  },
];

const SETTORI = [
  { nome: "Automazione e Robotica", testo: "Componenti strutturali, piastre e organi di trasmissione per macchine automatiche." },
  { nome: "Packaging e Alimentare", testo: "Particolari in acciaio inox AISI 304/316 con finiture idonee al contatto alimentare." },
  { nome: "Energia e Impiantistica", testo: "Flange, collettori e carpenteria medio-pesante con tracciabilità completa dei materiali." },
  { nome: "Medicale e Laboratorio", testo: "Micro-lavorazioni di precisione su alluminio e leghe speciali con controllo dimensionale 100%." },
];

const CERTIFICAZIONI = [
  { sigla: "ISO 9001:2015", descrizione: "Gestione della qualità certificata su progettazione, produzione e collaudo." },
  { sigla: "ISO 14001", descrizione: "Gestione ambientale responsabile e recupero controllato di trucioli ed emulsioni." },
  { sigla: "Controllo CMM", descrizione: "Sala metrologica climatizzata con macchina di misura a coordinate 3D." },
];

/* Orari di apertura (indice 0 = domenica, come Date#getDay).
   Le fasce sono in minuti dalla mezzanotte: 480 = 08:00, 1080 = 18:00. */
const OPENING_HOURS = Object.freeze([
  { name: "Domenica", short: "Dom", ranges: [] },
  { name: "Lunedì", short: "Lun", ranges: [[480, 720], [840, 1080]] },
  { name: "Martedì", short: "Mar", ranges: [[480, 720], [840, 1080]] },
  { name: "Mercoledì", short: "Mer", ranges: [[480, 720], [840, 1080]] },
  { name: "Giovedì", short: "Gio", ranges: [[480, 720], [840, 1080]] },
  { name: "Venerdì", short: "Ven", ranges: [[480, 720], [840, 1080]] },
  { name: "Sabato", short: "Sab", ranges: [[480, 720]] },
]);

/* Chiusure straordinarie (ferie, festivi): lo stato "Aperto ora" ne tiene conto.
   Formato: { da: "AAAA-MM-GG", a: "AAAA-MM-GG", motivo: "ferie estive" }  (se è un solo giorno basta "da"). */
const CHIUSURE = [
];
