(() => {
  "use strict";

  const C = window.CONFIG || {};
  const SECTIONS = window.SECTIONS;
  const LS = "qc-export-v1";
  const LS_TOKEN = "qc-export-token";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const app = $("#app");

  /* ---------- Icons ---------- */
  const I = {
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    logo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 18L18 6M9 6h9v9"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4.5" y="10.5" width="15" height="10" rx="3"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h10"/></svg>',
    upload: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V4M7 9l5-5 5 5M5 20h14"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/></svg>',
    cloud: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v9M8 10l4 4 4-4"/></svg>',
    warn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M12 7v6M12 17h.01"/></svg>',
    print: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 9V4h10v5M7 17H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2M7 14h10v6H7z"/></svg>'
  };
  const SEC_ICONS = [
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/></svg>',
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 16a8 8 0 1 1 16 0"/><path d="M12 16l4-5"/><circle cx="12" cy="16" r="1.4"/></svg>',
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6.5l1.8 1.8L9 5M4 12.5l1.8 1.8L9 11M4 18.5l1.8 1.8L9 17M12.5 7h7.5M12.5 13h7.5M12.5 19h7.5"/></svg>',
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8.5" r="3.5"/><path d="M3 20a6 6 0 0 1 12 0M16 5a3.5 3.5 0 0 1 0 7M21 20a6 6 0 0 0-3.5-5.4"/></svg>',
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10h18M16 15h2"/></svg>',
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19V5h12v14a2 2 0 0 0 2 2H6a2 2 0 0 1-2-2zM16 9h4v10a2 2 0 0 1-2 2M7.5 9h5M7.5 13h5M7.5 17h3"/></svg>',
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>',
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18M8 13h8M8 16h5"/></svg>',
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H10l2 2.5h6.5A2.5 2.5 0 0 1 21 10v7.5a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z"/></svg>'
  ];

  /* ---------- Steps ---------- */
  const steps = [];
  SECTIONS.forEach((sec, si) => {
    steps.push({ kind: "intro", si });
    sec.questions.forEach((q) => steps.push({ kind: "q", si, q }));
  });
  steps.push({ kind: "review", si: SECTIONS.length });
  const allQ = SECTIONS.flatMap((s) => s.questions);

  /* ---------- State ---------- */
  let state = { answers: {}, step: 0, started: false, finished: false, updatedAt: 0 };
  try { Object.assign(state, JSON.parse(localStorage.getItem(LS) || "{}")); } catch (e) { /* ignore */ }
  const A = () => state.answers;
  let view = "welcome";

  const optVal = (o) => (typeof o === "string" ? o : o.v);
  const optLabel = (o) => (typeof o === "string" ? o : o.label || o.v);
  const brand = () => (A().q1_2 || "").trim() || "Votre plateforme";
  const slug = () => (brand() === "Votre plateforme" ? "votreplateforme" : brand().toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "")) || "votreplateforme";

  function isAnswered(q) {
    const a = A()[q.id];
    if (a === "À définir") return true;
    if (q.type === "matrix") return a && Object.values(a).some((r) => r.want || r.have);
    if (q.type === "fields") return a && Object.values(a).some((v) => String(v).trim());
    if (Array.isArray(a)) return a.length > 0;
    return a != null && String(a).trim() !== "";
  }
  function selectedValues(q) {
    const a = A()[q.id];
    return Array.isArray(a) ? a : a ? [a] : [];
  }
  function cond(rule, q) {
    if (!rule) return false;
    if (rule.on === "always") return true;
    return selectedValues(q).some((v) => rule.on.includes(v));
  }

  /* ---------- Persistence ---------- */
  let remoteTimer = null;
  function persist() {
    state.updatedAt = Date.now();
    try { localStorage.setItem(LS, JSON.stringify(state)); } catch (e) { /* quota */ }
    if (C.ENDPOINT) {
      setSave("saving");
      clearTimeout(remoteTimer);
      remoteTimer = setTimeout(() => pushRemote(false), 1100);
    } else setSave("local");
  }
  async function pushRemote(final) {
    try {
      const r = await fetch(C.ENDPOINT, { method: "POST", body: JSON.stringify({ action: "save", token: C.API_TOKEN, final, state, rows: flatten() }) });
      const j = await r.json();
      setSave(j.ok ? "saved" : "error");
      return !!j.ok;
    } catch (e) { setSave("error"); return false; }
  }
  async function pullRemote() {
    if (!C.ENDPOINT) return;
    try {
      const r = await fetch(C.ENDPOINT + "?token=" + encodeURIComponent(C.API_TOKEN));
      const j = await r.json();
      if (j.ok && j.state && (j.state.updatedAt || 0) > (state.updatedAt || 0)) {
        state = Object.assign(state, j.state);
        localStorage.setItem(LS, JSON.stringify(state));
        if (view === "welcome") renderWelcome();
      }
    } catch (e) { /* offline: keep local */ }
  }
  let saveMode = C.ENDPOINT ? "saved" : "local";
  function setSave(mode) {
    saveMode = mode;
    const el = $("#save");
    if (!el) return;
    const txt = { saving: "Enregistrement…", saved: "Réponses enregistrées", local: "Enregistré sur cet appareil", error: "Hors ligne : enregistré sur cet appareil" }[mode];
    el.className = "save " + (mode === "saving" ? "" : mode === "error" ? "err" : "ok");
    el.innerHTML = `<span class="ic">${mode === "saving" ? '<span class="spin"></span>' : mode === "error" ? I.warn : I.check}</span><span>${txt}</span>`;
  }

  /* ---------- Access ---------- */
  const norm = (v) => String(v || "").trim().toUpperCase();
  const authed = () => !C.ACCESS_CODE || norm(localStorage.getItem(LS_TOKEN)) === norm(C.ACCESS_CODE);

  /* ---------- Theme ---------- */
  function applyTheme() {
    const q = allQ.find((x) => x.type === "theme");
    const v = q && A()[q.id];
    const o = v && q.options.find((x) => x.v === v);
    document.body.dataset.theme = o ? o.theme : "base";
  }

  /* ---------- Helpers: animation ---------- */
  function split(el, step) {
    let i = 0;
    if (step) el.style.setProperty("--step", step + "ms");
    const walk = (node) => {
      [...node.childNodes].forEach((ch) => {
        if (ch.nodeType === 3) {
          const frag = document.createDocumentFragment();
          ch.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(" ")); return; }
            const w = document.createElement("span");
            w.className = "w";
            [...part].forEach((c) => {
              const l = document.createElement("span");
              l.className = "l";
              l.textContent = c;
              l.style.setProperty("--i", i++);
              w.appendChild(l);
            });
            frag.appendChild(w);
          });
          ch.replaceWith(frag);
        } else if (ch.nodeType === 1 && ch.tagName !== "BR") walk(ch);
      });
    };
    walk(el);
    el.classList.add("split");
  }
  function splitAll(root) {
    $$("[data-split]", root).forEach((el) => split(el, Number(el.dataset.split) || 0));
  }
  let toastTimer;
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
  }

  /* ---------- Gate ---------- */
  const LOCK_OPEN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4.5" y="10.5" width="15" height="10" rx="3"/><path d="M8 10.5V8a4 4 0 0 1 7.6-1.8"/></svg>';
  function renderGate() {
    view = "gate";
    const n = norm(C.ACCESS_CODE).length;
    app.innerHTML = `
      <div class="gate">
        <div class="gate-card glass in-first" id="gateCard">
          <div class="lock" id="lock">${I.lock}</div>
          <span class="eyebrow rise" style="--d:150ms">Questionnaire de cadrage</span>
          <h1 class="display" data-split="22" style="--d:200ms">Accès privé</h1>
          <p class="rise" style="--d:550ms">Saisissez le code à ${n} caractères qui vous a été transmis.</p>
          <form class="gate-form rise" style="--d:700ms" id="gateForm" autocomplete="off">
            <div class="otp" id="otp">${Array.from({ length: n }, (_, i) => `<input class="otp-box" inputmode="text" autocapitalize="characters" spellcheck="false" aria-label="Caractère ${i + 1}" style="--k:${i}">`).join("")}</div>
            <p class="gate-err" id="gateErr"></p>
            <button class="btn-primary" type="submit">Déverrouiller <span class="arrow">${I.arrow}</span></button>
          </form>
        </div>
      </div>`;
    splitAll(app);
    const boxes = $$(".otp-box");
    const code = () => boxes.map((b) => b.value).join("");
    setTimeout(() => boxes[0].focus(), 800);
    let checkTimer;
    const fill = (start, text) => {
      [...norm(text).replace(/[^A-Z0-9]/g, "")].forEach((c, j) => { if (boxes[start + j]) boxes[start + j].value = c; });
      const nextEmpty = boxes.find((b) => !b.value);
      (nextEmpty || boxes[n - 1]).focus();
      clearTimeout(checkTimer); if (code().length === n) checkTimer = setTimeout(check, 180);
    };
    boxes.forEach((b, i) => {
      b.addEventListener("input", () => {
        const v = b.value;
        b.value = "";
        if (v) fill(i, v);
        $("#gateErr").textContent = "";
        boxes.forEach((x) => x.classList.remove("bad"));
      });
      b.addEventListener("keydown", (e) => {
        if (e.key === "Backspace" && !b.value && i > 0) { boxes[i - 1].value = ""; boxes[i - 1].focus(); e.preventDefault(); }
        if (e.key === "ArrowLeft" && i > 0) boxes[i - 1].focus();
        if (e.key === "ArrowRight" && i < n - 1) boxes[i + 1].focus();
      });
      b.addEventListener("paste", (e) => { e.preventDefault(); fill(i, (e.clipboardData || window.clipboardData).getData("text")); });
      b.addEventListener("focus", () => b.select());
    });
    let checking = false;
    function check() {
      if (checking) return;
      if (code().length < n) {
        $("#gateErr").textContent = "Le code contient " + n + " caractères.";
        return;
      }
      if (norm(code()) === norm(C.ACCESS_CODE)) {
        checking = true;
        localStorage.setItem(LS_TOKEN, norm(C.ACCESS_CODE));
        boxes.forEach((x) => { x.classList.add("ok"); x.blur(); });
        const lock = $("#lock");
        lock.classList.add("open");
        lock.innerHTML = LOCK_OPEN;
        setTimeout(() => $("#gateCard").classList.add("leave"), 900);
        setTimeout(() => { renderWelcome(); pullRemote(); }, 1550);
      } else {
        $("#gateErr").textContent = "Code incorrect. Vérifiez le code reçu.";
        boxes.forEach((x) => x.classList.add("bad"));
        const card = $("#otp");
        card.classList.remove("shake"); void card.offsetWidth; card.classList.add("shake");
        setTimeout(() => { boxes.forEach((x) => { x.value = ""; }); boxes[0].focus(); }, 650);
      }
    }
    $("#gateForm").addEventListener("submit", (e) => { e.preventDefault(); check(); });
  }

  /* ---------- Welcome ---------- */
  function radarSVG(vals, labels, size = 400, withText = true) {
    const cx = size / 2, cy = size / 2, R = size * 0.34, n = vals.length;
    const pt = (i, r) => {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
      return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
    };
    let g = "";
    [0.25, 0.5, 0.75, 1].forEach((k) => { g += `<polygon class="grid" points="${vals.map((_, i) => pt(i, R * k).join(",")).join(" ")}"/>`; });
    vals.forEach((_, i) => { const [x, y] = pt(i, R); g += `<line class="axis" x1="${cx}" y1="${cy}" x2="${x}" y2="${y}"/>`; });
    const shape = vals.map((v, i) => pt(i, R * v).join(",")).join(" ");
    let pts = vals.map((v, i) => { const [x, y] = pt(i, R * v); return `<circle class="pt" cx="${x}" cy="${y}" r="4" style="animation-delay:${900 + i * 80}ms"/>`; }).join("");
    let t = "";
    if (withText) labels.forEach((l, i) => {
      const [x, y] = pt(i, R + 30);
      t += `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="middle">${esc(l)}</text>`;
    });
    return `<svg class="radar" viewBox="0 0 ${size} ${size}">${g}<polygon class="shape" style="transform-origin:${cx}px ${cy}px" points="${shape}"/>${pts}${t}</svg>`;
  }

  function renderWelcome() {
    view = "welcome";
    applyTheme();
    const resumed = state.started && Object.keys(A()).length > 0;
    const answered = allQ.filter(isAnswered).length;
    app.innerHTML = `
      <section class="welcome">
        <div class="w-top rise">
          <div class="mark"><span class="logo">${I.logo}</span><span>${esc(brand())}</span></div>
          <span class="pill glass">${I.lock}Accès privé</span>
        </div>
        <div class="w-grid">
          <div class="w-copy">
            <span class="eyebrow rise" style="--d:150ms">Questionnaire de cadrage · Phase 0</span>
            <h1 class="display" data-split="26">${resumed ? "Bon retour." : "Bienvenue."}<span class="hl" style="--d:420ms">Construisons votre plateforme, ensemble.</span></h1>
            <p class="lead rise" style="--d:1100ms">Une plateforme qui dit aux entreprises agroalimentaires algériennes si leur produit est prêt pour l’export, vers quels marchés aller, et comment y arriver. Vos réponses en sont la première brique.</p>
            <div class="chips rise" style="--d:1300ms">
              <span class="pill glass">Environ 20 minutes</span>
              <span class="pill glass">${SECTIONS.length} étapes</span>
              <span class="pill glass">Enregistrement automatique</span>
            </div>
            <div class="w-cta rise" style="--d:1500ms">
              <button class="btn-primary magnetic" id="start">${resumed ? "Reprendre" : "Commencer"} <span class="arrow">${I.arrow}</span></button>
              <span class="w-note">${resumed ? `${answered} réponses sur ${allQ.length} déjà enregistrées` : "Vous pouvez vous arrêter et reprendre à tout moment."}</span>
            </div>
          </div>
          <div class="w-visual" aria-hidden="true">
            <div class="w-stack">
              <div class="fcard f1 glass" style="--d:700ms">
                <span class="eyebrow">Diagnostic export</span>
                ${radarSVG([0.82, 0.64, 0.48, 0.75, 0.58, 0.7], [], 300, false).replace('class="radar"', 'class="radar mini-radar"')}
                <div class="score-row"><div class="big">68<small>/100</small></div><span class="lvl">Presque prêt</span></div>
              </div>
              <div class="fcard f2 glass" style="--d:900ms">
                <span class="eyebrow">Plan d’action</span>
                <ul class="mini-steps">
                  <li class="ok"><span class="cb">${I.check}</span>Fiche technique produit</li>
                  <li class="ok"><span class="cb">${I.check}</span>Étiquetage bilingue</li>
                  <li><span class="cb"></span>Certificat HACCP</li>
                  <li><span class="cb"></span>Prix export (Incoterms)</li>
                </ul>
                <div class="bar"><i style="--w:43%"></i></div>
              </div>
              <div class="fcard f3 glass" style="--d:1100ms">
                <span class="eyebrow">Marchés recommandés</span>
                <div class="mk-list"><span>Mauritanie<b>92</b></span><span>Sénégal<b>88</b></span><span>France<b>74</b></span><span>Qatar<b>71</b></span></div>
              </div>
            </div>
          </div>
        </div>
      </section>`;
    splitAll(app);
    $("#start").addEventListener("click", () => {
      state.started = true;
      persist();
      renderJourney();
    });
  }

  /* ---------- Journey ---------- */
  function renderJourney() {
    view = "journey";
    app.innerHTML = `
      <div class="journey" id="journey">
        <aside class="side glass dark" id="side"></aside>
        <div class="scrim" id="scrim"></div>
        <main class="main">
          <header class="topbar">
            <button class="menu-btn glass" id="menuBtn">${I.menu}Étapes</button>
            <div class="progress">
              <div class="meta"><span id="pLabel"></span><b id="pCount"></b></div>
              <div class="ptrack"><i id="pBar"></i></div>
            </div>
          </header>
          <div class="stage" id="stage"></div>
        </main>
      </div>`;
    $("#menuBtn").addEventListener("click", () => $("#journey").classList.add("open"));
    $("#scrim").addEventListener("click", () => $("#journey").classList.remove("open"));
    renderSide();
    showStep(state.step || 0, 1, true);
  }

  function renderSide() {
    const side = $("#side");
    if (!side) return;
    const cur = steps[state.step] || steps[0];
    side.innerHTML = `
      <div class="brand-card">
        <div class="row"><span class="logo">${I.logo}</span><span class="name" id="brandName">${esc(brand())}</span></div>
        <div class="tags"><span class="pill tag-soft">Cadrage</span><span class="pill tag-gold">Phase 0 · Prototype</span></div>
      </div>
      <nav class="nav">
        <span class="eyebrow">Votre parcours</span>
        ${SECTIONS.map((s, si) => {
          const done = s.questions.filter(isAnswered).length;
          return `<button class="nav-item ${cur.si === si ? "active" : ""}" data-sec="${si}">
            <span class="nav-ico">${SEC_ICONS[si] || SEC_ICONS[0]}</span>
            <span class="nav-label">${esc(s.title)}</span>
            <span class="nav-count ${done === s.questions.length ? "full" : ""}">${done}/${s.questions.length}</span>
          </button>`;
        }).join("")}
        <span class="eyebrow">Fin</span>
        <button class="nav-item ${cur.kind === "review" ? "active" : ""}" data-review="1">
          <span class="nav-ico">${I.check}</span><span class="nav-label">Relire et envoyer</span>
        </button>
      </nav>
      <div class="save" id="save"></div>`;
    setSave(saveMode);
    $$(".nav-item", side).forEach((b) =>
      b.addEventListener("click", () => {
        const target = b.dataset.review ? steps.length - 1 : steps.findIndex((s) => s.kind === "intro" && s.si === Number(b.dataset.sec));
        $("#journey").classList.remove("open");
        if (target !== state.step) showStep(target, target > state.step ? 1 : -1);
      })
    );
  }

  function updateProgress() {
    const answered = allQ.filter(isAnswered).length;
    const cur = steps[state.step];
    const bar = $("#pBar");
    if (!bar) return;
    bar.style.width = Math.round((answered / allQ.length) * 100) + "%";
    $("#pCount").textContent = `${answered} / ${allQ.length}`;
    $("#pLabel").textContent = cur.kind === "review" ? "Relecture" : `${String(cur.si + 1).padStart(2, "0")} · ${SECTIONS[cur.si].title}`;
  }
  function refreshNavCounts() {
    $$(".nav-item[data-sec]").forEach((b) => {
      const s = SECTIONS[Number(b.dataset.sec)];
      const done = s.questions.filter(isAnswered).length;
      const c = $(".nav-count", b);
      c.textContent = `${done}/${s.questions.length}`;
      c.classList.toggle("full", done === s.questions.length);
    });
    updateProgress();
  }

  let busy = false;
  function showStep(i, dir = 1, first = false) {
    i = Math.max(0, Math.min(steps.length - 1, i));
    state.step = i;
    persist();
    const stage = $("#stage");
    $$(".screen", stage).forEach((old) => {
      if (reduce) { old.remove(); return; }
      old.classList.remove("in-up", "in-down", "in-first");
      old.classList.add(dir > 0 ? "out-up" : "out-down");
      old.style.pointerEvents = "none";
      setTimeout(() => old.remove(), 450);
    });
    const el = document.createElement("div");
    el.className = "screen " + (first ? "in-first" : dir > 0 ? "in-up" : "in-down");
    el.innerHTML = stepHTML(steps[i]);
    stage.appendChild(el);
    splitAll(el);
    bindStep(el, steps[i]);
    renderSide();
    updateProgress();
    busy = true;
    setTimeout(() => { busy = false; }, 380);
    const f = $(".field, .area", el);
    if (f && steps[i].kind === "q" && ["text", "long", "fields"].includes(steps[i].q.type) && matchMedia("(min-width: 901px)").matches) setTimeout(() => f.focus({ preventScroll: true }), 650);
  }
  const next = () => { if (state.step < steps.length - 1) showStep(state.step + 1, 1); };
  const prev = () => { if (state.step > 0) showStep(state.step - 1, -1); };

  /* ---------- Step HTML ---------- */
  function stepHTML(st) {
    if (st.kind === "intro") return introHTML(st);
    if (st.kind === "review") return reviewHTML();
    return questionHTML(st);
  }

  function introHTML(st) {
    const s = SECTIONS[st.si];
    const first = st.si === 0;
    return `
      <div class="screen-inner"><div class="intro">
        <div class="intro-num">${String(st.si + 1).padStart(2, "0")}</div>
        <span class="eyebrow rise" style="--d:250ms">Étape ${st.si + 1} sur ${SECTIONS.length} · ${s.questions.length} question${s.questions.length > 1 ? "s" : ""}</span>
        <h2 class="display" data-split="22" style="--d:300ms">${esc(s.title)}</h2>
        <p class="lead rise" style="--d:700ms">${esc(s.intro)}</p>
        <div class="q-actions rise" style="--d:900ms">
          ${first ? "" : `<button class="btn-round glass" data-act="back" aria-label="Retour">${I.back}</button>`}
          <button class="btn-primary magnetic" data-act="next">${first ? "C’est parti" : "Commencer l’étape"} <span class="arrow">${I.arrow}</span></button>
          <span class="kbd-hint">ou appuyez sur <b>Entrée ↵</b></span>
        </div>
      </div></div>`;
  }

  function optionsHTML(q) {
    const sel = selectedValues(q);
    const many = q.options.length > 6 && q.type === "multi";
    return `<div class="opts ${many ? "grid2" : ""}">${q.options
      .map((o, i) => {
        const v = optVal(o);
        return `<button class="opt glass spot ${sel.includes(v) ? "on" : ""}" data-v="${esc(v)}" style="animation-delay:${i * 40}ms">
          <span class="key">${String.fromCharCode(65 + i)}</span>
          <span class="label">${esc(optLabel(o))}</span>
          <span class="tick"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span>
        </button>`;
      })
      .join("")}</div>`;
  }

  function filesHTML(q) {
    const list = A()[q.id + "_files"] || [];
    return list
      .map((f) => `<li><span class="nm">${esc(f.name)}</span><span class="st ${f.url ? "ok" : f.error ? "err" : ""}">${f.url ? "Envoyé" : f.error ? "Échec" : f.pending ? "Envoi…" : "Noté"}</span></li>`)
      .join("");
  }

  function bodyHTML(q) {
    const a = A();
    switch (q.type) {
      case "single":
      case "multi":
        return optionsHTML(q);
      case "text":
        return `<input class="field ${q.widget === "name" ? "big" : ""}" data-key="${q.id}" value="${esc(a[q.id] || "")}" placeholder="${esc(q.placeholder || "Votre réponse")}" autocomplete="off">`;
      case "long":
        return `<textarea class="area" data-key="${q.id}" placeholder="${esc(q.placeholder || "Votre réponse")}">${esc(a[q.id] || "")}</textarea>`;
      case "fields": {
        const v = a[q.id] || {};
        return `<div class="fields">${q.fields
          .map((f) => `<label><span>${esc(f.label)}</span><input class="field" type="${f.type || "text"}" data-field="${f.k}" value="${esc(v[f.k] || "")}" placeholder="${esc(f.ph || "")}"></label>`)
          .join("")}</div>`;
      }
      case "matrix": {
        const v = a[q.id] || {};
        return `<div class="matrix">${q.rows
          .map((r, i) => {
            const rv = v[r.label] || {};
            return `<div class="mrow glass rise" style="--d:${i * 45}ms">
              <div class="l"><b>${esc(r.label)}<span class="tag ${r.kind}">${esc(r.tag)}</span></b><span>${esc(r.desc)}</span></div>
              <div class="t">
                <button class="tog ${rv.want ? "on" : ""}" data-row="${esc(r.label)}" data-k="want"><span class="bx">${I.check}</span>Je la veux</button>
                <button class="tog ${rv.have ? "on" : ""}" data-row="${esc(r.label)}" data-k="have"><span class="bx">${I.check}</span>J’ai le contenu</button>
              </div>
            </div>`;
          })
          .join("")}</div>`;
      }
      case "theme": {
        const sel = a[q.id];
        return `<div class="themes">${q.options
          .map((o, i) => `<button class="tcard glass spot rise ${sel === o.v ? "on" : ""}" data-theme-v="${esc(o.v)}" style="--d:${i * 90}ms">
              <div class="sw">${o.sw.map((c) => `<i style="background:${c}"></i>`).join("")}</div>
              <b>${esc(o.v)}</b>
              <p>${esc(o.desc)}</p>
              ${o.rec ? '<span class="tag rec" style="margin-left:0">Recommandé</span>' : ""}
            </button>`)
          .join("")}</div>`;
      }
    }
    return "";
  }

  function extraHTML(q) {
    let h = "";
    if (q.extra) {
      const k = q.id + "_text";
      const v = A()[k] || "";
      h += `<div class="extra ${cond(q.extra, q) ? "show" : ""}" data-extra><div><label>${esc(q.extra.label)}</label>${
        q.extra.short ? `<input class="field" data-key="${k}" value="${esc(v)}" placeholder="Votre réponse">` : `<textarea class="area" data-key="${k}" placeholder="Votre réponse">${esc(v)}</textarea>`
      }</div></div>`;
    }
    if (q.upload) {
      h += `<div class="extra ${cond(q.upload, q) ? "show" : ""}" data-upload><div>
        <label class="drop" data-drop>
          <span class="ic">${I.upload}</span>
          <b>${esc(q.upload.label)}</b>
          <small>Cliquez ou glissez vos fichiers · 10 Mo max par fichier</small>
          <input type="file" multiple data-file>
        </label>
        <ul class="files" data-files>${filesHTML(q)}</ul>
      </div></div>`;
    }
    return h;
  }

  function widgetHTML(q) {
    if (q.widget === "radar") {
      return `<div class="wcard glass"><span class="eyebrow">Exemple de résultat</span>
        <div class="radar-wrap">${radarSVG([0.82, 0.64, 0.46, 0.76, 0.58, 0.7], ["Entreprise", "Produit", "Qualité", "Emballage", "Logistique", "Finance"])}</div>
        <div class="score-row"><div class="big">68<small>/100</small></div><span class="lvl">Presque prêt</span></div>
      </div>`;
    }
    if (q.widget === "progress") {
      return `<div class="wcard glass"><span class="eyebrow">Exemple de suivi</span>
        <div class="score-row" style="margin-bottom:6px"><div class="big">6<small> / 14 étapes</small></div></div>
        <div class="bar" style="margin-bottom:16px"><i style="--w:43%"></i></div>
        <ul class="mini-steps">
          <li class="ok"><span class="cb">${I.check}</span>Enregistrement au registre des exportateurs</li>
          <li class="ok"><span class="cb">${I.check}</span>Fiche technique produit</li>
          <li class="ok"><span class="cb">${I.check}</span>Étiquetage bilingue</li>
          <li><span class="cb"></span>Certificat HACCP</li>
          <li><span class="cb"></span>Calcul du prix export</li>
          <li><span class="cb"></span>Recherche d’un transitaire</li>
        </ul>
      </div>`;
    }
    if (q.widget === "headline") {
      return `<div class="wcard mock glass"><div class="mock-bar"><i></i><i></i><i></i><span>www.${esc(slug())}.dz</span></div>
        <div class="mock-body">
          <div class="mock-nav"><b>${esc(brand())}</b><span>Diagnostic</span><span>Veille</span><span class="cta">Connexion</span></div>
          <div class="mock-h" id="mockH">${esc(headline(q))}</div>
          <div class="mock-p">Diagnostic export pour l’agroalimentaire algérien</div>
          <span class="mock-btn">Faire le diagnostic</span>
        </div></div>`;
    }
    if (q.widget === "name") {
      return `<div class="name-card glass wcard"><div class="logo-xl">${I.logo}</div>
        <div class="nm" id="nameBig">${esc(brand())}</div>
        <span class="url" id="nameUrl">www.${esc(slug())}.dz</span></div>`;
    }
    return "";
  }
  function headline(q) {
    const v = A()[q.id];
    if (v === "Ma propre phrase") return (A()[q.id + "_text"] || "").trim() || "Votre phrase ici…";
    const o = q.options.find((x) => optVal(x) === v);
    return (o && o.h) || q.options[0].h;
  }

  function questionHTML(st) {
    const q = st.q;
    const isLast = q === SECTIONS[st.si].questions[SECTIONS[st.si].questions.length - 1];
    const hint = q.type === "single" || q.type === "multi" || q.type === "theme" ? "<b>A</b>, <b>B</b>, <b>C</b>… pour choisir" : q.type === "long" ? "<b>Ctrl ↵</b> pour continuer" : "<b>Entrée ↵</b> pour continuer";
    return `
      <div class="screen-inner ${q.widget ? "has-widget" : ""}">
        <div class="qcol">
          <div class="q-meta rise"><span class="q-num">${esc(q.n)}</span><span class="eyebrow">${esc(SECTIONS[st.si].title)}</span></div>
          <h2 class="q-title" data-split="9">${esc(q.title)}</h2>
          ${q.help ? `<p class="q-help rise" style="--d:250ms">${esc(q.help)}</p>` : ""}
          ${q.recap ? `<div class="recap">${q.recap.map((r, i) => `<div class="glass rise" style="--d:${250 + i * 70}ms"><b>${esc(r[0])}</b><span>${esc(r[1])}</span></div>`).join("")}</div>` : ""}
          <div class="q-body rise" style="--d:${q.recap ? 650 : 320}ms">${bodyHTML(q)}${extraHTML(q)}</div>
          ${q.note ? `<div class="note rise" style="--d:500ms"><span class="ic">${I.spark}</span><span>${esc(q.note)}</span></div>` : ""}
          <div class="q-actions rise" style="--d:450ms">
            <button class="btn-round glass" data-act="back" aria-label="Retour">${I.back}</button>
            <button class="btn-primary sm magnetic" data-act="next">${isLast ? "Étape suivante" : "Continuer"} <span class="arrow">${I.arrow}</span></button>
            <button class="btn-ghost" data-act="tbd">À définir</button>
            <span class="kbd-hint">${hint}</span>
          </div>
        </div>
        ${q.widget ? `<div class="wcol">${widgetHTML(q)}</div>` : ""}
      </div>`;
  }

  /* ---------- Formatting ---------- */
  function formatAnswer(q) {
    const a = A();
    const v = a[q.id];
    let out = "";
    if (typeof v === "string" && (q.type === "matrix" || q.type === "fields")) out = v;
    else if (q.type === "matrix") {
      if (v) out = Object.entries(v).filter(([, r]) => r.want || r.have).map(([k, r]) => `${k} : ${[r.want ? "voulue" : "", r.have ? "contenu prêt" : ""].filter(Boolean).join(", ")}`).join("\n");
    } else if (q.type === "fields") {
      if (v) out = q.fields.filter((f) => (v[f.k] || "").trim()).map((f) => `${f.label} : ${v[f.k]}`).join("\n");
    } else if (Array.isArray(v)) out = v.join(", ");
    else out = v || "";
    const t = (a[q.id + "_text"] || "").trim();
    if (t && (q.extra && (cond(q.extra, q) || v === "À définir"))) out += (out ? "\n" : "") + "→ " + t;
    const files = a[q.id + "_files"] || [];
    if (files.length) out += (out ? "\n" : "") + "Fichiers : " + files.map((f) => f.url ? `${f.name} (${f.url})` : f.name).join(", ");
    return out;
  }
  function flatten() {
    const rows = [];
    SECTIONS.forEach((s, si) => s.questions.forEach((q) => rows.push([`${si + 1}. ${s.title}`, q.n, q.title, formatAnswer(q)])));
    return rows;
  }

  /* ---------- Review ---------- */
  function reviewHTML() {
    const answered = allQ.filter(isAnswered).length;
    return `
      <div class="screen-inner review" style="justify-content:flex-start">
        <span class="eyebrow rise">Dernière étape</span>
        <h2 class="display" data-split="18" style="margin-top:16px">Relisez, puis envoyez.</h2>
        <p class="lead rise" style="--d:400ms">${answered} réponses sur ${allQ.length}. Les questions sans réponse pourront être vues lors de la réunion de validation.</p>
        ${SECTIONS.map((s, si) => `
          <div class="rv-sec glass rise" style="--d:${450 + si * 60}ms">
            <h3><span class="n">${String(si + 1).padStart(2, "0")}</span>${esc(s.title)}</h3>
            ${s.questions.map((q) => {
              const f = formatAnswer(q);
              const idx = steps.findIndex((x) => x.q === q);
              return `<div class="rv-row"><span class="n">${esc(q.n)}</span><div><div class="q">${esc(q.title)}</div><div class="a ${f ? "" : "empty"}">${f ? esc(f) : "Sans réponse"}</div></div><button data-goto="${idx}">Modifier</button></div>`;
            }).join("")}
          </div>`).join("")}
        <div class="review-send">
          <button class="btn-round glass" data-act="back" aria-label="Retour">${I.back}</button>
          <button class="btn-primary magnetic" data-act="send">Envoyer mes réponses <span class="arrow">${I.arrow}</span></button>
        </div>
      </div>`;
  }

  /* ---------- Bindings ---------- */
  function bindStep(el, st) {
    el.addEventListener("click", (e) => {
      const act = e.target.closest("[data-act]");
      if (act) {
        const a = act.dataset.act;
        if (a === "next") next();
        else if (a === "back") prev();
        else if (a === "tbd") { A()[st.q.id] = st.q.type === "multi" ? ["À définir"] : "À définir"; persist(); refreshNavCounts(); next(); }
        else if (a === "send") finish(act);
        return;
      }
      const go = e.target.closest("[data-goto]");
      if (go) { showStep(Number(go.dataset.goto), -1); return; }
      if (st.kind !== "q") return;
      const q = st.q;

      const opt = e.target.closest(".opt");
      if (opt) { choose(q, opt.dataset.v, el); return; }

      const tog = e.target.closest(".tog");
      if (tog) {
        if (typeof A()[q.id] !== "object" || !A()[q.id]) A()[q.id] = {};
        const m = A()[q.id];
        const r = m[tog.dataset.row] || (m[tog.dataset.row] = {});
        r[tog.dataset.k] = !r[tog.dataset.k];
        tog.classList.toggle("on", r[tog.dataset.k]);
        persist(); refreshNavCounts();
        return;
      }
      const tc = e.target.closest("[data-theme-v]");
      if (tc) {
        A()[q.id] = tc.dataset.themeV;
        $$(".tcard", el).forEach((c) => c.classList.toggle("on", c === tc));
        applyTheme(); persist(); refreshNavCounts();
        toast("Aperçu : l’interface prend les couleurs de « " + tc.dataset.themeV + " »");
      }
    });

    el.addEventListener("input", (e) => {
      const t = e.target;
      if (t.dataset.key) {
        A()[t.dataset.key] = t.value;
        if (t.dataset.key === "q1_2") {
          const bn = $("#brandName"); if (bn) bn.textContent = brand();
          const nb = $("#nameBig", el); if (nb) nb.textContent = brand();
          const nu = $("#nameUrl", el); if (nu) nu.textContent = `www.${slug()}.dz`;
        }
        if (st.q && st.q.widget === "headline") { const h = $("#mockH", el); if (h) h.textContent = headline(st.q); }
      } else if (t.dataset.field) {
        if (typeof A()[st.q.id] !== "object" || !A()[st.q.id]) A()[st.q.id] = {};
        const o = A()[st.q.id];
        o[t.dataset.field] = t.value;
      } else return;
      persistSoft();
      refreshNavCounts();
    });

    const fileInput = $("[data-file]", el);
    if (fileInput) {
      fileInput.addEventListener("change", () => { handleFiles(st.q, [...fileInput.files], el); fileInput.value = ""; });
      const drop = $("[data-drop]", el);
      ["dragenter", "dragover"].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.add("over"); }));
      ["dragleave", "drop"].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.remove("over"); }));
      drop.addEventListener("drop", (e) => handleFiles(st.q, [...e.dataTransfer.files], el));
    }
  }
  let softTimer;
  function persistSoft() { clearTimeout(softTimer); softTimer = setTimeout(persist, 350); }

  let autoTimer;
  function choose(q, v, el) {
    const a = A();
    if (q.type === "single") {
      a[q.id] = v;
    } else {
      let arr = Array.isArray(a[q.id]) ? a[q.id].filter((x) => x !== "À définir") : [];
      arr = arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v];
      a[q.id] = arr;
    }
    const sel = selectedValues(q);
    $$(".opt", el).forEach((o) => {
      const on = sel.includes(o.dataset.v);
      if (on && !o.classList.contains("on")) { o.classList.remove("pop"); void o.offsetWidth; o.classList.add("pop"); }
      o.classList.toggle("on", on);
    });
    const ex = $("[data-extra]", el), up = $("[data-upload]", el);
    const exOn = q.extra && cond(q.extra, q), upOn = q.upload && cond(q.upload, q);
    if (ex) ex.classList.toggle("show", !!exOn);
    if (up) up.classList.toggle("show", !!upOn);
    if (q.widget === "headline") { const h = $("#mockH", el); if (h) { h.textContent = headline(q); h.classList.remove("swap"); void h.offsetWidth; h.classList.add("swap"); } }
    persist(); refreshNavCounts();
    clearTimeout(autoTimer);
    if (q.type === "single" && !exOn && !upOn && q.widget !== "headline" && q.widget !== "progress") {
      autoTimer = setTimeout(() => { if (steps[state.step].q === q) next(); }, 520);
    } else if (exOn && ex) {
      setTimeout(() => { const f = $(".field, .area", ex); if (f && q.extra.on !== "always") f.focus({ preventScroll: false }); }, 400);
    }
  }

  function handleFiles(q, files, el) {
    const key = q.id + "_files";
    const list = A()[key] || (A()[key] = []);
    const ul = $("[data-files]", el);
    files.forEach((file) => {
      if (file.size > 10 * 1024 * 1024) { toast(`« ${file.name} » dépasse 10 Mo`); return; }
      const item = { name: file.name, size: file.size };
      list.push(item);
      if (!C.ENDPOINT) { persist(); ul.innerHTML = filesHTML(q); return; }
      item.pending = true;
      ul.innerHTML = filesHTML(q);
      const reader = new FileReader();
      reader.onload = async () => {
        try {
          const data = String(reader.result).split(",")[1];
          const r = await fetch(C.ENDPOINT, { method: "POST", body: JSON.stringify({ action: "upload", token: C.API_TOKEN, qid: q.id, name: file.name, type: file.type || "application/octet-stream", data }) });
          const j = await r.json();
          if (j.ok) item.url = j.url; else item.error = true;
        } catch (e) { item.error = true; }
        delete item.pending;
        persist(); refreshNavCounts();
        const cur = $("[data-files]");
        if (cur) cur.innerHTML = filesHTML(q);
      };
      reader.readAsDataURL(file);
    });
    refreshNavCounts();
  }

  /* ---------- Finish ---------- */
  async function finish(btn) {
    btn.disabled = true;
    btn.firstChild.textContent = "Envoi… ";
    state.finished = true;
    state.finishedAt = new Date().toISOString();
    persist();
    let sent = false;
    if (C.ENDPOINT) { clearTimeout(remoteTimer); sent = await pushRemote(true); }
    renderDone(sent);
  }

  function renderDone(sent) {
    view = "done";
    const name = brand();
    const failed = !!C.ENDPOINT && !sent;
    const msg = sent
      ? "Vos réponses nous ont bien été transmises. Nous préparons le cahier des charges et revenons vers vous très vite pour la réunion de validation."
      : failed
        ? "Vos réponses sont enregistrées sur cet appareil, mais l’envoi n’a pas abouti. Vérifiez votre connexion et réessayez, ou téléchargez le récapitulatif pour nous l’envoyer."
        : "Vos réponses sont enregistrées. Téléchargez le récapitulatif en PDF et envoyez-le-nous : nous préparons ensuite le cahier des charges.";
    app.innerHTML = `
      <section class="done"><div class="done-inner">
        <div class="check-xl"><span class="ring"></span><span class="ring"></span><span class="ring"></span>
          <span class="core"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span></div>
        <h1 class="display" data-split="24">Merci.<span class="hl" style="display:block;font-size:.5em;margin-top:.2em">${esc(name)} prend forme.</span></h1>
        <p class="lead rise" style="--d:1000ms">${esc(msg)}</p>
        <div class="row rise" style="--d:1200ms">
          ${failed ? `<button class="btn-primary" id="retry">Réessayer l’envoi <span class="arrow">${I.arrow}</span></button>` : ""}
          <button class="${failed ? "btn-ghost glass" : "btn-primary"}" id="pdf">Télécharger le récapitulatif${failed ? "" : ` <span class="arrow">${I.print}</span>`}</button>
          <button class="btn-ghost" id="edit">Revoir mes réponses</button>
        </div>
      </div></section>`;
    splitAll(app);
    confetti();
    $("#pdf").addEventListener("click", printRecap);
    $("#edit").addEventListener("click", () => { state.step = steps.length - 1; renderJourney(); });
    const rt = $("#retry");
    if (rt) rt.addEventListener("click", async () => { rt.disabled = true; const ok = await pushRemote(true); renderDone(ok); });
  }

  function confetti() {
    if (reduce) return;
    const box = document.createElement("div");
    box.className = "confetti";
    const colors = ["#ffffff", "var(--accent)", "var(--c3)", "var(--c4)"];
    for (let i = 0; i < 90; i++) {
      const p = document.createElement("i");
      p.style.left = Math.random() * 100 + "vw";
      p.style.background = colors[i % colors.length];
      p.style.setProperty("--dx", (Math.random() * 30 - 15) + "vw");
      p.style.setProperty("--rot", Math.random() * 720 - 360 + "deg");
      p.style.animationDuration = 2.4 + Math.random() * 2.2 + "s";
      p.style.animationDelay = Math.random() * 0.6 + "s";
      p.style.opacity = 0.9;
      p.style.width = 6 + Math.random() * 8 + "px";
      box.appendChild(p);
    }
    document.body.appendChild(box);
    setTimeout(() => box.remove(), 5600);
  }

  function printRecap() {
    const d = new Date().toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
    $("#print-area").innerHTML = `
      <h1>Questionnaire de cadrage</h1>
      <div class="sub">${esc(brand())} · Plateforme de diagnostic export · ${d}</div>
      ${SECTIONS.map((s, si) => `<h2>${si + 1}. ${esc(s.title)}</h2>${s.questions.map((q) => {
        const f = formatAnswer(q);
        return `<div class="r"><span class="n">${esc(q.n)}</span><div><div class="q">${esc(q.title)}</div><div class="a ${f ? "" : "empty"}">${f ? esc(f) : "Sans réponse"}</div></div></div>`;
      }).join("")}`).join("")}`;
    window.print();
  }

  /* ---------- Global interactions ---------- */
  document.addEventListener("keydown", (e) => {
    if (view !== "journey" || busy) return;
    const st = steps[state.step];
    const t = e.target;
    if (t.tagName === "TEXTAREA") {
      if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) { e.preventDefault(); next(); }
      return;
    }
    if (t.tagName === "INPUT") {
      if (e.key === "Enter") { e.preventDefault(); next(); }
      return;
    }
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === "Enter") { e.preventDefault(); if (st.kind !== "review") next(); return; }
    if (st.kind === "q" && /^[a-z]$/i.test(e.key)) {
      const i = e.key.toUpperCase().charCodeAt(0) - 65;
      const btn = $$(".screen:last-child .opt, .screen:last-child .tcard")[i];
      if (btn) { e.preventDefault(); btn.click(); }
    }
  });

  let gx = innerWidth / 2, gy = innerHeight / 2, tx = gx, ty = gy;
  const glow = $(".cursor-glow");
  document.addEventListener("pointermove", (e) => {
    tx = e.clientX; ty = e.clientY;
    const s = e.target.closest && e.target.closest(".spot");
    if (s) {
      const r = s.getBoundingClientRect();
      s.style.setProperty("--mx", e.clientX - r.left + "px");
      s.style.setProperty("--my", e.clientY - r.top + "px");
    }
    const w = $(".welcome");
    if (w) {
      w.style.setProperty("--px", (e.clientX / innerWidth - 0.5).toFixed(3));
      w.style.setProperty("--py", (e.clientY / innerHeight - 0.5).toFixed(3));
    }
    const m = e.target.closest && e.target.closest(".magnetic");
    $$(".magnetic").forEach((b) => { if (b !== m) b.style.transform = ""; });
    if (m && !reduce) {
      const r = m.getBoundingClientRect();
      m.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.12}px, ${(e.clientY - r.top - r.height / 2) * 0.2}px)`;
    }
  }, { passive: true });
  (function loop() {
    gx += (tx - gx) * 0.06; gy += (ty - gy) * 0.06;
    if (glow) { glow.style.setProperty("--gx", gx + "px"); glow.style.setProperty("--gy", gy + "px"); }
    requestAnimationFrame(loop);
  })();

  /* ---------- Boot ---------- */
  applyTheme();
  if (!authed()) renderGate();
  else { renderWelcome(); pullRemote(); }
})();
