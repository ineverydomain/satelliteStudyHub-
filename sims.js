/* =========================================================
   Satellite Study Hub — interactive simulations & calculators
   Plain JS, zero external libraries. Mounts into [data-sim].
   ========================================================= */
(function () {
  'use strict';
  const S = window.Sims = {};
  const cleanups = [];
  S.cleanupAll = function () { while (cleanups.length) { try { cleanups.pop()(); } catch (e) { /* ignore */ } } };

  const MU = 398600.5;   // km^3 / s^2
  const RE = 6378.14;    // km
  const C_KMS = 299792.458;
  const K_BOLTZ = 1.38e-23;

  const fmt = (n, d = 2) => (Number.isFinite(n) ? n.toLocaleString('en-US', { maximumFractionDigits: d, minimumFractionDigits: d }) : '\u2014');
  const clamp = (v, a, b) => Math.min(b, Math.max(a, Number.isFinite(v) ? v : a));
  const hms = (sec) => {
    if (!Number.isFinite(sec) || sec < 0) return '\u2014';
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = Math.round(sec % 60);
    return `${h}h ${m}m ${s}s`;
  };

  function define(id, meta, mountFn) { S[id] = Object.assign({}, meta, { mount: mountFn }); }
  function shell(id, body) {
    const m = S[id];
    return `<section class="sim-card" aria-label="${m.title}">
      <div class="sim-head">
        <span class="sim-ico" aria-hidden="true">${m.icon}</span>
        <div class="sim-titles"><span class="sim-kicker">Interactive calculator</span><h3>${m.title}</h3></div>
        <span class="pill teal">Live</span>
      </div>
      <div class="sim-body">${body}</div>
    </section>`;
  }
  const field = (label, control, forId, out) => `<div class="sim-field"><label for="${forId}"><span class="sf-label">${label}</span>${out != null ? `<output id="${forId}Out">${out}</output>` : ''}</label>${control}</div>`;
  const stat = (label, value, sub = '', cls = '', span = false) => `<div class="stat-box ${cls} ${span ? 'span-2' : ''}"><span class="sb-label">${label}</span><span class="sb-value">${value}</span>${sub ? `<span class="sb-sub">${sub}</span>` : ''}</div>`;

  /* 1. Orbit Altitude, Coverage & Propagation Delay (m1-3) */
  define('sim-delay', {
    title: 'Orbit Altitude, Earth Coverage & Propagation Delay Explorer',
    icon: '\ud83c\udf0d',
    blurb: 'Compare LEO, MEO and GEO altitude, circular speed, orbital period, % Earth coverage and round-trip delay.'
  }, function (host) {
    host.innerHTML = shell('sim-delay', `
      <div class="sim-grid">
        <div class="sim-panel">
          <h4>Orbit inputs</h4>
          ${field('Altitude h above Earth (km)', '<input id="dlH" type="range" min="300" max="40000" step="10" value="35786">', 'dlH', '35,786 km')}
          ${field('Minimum dish elevation El<sub>min</sub> (&deg;)', '<input id="dlEl" type="range" min="0" max="25" step="1" value="0">', 'dlEl', '0&deg;')}
          <div class="sim-btns">
            <button type="button" class="sim-btn" data-dl="550">LEO (550 km)</button>
            <button type="button" class="sim-btn" data-dl="20200">MEO / GPS (20,200 km)</button>
            <button type="button" class="sim-btn on" data-dl="35786">GEO (35,786 km)</button>
          </div>
          <svg id="dlSvg" class="sim-svg" viewBox="0 0 360 150" aria-label="Earth coverage cone"></svg>
        </div>
        <div class="sim-panel">
          <h4>Calculated orbital &amp; link parameters</h4>
          <div class="sim-out" id="dlOut"></div>
        </div>
      </div>
    `);
    const hIn = host.querySelector('#dlH'), elIn = host.querySelector('#dlEl');
    const hOut = host.querySelector('#dlHOut'), elOut = host.querySelector('#dlElOut');
    const out = host.querySelector('#dlOut'), svgEl = host.querySelector('#dlSvg');
    const btns = Array.from(host.querySelectorAll('[data-dl]'));

    function update() {
      const h = clamp(Number(hIn.value), 300, 40000);
      const elDeg = clamp(Number(elIn.value), 0, 25);
      hOut.textContent = Math.round(h).toLocaleString('en-US') + ' km';
      elOut.textContent = elDeg + '\u00b0';
      btns.forEach((b) => b.classList.toggle('on', Number(b.dataset.dl) === Math.round(h)));

      const r = RE + h;
      const v = Math.sqrt(MU / r);
      const T = 2 * Math.PI * Math.sqrt((r * r * r) / MU);
      const elRad = elDeg * Math.PI / 180;
      const ratio = clamp((RE * Math.cos(elRad)) / r, -1, 1);
      const thetaRad = Math.max(0, Math.acos(ratio) - elRad);
      const thetaDeg = thetaRad * 180 / Math.PI;
      const areaPct = 0.5 * (1 - Math.cos(thetaRad)) * 100;
      const oneHopMs = (2 * h / 300000) * 1000;
      const replyMs = 2 * oneHopMs;

      out.innerHTML = [
        stat('Orbital radius r = R_E + h', `${fmt(r, 1)} km`, `R_E = ${RE} km`),
        stat('Circular speed v', `${fmt(v, 3)} km/s`, 'v = sqrt(mu / r)'),
        stat('Orbital period T', hms(T), `${fmt(T, 0)} s`),
        stat('Earth coverage half-angle', `${fmt(thetaDeg, 1)}\u00b0`, `Span 2\u03b8 = ${fmt(2 * thetaDeg, 1)}\u00b0`),
        stat('Earth surface covered', `${fmt(areaPct, 1)}%`, '0.5 * (1 - cos \u03b8)', 'accent'),
        stat('Hop / 2-way reply delay', `${fmt(oneHopMs, 1)} / ${fmt(replyMs, 0)} ms`, '2h/c one-way hop · 4h/c reply', 'info')
      ].join('');

      const rScaled = 34 + (h / 40000) * 235;
      const satX = 68 + rScaled;
      const hy = 32 * Math.sin(thetaRad);
      const hx = 68 + 32 * Math.cos(thetaRad);
      svgEl.innerHTML = `
        <circle cx="68" cy="75" r="32" fill="#0f2942" stroke="#38bdf8" stroke-width="1.5"/>
        <polygon points="${satX},75 ${hx},${75 - hy} ${hx},${75 + hy}" fill="rgba(56,189,248,.18)" stroke="#0284c7" stroke-width="1.4"/>
        <line x1="68" y1="75" x2="${satX}" y2="75" stroke="#94a3b8" stroke-dasharray="3 3"/>
        <circle cx="${satX}" cy="75" r="5.5" fill="#f59e0b"/>
        <text x="${Math.min(340, satX)}" y="56" text-anchor="end" class="dg-mono" style="font-size:10px">h = ${Math.round(h)} km (${fmt(areaPct, 1)}% Earth)</text>
      `;
    }
    btns.forEach((b) => b.addEventListener('click', () => { hIn.value = b.dataset.dl; update(); }));
    hIn.addEventListener('input', update);
    elIn.addEventListener('input', update);
    update();
  });

  /* 2. Elliptical Orbit, Kepler & Vis-Viva Simulator (m2-1) */
  define('sim-orbit', {
    title: 'Elliptical Orbit, Kepler & Vis-Viva Calculator',
    icon: '\ud83e\ude90',
    blurb: 'Enter perigee and apogee heights to solve semi-major axis, eccentricity, period, mean motion and Vis-Viva speeds.'
  }, function (host) {
    host.innerHTML = shell('sim-orbit', `
      <div class="sim-grid">
        <div class="sim-panel">
          <h4>Apogee &amp; perigee heights</h4>
          <div class="sim-row">
            ${field('Perigee height h<sub>p</sub> (km)', '<input id="obHp" type="number" min="150" max="50000" step="50" value="1000">', 'obHp')}
            ${field('Apogee height h<sub>a</sub> (km)', '<input id="obHa" type="number" min="150" max="50000" step="50" value="4000">', 'obHa')}
          </div>
          ${field('Earth radius R<sub>E</sub> convention', '<select id="obRe"><option value="6378.14" selected>6,378.14 km (MAKAUT standard)</option><option value="6378">6,378 km (rounded)</option><option value="6400">6,400 km (simplified textbook)</option></select>', 'obRe')}
          <div class="sim-btns">
            <button type="button" class="sim-btn on" data-ob="1000,4000,6378.14">2022-23 Q7(b) (1000 / 4000 km)</button>
            <button type="button" class="sim-btn" data-ob="600,2600,6400">Practice (600 / 2600, R=6400)</button>
            <button type="button" class="sim-btn" data-ob="35786,35786,6378.14">Circular GEO</button>
          </div>
          <svg id="obSvg" class="sim-svg" viewBox="0 0 360 170" aria-label="Elliptical orbit plot"></svg>
        </div>
        <div class="sim-panel">
          <h4>Kepler &amp; Vis-Viva solution (&mu; = 398,600.5 km&sup3;/s&sup2;)</h4>
          <div class="sim-out" id="obOut"></div>
        </div>
      </div>
    `);
    const hpEl = host.querySelector('#obHp'), haEl = host.querySelector('#obHa'), reEl = host.querySelector('#obRe');
    const out = host.querySelector('#obOut'), svgEl = host.querySelector('#obSvg');

    function update() {
      const raw1 = clamp(Number(hpEl.value), 100, 100000);
      const raw2 = clamp(Number(haEl.value), 100, 100000);
      const hp = Math.min(raw1, raw2), ha = Math.max(raw1, raw2);
      const Re = Number(reEl.value) || RE;
      const rp = Re + hp, ra = Re + ha;
      const a = (ra + rp) / 2;
      const e = (ra - rp) / (ra + rp);
      const T = 2 * Math.PI * Math.sqrt((a * a * a) / MU);
      const n = Math.sqrt(MU / (a * a * a));
      const vp = Math.sqrt(MU * (2 / rp - 1 / a));
      const va = Math.sqrt(MU * (2 / ra - 1 / a));

      out.innerHTML = [
        stat('Radii r_p and r_a', `${fmt(rp, 2)} / ${fmt(ra, 2)} km`, 'r = R_E + h'),
        stat('Semi-major axis a', `${fmt(a, 2)} km`, '(r_a + r_p) / 2'),
        stat('Eccentricity e', fmt(e, 4), e < 0.001 ? 'Circular (e ~ 0)' : 'Elliptical (0 < e < 1)', 'accent'),
        stat('Orbital period T', `${fmt(T, 2)} s`, hms(T), 'good'),
        stat('Speeds v_p / v_a', `${fmt(vp, 3)} / ${fmt(va, 3)} km/s`, 'Fastest at perigee, slowest at apogee'),
        stat('Mean angular speed n', `${(n * 1e4).toFixed(3)} \u00d7 10\u207b\u2074 rad/s`, 'n = 2\u03c0 / T = sqrt(\u03bc / a\u00b3)')
      ].join('');

      const rx = 128;
      const ry = Math.max(36, rx * Math.sqrt(Math.max(0, 1 - e * e)));
      const cOff = rx * e;
      const earthR = clamp((Re / a) * rx * 0.85, 8, 34);
      svgEl.innerHTML = `
        <ellipse cx="175" cy="85" rx="${rx}" ry="${fmt(ry, 1)}" fill="rgba(2,132,199,.06)" stroke="#0284c7" stroke-width="2"/>
        <line x1="${175 - rx}" y1="85" x2="${175 + rx}" y2="85" stroke="#94a3b8" stroke-dasharray="3 3"/>
        <circle cx="${fmt(175 + cOff, 1)}" cy="85" r="${fmt(earthR, 1)}" fill="#0f2942" stroke="#38bdf8" stroke-width="1.4"/>
        <circle cx="${175 + rx}" cy="85" r="4.5" fill="#0f766e"/>
        <circle cx="${175 - rx}" cy="85" r="4.5" fill="#d97706"/>
        <text x="${175 + rx + 6}" y="82" class="dg-mono" style="font-size:9.5px">P</text>
        <text x="${175 - rx - 12}" y="82" class="dg-mono" style="font-size:9.5px">A</text>
      `;
    }
    host.querySelectorAll('[data-ob]').forEach((b) => b.addEventListener('click', () => {
      const [p, a, r] = b.dataset.ob.split(',');
      hpEl.value = p; haEl.value = a; reEl.value = r;
      host.querySelectorAll('[data-ob]').forEach((x) => x.classList.toggle('on', x === b));
      update();
    }));
    [hpEl, haEl, reEl].forEach((el) => el.addEventListener('input', update));
    reEl.addEventListener('change', update);
    update();
  });

  /* 3. GEO Look Angles & Slant Range Calculator (m2-4) */
  define('sim-look', {
    title: 'GEO Look Angles (Azimuth & Elevation) & Slant Range Calculator',
    icon: '\ud83e\udded',
    blurb: 'Find dish elevation above horizon, clockwise azimuth from true north, and slant range to any GEO satellite.'
  }, function (host) {
    host.innerHTML = shell('sim-look', `
      <div class="sim-grid">
        <div class="sim-panel">
          <h4>Station &amp; GEO sub-satellite coordinates</h4>
          <div class="sim-row">
            ${field('Station Latitude L<sub>e</sub> (&deg;N +, &deg;S &minus;)', '<input id="lkLat" type="number" min="-85" max="85" step="0.5" value="22.57">', 'lkLat')}
            ${field('Station Longitude l<sub>e</sub> (&deg;E +, &deg;W &minus;)', '<input id="lkLon" type="number" min="-180" max="180" step="0.5" value="88.36">', 'lkLon')}
          </div>
          ${field('GEO Satellite Longitude l<sub>s</sub> (&deg;E +, &deg;W &minus;)', '<input id="lkSat" type="number" min="-180" max="180" step="0.5" value="83.0">', 'lkSat')}
          <div class="sim-btns">
            <button type="button" class="sim-btn on" data-lk="22.57,88.36,83">Kolkata &rarr; GSAT 83&deg;E</button>
            <button type="button" class="sim-btn" data-lk="0,60,90">Equator Due East (+30&deg;)</button>
            <button type="button" class="sim-btn" data-lk="83,0,0">Polar Cap (83&deg;N &rarr; Below Horizon)</button>
          </div>
        </div>
        <div class="sim-panel">
          <h4>Dish pointing angles</h4>
          <div class="sim-out" id="lkOut"></div>
          <div id="lkStatus"></div>
        </div>
      </div>
    `);
    const latEl = host.querySelector('#lkLat'), lonEl = host.querySelector('#lkLon'), satEl = host.querySelector('#lkSat');
    const out = host.querySelector('#lkOut'), st = host.querySelector('#lkStatus');

    function update() {
      const Le = clamp(Number(latEl.value), -89, 89) * Math.PI / 180;
      const dLon = (clamp(Number(satEl.value), -180, 180) - clamp(Number(lonEl.value), -180, 180)) * Math.PI / 180;
      const rGeo = 42164.2;
      const cosG = clamp(Math.cos(Le) * Math.cos(dLon), -1, 1);
      const gamma = Math.acos(cosG);
      const sinG = Math.sin(gamma);
      const d = Math.sqrt(RE * RE + rGeo * rGeo - 2 * RE * rGeo * cosG);
      const elDeg = sinG < 1e-7 ? 90 : Math.atan((cosG - RE / rGeo) / sinG) * 180 / Math.PI;

      let azDeg = 180;
      if (Math.abs(Le) < 1e-6 && Math.abs(Math.sin(dLon)) < 1e-6) azDeg = 0;
      else if (Math.abs(Le) < 1e-6) azDeg = Math.sin(dLon) > 0 ? 90 : 270;
      else {
        const alpha = Math.atan(Math.abs(Math.tan(dLon)) / Math.abs(Math.sin(Le))) * 180 / Math.PI;
        const satEast = Math.sin(dLon) >= 0;
        if (Le > 0) azDeg = satEast ? 180 - alpha : 180 + alpha;
        else azDeg = satEast ? alpha : 360 - alpha;
      }

      const delayMs = (d / C_KMS) * 1000;
      const visible = elDeg >= 0;
      out.innerHTML = [
        stat('Elevation angle El', `${fmt(elDeg, 2)}\u00b0`, 'Above local horizon', visible ? 'good' : 'warn'),
        stat('Azimuth angle Az', `${fmt(azDeg, 2)}\u00b0`, 'Clockwise from True North', 'accent'),
        stat('Slant range d', `${fmt(d, 1)} km`, `Central angle \u03b3 = ${fmt(gamma * 180 / Math.PI, 2)}\u00b0`),
        stat('1-way uplink delay', `${fmt(delayMs, 2)} ms`, `2-station hop \u2248 ${fmt(2 * delayMs, 1)} ms`)
      ].join('');
      st.innerHTML = visible
        ? `<p class="sim-ok">Satellite is visible above the local horizon (${elDeg < 5 ? 'very low elevation: high rain/ground noise' : 'healthy pointing margin'}).</p>`
        : `<p class="sim-error">Below the horizon (El &lt; 0&deg;): Earth blocks the line of sight from this high latitude/longitude offset.</p>`;
    }
    host.querySelectorAll('[data-lk]').forEach((b) => b.addEventListener('click', () => {
      const [la, lo, sa] = b.dataset.lk.split(',');
      latEl.value = la; lonEl.value = lo; satEl.value = sa;
      host.querySelectorAll('[data-lk]').forEach((x) => x.classList.toggle('on', x === b));
      update();
    }));
    [latEl, lonEl, satEl].forEach((el) => el.addEventListener('input', update));
    update();
  });

  /* 4. Parabolic Dish Gain, Beamwidth & Frequency Scaling (m3-5) */
  define('sim-dish', {
    title: 'Parabolic Reflector Gain, Beamwidth & Band-Scaling Calculator',
    icon: '\ud83d\udce1',
    blurb: 'Calculate dish gain G (dBi), effective aperture, 3-dB beamwidth, and diameter D2 needed for equal gain at f2.'
  }, function (host) {
    host.innerHTML = shell('sim-dish', `
      <div class="sim-grid">
        <div class="sim-panel">
          <h4>Reflector parameters</h4>
          <div class="sim-row">
            ${field('Dish diameter D<sub>1</sub> (m)', '<input id="dsD" type="number" min="0.3" max="50" step="0.1" value="30">', 'dsD')}
            ${field('Frequency f<sub>1</sub> (GHz)', '<input id="dsF1" type="number" min="0.5" max="60" step="0.2" value="6">', 'dsF1')}
          </div>
          <div class="sim-row">
            ${field('Aperture efficiency &eta; (%)', '<input id="dsEta" type="number" min="30" max="90" step="1" value="60">', 'dsEta')}
            ${field('Target band f<sub>2</sub> (GHz)', '<input id="dsF2" type="number" min="0.5" max="60" step="0.2" value="30">', 'dsF2')}
          </div>
          <div class="sim-btns">
            <button type="button" class="sim-btn on" data-ds="30,6,60,30">2022-23 Q1(xii) (30 m @ 6 GHz &rarr; 30 GHz)</button>
            <button type="button" class="sim-btn" data-ds="0.65,12,65,4">DTH Ku Dish (0.65 m @ 12 GHz)</button>
          </div>
        </div>
        <div class="sim-panel">
          <h4>Antenna results</h4>
          <div class="sim-out" id="dsOut"></div>
        </div>
      </div>
    `);
    const dEl = host.querySelector('#dsD'), f1El = host.querySelector('#dsF1'), etaEl = host.querySelector('#dsEta'), f2El = host.querySelector('#dsF2');
    const out = host.querySelector('#dsOut');
    function update() {
      const D1 = clamp(Number(dEl.value), 0.1, 100);
      const f1 = clamp(Number(f1El.value), 0.1, 100);
      const eta = clamp(Number(etaEl.value), 10, 100) / 100;
      const f2 = clamp(Number(f2El.value), 0.1, 100);
      const lam = 0.3 / f1; // metres (c = 3e8)
      const Ae = eta * Math.PI * D1 * D1 / 4;
      const G = eta * Math.pow((Math.PI * D1) / lam, 2);
      const GdBi = 10 * Math.log10(G);
      const bw = (70 * lam) / D1;
      const D2 = D1 * (f1 / f2);
      out.innerHTML = [
        stat('Antenna gain G', `${fmt(GdBi, 2)} dBi`, `Linear ratio = ${Math.round(G).toLocaleString('en-US')}`, 'accent'),
        stat('3-dB Beamwidth', `${fmt(bw, 3)}\u00b0`, `\u03b8 \u2248 70\u03bb / D (\u03bb = ${fmt(lam * 100, 2)} cm)`),
        stat('Effective aperture A_e', `${fmt(Ae, 2)} m\u00b2`, `Physical area = ${fmt(Math.PI * D1 * D1 / 4, 2)} m\u00b2`),
        stat('Scaled diameter D_2 (same gain)', `${fmt(D2, 2)} m`, `D_2 = D_1 \u00d7 (f_1 / f_2) at ${f2} GHz`, 'good')
      ].join('');
    }
    host.querySelectorAll('[data-ds]').forEach((b) => b.addEventListener('click', () => {
      const [d, f1, e, f2] = b.dataset.ds.split(',');
      dEl.value = d; f1El.value = f1; etaEl.value = e; f2El.value = f2;
      host.querySelectorAll('[data-ds]').forEach((x) => x.classList.toggle('on', x === b));
      update();
    }));
    [dEl, f1El, etaEl, f2El].forEach((el) => el.addEventListener('input', update));
    update();
  });

  /* 5. Solar Eclipse Duration & Battery Sizing (m4-1) */
  define('sim-eclipse', {
    title: 'Satellite Solar Eclipse Duration & Battery Capacity Calculator',
    icon: '\ud83c\udf11',
    blurb: 'Compute cylindrical shadow half-angle, maximum equinox eclipse minutes, and required battery energy rating.'
  }, function (host) {
    host.innerHTML = shell('sim-eclipse', `
      <div class="sim-grid">
        <div class="sim-panel">
          <h4>Orbit &amp; power bus inputs</h4>
          ${field('Orbit altitude h (km)', '<input id="ecH" type="number" min="400" max="45000" step="100" value="35786">', 'ecH')}
          <div class="sim-row">
            ${field('Eclipse bus load P (W)', '<input id="ecP" type="number" min="50" max="20000" step="50" value="600">', 'ecP')}
            ${field('Discharge efficiency &eta;<sub>d</sub> (%)', '<input id="ecEta" type="number" min="50" max="100" step="1" value="90">', 'ecEta')}
          </div>
          ${field('Allowable Depth of Discharge DOD (%)', '<input id="ecDod" type="range" min="30" max="95" step="5" value="80">', 'ecDod', '80%')}
          <div class="sim-btns">
            <button type="button" class="sim-btn on" data-ec="35786,600,90,80">GEO Equinox (2024-25 Q9b + 600 W)</button>
            <button type="button" class="sim-btn" data-ec="1000,400,88,60">LEO 1,000 km (NiH2 60% DOD)</button>
          </div>
        </div>
        <div class="sim-panel">
          <h4>Eclipse &amp; battery design output</h4>
          <div class="sim-out" id="ecOut"></div>
        </div>
      </div>
    `);
    const hEl = host.querySelector('#ecH'), pEl = host.querySelector('#ecP'), etaEl = host.querySelector('#ecEta'), dodEl = host.querySelector('#ecDod');
    const dodOut = host.querySelector('#ecDodOut'), out = host.querySelector('#ecOut');
    function update() {
      const h = clamp(Number(hEl.value), 200, 60000);
      const P = clamp(Number(pEl.value), 10, 50000);
      const eta = clamp(Number(etaEl.value), 20, 100) / 100;
      const dod = clamp(Number(dodEl.value), 10, 100) / 100;
      dodOut.textContent = Math.round(dod * 100) + '%';

      const r = RE + h;
      const Tmin = (2 * Math.PI * Math.sqrt((r * r * r) / MU)) / 60;
      const alphaDeg = Math.asin(clamp(6378 / r, 0, 1)) * 180 / Math.PI;
      const tEcMin = Tmin * (2 * alphaDeg / 360);
      const eLoadWh = P * (tEcMin / 60);
      const eRatedWh = eLoadWh / (eta * dod);

      out.innerHTML = [
        stat('Shadow half-angle \u03b1', `${fmt(alphaDeg, 2)}\u00b0`, `Total shadow arc 2\u03b1 = ${fmt(2 * alphaDeg, 2)}\u00b0`),
        stat('Max eclipse duration', `${fmt(tEcMin, 1)} min`, `Out of ${fmt(Tmin, 1)} min orbit period`, 'accent'),
        stat('Load energy in shadow', `${fmt(eLoadWh, 1)} Wh`, `E_load = P \u00d7 (t_eclipse / 60)`),
        stat('Min rated battery energy', `${fmt(eRatedWh, 1)} Wh`, `${fmt(eRatedWh / 28, 1)} Ah on a 28 V DC bus`, 'good')
      ].join('');
    }
    host.querySelectorAll('[data-ec]').forEach((b) => b.addEventListener('click', () => {
      const [h, p, e, d] = b.dataset.ec.split(',');
      hEl.value = h; pEl.value = p; etaEl.value = e; dodEl.value = d;
      host.querySelectorAll('[data-ec]').forEach((x) => x.classList.toggle('on', x === b));
      update();
    }));
    [hEl, pEl, etaEl, dodEl].forEach((el) => el.addEventListener('input', update));
    update();
  });

  /* 6. Doppler Frequency Shift Calculator (m4-3) */
  define('sim-doppler', {
    title: 'Satellite Carrier Doppler Shift Calculator',
    icon: '\ud83d\udcfb',
    blurb: 'Calculate radial velocity, carrier frequency offset df = -f*v_r/c, and received carrier frequency.'
  }, function (host) {
    host.innerHTML = shell('sim-doppler', `
      <div class="sim-grid">
        <div class="sim-panel">
          <h4>Carrier &amp; relative motion</h4>
          <div class="sim-row">
            ${field('Carrier f<sub>t</sub> (GHz)', '<input id="dpF" type="number" min="0.1" max="40" step="0.1" value="2">', 'dpF')}
            ${field('Satellite speed v (km/s)', '<input id="dpV" type="number" min="0" max="12" step="0.1" value="3">', 'dpV')}
          </div>
          ${field('Path angle &theta; to line of sight (&deg;)', '<input id="dpAng" type="range" min="0" max="90" step="1" value="0">', 'dpAng', '0&deg;')}
          ${field('Relative motion direction', '<select id="dpDir"><option value="1" selected>Receding (range increasing, v_r &gt; 0)</option><option value="-1">Approaching (range decreasing, v_r &lt; 0)</option></select>', 'dpDir')}
          <div class="sim-btns">
            <button type="button" class="sim-btn on" data-dp="2,3,0,1">Note Check (2 GHz, 3 km/s receding)</button>
            <button type="button" class="sim-btn" data-dp="10,7,0,-1">LEO X-band (10 GHz, 7 km/s approaching)</button>
            <button type="button" class="sim-btn" data-dp="10,7.5,90,1">Overhead Zenith (&theta; = 90&deg;)</button>
          </div>
        </div>
        <div class="sim-panel">
          <h4>Doppler result (c = 300,000 km/s)</h4>
          <div class="sim-out" id="dpOut"></div>
        </div>
      </div>
    `);
    const fEl = host.querySelector('#dpF'), vEl = host.querySelector('#dpV'), angEl = host.querySelector('#dpAng'), dirEl = host.querySelector('#dpDir');
    const angOut = host.querySelector('#dpAngOut'), out = host.querySelector('#dpOut');
    function update() {
      const fGHz = clamp(Number(fEl.value), 0.01, 100);
      const v = clamp(Number(vEl.value), 0, 30);
      const ang = clamp(Number(angEl.value), 0, 90);
      const dir = Number(dirEl.value);
      angOut.textContent = ang + '\u00b0';
      const vr = dir * v * Math.cos(ang * Math.PI / 180);
      const dfHz = -(fGHz * 1e9 * vr) / 300000;
      const frMHz = fGHz * 1000 + dfHz / 1e6;

      out.innerHTML = [
        stat('Radial range rate v_r', `${vr >= 0 ? '+' : ''}${fmt(vr, 3)} km/s`, vr > 0 ? 'Receding (distance rising)' : vr < 0 ? 'Approaching' : 'Perpendicular (zero radial)'),
        stat('Doppler shift \u0394f', `${dfHz >= 0 ? '+' : ''}${fmt(dfHz / 1000, 2)} kHz`, `${Math.round(dfHz).toLocaleString('en-US')} Hz`, dfHz < 0 ? 'warn' : 'good'),
        stat('Received frequency f_r', `${fmt(frMHz, 4)} MHz`, `Transmitted = ${fmt(fGHz * 1000, 3)} MHz`, 'accent', true)
      ].join('');
    }
    host.querySelectorAll('[data-dp]').forEach((b) => b.addEventListener('click', () => {
      const [f, v, a, d] = b.dataset.dp.split(',');
      fEl.value = f; vEl.value = v; angEl.value = a; dirEl.value = d;
      host.querySelectorAll('[data-dp]').forEach((x) => x.classList.toggle('on', x === b));
      update();
    }));
    [fEl, vEl, angEl, dirEl].forEach((el) => el.addEventListener('input', update));
    dirEl.addEventListener('change', update);
    update();
  });

  /* 7. 3-Stage Cascaded Receiver System Noise Temperature (m5-2) */
  define('sim-noise', {
    title: '3-Stage Receiver Cascade System Noise Temperature Calculator',
    icon: '\ud83c\udf21\ufe0f',
    blurb: 'Solve T_s = T_in + T_1 + T_2/G_1 + T_3/(G_1*G_2), Noise Figure, and k*T_s*B noise power (supports lossy mixers!).'
  }, function (host) {
    host.innerHTML = shell('sim-noise', `
      <div class="sim-grid">
        <div class="sim-panel">
          <h4>Antenna &amp; 3-stage receiver cascade</h4>
          <div class="sim-row">
            ${field('Antenna T<sub>in</sub> (K)', '<input id="nsTin" type="number" min="0" max="5000" step="5" value="25">', 'nsTin')}
            ${field('Bandwidth B (MHz)', '<input id="nsB" type="number" min="0.1" max="500" step="1" value="36">', 'nsB')}
          </div>
          <div class="sim-row">
            ${field('Stage 1 LNA G<sub>1</sub> (dB)', '<input id="nsG1" type="number" min="-10" max="50" step="1" value="23">', 'nsG1')}
            ${field('Stage 1 LNA T<sub>1</sub> (K)', '<input id="nsT1" type="number" min="0" max="3000" step="5" value="50">', 'nsT1')}
          </div>
          <div class="sim-row">
            ${field('Stage 2 Mixer G<sub>2</sub> (dB)', '<input id="nsG2" type="number" min="-20" max="30" step="1" value="0">', 'nsG2')}
            ${field('Stage 2 Mixer T<sub>2</sub> (K)', '<input id="nsT2" type="number" min="0" max="5000" step="10" value="500">', 'nsT2')}
          </div>
          <div class="sim-row">
            ${field('Stage 3 IF G<sub>3</sub> (dB)', '<input id="nsG3" type="number" min="0" max="60" step="1" value="30">', 'nsG3')}
            ${field('Stage 3 IF T<sub>3</sub> (K)', '<input id="nsT3" type="number" min="0" max="5000" step="10" value="1000">', 'nsT3')}
          </div>
          <div class="sim-btns">
            <button type="button" class="sim-btn on" data-ns="25,36,23,50,0,500,30,1000">2022-23 Q8b (0 dB Mixer &rarr; 82.52 K)</button>
            <button type="button" class="sim-btn" data-ns="25,36,23,50,-10,500,30,1000">2022-23 Q8b (-10 dB Loss &rarr; 127.62 K)</button>
            <button type="button" class="sim-btn" data-ns="0,1,30,20,10,360,15,1000">12 GHz Rx (T_e = 20.46 K)</button>
          </div>
        </div>
        <div class="sim-panel">
          <h4>Input-referred noise breakdown</h4>
          <div class="sim-out" id="nsOut"></div>
          <div class="sim-kv" id="nsKv"></div>
        </div>
      </div>
    `);
    const ids = ['nsTin', 'nsB', 'nsG1', 'nsT1', 'nsG2', 'nsT2', 'nsG3', 'nsT3'];
    const els = Object.fromEntries(ids.map((id) => [id, host.querySelector('#' + id)]));
    const out = host.querySelector('#nsOut'), kv = host.querySelector('#nsKv');

    function update() {
      const Tin = Math.max(0, Number(els.nsTin.value) || 0);
      const BMHz = clamp(Number(els.nsB.value) || 1, 0.001, 10000);
      const g1dB = clamp(Number(els.nsG1.value) || 0, -30, 70);
      const T1 = Math.max(0, Number(els.nsT1.value) || 0);
      const g2dB = clamp(Number(els.nsG2.value) || 0, -30, 70);
      const T2 = Math.max(0, Number(els.nsT2.value) || 0);
      const g3dB = clamp(Number(els.nsG3.value) || 0, -30, 70);
      const T3 = Math.max(0, Number(els.nsT3.value) || 0);

      const G1 = Math.pow(10, g1dB / 10);
      const G2 = Math.pow(10, g2dB / 10);
      const c2 = T2 / G1;
      const c3 = T3 / (G1 * G2);
      const Te = T1 + c2 + c3;
      const Ts = Tin + Te;
      const F = 1 + Te / 290;
      const NF = 10 * Math.log10(F);
      const Nw = K_BOLTZ * Ts * (BMHz * 1e6);
      const NdBW = Ts > 0 ? 10 * Math.log10(Nw) : -999;

      out.innerHTML = [
        stat('System noise temp T_s', `${fmt(Ts, 2)} K`, `T_in (${fmt(Tin, 1)} K) + T_e (${fmt(Te, 2)} K)`, 'accent'),
        stat('Receiver temp T_e & NF', `${fmt(Te, 2)} K`, `F = ${fmt(F, 3)} \u00b7 NF = ${fmt(NF, 2)} dB (at 290 K)`),
        stat('Noise power N = k*T_s*B', `${fmt(NdBW, 2)} dBW`, `${Nw.toExponential(3)} W in ${BMHz} MHz`, 'good', true)
      ].join('');

      kv.innerHTML = `
        <div class="kv-row"><span>Linear gains G<sub>1</sub>, G<sub>2</sub> (G<sub>3</sub>=${g3dB} dB cancels)</span><span>${fmt(G1, 3)}, ${fmt(G2, 3)}</span></div>
        <div class="kv-row"><span>Stage 1 LNA direct contribution T<sub>1</sub></span><span>${fmt(T1, 2)} K</span></div>
        <div class="kv-row"><span>Stage 2 Mixer referred T<sub>2</sub> / G<sub>1</sub></span><span>${fmt(c2, 2)} K</span></div>
        <div class="kv-row"><span>Stage 3 IF referred T<sub>3</sub> / (G<sub>1</sub> G<sub>2</sub>)</span><span>${fmt(c3, 2)} K</span></div>
      `;
    }
    host.querySelectorAll('[data-ns]').forEach((b) => b.addEventListener('click', () => {
      const vals = b.dataset.ns.split(',');
      ids.forEach((id, i) => { els[id].value = vals[i]; });
      host.querySelectorAll('[data-ns]').forEach((x) => x.classList.toggle('on', x === b));
      update();
    }));
    ids.forEach((id) => els[id].addEventListener('input', update));
    update();
  });

  /* 8. Satellite Link Budget, Rain Fade & Composite C/N (m5-3) */
  define('sim-link', {
    title: 'Satellite Link Budget, Rain Fade & Composite C/N Simulator',
    icon: '\ud83d\udcca',
    blurb: 'Draft a complete dB link budget (EIRP, G/T, C/N0, C/N, rain attenuation & composite uplink+downlink C/N).'
  }, function (host) {
    host.innerHTML = shell('sim-link', `
      <div class="sim-grid">
        <div class="sim-panel">
          <h4>Link budget parameters</h4>
          <div class="sim-row">
            ${field('Tx power P<sub>t</sub> (dBW)', '<input id="lbPt" type="number" min="-10" max="50" step="1" value="20">', 'lbPt')}
            ${field('Tx gain G<sub>t</sub> (dBi) &minus; feeder (dB)', '<input id="lbGt" type="number" min="0" max="80" step="0.5" value="30">', 'lbGt')}
          </div>
          <div class="sim-row">
            ${field('Free-space path loss L<sub>fs</sub> (dB)', '<input id="lbLfs" type="number" min="150" max="230" step="0.5" value="200">', 'lbLfs')}
            ${field('Clear-sky Rx G/T (dB/K)', '<input id="lbGtRx" type="number" min="-10" max="45" step="0.5" value="15">', 'lbGtRx')}
          </div>
          <div class="sim-row">
            ${field('Rain attenuation A<sub>rain</sub> (dB)', '<input id="lbRain" type="number" min="0" max="25" step="0.5" value="0">', 'lbRain')}
            ${field('Rain sky-noise penalty (dB)', '<input id="lbRainN" type="number" min="0" max="10" step="0.2" value="0">', 'lbRainN')}
          </div>
          <div class="sim-row">
            ${field('Noise bandwidth B (MHz)', '<input id="lbBw" type="number" min="0.05" max="500" step="0.5" value="1">', 'lbBw')}
            ${field('Required (C/N)<sub>req</sub> (dB)', '<input id="lbReq" type="number" min="0" max="35" step="0.5" value="30">', 'lbReq')}
          </div>
          ${field('Uplink (C/N)<sub>u</sub> (dB) for composite check', '<input id="lbCnu" type="number" min="5" max="50" step="1" value="38">', 'lbCnu')}
          <div class="sim-btns">
            <button type="button" class="sim-btn on" data-lb="20,30,200,15,0,0,1,30,38">Clear Sky (33.6 dB, +3.6 dB margin)</button>
            <button type="button" class="sim-btn" data-lb="20,30,200,15,4,1.76,1,30,38">4 dB Rain + Sky Noise (27.84 dB)</button>
            <button type="button" class="sim-btn" data-lb="15,30,200,5,0,0,1,12,20">Composite (20 dB up + 15 dB down &rarr; 13.81 dB)</button>
          </div>
        </div>
        <div class="sim-panel">
          <h4>Link budget verdict (+228.6 dBW/K/Hz Boltzmann term)</h4>
          <div class="sim-out" id="lbOut"></div>
          <div id="lbVerdict"></div>
        </div>
      </div>
    `);
    const ids = ['lbPt', 'lbGt', 'lbLfs', 'lbGtRx', 'lbRain', 'lbRainN', 'lbBw', 'lbReq', 'lbCnu'];
    const els = Object.fromEntries(ids.map((id) => [id, host.querySelector('#' + id)]));
    const out = host.querySelector('#lbOut'), verd = host.querySelector('#lbVerdict');

    function update() {
      const Pt = Number(els.lbPt.value) || 0;
      const GtNet = Number(els.lbGt.value) || 0;
      const Lfs = Number(els.lbLfs.value) || 200;
      const GTclear = Number(els.lbGtRx.value) || 0;
      const Arain = Math.max(0, Number(els.lbRain.value) || 0);
      const dNrain = Math.max(0, Number(els.lbRainN.value) || 0);
      const BMHz = clamp(Number(els.lbBw.value) || 1, 0.001, 10000);
      const req = Number(els.lbReq.value) || 10;
      const cnuDb = Number(els.lbCnu.value) || 30;

      const EIRP = Pt + GtNet;
      const GTeff = GTclear - dNrain;
      const Ltot = Lfs + Arain;
      const CN0 = EIRP - Ltot + GTeff + 228.6;
      const CNd = CN0 - 10 * Math.log10(BMHz * 1e6);

      const gu = Math.pow(10, cnuDb / 10);
      const gd = Math.pow(10, CNd / 10);
      const gTot = 1 / (1 / gu + 1 / gd);
      const CNtot = 10 * Math.log10(gTot);
      const margin = CNd - req;

      out.innerHTML = [
        stat('EIRP', `${fmt(EIRP, 2)} dBW`, `Total path loss L = ${fmt(Ltot, 2)} dB`),
        stat('C/N_0 density ratio', `${fmt(CN0, 2)} dB-Hz`, `Effective G/T = ${fmt(GTeff, 2)} dB/K`),
        stat('Downlink (C/N)_d', `${fmt(CNd, 2)} dB`, `In B = ${BMHz} MHz (${fmt(10 * Math.log10(BMHz * 1e6), 2)} dBHz)`, 'accent'),
        stat('Composite (C/N)_total', `${fmt(CNtot, 2)} dB`, `With uplink (C/N)_u = ${fmt(cnuDb, 1)} dB`),
        stat('Downlink Fade Margin', `${margin >= 0 ? '+' : ''}${fmt(margin, 2)} dB`, `Target = ${fmt(req, 1)} dB`, margin >= 0 ? 'good' : 'warn', true)
      ].join('');

      verd.innerHTML = margin >= 0
        ? `<p class="sim-ok">Link closes with +${fmt(margin, 2)} dB margin above the ${fmt(req, 1)} dB threshold.</p>`
        : `<p class="sim-error">Outage! Link falls short by ${fmt(Math.abs(margin), 2)} dB. Remedy: Uplink Power Control, Site Diversity, or Adaptive Coding.</p>`;
    }
    host.querySelectorAll('[data-lb]').forEach((b) => b.addEventListener('click', () => {
      const vals = b.dataset.lb.split(',');
      ids.forEach((id, i) => { els[id].value = vals[i]; });
      host.querySelectorAll('[data-lb]').forEach((x) => x.classList.toggle('on', x === b));
      update();
    }));
    ids.forEach((id) => els[id].addEventListener('input', update));
    update();
  });

  /* 9. FM Deviation, Instantaneous Frequency & Carson Bandwidth (m6-1) */
  define('sim-fm', {
    title: 'FM Deviation, Instantaneous Frequency & Carson Bandwidth Calculator',
    icon: '\u3030\ufe0f',
    blurb: 'Solve MAKAUT FM numericals: peak deviation df = k_f*A_m, modulation index beta, Carson BW and f_i(t).'
  }, function (host) {
    host.innerHTML = shell('sim-fm', `
      <div class="sim-grid">
        <div class="sim-panel">
          <h4>FM modulator inputs: m(t) = A<sub>m</sub> sin(2&pi; f<sub>m</sub> t)</h4>
          <div class="sim-row">
            ${field('Carrier f<sub>c</sub> (MHz)', '<input id="fmFc" type="number" min="0.5" max="10000" step="0.5" value="5">', 'fmFc')}
            ${field('Sensitivity k<sub>f</sub> (kHz/V)', '<input id="fmKf" type="number" min="0.1" max="500" step="1" value="10">', 'fmKf')}
          </div>
          <div class="sim-row">
            ${field('Message peak A<sub>m</sub> (V)', '<input id="fmAm" type="number" min="0" max="100" step="0.5" value="15">', 'fmAm')}
            ${field('Message freq f<sub>m</sub> (kHz)', '<input id="fmFm" type="number" min="0.1" max="5000" step="0.5" value="1">', 'fmFm')}
          </div>
          ${field('Sample instant t within cycle T = 1/f<sub>m</sub>', '<select id="fmPhase"><option value="0">t = 0 (zero crossing, sin = 0)</option><option value="0.25" selected>t = T/4 (positive peak, sin = +1)</option><option value="0.5">t = T/2 (zero crossing, sin = 0)</option><option value="0.75">t = 3T/4 (negative trough, sin = &minus;1)</option></select>', 'fmPhase')}
          <div class="sim-btns">
            <button type="button" class="sim-btn on" data-fm="5,10,15,1,0.25">2022-23 Q9(b) (t = T/4 &rarr; 5.15 MHz)</button>
            <button type="button" class="sim-btn" data-fm="5,10,15,1,0.75">At t = 3T/4 (&rarr; 4.85 MHz)</button>
          </div>
        </div>
        <div class="sim-panel">
          <h4>FM characteristics</h4>
          <div class="sim-out" id="fmOut"></div>
          <svg id="fmSvg" class="sim-svg" viewBox="0 0 360 110" aria-label="FM waveform"></svg>
        </div>
      </div>
    `);
    const fcEl = host.querySelector('#fmFc'), kfEl = host.querySelector('#fmKf'), amEl = host.querySelector('#fmAm'), fmEl = host.querySelector('#fmFm'), phEl = host.querySelector('#fmPhase');
    const out = host.querySelector('#fmOut'), svgEl = host.querySelector('#fmSvg');

    function update() {
      const fcMHz = clamp(Number(fcEl.value) || 5, 0.01, 50000);
      const kf = clamp(Number(kfEl.value) || 10, 0.01, 10000);
      const Am = clamp(Number(amEl.value) || 0, 0, 1000);
      const fmKHz = clamp(Number(fmEl.value) || 1, 0.01, 50000);
      const frac = Number(phEl.value) || 0;

      const Tms = 1 / fmKHz;
      const tMs = frac * Tms;
      const mVal = Am * Math.sin(2 * Math.PI * frac);
      const dfPeakKHz = kf * Am;
      const dfInstKHz = kf * mVal;
      const beta = dfPeakKHz / fmKHz;
      const carsonKHz = 2 * (dfPeakKHz + fmKHz);
      const fiMHz = fcMHz + dfInstKHz / 1000;

      out.innerHTML = [
        stat('Instantaneous freq f_i(t)', `${fmt(fiMHz, 4)} MHz`, `At t = ${fmt(tMs, 3)} ms, m(t) = ${fmt(mVal, 2)} V`, 'good'),
        stat('Peak deviation \u0394f', `${fmt(dfPeakKHz, 2)} kHz`, `k_f \u00d7 A_m = ${fmt(dfPeakKHz / 1000, 4)} MHz`, 'accent'),
        stat('Modulation index \u03b2', fmt(beta, 2), `\u0394f / f_m`),
        stat('Carson bandwidth B_FM', `${fmt(carsonKHz, 2)} kHz`, `2(\u0394f + f_m) = ${fmt(carsonKHz / 1000, 3)} MHz`)
      ].join('');

      let pts = '';
      const modDepth = clamp(beta / (beta + 4), 0.15, 0.72) * 14;
      for (let i = 0; i <= 180; i++) {
        const u = i / 180;
        const x = 14 + u * 332;
        const phase = 2 * Math.PI * 11 * u - modDepth * Math.cos(2 * Math.PI * u);
        const y = 64 - 28 * Math.sin(phase);
        pts += (i === 0 ? 'M' : 'L') + x.toFixed(1) + ',' + y.toFixed(1) + ' ';
      }
      const markerX = 14 + frac * 332;
      svgEl.innerHTML = `
        <line x1="14" y1="64" x2="346" y2="64" stroke="#94a3b8" stroke-dasharray="3 3"/>
        <path d="${pts}" fill="none" stroke="#0284c7" stroke-width="2"/>
        <line x1="${markerX}" y1="18" x2="${markerX}" y2="100" stroke="#d97706" stroke-width="2"/>
        <text x="${ clamp(markerX, 54, 306) }" y="14" text-anchor="middle" class="dg-mono" style="font-size:9.5px">f_i = ${fmt(fiMHz, 3)} MHz</text>
      `;
    }
    host.querySelectorAll('[data-fm]').forEach((b) => b.addEventListener('click', () => {
      const [fc, kf, am, fm, ph] = b.dataset.fm.split(',');
      fcEl.value = fc; kfEl.value = kf; amEl.value = am; fmEl.value = fm; phEl.value = ph;
      host.querySelectorAll('[data-fm]').forEach((x) => x.classList.toggle('on', x === b));
      update();
    }));
    [fcEl, kfEl, amEl, fmEl, phEl].forEach((el) => el.addEventListener('input', update));
    phEl.addEventListener('change', update);
    update();
  });

  /* 10. TDMA Frame Efficiency & CDMA Processing Gain (m6-4) */
  define('sim-tdma', {
    title: 'TDMA Frame Efficiency, Burst Rate & CDMA Processing Gain Calculator',
    icon: '\u23f1\ufe0f',
    blurb: 'Calculate TDMA payload bits, total frame bits, gross burst rate, compression factor, efficiency and CDMA G_p.'
  }, function (host) {
    host.innerHTML = shell('sim-tdma', `
      <div class="sim-grid">
        <div class="sim-panel">
          <h4>TDMA frame &amp; CDMA spread parameters</h4>
          <div class="sim-row">
            ${field('Traffic stations N', '<input id="tdN" type="number" min="1" max="60" step="1" value="10">', 'tdN')}
            ${field('User input rate R<sub>user</sub> (Mbit/s)', '<input id="tdRu" type="number" min="0.064" max="100" step="0.064" value="1.536">', 'tdRu')}
          </div>
          <div class="sim-row">
            ${field('Frame period T<sub>f</sub> (ms)', '<input id="tdTf" type="number" min="0.1" max="50" step="0.1" value="2">', 'tdTf')}
            ${field('Reference bursts N<sub>ref</sub>', '<input id="tdRef" type="number" min="1" max="4" step="1" value="1">', 'tdRef')}
          </div>
          ${field('Overhead bits per burst (preamble + guard)', '<input id="tdOh" type="number" min="10" max="2000" step="8" value="128">', 'tdOh')}
          <div class="sim-row">
            ${field('CDMA chip rate R<sub>c</sub> (Mcps)', '<input id="tdRc" type="number" min="0.1" max="50" step="0.1" value="1.2288">', 'tdRc')}
            ${field('CDMA data rate R<sub>d</sub> (kbps)', '<input id="tdRd" type="number" min="1" max="2000" step="0.2" value="9.6">', 'tdRd')}
          </div>
          <div class="sim-btns">
            <button type="button" class="sim-btn on" data-td="10,1.536,2,1,128">2022-23 Q10(c) (10 users, 1.536 Mbps &rarr; 95.62%)</button>
            <button type="button" class="sim-btn" data-td="4,1,2,1,100">Mock Q10 (4 users, 1 Mbps &rarr; 94.12%)</button>
          </div>
        </div>
        <div class="sim-panel">
          <h4>Frame &amp; spread-spectrum results</h4>
          <div class="sim-out" id="tdOut"></div>
          <svg id="tdSvg" class="sim-svg" viewBox="0 0 360 74" aria-label="TDMA frame bar"></svg>
        </div>
      </div>
    `);
    const nEl = host.querySelector('#tdN'), ruEl = host.querySelector('#tdRu'), tfEl = host.querySelector('#tdTf'), refEl = host.querySelector('#tdRef'), ohEl = host.querySelector('#tdOh'), rcEl = host.querySelector('#tdRc'), rdEl = host.querySelector('#tdRd');
    const out = host.querySelector('#tdOut'), svgEl = host.querySelector('#tdSvg');

    function update() {
      const N = Math.max(1, Math.round(Number(nEl.value) || 1));
      const Ru = clamp(Number(ruEl.value) || 1, 0.001, 1000);
      const TfMs = clamp(Number(tfEl.value) || 2, 0.05, 1000);
      const Nref = clamp(Math.round(Number(refEl.value) || 1), 0, 10);
      const bOh = Math.max(0, Math.round(Number(ohEl.value) || 0));
      const RcMcps = clamp(Number(rcEl.value) || 1.2288, 0.01, 1000);
      const RdKbps = clamp(Number(rdEl.value) || 9.6, 0.1, 100000);

      const Tf = TfMs / 1000;
      const bPerUser = Ru * 1e6 * Tf;
      const Bp = N * bPerUser;
      const Boh = (N + Nref) * bOh;
      const Bf = Bp + Boh;
      const RbMbps = (Bf / Tf) / 1e6;
      const K = RbMbps / Ru;
      const eta = Bf > 0 ? (Bp / Bf) * 100 : 0;

      const Gp = (RcMcps * 1e6) / (RdKbps * 1e3);
      const GpdB = 10 * Math.log10(Gp);

      out.innerHTML = [
        stat('Payload / Total frame', `${Math.round(Bp).toLocaleString('en-US')} / ${Math.round(Bf).toLocaleString('en-US')} bits`, `Overhead = ${N + Nref} \u00d7 ${bOh} = ${Boh} bits`),
        stat('Transmitted burst rate R_b', `${fmt(RbMbps, 3)} Mbit/s`, `Compression K = R_b / R_user = ${fmt(K, 2)}`, 'accent'),
        stat('TDMA frame efficiency \u03b7', `${fmt(eta, 2)}%`, `${fmt(100 - eta, 2)}% preamble + guard overhead`, 'good'),
        stat('CDMA Processing Gain G_p', `${fmt(GpdB, 2)} dB`, `Ratio R_c / R_d = ${fmt(Gp, 1)}`)
      ].join('');

      const payW = clamp((eta / 100) * 332, 20, 326);
      const ohW = 332 - payW;
      svgEl.innerHTML = `
        <rect x="14" y="16" width="${payW.toFixed(1)}" height="28" rx="5" fill="#0284c7"/>
        <rect x="${(14 + payW).toFixed(1)}" y="16" width="${ohW.toFixed(1)}" height="28" rx="5" fill="#f59e0b"/>
        <text x="18" y="59" class="dg-mono" style="font-size:10px">Payload (${fmt(eta, 1)}%)</text>
        <text x="346" y="59" text-anchor="end" class="dg-mono" style="font-size:10px">Overhead (${fmt(100 - eta, 1)}%)</text>
      `;
    }
    host.querySelectorAll('[data-td]').forEach((b) => b.addEventListener('click', () => {
      const [n, ru, tf, rf, oh] = b.dataset.td.split(',');
      nEl.value = n; ruEl.value = ru; tfEl.value = tf; refEl.value = rf; ohEl.value = oh;
      host.querySelectorAll('[data-td]').forEach((x) => x.classList.toggle('on', x === b));
      update();
    }));
    [nEl, ruEl, tfEl, refEl, ohEl, rcEl, rdEl].forEach((el) => el.addEventListener('input', update));
    update();
  });
})();
