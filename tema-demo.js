/* ==========================================================================
   SELETTORE TEMA DEMO B2B (attivo solo se ATTIVITA.demoTema === true)
   ========================================================================== */
(function () {
  if (typeof ATTIVITA === "undefined" || !ATTIVITA.demoTema) return;

  const PALETTES = [
    {
      id: "blu-acciaio",
      nome: "Blu Acciaio",
      vars: {
        "--cream": "#f4f6f9",
        "--flour": "#e6ecf5",
        "--line": "#ccd6e6",
        "--bordeaux": "#14284b",
        "--wine": "#254b82",
        "--mauve": "#536785",
        "--text-2": "#2c466e",
        "--ink": "#0f172a",
        "--ink-soft": "#1b2a47",
        "--blush": "#dce6f5",
        "--blush-2": "#ebf1fa",
        "--cream-light": "#ffffff",
        "--cream-deep": "#e9eef6",
      },
    },
    {
      id: "antracite",
      nome: "Antracite",
      vars: {
        "--cream": "#f5f6f7",
        "--flour": "#e8eaed",
        "--line": "#cfd4da",
        "--bordeaux": "#1e2329",
        "--wine": "#434c57",
        "--mauve": "#646d78",
        "--text-2": "#3b424c",
        "--ink": "#111418",
        "--ink-soft": "#1b2026",
        "--blush": "#dce1e7",
        "--blush-2": "#eceff3",
        "--cream-light": "#ffffff",
        "--cream-deep": "#ebedf0",
      },
    },
    {
      id: "verde-tecnico",
      nome: "Verde Tecnico",
      vars: {
        "--cream": "#f4f7f5",
        "--flour": "#e4ede8",
        "--line": "#c9dad1",
        "--bordeaux": "#153d30",
        "--wine": "#24614d",
        "--mauve": "#527367",
        "--text-2": "#285445",
        "--ink": "#0e221b",
        "--ink-soft": "#163329",
        "--blush": "#d4e6dd",
        "--blush-2": "#e5f0ea",
        "--cream-light": "#ffffff",
        "--cream-deep": "#e7efe9",
      },
    },
    {
      id: "grafite-rame",
      nome: "Grafite & Rame",
      vars: {
        "--cream": "#f8f6f4",
        "--flour": "#ede7e1",
        "--line": "#dcd1c7",
        "--bordeaux": "#2c2420",
        "--wine": "#8a4224",
        "--mauve": "#73635b",
        "--text-2": "#5e3e30",
        "--ink": "#1a1512",
        "--ink-soft": "#29211d",
        "--blush": "#e8dad0",
        "--blush-2": "#f2e8e1",
        "--cream-light": "#ffffff",
        "--cream-deep": "#efe9e4",
      },
    },
    {
      id: "notte-acciaio",
      nome: "Notte Acciaio",
      scheme: "dark",
      vars: {
        "--cream": "#101821",
        "--flour": "#18222e",
        "--line": "#2a3644",
        "--bordeaux": "#1b2634",
        "--wine": "#8ab6e6",
        "--mauve": "#93a6b9",
        "--text-2": "#c3cfdb",
        "--ink": "#e9eff6",
        "--ink-soft": "#d5dfe9",
        "--blush": "#d7e4f2",
        "--blush-2": "#233042",
        "--cream-light": "#19232f",
        "--cream-deep": "#0b1118",
        /* nel tema scuro i pannelli sono scuri: il testo sopra non può essere --cream */
        "--on-dark": "#eef4fb",
        "--surface-strong": "#080e14",
        "--chip-bg": "#d7e4f2",
        "--aperto": "#8fe0ae",
      },
    },
  ];

  const FONTS = [
    {
      id: "industriale",
      nome: "Industriale (Geometrico)",
      display: '"Jost", "Avenir Next", "Helvetica Neue", Arial, sans-serif',
      body: '"Jost", "Avenir Next", "Helvetica Neue", Arial, sans-serif',
    },
    {
      id: "editoriale",
      nome: "Istituzionale (Serif + Sans)",
      display: '"Cormorant Garamond", Georgia, serif',
      body: '"Jost", "Avenir Next", "Helvetica Neue", Arial, sans-serif',
    },
    {
      id: "sistema",
      nome: "Tecnico (Sistema)",
      display: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
      body: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
    },
  ];

  /* Forma degli angoli: come le palette, ma per i raggi. */
  const FORME = [
    { id: "morbida", nome: "Morbida", vars: { "--shape-k": "1", "--shape-pill": "999px" } },
    { id: "netta", nome: "Netta", vars: { "--shape-k": "0.32", "--shape-pill": "10px" } },
    { id: "squadrata", nome: "Squadrata", vars: { "--shape-k": "0", "--shape-pill": "3px" } },
  ];

  const STORAGE_KEY = "sito-b2b-demo-tema";
  let state = { palette: "blu-acciaio", font: "industriale", forma: "morbida" };
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (saved && PALETTES.some((p) => p.id === saved.palette)) state.palette = saved.palette;
    if (saved && FONTS.some((f) => f.id === saved.font)) state.font = saved.font;
    if (saved && FORME.some((f) => f.id === saved.forma)) state.forma = saved.forma;
  } catch (_) {}

  const svgCache = new Map();
  let currentPalette = PALETTES[0];

  function recolorSvgText(svgText, pal) {
    const map = {
      "#14284b": pal.vars["--bordeaux"],
      "#254b82": pal.vars["--wine"],
      "#e6ecf5": pal.vars["--flour"],
      "#dce6f5": pal.vars["--blush"],
      "#f4f6f9": pal.vars["--cream"],
    };
    let out = svgText;
    Object.entries(map).forEach(([srcHex, dstHex]) => {
      out = out.split(srcHex).join(dstHex);
    });
    return out;
  }

  function syncSvgImages() {
    if (location.protocol === "file:") return;
    document.querySelectorAll("img").forEach((img) => {
      const raw = img.getAttribute("src") || "";
      if (raw.endsWith(".svg")) img.dataset.origSvg = raw;
      const orig = img.dataset.origSvg || "";
      if (!orig) return;
      img.dataset.origSvg = orig;
      if (currentPalette.id === "blu-acciaio") {
        if (img.getAttribute("src") !== orig) img.setAttribute("src", orig);
        return;
      }
      const apply = (txt) => {
        const uri = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(recolorSvgText(txt, currentPalette));
        if (img.getAttribute("src") !== uri) img.setAttribute("src", uri);
      };
      if (svgCache.has(orig)) {
        apply(svgCache.get(orig));
      } else {
        fetch(orig)
          .then((r) => (r.ok ? r.text() : ""))
          .then((txt) => {
            if (!txt) return;
            svgCache.set(orig, txt);
            apply(txt);
          })
          .catch(() => {});
      }
    });
  }

  function applyTheme() {
    const pal = PALETTES.find((p) => p.id === state.palette) || PALETTES[0];
    const fnt = FONTS.find((f) => f.id === state.font) || FONTS[0];
    currentPalette = pal;
    const root = document.documentElement;
    Object.entries(pal.vars).forEach(([k, v]) => root.style.setProperty(k, v));
    const fr = FORME.find((f) => f.id === state.forma) || FORME[0];
    Object.entries(fr.vars).forEach(([k, v]) => root.style.setProperty(k, v));
    /* fa combaciare scrollbar, campi e menu di sistema con la palette scelta */
    root.style.colorScheme = pal.scheme === "dark" ? "dark" : "light";
    root.style.setProperty("--f-display", fnt.display);
    root.style.setProperty("--f-body", fnt.body);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", pal.vars["--bordeaux"]);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
    syncSvgImages();
  }

  function buildCssSnippet() {
    const pal = PALETTES.find((p) => p.id === state.palette) || PALETTES[0];
    const fnt = FONTS.find((f) => f.id === state.font) || FONTS[0];
    const lines = Object.entries(pal.vars).map(([k, v]) => `  ${k}: ${v};`);
    lines.push(`  color-scheme: ${pal.scheme === "dark" ? "dark" : "light"};`);
    lines.push(`  --f-display: ${fnt.display};`);
    lines.push(`  --f-body: ${fnt.body};`);
    const fr = FORME.find((f) => f.id === state.forma) || FORME[0];
    Object.entries(fr.vars).forEach(([k, v]) => lines.push(`  ${k}: ${v};`));
    return `:root {\n${lines.join("\n")}\n}`;
  }

  applyTheme();

  function mountUI() {
    const wrap = document.createElement("div");
    wrap.className = "demo-tema";

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "demo-tema__toggle";
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-controls", "demo-tema-panel");
    btn.innerHTML =
      '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.9 0 1.6-.7 1.6-1.6 0-.4-.2-.8-.4-1.1-.3-.3-.4-.7-.4-1.1 0-.9.7-1.6 1.6-1.6H16c3.3 0 6-2.7 6-6 0-4.9-4.5-8.6-10-8.6z"/></svg>' +
      "<span>Tema demo</span>";

    const panel = document.createElement("div");
    panel.id = "demo-tema-panel";
    panel.className = "demo-tema__panel";
    panel.hidden = true;
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "Personalizza tema demo");

    const palButtons = PALETTES.map(
      (p) =>
        `<button type="button" class="demo-tema__swatch" data-pal="${p.id}" aria-pressed="${state.palette === p.id}">` +
        `<span class="demo-tema__dot" style="background:${p.vars["--bordeaux"]};box-shadow:inset 0 0 0 3px ${p.vars["--cream"]}"></span>` +
        `<span>${p.nome}</span></button>`
    ).join("");

    const fontButtons = FONTS.map(
      (f) => `<button type="button" class="demo-tema__font" data-font="${f.id}" aria-pressed="${state.font === f.id}">${f.nome}</button>`
    ).join("");

    const formaButtons = FORME.map(
      (f) => `<button type="button" class="demo-tema__font" data-forma="${f.id}" aria-pressed="${state.forma === f.id}">${f.nome}</button>`
    ).join("");

    panel.innerHTML =
      `<div class="demo-tema__head"><strong>Personalizza demo</strong><button type="button" class="demo-tema__close" aria-label="Chiudi pannello tema">&times;</button></div>` +
      `<p class="demo-tema__label">Palette colori (WCAG AA)</p><div class="demo-tema__grid">${palButtons}</div>` +
      `<p class="demo-tema__label">Stile tipografico</p><div class="demo-tema__fonts">${fontButtons}</div>` +
      `<p class="demo-tema__label">Forma</p><div class="demo-tema__fonts">${formaButtons}</div>` +
      `<div class="demo-tema__foot"><button type="button" class="demo-tema__copy">Copia CSS :root</button><button type="button" class="demo-tema__reset">Ripristina</button></div>`;

    wrap.appendChild(panel);
    wrap.appendChild(btn);
    document.body.appendChild(wrap);
    syncSvgImages();

    const observer = new MutationObserver(() => syncSvgImages());
    observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["src"] });

    function syncPressed() {
      panel.querySelectorAll("[data-pal]").forEach((el) => el.setAttribute("aria-pressed", String(el.dataset.pal === state.palette)));
      panel.querySelectorAll("[data-font]").forEach((el) => el.setAttribute("aria-pressed", String(el.dataset.font === state.font)));
      panel.querySelectorAll("[data-forma]").forEach((el) => el.setAttribute("aria-pressed", String(el.dataset.forma === state.forma)));
    }

    function setOpen(open) {
      panel.hidden = !open;
      btn.setAttribute("aria-expanded", String(open));
      if (open) panel.querySelector(".demo-tema__close").focus();
    }

    btn.addEventListener("click", () => setOpen(panel.hidden));
    panel.querySelector(".demo-tema__close").addEventListener("click", () => { setOpen(false); btn.focus(); });

    panel.addEventListener("click", (e) => {
      const pBtn = e.target.closest("[data-pal]");
      if (pBtn) { state.palette = pBtn.dataset.pal; applyTheme(); syncPressed(); return; }
      const fBtn = e.target.closest("[data-font]");
      const sBtn = e.target.closest("[data-forma]");
      if (fBtn) { state.font = fBtn.dataset.font; applyTheme(); syncPressed(); }
      if (sBtn) { state.forma = sBtn.dataset.forma; applyTheme(); syncPressed(); }
    });

    panel.querySelector(".demo-tema__reset").addEventListener("click", () => {
      state = { palette: "blu-acciaio", font: "industriale", forma: "morbida" };
      applyTheme();
      syncPressed();
    });

    const copyBtn = panel.querySelector(".demo-tema__copy");
    copyBtn.addEventListener("click", () => {
      const esito = (ok) => {
        copyBtn.textContent = ok ? "CSS copiato!" : "Copia non riuscita: seleziona il CSS a mano";
        setTimeout(() => { copyBtn.textContent = "Copia CSS :root"; }, ok ? 2200 : 4500);
      };
      try { navigator.clipboard.writeText(buildCssSnippet()).then(() => esito(true), () => esito(false)); } catch (_) { esito(false); }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !panel.hidden) { setOpen(false); btn.focus(); }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountUI);
  } else {
    mountUI();
  }
})();
