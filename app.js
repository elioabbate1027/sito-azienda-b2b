/* ==========================================================================
   LOGICA INTERATTIVA SITO B2B / INDUSTRIA
   ========================================================================== */
(function () {
  function esc(str) {
    return String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  /* ---- Rendering sezioni da dati.js ---- */
  const metricsEl = document.getElementById("metriche");
  if (metricsEl && typeof METRICHE !== "undefined") {
    metricsEl.innerHTML = METRICHE.map(
      (m) => `<div class="metric"><strong class="metric__val">${esc(m.valore)}</strong><span class="metric__lbl">${esc(m.etichetta)}</span></div>`
    ).join("");
  }

  const lavEl = document.getElementById("griglia-lavorazioni");
  if (lavEl && typeof LAVORAZIONI !== "undefined") {
    lavEl.innerHTML = LAVORAZIONI.map(
      (l) =>
        `<article class="dept-card">` +
        `<div class="dept-card__media"><img src="${esc(l.immagine)}" alt="${esc(l.titolo)}" width="800" height="500" loading="lazy"></div>` +
        `<div class="dept-card__body">` +
        `<span class="dept-card__code">${esc(l.codice)}</span>` +
        `<h3>${esc(l.titolo)}</h3>` +
        `<p>${esc(l.riassunto)}</p>` +
        `<button type="button" class="dept-card__btn" data-dept-open="${esc(l.id)}">Scheda tecnica &rarr;</button>` +
        `</div></article>`
    ).join("");
  }

  const settoriEl = document.getElementById("griglia-settori");
  if (settoriEl && typeof SETTORI !== "undefined") {
    settoriEl.innerHTML = SETTORI.map(
      (s) => `<div class="sector-item"><h3>${esc(s.nome)}</h3><p>${esc(s.testo)}</p></div>`
    ).join("");
  }

  const certEl = document.getElementById("lista-certificazioni");
  if (certEl && typeof CERTIFICAZIONI !== "undefined") {
    certEl.innerHTML = CERTIFICAZIONI.map(
      (c) => `<div class="cert-card"><strong>${esc(c.sigla)}</strong><p>${esc(c.descrizione)}</p></div>`
    ).join("");
  }

  /* ---- Menu mobile ---- */
  const menuBtn = document.querySelector("[data-menu-toggle]");
  const menu = document.getElementById("menu");
  if (menuBtn && menu) {
    /* il menu copre la pagina: il contenuto sotto non deve restare raggiungibile.
       I selettori si leggono a ogni apertura perché il pannello Tema e quello
       Accessibilità vengono creati dopo questo script. */
    const SFONDO = "a.skip, main, footer, .a11y-widget, .demo-tema";
    const inertSfondo = (on) => document.querySelectorAll(SFONDO).forEach((el) => { el.inert = on; });
    const closeMenu = () => {
      menu.hidden = true;
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.setAttribute("aria-label", "Apri il menu");
      document.documentElement.classList.remove("is-menu-open");
      inertSfondo(false);
    };
    menuBtn.addEventListener("click", () => {
      const opening = menu.hidden;
      menu.hidden = !opening;
      menuBtn.setAttribute("aria-expanded", String(opening));
      menuBtn.setAttribute("aria-label", opening ? "Chiudi il menu" : "Apri il menu");
      document.documentElement.classList.toggle("is-menu-open", opening);
      inertSfondo(opening);
    });
    menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMenu));
    window.matchMedia("(min-width: 1021px)").addEventListener("change", (e) => { if (e.matches && !menu.hidden) closeMenu(); });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !menu.hidden) { closeMenu(); menuBtn.focus(); }
    });
  }

  /* ---- Modale Scheda Tecnica Lavorazione ---- */
  const modal = document.getElementById("dept-modal");
  if (modal && typeof LAVORAZIONI !== "undefined") {
    const mImg = modal.querySelector("[data-modal-img]");
    const mCode = modal.querySelector("[data-modal-code]");
    const mTitle = modal.querySelector("[data-modal-title]");
    const mDesc = modal.querySelector("[data-modal-desc]");
    const mSpecs = modal.querySelector("[data-modal-specs]");
    const closeBtn = modal.querySelector("[data-modal-close]");
    const ctaBtn = modal.querySelector("[data-modal-cta]");
    let lastTrigger = null;

    function openDept(id, trigger) {
      const item = LAVORAZIONI.find((x) => x.id === id);
      if (!item) return;
      lastTrigger = trigger || document.activeElement;
      mImg.src = item.immagine;
      mImg.alt = item.titolo;
      mCode.textContent = item.codice;
      mTitle.textContent = item.titolo;
      mDesc.textContent = item.riassunto;
      mSpecs.innerHTML = item.specifiche
        .map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`)
        .join("");
      modal.hidden = false;
      document.querySelectorAll("a.skip, header, main, footer").forEach((el) => { el.inert = true; });
      document.documentElement.classList.add("is-locked");
      closeBtn.focus();
    }

    function closeDept(restoreFocus = true) {
      if (modal.hidden) return;
      modal.hidden = true;
      document.querySelectorAll("a.skip, header, main, footer").forEach((el) => { el.inert = false; });
      document.documentElement.classList.remove("is-locked");
      if (restoreFocus && lastTrigger && lastTrigger.focus) lastTrigger.focus();
    }

    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-dept-open]");
      if (btn) openDept(btn.dataset.deptOpen, btn);
    });
    closeBtn.addEventListener("click", () => closeDept(true));
    modal.querySelector(".dept-modal__backdrop").addEventListener("click", () => closeDept(true));
    ctaBtn.addEventListener("click", () => closeDept(false));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.hidden) closeDept();
    });
  }

  /* ---- Desktop: click su tel: o mailto: mostra toast + copia negli appunti ---- */
  if (!window.matchMedia("(pointer:coarse)").matches) {
    let timer;
    function showToast(msg) {
      let el = document.getElementById("avviso");
      if (!el) {
        el = document.createElement("div");
        el.id = "avviso";
        el.setAttribute("role", "status");
        document.body.appendChild(el);
      }
      el.textContent = msg;
      el.classList.add("on");
      clearTimeout(timer);
      timer = setTimeout(() => el.classList.remove("on"), 3200);
    }

    document.addEventListener("click", (e) => {
      const tel = e.target.closest('a[href^="tel:"]');
      if (tel) {
        e.preventDefault();
        const num = ATTIVITA.telefonoDisplay;
        try { navigator.clipboard.writeText(num).catch(() => {}); } catch (_) {}
        showToast("Telefono copiato: " + num);
      }
    });
  }
})();
