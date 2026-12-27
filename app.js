/* =========================================================
   Satellite Study Hub — application (hash router + views)
   MAKAUT 7th Semester ECE · PE-EC701B
   ========================================================= */
(function () {
  'use strict';

  const SAT = window.SAT || { modules: [] };
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const STORE_KEY = 'sat.progress.v1';
  const THEME_KEY = 'sat.theme';
  const OPEN_PYQ_KEY = 'sat.openPyq';
  const VIEW = $('#view');

  let done = new Set();
  let openMods = new Set();
  let toastTimer = null;
  let analyticsFirstRoute = true;

  try {
    const raw = JSON.parse(localStorage.getItem(STORE_KEY) || '{}');
    if (Array.isArray(raw.done)) done = new Set(raw.done);
    if (Array.isArray(raw.open)) openMods = new Set(raw.open);
  } catch (e) { /* storage unavailable */ }

  const esc = (s) => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  const strip = (html) => String(html || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();

  /* ---------- Flatten data ---------- */
  const topics = [];
  const allPyqs = [];
  SAT.modules.forEach((m) => {
    m.topics.forEach((t, idx) => {
      t._module = m; t._index = idx;
      topics.push(t);
      (t.pyqs || []).forEach((p, pi) => {
        allPyqs.push(Object.assign({}, p, {
          _module: m, _topic: t, _id: t.id + '::pyq' + pi,
          _search: (t.title + ' ' + p.q + ' ' + strip(p.ans)).toLowerCase()
        }));
      });
    });
  });
  const topicById = Object.fromEntries(topics.map((t) => [t.id, t]));
  const topicPos = Object.fromEntries(topics.map((t, i) => [t.id, i]));
  const moduleById = Object.fromEntries(SAT.modules.map((m) => [m.id, m]));

  function saveProgress() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify({ done: Array.from(done), open: Array.from(openMods) })); } catch (e) { /* ignore */ }
  }

  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
  }

  /* ---------- Theme ---------- */
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
  }
  const savedTheme = (() => { try { return localStorage.getItem(THEME_KEY); } catch (e) { return null; } })();
  applyTheme(savedTheme || 'light');
  $('#themeBtn').addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try { localStorage.setItem(THEME_KEY, next); } catch (e) { /* ignore */ }
  });

  /* ---------- Sidebar ---------- */
  const ico = {
    home: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9.5 21v-6h5v6"/></svg>',
    vault: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h14v16l-7-4-7 4z"/><path d="M9 9h6M9 12.5h4"/></svg>',
    lab: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6M10 3v6l-5 8.5A2 2 0 0 0 6.7 21h10.6a2 2 0 0 0 1.7-3.5L14 9V3"/><path d="M7.5 15h9"/></svg>'
  };
  function renderSidebar() {
    const activeTopic = (location.hash.match(/^#\/topic\/(.+)$/) || [])[1] || '';
    const activeMod = (location.hash.match(/^#\/module\/(.+)$/) || [])[1] || (activeTopic ? (topicById[activeTopic] || {})._module?.id : '');
    const activePage = location.hash.replace(/^#\/?/, '').split('/')[0] || 'home';

    let html = '<div class="side-label">Study desk</div>';
    html += `<a class="side-link ${activePage === 'home' ? 'active' : ''}" href="#/home"><span class="s-ico">${ico.home}</span><span>Home &amp; roadmap</span></a>`;
    html += `<a class="side-link ${activePage === 'pyqs' ? 'active' : ''}" href="#/pyqs"><span class="s-ico">${ico.vault}</span><span>PYQ Vault</span><span class="s-badge">${allPyqs.length}</span></a>`;
    const simCount = topics.filter((t) => t.sim).length;
    html += `<a class="side-link ${activePage === 'labs' ? 'active' : ''}" href="#/labs"><span class="s-ico">${ico.lab}</span><span>Simulation Lab</span><span class="s-badge">${simCount}</span></a>`;
    html += '<div class="side-label">Modules</div>';
    SAT.modules.forEach((m) => {
      const total = m.topics.length;
      const got = m.topics.filter((t) => done.has(t.id)).length;
      const isOpen = openMods.has(m.id) || activeMod === m.id;
      html += `<div class="side-mod ${isOpen ? 'open' : ''}" data-mod="${m.id}">
        <button class="side-mod-btn" type="button" aria-expanded="${isOpen}" data-mod-toggle="${m.id}">
          <span class="m-num" style="background:${m.color}">${m.num}</span>
          <span class="m-title">${esc(m.short)}<br><span class="m-ring">${got}/${total} studied</span></span>
          <svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>
        </button>
        <div class="side-topics">`;
      m.topics.forEach((t, i) => {
        const isDone = done.has(t.id);
        const isActive = t.id === activeTopic;
        html += `<a class="side-topic ${isDone ? 'done' : ''} ${isActive ? 'active' : ''}" href="#/topic/${t.id}"><span class="tick"></span><span>${m.num}.${i + 1} &nbsp;${esc(t.title)}</span></a>`;
      });
      html += '</div></div>';
    });
    $('#sideNav').innerHTML = html;

    const totalAll = topics.length;
    const doneAll = topics.filter((t) => done.has(t.id)).length;
    const pct = totalAll ? Math.round(doneAll / totalAll * 100) : 0;
    $('#sideProgressText').textContent = `${doneAll} / ${totalAll}`;
    $('#sideProgressBar').style.width = pct + '%';
    $('#sideProgressNote').textContent = pct === 0 ? 'Mark topics as studied to complete your orbit.'
      : pct >= 100 ? 'Every topic studied. Drill the PYQ Vault and verify numericals in Sim Lab.'
      : `${pct}% complete \u00b7 ${totalAll - doneAll} topic${totalAll - doneAll === 1 ? '' : 's'} remaining.`;
  }

  function openSidebar(open) {
    const sb = $('#sidebar'), sc = $('#scrim'), btn = $('#menuBtn');
    sb.classList.toggle('open', open);
    sc.hidden = !open;
    btn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open && window.innerWidth <= 980 ? 'hidden' : '';
  }
  $('#menuBtn').addEventListener('click', () => openSidebar(!$('#sidebar').classList.contains('open')));
  $('#scrim').addEventListener('click', () => openSidebar(false));

  $('#sideNav').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-mod-toggle]');
    if (btn) {
      const id = btn.getAttribute('data-mod-toggle');
      const box = btn.closest('.side-mod');
      const nowOpen = !box.classList.contains('open');
      box.classList.toggle('open', nowOpen);
      btn.setAttribute('aria-expanded', String(nowOpen));
      if (nowOpen) openMods.add(id); else openMods.delete(id);
      saveProgress();
      return;
    }
    if (e.target.closest('.side-link') || e.target.closest('.side-topic')) openSidebar(false);
  });

  /* ---------- Helpers for rendering ---------- */
  const pad2 = (n) => String(n).padStart(2, '0');
  function videoUrl(v) {
    const parts = String(v.t || '0:00').split(':').map(Number);
    const secs = parts.length === 2 ? parts[0] * 60 + parts[1] : (parts[0] || 0);
    let url = `https://www.youtube.com/watch?v=${encodeURIComponent(v.id)}`;
    if (v.playlist) url += `&list=${encodeURIComponent(v.playlist)}`;
    if (secs > 0) url += `&t=${secs}s`;
    return url;
  }
  function videoCard(v) {
    if (!v) return '';
    const kicker = v.channel ? `Curated lecture \u00b7 ${v.channel}` : 'Curated topic lecture';
    return `<a class="video-card reveal" href="${videoUrl(v)}" target="_blank" rel="noopener noreferrer" aria-label="Watch lecture: ${esc(v.label)} at ${esc(v.t || '0:00')}">
      <span class="vc-ico"><svg viewBox="0 0 24 24" width="20" height="20" fill="#fff"><path d="M8 5.5v13l11-6.5z"/></svg></span>
      <span class="vc-main"><span class="vc-kicker">${esc(kicker)}</span><strong>${esc(v.label)}</strong><small>Opens on YouTube at ${esc(v.t || '0:00')} for this exact syllabus topic</small></span>
      <span class="vc-time">\u25b6 ${esc(v.t || '0:00')}</span>
    </a>`;
  }
  function humanMath(html) {
    let s = String(html == null ? '' : html);
    s = s.replace(/√\[([^\]]*)\]/g, '√($1)');
    s = s.replace(/_\{([^}]+)\}/g, '<sub>$1</sub>');
    s = s.replace(/\^\(([^)]*)\)/g, '<sup>$1</sup>');
    s = s.replace(/\^([A-Za-z0-9+\-\u2212]+)/g, '<sup>$1</sup>');
    s = s.replace(/_([A-Za-z][A-Za-z0-9]*|[0-9]+)/g, '<sub>$1</sub>');
    return s;
  }
  function formulaCard(f) {
    if (!f) return '';
    const lines = String(f.expr || '').split(/\s*\u00b7\s*/).map((x) => x.trim()).filter(Boolean);
    const exprHtml = lines.length > 1
      ? lines.map((x) => `<div class="eq-row">${humanMath(esc(x))}</div>`).join('')
      : `<div class="eq-row">${humanMath(f.expr)}</div>`;
    return `<div class="formula-card" id="formula"><div class="f-label">\u26a1 ${esc(f.label || 'Key formula to memorise')}</div><div class="f-expr">${exprHtml}</div>${f.note ? `<div class="f-note">${f.note}</div>` : ''}</div>`;
  }
  function diagramList(t) {
    if (Array.isArray(t.diagrams) && t.diagrams.length) return t.diagrams;
    return t.diagram ? [t.diagram] : [];
  }
  function diagramCard(t, dg, index) {
    dg = dg || t.diagram;
    if (!dg) return '';
    const fn = window.Diagrams && window.Diagrams[dg.id];
    if (!fn) return '';
    return `<figure class="diagram-card" ${index ? `id="figure-${index + 1}"` : 'id="diagram"'}>
      <div class="diagram-top"><span>${esc(dg.caption || 'Concept diagram')}</span><span class="dg-tag">${esc(dg.id)}</span></div>
      <div class="diagram-canvas">${fn()}</div>
      <figcaption class="diagram-cap">${dg.note || 'Original schematic drawn for this study hub \u2014 redraw the simplified version in the exam.'}</figcaption>
    </figure>`;
  }
  function diagramCards(t) {
    return diagramList(t).map((dg, i) => diagramCard(t, dg, i)).join('');
  }
  function exampleCard(ex) {
    if (!ex) return '';
    const steps = (ex.steps || []).map((s) => `<li>${s}</li>`).join('');
    return `<div class="example-card" id="example">
      <div class="example-head"><span class="ex-tag">Worked numerical</span><strong>${esc(ex.title || 'Step-by-step calculation')}</strong></div>
      <div class="example-body">
        ${ex.q ? `<div class="ex-q">${ex.q}</div>` : ''}
        ${steps ? `<ol>${steps}</ol>` : ''}
        ${ex.ans ? `<div class="example-ans">${ex.ans}</div>` : ''}
      </div>
    </div>`;
  }
  function revisionCard(items) {
    if (!items || !items.length) return '';
    return `<div class="revision-card"><h4>\ud83e\udde0 Quick recall \u2014 check before turning the page</h4><ul>${items.map((x) => `<li>${x}</li>`).join('')}</ul></div>`;
  }
  function pyqCard(p, number) {
    const isPaper = /^\d{4}-\d{2}$/.test(p.year || '');
    return `<article class="pyq-card" data-pyq-card data-pyq-id="${esc(p._id || '')}">
      <div class="pyq-q">
        <span class="q-mark">Q${number}</span>
        <div class="q-main">
          <p class="q-text">${p.q}</p>
          <div class="q-meta">
            <span class="pill ${isPaper ? 'accent' : 'blue'}">${esc(p.year || 'Question Bank')}</span>
            ${p.marks ? `<span class="pill">${p.marks} mark${Number(p.marks) > 1 ? 's' : ''}</span>` : ''}
            <button class="pyq-toggle" type="button" data-pyq-toggle aria-expanded="false"><span class="toggle-label">Show answer</span><svg class="chev" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></button>
          </div>
        </div>
      </div>
      <div class="pyq-a"><div class="pyq-a-inner">${p.ans}</div></div>
    </article>`;
  }
  function bindPyqToggles(root = document) {
    $$('[data-pyq-toggle]', root).forEach((btn) => {
      btn.addEventListener('click', () => {
        const card = btn.closest('.pyq-card');
        const open = card.classList.toggle('open');
        btn.setAttribute('aria-expanded', String(open));
        const label = $('.toggle-label', btn);
        if (label) label.textContent = open ? 'Hide answer' : 'Show answer';
      });
    });
  }

  /* ---------- Home view ---------- */
  function renderHome() {
    const nextTopic = topics.find((t) => !done.has(t.id)) || topics[0];
    const doneCount = topics.filter((t) => done.has(t.id)).length;
    const pct = topics.length ? Math.round(doneCount / topics.length * 100) : 0;
    const simCount = topics.filter((t) => t.sim).length;
    const heroVisual = `<svg viewBox="0 0 360 360" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="hvEarth" cx="38%" cy="35%" r="65%"><stop stop-color="#38bdf8"/><stop offset=".55" stop-color="#0369a1"/><stop offset="1" stop-color="#082f49"/></radialGradient>
        <linearGradient id="hvSolar" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#7dd3fc"/><stop offset="1" stop-color="#0284c7"/></linearGradient>
        <linearGradient id="hvBeam" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#38bdf8" stop-opacity=".42"/><stop offset="1" stop-color="#38bdf8" stop-opacity="0"/></linearGradient>
      </defs>
      <circle cx="180" cy="180" r="154" stroke="rgba(125,211,252,.18)" stroke-dasharray="4 8"/>
      <ellipse cx="180" cy="194" rx="148" ry="62" transform="rotate(-22 180 194)" stroke="rgba(125,211,252,.45)" stroke-width="1.8"/>
      <circle cx="164" cy="212" r="72" fill="url(#hvEarth)" stroke="rgba(255,255,255,.22)" stroke-width="1.6"/>
      <ellipse cx="164" cy="212" rx="72" ry="22" stroke="rgba(255,255,255,.16)"/>
      <ellipse cx="164" cy="212" rx="28" ry="72" stroke="rgba(255,255,255,.14)"/>
      <polygon points="244,104 140,186 210,224" fill="url(#hvBeam)"/>
      <g transform="translate(244 96) rotate(24)">
        <rect x="-54" y="-10" width="36" height="20" rx="3" fill="url(#hvSolar)" stroke="#bae6fd" stroke-width="1.4"/>
        <line x1="-36" y1="-10" x2="-36" y2="10" stroke="#e0f2fe" stroke-width="1"/>
        <line x1="-54" y1="0" x2="-18" y2="0" stroke="#e0f2fe" stroke-width="1"/>
        <rect x="18" y="-10" width="36" height="20" rx="3" fill="url(#hvSolar)" stroke="#bae6fd" stroke-width="1.4"/>
        <line x1="36" y1="-10" x2="36" y2="10" stroke="#e0f2fe" stroke-width="1"/>
        <line x1="18" y1="0" x2="54" y2="0" stroke="#e0f2fe" stroke-width="1"/>
        <line x1="-18" y1="0" x2="18" y2="0" stroke="#f8fafc" stroke-width="2.4"/>
        <rect x="-14" y="-14" width="28" height="28" rx="6" fill="#f59e0b" stroke="#fef3c7" stroke-width="1.6"/>
        <path d="M-11 14 Q0 24 11 14" stroke="#f8fafc" stroke-width="2.2" fill="none"/>
        <circle cx="0" cy="23" r="2.6" fill="#38bdf8"/>
      </g>
      <g fill="#bae6fd">
        <circle cx="66" cy="88" r="2"/><circle cx="114" cy="54" r="1.6"/><circle cx="304" cy="182" r="2.2"/><circle cx="288" cy="264" r="1.7"/><circle cx="72" cy="296" r="1.8"/>
      </g>
      <g font-family="JetBrains Mono, monospace" font-size="10" fill="#9fb2c8" font-weight="600">
        <text x="242" y="54">GEO 35,786 km</text><text x="42" y="150">6/4 GHz</text><text x="244" y="308">EIRP + G/T</text>
      </g>
    </svg>`;

    let moduleCards = '';
    SAT.modules.forEach((m) => {
      const got = m.topics.filter((t) => done.has(t.id)).length;
      const p = Math.round(got / m.topics.length * 100);
      moduleCards += `<a class="module-card reveal" href="#/module/${m.id}">
        <span class="mc-num" style="background:${m.grad || m.color}">${m.num}</span>
        <span class="mc-main"><h3>${esc(m.title)}</h3><p>${esc(m.blurb)}</p></span>
        <span class="mc-meta"><span class="pill">${m.topics.length} topics</span><span class="mc-bar"><span style="width:${p}%"></span></span><small>${got}/${m.topics.length} studied</small></span>
      </a>`;
    });

    VIEW.innerHTML = `<div class="reveal">
      <section class="hero">
        <div class="hero-visual">${heroVisual}</div>
        <div class="eyebrow">MAKAUT &middot; 7th Semester ECE &middot; PE-EC701B</div>
        <h1>Satellite Communication,<br><em>definitions &amp; derivations only.</em></h1>
        <p class="lead">Zero textbook fluff. Every syllabus topic distilled to its exam definition, step-by-step derivations, redrawable block diagrams, interactive calculators, lecture links, and MAKAUT PYQs (2022&ndash;2026) with hidden answers.</p>
        <div class="hero-actions">
          <a class="btn primary" href="#/topic/${nextTopic.id}">${doneCount === 0 ? 'Start with Module 1' : 'Continue studying'} <span aria-hidden="true">&rarr;</span></a>
          <a class="btn" href="#/pyqs">Open PYQ Vault</a>
          <a class="btn" href="#/labs">Try a calculator</a>
        </div>
        <div class="hero-stats">
          <div class="hero-stat"><strong>${SAT.modules.length}</strong><span>Modules</span></div>
          <div class="hero-stat"><strong>${topics.length}</strong><span>Topics</span></div>
          <div class="hero-stat"><strong>${allPyqs.length}</strong><span>PYQs with answers</span></div>
          <div class="hero-stat"><strong>${simCount}</strong><span>Interactive sims</span></div>
          <div class="hero-stat"><strong>${pct}%</strong><span>Your progress</span></div>
        </div>
      </section>

      <div class="home-grid">
        <section>
          <div class="sec-head"><div><h2>Your 6-module MAKAUT roadmap</h2><p>Aligned unit-for-unit with PE-EC701B: orbits, subsystems, link phenomena, noise &amp; link budgets, and TDMA/FDMA/CDMA.</p></div></div>
          <div class="module-list">${moduleCards}</div>
        </section>
        <aside class="home-side">
          <div class="next-card">
            <small>${doneCount === 0 ? 'Start here' : doneCount >= topics.length ? 'Revision pick' : 'Pick up where you left off'}</small>
            <h3>${esc(nextTopic._module.num)}.${nextTopic._index + 1} &middot; ${esc(nextTopic.title)}</h3>
            <p>${esc(strip(nextTopic.oneLiner)).slice(0, 130)}&hellip;</p>
            <a class="btn small" href="#/topic/${nextTopic.id}">${doneCount === 0 ? 'Open first topic' : 'Continue topic'} &rarr;</a>
          </div>
          <div class="plan-card">
            <h3>How to revise fast</h3>
            <p>Built for direct exam recall: crisp definitions, complete derivations, and numerical checks.</p>
            <div class="plan-steps">
              <div class="plan-step"><b>1</b><span><strong>Memorise</strong> the exact 2-line definition and key comparison table.</span></div>
              <div class="plan-step"><b>2</b><span><strong>Write out</strong> the numbered derivation steps and units (&mu; = 398,600.5 km&sup3;/s&sup2;, k = 1.38&times;10&#8315;&sup2;&sup3; J/K).</span></div>
              <div class="plan-step"><b>3</b><span><strong>Redraw</strong> the SVG block or orbit diagram once on paper.</span></div>
              <div class="plan-step"><b>4</b><span><strong>Verify</strong> numericals with the interactive simulator, then solve the PYQs closed-book.</span></div>
            </div>
          </div>
          <div class="plan-card">
            <h3>Constants on your fingertips</h3>
            <p style="margin-bottom:0"><strong>&mu; = GM</strong> = 398,600.5 km&sup3;/s&sup2; &middot; <strong>R<sub>E</sub></strong> = 6,378.14 km &middot; <strong>T<sub>sid</sub></strong> = 86,164 s (23 h 56 m 4 s) &middot; <strong>h<sub>GEO</sub></strong> = 35,786 km &middot; <strong>T<sub>0</sub></strong> = 290 K &middot; <strong>&minus;10 log<sub>10</sub>k</strong> = 228.6 dBW/K/Hz.</p>
          </div>
        </aside>
      </div>
    </div>`;
  }

  /* ---------- Module view ---------- */
  function renderModule(m) {
    if (!m) { renderNotFound(); return; }
    const got = m.topics.filter((t) => done.has(t.id)).length;
    const p = Math.round(got / m.topics.length * 100);
    const rows = m.topics.map((t, i) => {
      const isDone = done.has(t.id);
      return `<a class="topic-row ${isDone ? 'done' : ''}" href="#/topic/${t.id}">
        <span class="tr-num">${isDone ? '\u2713' : pad2(i + 1)}</span>
        <span class="tr-main"><h3>${esc(t.title)}</h3><p>${esc(strip(t.oneLiner))}</p></span>
        <span class="tr-side">
          ${t.pyqs && t.pyqs.length ? `<span class="pill">${t.pyqs.length} PYQ${t.pyqs.length > 1 ? 's' : ''}</span>` : ''}
          ${t.sim ? '<span class="pill teal">Simulation</span>' : ''}
          ${t.formula ? '<span class="pill gold">Formula</span>' : ''}
          <span class="pill">${t.minutes || 8} min</span>
        </span>
        <svg class="tr-arrow" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>
      </a>`;
    }).join('');

    VIEW.innerHTML = `<div class="reveal">
      <nav class="crumbs" aria-label="Breadcrumb"><a href="#/home">Home</a><span class="sep">/</span><span>Module ${esc(m.num)}</span></nav>
      <header class="module-hero" style="--mh:${m.grad || m.color}">
        <div class="eyebrow">Module ${esc(m.num)} of ${pad2(SAT.modules.length)}</div>
        <h1>${esc(m.title)}</h1>
        <p>${esc(m.description || m.blurb)}</p>
        <div class="mh-meta">
          <span class="pill">${m.topics.length} topics</span>
          <span class="pill">${m.topics.length ? m.topics.reduce((a, t) => a + (t.minutes || 8), 0) : 0} min study</span>
          <span class="pill">${m.topics.filter((t) => t.sim).length} simulation${m.topics.filter((t) => t.sim).length === 1 ? '' : 's'}</span>
          <span class="pill">${got}/${m.topics.length} studied &middot; ${p}%</span>
        </div>
      </header>
      <div class="sec-head"><div><h2>Topics in this module</h2><p>Definition, derivation, diagram, worked numerical, lecture link and PYQs in every topic.</p></div><a class="btn small" href="#/pyqs?module=${m.id}">Module PYQs &rarr;</a></div>
      <div class="topic-list">${rows}</div>
    </div>`;
  }

  /* ---------- Topic view ---------- */
  function renderTopic(id) {
    const t = topicById[id];
    if (!t) { renderNotFound(); return; }
    const m = t._module;
    const pos = topicPos[id];
    const prev = pos > 0 ? topics[pos - 1] : null;
    const next = pos < topics.length - 1 ? topics[pos + 1] : null;
    const isDone = done.has(id);

    const toc = [];
    (t.sections || []).forEach((s, i) => toc.push(`<a href="#s${i + 1}">${esc(s.h)}</a>`));
    if (diagramList(t).length) toc.push(`<a href="#diagram" class="sub">Key diagram${diagramList(t).length > 1 ? ' 1 of ' + diagramList(t).length : ''}</a>`);
    diagramList(t).slice(1).forEach((dg, i) => toc.push(`<a href="#figure-${i + 2}" class="sub">Diagram ${i + 2}: ${esc(dg.caption || dg.id)}</a>`));
    if (t.formula) toc.push('<a href="#formula" class="sub">Formula</a>');
    if (t.example) toc.push('<a href="#example" class="sub">Worked numerical</a>');
    if (t.video) toc.push('<a href="#lecture" class="sub">Lecture at ' + esc(t.video.t || '0:00') + '</a>');
    toc.push(`<a href="#pyqs" class="sub">PYQs (${(t.pyqs || []).length})</a>`);

    let body = '';
    (t.sections || []).forEach((s, i) => {
      body += `<section class="topic-section" id="s${i + 1}"><h2><span class="h-num">${pad2(i + 1)}</span>${esc(s.h)}</h2><div class="prose">${s.html}</div></section>`;
      if (i === 0) body += diagramCards(t);
      if (i === 1 && t.formula) body += formulaCard(t.formula);
    });
    if (!t.sections || t.sections.length < 2) {
      if (diagramList(t).length && !body.includes('class="diagram-card"')) body += diagramCards(t);
      if (t.formula) body += formulaCard(t.formula);
    }
    if (t.sim) body += `<div class="sim-mount" data-sim="${esc(t.sim)}"></div>`;
    if (t.example) body += exampleCard(t.example);
    if (t.revision && t.revision.length) body += `<section class="topic-section" id="revision">${revisionCard(t.revision)}</section>`;
    if (t.video) body += `<section class="topic-section" id="lecture"><h2><span class="h-num">\u25b6</span>Watch this topic</h2>${videoCard(t.video)}</section>`;
    if (t.pyqs && t.pyqs.length) {
      body += `<section class="pyq-block" id="pyqs">
        <div class="pyq-block-head"><div><h2>Previous-year questions on this topic</h2><p>Attempt on paper with units first. Click Show answer to verify.</p></div><button class="btn small ghost" type="button" id="toggleAllTopicPyq">Reveal all answers</button></div>
        ${t.pyqs.map((p, i) => pyqCard(p, i + 1)).join('')}
      </section>`;
    }

    VIEW.innerHTML = `<div class="reveal">
      <nav class="crumbs" aria-label="Breadcrumb"><a href="#/home">Home</a><span class="sep">/</span><a href="#/module/${m.id}">Module ${esc(m.num)} &middot; ${esc(m.short)}</a><span class="sep">/</span><span>Topic ${t._index + 1}</span></nav>
      <div class="topic-layout">
        <article class="topic-body">
          <header class="topic-head">
            <div class="eyebrow" style="color:${m.color}">Module ${esc(m.num)} &middot; Topic ${t._index + 1} of ${m.topics.length}</div>
            <h1>${esc(t.title)}</h1>
            <p class="one-liner">${t.oneLiner}</p>
            <div class="topic-meta">
              <span class="pill" style="background:${m.soft || 'var(--surface-3)'};color:${m.color}">${esc(m.short)}</span>
              <span class="pill">\u23f1 ${t.minutes || 8} min</span>
              <span class="pill accent">${(t.pyqs || []).length} PYQ${(t.pyqs || []).length === 1 ? '' : 's'}</span>
              ${t.sim ? '<span class="pill teal">Interactive sim below</span>' : ''}
              ${t.formula ? '<span class="pill gold">Formula</span>' : ''}
            </div>
            <div class="topic-actions">
              <button class="btn ${isDone ? 'done' : 'primary'}" type="button" id="markDoneBtn" data-topic="${t.id}" aria-pressed="${isDone}">${isDone ? '\u2713 Studied \u2014 click to undo' : 'Mark this topic as studied'}</button>
              <a class="btn" href="#/module/${m.id}">All module topics</a>
            </div>
          </header>
          ${body}
          <nav class="topic-nav" aria-label="Topic navigation">
            ${prev ? `<a href="#/topic/${prev.id}"><small>&larr; Previous</small><strong>${prev._module.num}.${prev._index + 1} &middot; ${esc(prev.title)}</strong></a>` : '<a class="disabled" href="#/home"><small>&larr; Previous</small><strong>Start of course</strong></a>'}
            ${next ? `<a class="next" href="#/topic/${next.id}"><small>Next &rarr;</small><strong>${next._module.num}.${next._index + 1} &middot; ${esc(next.title)}</strong></a>` : '<a class="next" href="#/pyqs"><small>Course complete &rarr;</small><strong>Now test yourself in the PYQ Vault</strong></a>'}
          </nav>
        </article>
        <aside class="topic-aside">
          <div class="toc"><h4>On this page</h4>${toc.join('')}</div>
          <div class="topic-cta">
            <p>${isDone ? 'Done with this topic. Keep your orbit steady.' : 'Finished the derivation and PYQs?'}</p>
            <button class="btn small ${isDone ? 'done' : 'dark'}" type="button" data-mark-done="${t.id}">${isDone ? '\u2713 Studied' : 'Mark as studied'}</button>
            <a class="btn small ghost" href="#/labs">Open Sim Lab</a>
          </div>
        </aside>
      </div>
    </div>`;

    const markBtn = $('#markDoneBtn');
    const sideMark = $('[data-mark-done]', $('.topic-cta'));
    const doMark = () => toggleDone(t.id);
    markBtn.addEventListener('click', doMark);
    if (sideMark) sideMark.addEventListener('click', doMark);

    $$('.eq-line', VIEW).forEach((el) => { el.innerHTML = humanMath(el.innerHTML); });
    bindPyqToggles(VIEW);
    const allBtn = $('#toggleAllTopicPyq');
    if (allBtn) {
      allBtn.addEventListener('click', () => {
        const cards = $$('#pyqs .pyq-card', VIEW);
        const anyClosed = cards.some((c) => !c.classList.contains('open'));
        cards.forEach((c) => {
          c.classList.toggle('open', anyClosed);
          const b = $('[data-pyq-toggle]', c);
          b.setAttribute('aria-expanded', String(anyClosed));
          const l = $('.toggle-label', b); if (l) l.textContent = anyClosed ? 'Hide answer' : 'Show answer';
        });
        allBtn.textContent = anyClosed ? 'Hide all answers' : 'Reveal all answers';
      });
    }
    mountSims(VIEW);
  }

  function toggleDone(topicId) {
    if (done.has(topicId)) done.delete(topicId); else done.add(topicId);
    saveProgress();
    renderSidebar();
    const isDone = done.has(topicId);
    const markBtn = $('#markDoneBtn');
    if (markBtn) {
      markBtn.classList.toggle('done', isDone);
      markBtn.classList.toggle('primary', !isDone);
      markBtn.setAttribute('aria-pressed', String(isDone));
      markBtn.textContent = isDone ? '\u2713 Studied \u2014 click to undo' : 'Mark this topic as studied';
    }
    const sideMark = $('[data-mark-done]');
    if (sideMark) { sideMark.classList.toggle('done', isDone); sideMark.classList.toggle('dark', !isDone); sideMark.textContent = isDone ? '\u2713 Studied' : 'Mark as studied'; }
    const ctaP = $('.topic-cta p'); if (ctaP) ctaP.textContent = isDone ? 'Done with this topic. Keep your orbit steady.' : 'Finished the derivation and PYQs?';
    toast(isDone ? 'Topic marked as studied.' : 'Marked as not studied.');
  }

  /* ---------- Sim mounting ---------- */
  function mountSims(root) {
    $$('[data-sim]', root).forEach((host) => {
      const id = host.getAttribute('data-sim');
      const sim = window.Sims && window.Sims[id];
      if (sim && typeof sim.mount === 'function') {
        try { sim.mount(host); }
        catch (err) {
          console.error('Simulation failed to mount:', id, err);
          host.innerHTML = '<p class="sim-error">This simulation could not start. Reload the page and try again.</p>';
        }
      }
    });
  }
  function cleanupSims() { if (window.Sims && window.Sims.cleanupAll) window.Sims.cleanupAll(); }

  /* ---------- PYQ Vault ---------- */
  const vaultState = { module: 'all', year: 'all', q: '' };
  function renderVault(initialModule) {
    if (initialModule && moduleById[initialModule]) vaultState.module = initialModule;
    const years = Array.from(new Set(allPyqs.map((p) => p.year).filter(Boolean))).sort();
    const modOptions = '<option value="all">All modules</option>' + SAT.modules.map((m) => `<option value="${m.id}" ${vaultState.module === m.id ? 'selected' : ''}>${esc(m.num)} &middot; ${esc(m.short)}</option>`).join('');
    const yearOptions = '<option value="all">All years</option>' + years.map((y) => `<option value="${esc(y)}" ${vaultState.year === y ? 'selected' : ''}>${esc(y)}</option>`).join('');

    VIEW.innerHTML = `<div class="reveal">
      <nav class="crumbs" aria-label="Breadcrumb"><a href="#/home">Home</a><span class="sep">/</span><span>PYQ Vault</span></nav>
      <header class="page-head">
        <div class="eyebrow">MAKAUT PE-EC701B &middot; 2022&ndash;2026 + Practice Bank</div>
        <h1>PYQ Vault</h1>
        <p>Every question grouped by module and topic, with hidden model answers and step-by-step worked calculations. Filter by exam session or module, or search by keyword.</p>
      </header>
      <div class="vault-tools">
        <label class="v-search"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input id="vaultSearch" type="search" placeholder="Search questions &amp; answers..." value="${esc(vaultState.q)}" aria-label="Search previous-year questions"></label>
        <select id="vaultModule" aria-label="Filter by module">${modOptions}</select>
        <select id="vaultYear" aria-label="Filter by year">${yearOptions}</select>
        <button class="btn small" type="button" id="vaultRevealAll">Reveal all answers</button>
        <span class="v-count" id="vaultCount"></span>
      </div>
      <div id="vaultList"></div>
    </div>`;

    const search = $('#vaultSearch'), modSel = $('#vaultModule'), yearSel = $('#vaultYear'), list = $('#vaultList'), count = $('#vaultCount'), reveal = $('#vaultRevealAll');
    function filtered() {
      const q = vaultState.q.trim().toLowerCase();
      return allPyqs.filter((p) => {
        if (vaultState.module !== 'all' && p._module.id !== vaultState.module) return false;
        if (vaultState.year !== 'all' && p.year !== vaultState.year) return false;
        if (q && !(p._search.includes(q))) return false;
        return true;
      });
    }
    function drawList() {
      const items = filtered();
      const total = allPyqs.length;
      count.textContent = `${items.length} of ${total} questions`;
      if (!items.length) {
        list.innerHTML = '<div class="pyq-empty"><strong>No question matches those filters.</strong><br>Try &ldquo;all modules&rdquo;, a different year, or a shorter search phrase.</div>';
        reveal.textContent = 'Reveal all answers';
        return;
      }
      const groups = new Map();
      items.forEach((p) => {
        const key = p._module.id + '::' + p._topic.id;
        if (!groups.has(key)) groups.set(key, { module: p._module, topic: p._topic, items: [] });
        groups.get(key).items.push(p);
      });
      let html = '';
      groups.forEach((g) => {
        html += `<section class="vault-group">
          <div class="vault-group-title"><span class="vg-dot" style="background:${g.module.color}"></span>${esc(g.module.num)}.${g.topic._index + 1} &middot; ${esc(g.topic.title)} <small>&mdash; ${g.items.length} question${g.items.length > 1 ? 's' : ''}</small></div>
          ${g.items.map((p, i) => pyqCard(p, i + 1)).join('')}
        </section>`;
      });
      list.innerHTML = html;
      bindPyqToggles(list);
      reveal.textContent = 'Reveal all answers';
    }
    search.addEventListener('input', () => { vaultState.q = search.value; drawList(); });
    modSel.addEventListener('change', () => { vaultState.module = modSel.value; drawList(); });
    yearSel.addEventListener('change', () => { vaultState.year = yearSel.value; drawList(); });
    reveal.addEventListener('click', () => {
      const cards = $$('.pyq-card', list);
      if (!cards.length) return;
      const anyClosed = cards.some((c) => !c.classList.contains('open'));
      cards.forEach((c) => {
        c.classList.toggle('open', anyClosed);
        const b = $('[data-pyq-toggle]', c); if (b) { b.setAttribute('aria-expanded', String(anyClosed)); const l = $('.toggle-label', b); if (l) l.textContent = anyClosed ? 'Hide answer' : 'Show answer'; }
      });
      reveal.textContent = anyClosed ? 'Hide all answers' : 'Reveal all answers';
    });
    drawList();
  }

  /* ---------- Labs view ---------- */
  function renderLabs() {
    const cards = topics.filter((t) => t.sim).map((t) => {
      const meta = (window.Sims && window.Sims[t.sim]) || { title: t.sim, blurb: '', icon: '\ud83d\udef0\ufe0f' };
      return `<a class="lab-card reveal" href="#/topic/${t.id}">
        <span class="lc-ico" aria-hidden="true">${meta.icon || '\ud83d\udef0\ufe0f'}</span>
        <span class="lc-mod">${esc(t._module.num)}.${t._index + 1} &middot; ${esc(t._module.short)}</span>
        <h3>${esc(meta.title)}</h3>
        <p>${esc(meta.blurb)}</p>
        <small>Open simulation &rarr;</small>
      </a>`;
    }).join('');
    VIEW.innerHTML = `<div class="reveal">
      <nav class="crumbs" aria-label="Breadcrumb"><a href="#/home">Home</a><span class="sep">/</span><span>Simulation Lab</span></nav>
      <header class="page-head">
        <div class="eyebrow">Interactive orbital &amp; RF calculators</div>
        <h1>Simulation Lab</h1>
        <p>${topics.filter((t) => t.sim).length} live interactive simulators built for MAKAUT PE-EC701B numericals: orbital Vis-Viva, GEO look angles, dish scaling, eclipse battery sizing, Doppler shift, 3-stage receiver noise cascade, dB link budget, FM deviation, and TDMA frame efficiency.</p>
      </header>
      <div class="lab-grid">${cards}</div>
    </div>`;
    mountSims(VIEW);
  }

  function renderNotFound() {
    VIEW.innerHTML = `<div class="pyq-empty" style="margin-top:40px"><h2 style="margin-bottom:8px">Lost in orbit.</h2><p>Use the sidebar or return to the <a href="#/home">study roadmap</a>.</p></div>`;
  }

  /* ---------- Search ---------- */
  const searchIndex = topics.map((t) => ({
    type: 'topic', title: `${t._module.num}.${t._index + 1} \u00b7 ${t.title}`, sub: strip(t.oneLiner).slice(0, 110) + '\u2026', url: `#/topic/${t.id}`, color: t._module.color,
    text: [t.title, strip(t.oneLiner), (t.sections || []).map((s) => strip(s.html)).join(' '), t.formula ? strip(t.formula.expr + ' ' + (t.formula.note || '')) : ''].join(' ').toLowerCase()
  })).concat(allPyqs.map((p) => ({
    type: 'pyq', title: strip(p.q).slice(0, 120), sub: `${p._module.num}.${p._topic._index + 1} ${p._topic.title} \u00b7 ${p.year || 'Question Bank'}`, url: '#/pyqs', color: p._module.color, text: p._search, pyqId: p._id
  })));
  const searchInput = $('#searchInput'), searchResults = $('#searchResults');
  function closeSearch() { searchResults.hidden = true; searchResults.innerHTML = ''; }
  function runSearch() {
    const q = searchInput.value.trim().toLowerCase();
    if (!q) { closeSearch(); return; }
    const terms = q.split(/\s+/).filter(Boolean);
    const hits = searchIndex.filter((item) => terms.every((term) => item.text.includes(term)));
    if (!hits.length) { searchResults.innerHTML = '<div class="sr-empty">No match. Try &ldquo;Kepler&rdquo;, &ldquo;Friis&rdquo;, &ldquo;TDMA&rdquo;, &ldquo;eclipse&rdquo; or &ldquo;G/T&rdquo;.</div>'; searchResults.hidden = false; return; }
    const top = hits.filter((h) => h.type === 'topic').slice(0, 5);
    const pq = hits.filter((h) => h.type === 'pyq').slice(0, 4);
    let html = '';
    if (top.length) html += '<div class="sr-group">Topics</div>' + top.map((h) => `<a class="sr-item" href="${h.url}"><span class="sr-dot" style="background:${h.color}"></span><span><strong>${esc(h.title)}</strong><small>${esc(h.sub)}</small></span></a>`).join('');
    if (pq.length) html += '<div class="sr-group">Previous-year questions</div>' + pq.map((h) => `<a class="sr-item" href="${h.url}" data-search-pyq="${esc(h.pyqId)}"><span class="sr-dot" style="background:${h.color}"></span><span><strong>${esc(h.title)}${strip(h.title).length >= 120 ? '\u2026' : ''}</strong><small>${esc(h.sub)}</small></span></a>`).join('');
    searchResults.innerHTML = html;
    searchResults.hidden = false;
  }
  searchInput.addEventListener('input', runSearch);
  searchInput.addEventListener('focus', () => { if (searchInput.value.trim()) runSearch(); });
  searchResults.addEventListener('click', (e) => {
    const a = e.target.closest('a'); if (!a) return;
    const pyqId = a.getAttribute('data-search-pyq');
    if (pyqId) {
      e.preventDefault();
      try { sessionStorage.setItem(OPEN_PYQ_KEY, pyqId); } catch (err) { /* ignore */ }
      searchInput.value = ''; closeSearch(); openSidebar(false);
      if (location.hash === '#/pyqs' || location.hash.startsWith('#/pyqs?')) {
        vaultState.module = 'all'; vaultState.year = 'all'; vaultState.q = '';
        renderVault();
        openPendingPyq();
      } else {
        location.hash = '#/pyqs';
      }
      return;
    }
    searchInput.value = ''; closeSearch(); openSidebar(false);
  });
  document.addEventListener('click', (e) => { if (!e.target.closest('.search-box')) closeSearch(); });
  document.addEventListener('keydown', (e) => {
    const tag = (e.target.tagName || '').toLowerCase();
    const typing = tag === 'input' || tag === 'textarea' || tag === 'select' || e.target.isContentEditable;
    if (e.key === '/' && !typing) { e.preventDefault(); searchInput.focus(); }
    if (e.key === 'Escape') { if (document.activeElement === searchInput) { searchInput.blur(); searchInput.value = ''; closeSearch(); } openSidebar(false); closeSearch(); }
  });

  function openPendingPyq() {
    let id = null;
    try { id = sessionStorage.getItem(OPEN_PYQ_KEY); sessionStorage.removeItem(OPEN_PYQ_KEY); } catch (e) { /* ignore */ }
    if (!id) return;
    const card = document.querySelector(`.pyq-card[data-pyq-id="${(window.CSS && CSS.escape) ? CSS.escape(id) : id}"]`);
    if (card) {
      card.classList.add('open');
      const btn = $('[data-pyq-toggle]', card);
      if (btn) { btn.setAttribute('aria-expanded', 'true'); const l = $('.toggle-label', btn); if (l) l.textContent = 'Hide answer'; }
      setTimeout(() => card.scrollIntoView({ behavior: 'smooth', block: 'center' }), 60);
    }
  }

  function trackRoute() {
    if (analyticsFirstRoute) { analyticsFirstRoute = false; return; }
    if (typeof window.va !== 'function') return;
    const { page, id } = parseRoute();
    const base = (page || 'home').split('?')[0];
    const known = ['home', 'module', 'topic', 'pyqs', 'labs'];
    let route = '/404';
    if (known.indexOf(base) !== -1) {
      route = base === 'home' ? '/' : '/' + base + (id ? '/' + decodeURIComponent(id) : '');
    }
    window.va('pageview', { route: route, path: route });
  }

  /* ---------- Router ---------- */
  function parseRoute() {
    const raw = location.hash.replace(/^#\/?/, '');
    const [page, ...rest] = raw.split('/');
    return { page: page || 'home', id: rest.join('/') };
  }
  function route() {
    cleanupSims();
    closeSearch();
    openSidebar(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
    const { page, id } = parseRoute();
    const [, query] = page.split('?');
    const params = new URLSearchParams(query || '');
    if (page === 'home' || page === '') renderHome();
    else if (page.startsWith('module')) renderModule(moduleById[id]);
    else if (page.startsWith('topic')) renderTopic(decodeURIComponent(id));
    else if (page.startsWith('pyqs')) { vaultState.q = ''; vaultState.year = 'all'; vaultState.module = 'all'; renderVault(params.get('module')); openPendingPyq(); }
    else if (page.startsWith('labs')) renderLabs();
    else renderNotFound();
    renderSidebar();
    VIEW.focus({ preventScroll: true });
    trackRoute();
  }

  window.addEventListener('hashchange', route);
  renderSidebar();
  if (!location.hash) location.hash = '#/home'; else route();
  window.addEventListener('storage', (e) => {
    if (e.key === STORE_KEY) {
      try { const raw = JSON.parse(e.newValue || '{}'); done = new Set(raw.done || []); openMods = new Set(raw.open || []); renderSidebar(); } catch (err) { /* ignore */ }
    }
  });
})();
