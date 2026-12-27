/* =========================================================
   Satellite Study Hub — original SVG diagrams (22 topics)
   Every function returns a complete inline <svg>.
   ========================================================= */
(function () {
  'use strict';
  const D = {};
  const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  const svg = (w, h, inner, label) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label || 'Concept diagram')}" preserveAspectRatio="xMidYMid meet">${inner}</svg>`;
  const rect = (x, y, w, h, cls = 'dg-box', rx = 12, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" class="${cls}" ${extra}/>`;
  const txt = (x, y, str, cls = 'dg-text', anchor = 'middle', extra = '') => `<text x="${x}" y="${y}" text-anchor="${anchor}" class="${cls}" ${extra}>${str}</text>`;
  const box = (x, y, w, h, l1, l2 = '', cls = 'dg-box', opts = {}) => {
    const { rx = 11, cls1 = 'dg-text', cls2 = 'dg-sub', fs1 = '' } = opts;
    const st1 = fs1 ? ` style="font-size:${fs1}px"` : '';
    if (!l2) return rect(x, y, w, h, cls, rx) + txt(x + w / 2, y + h / 2 + 4.5, l1, cls1, 'middle', st1);
    return rect(x, y, w, h, cls, rx) + txt(x + w / 2, y + h / 2 - 3, l1, cls1, 'middle', st1) + txt(x + w / 2, y + h / 2 + 13, l2, cls2);
  };
  const navyBox = (x, y, w, h, lines, cls = 'dg-box-navy') => {
    let out = rect(x, y, w, h, cls, 13);
    lines.forEach((l, i) => {
      out += txt(x + w / 2, y + 23 + i * 19, l, i === 0 ? 'dg-text-light' : 'dg-sub-light');
    });
    return out;
  };
  const arr = (x1, y1, x2, y2, cls = 'dg-line dg-arrow') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${cls}"/>`;
  const path = (d, cls = 'dg-line', extra = '') => `<path d="${d}" class="${cls}" ${extra}/>`;
  const line = (x1, y1, x2, y2, cls = 'dg-line', extra = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${cls}" ${extra}/>`;
  const circle = (cx, cy, r, cls = 'dg-box', extra = '') => `<circle cx="${cx}" cy="${cy}" r="${r}" class="${cls}" ${extra}/>`;
  const tag = (x, y, str, cls = 'dg-mono-muted', anchor = 'start') => txt(x, y, str, cls, anchor);
  const mixer = (cx, cy, r = 17) => `${circle(cx, cy, r, 'dg-box-accent')}${line(cx - 11, cy - 11, cx + 11, cy + 11, 'dg-line-accent')}${line(cx - 11, cy + 11, cx + 11, cy - 11, 'dg-line-accent')}`;
  const amp = (x, y, w = 52, h = 42, lab = 'LNA', cls = 'dg-box-teal') => `<polygon points="${x},${y} ${x},${y + h} ${x + w},${y + h / 2}" class="${cls}"/>${txt(x + w * 0.36, y + h / 2 + 4, lab, 'dg-mono', 'middle', 'style="font-size:10.5px"')}`;

  /* 1 ─ m1-1: Basic satellite link architecture */
  D['sat-link-arch'] = () => svg(820, 320, `
    ${navyBox(300, 22, 220, 68, ['SPACE SEGMENT: SATELLITE', 'Active Transponder (BPF + LNA + Mixer + HPA)'])}
    ${rect(240, 42, 54, 26, 'dg-box-accent', 5)}${rect(526, 42, 54, 26, 'dg-box-accent', 5)}
    ${txt(267, 59, 'Solar', 'dg-mono', 'middle', 'style="font-size:9.5px"')}${txt(553, 59, 'Solar', 'dg-mono', 'middle', 'style="font-size:9.5px"')}
    <polygon points="410,92 270,236 550,236" fill="rgba(15,118,110,.08)" stroke="rgba(15,118,110,.35)" stroke-dasharray="5 4"/>
    <ellipse cx="410" cy="238" rx="145" ry="22" fill="rgba(15,118,110,.12)" stroke="var(--teal)" stroke-width="1.5"/>
    ${txt(410, 242, 'Footprint (Earth coverage area)', 'dg-sub')}
    ${box(36, 206, 176, 62, 'Tx Earth Station', 'Modulator + Up-conv + HPA', 'dg-box-accent')}
    ${box(608, 206, 176, 62, 'Rx Earth Station', 'LNA + Down-conv + Demod', 'dg-box-teal')}
    ${box(326, 268, 168, 40, 'TT&C Ground Control', 'health + orbit + commands', 'dg-box-gold')}
    ${arr(154, 206, 336, 92, 'dg-line-accent dg-arrow-accent')}
    ${arr(484, 92, 666, 206, 'dg-line-teal dg-arrow-teal')}
    ${arr(410, 268, 410, 94, 'dg-line-soft dg-arrow')}
    ${txt(214, 134, 'UPLINK (f_up = 6 GHz)', 'dg-mono')}
    ${txt(214, 150, 'Higher freq: ground has high power', 'dg-sub')}
    ${txt(608, 134, 'DOWNLINK (f_down = 4 GHz)', 'dg-mono')}
    ${txt(608, 150, 'Lower freq: lower FSPL for limited sat power', 'dg-sub')}
  `, 'Satellite communication link architecture');

  /* 2 ─ m1-2: Satellite frequency bands */
  D['freq-bands'] = () => svg(820, 280, `
    ${txt(410, 26, 'IEEE / ITU Satellite Frequency Bands (1 GHz to 30+ GHz)', 'dg-text')}
    ${box(28, 52, 120, 74, 'L-Band', '1 - 2 GHz', 'dg-box-teal')}
    ${box(156, 52, 120, 74, 'S-Band', '2 - 4 GHz', 'dg-box-blue')}
    ${box(284, 52, 132, 74, 'C-Band', '6 / 4 GHz', 'dg-box-accent')}
    ${box(424, 52, 114, 74, 'X-Band', '8 / 7 GHz', 'dg-box-soft')}
    ${box(546, 52, 124, 74, 'Ku-Band', '14 / 12 GHz', 'dg-box-gold')}
    ${box(678, 52, 114, 74, 'Ka-Band', '30 / 20 GHz', 'dg-box-red')}
    ${txt(88, 146, 'GPS, Mobile', 'dg-sub')}${txt(216, 146, 'TT&C, Weather', 'dg-sub')}
    ${txt(350, 146, 'TV Trunk, Rain-safe', 'dg-sub')}${txt(481, 146, 'Military, Radar', 'dg-sub')}
    ${txt(608, 146, 'DTH TV, VSAT', 'dg-sub')}${txt(735, 146, 'High-throughput HTS', 'dg-sub')}
    ${arr(40, 184, 780, 184, 'dg-line-accent dg-arrow-accent')}
    ${txt(410, 176, 'Increasing frequency f  -->  Higher bandwidth + Smaller dish diameter (D ~ 1/f)', 'dg-mono')}
    ${arr(40, 226, 780, 226, 'dg-line-gold dg-arrow-gold')}
    ${txt(410, 218, 'Increasing Free-Space Path Loss (FSPL ~ f^2) & Severe Rain Attenuation above 10 GHz', 'dg-mono')}
    ${txt(410, 260, 'Convention: 6/4 GHz means 6 GHz uplink (Earth -> Satellite) and 4 GHz downlink (Satellite -> Earth).', 'dg-sub')}
  `, 'Satellite frequency bands chart');

  /* 3 ─ m1-3: Orbit classes + 3-GEO 120-deg coverage */
  D['orbit-classes'] = () => svg(820, 320, `
    ${txt(210, 24, 'A. Orbit Altitude Regimes', 'dg-text')}
    ${circle(200, 172, 34, 'dg-box-navy')}${txt(200, 176, 'Earth', 'dg-text-light', 'middle', 'style="font-size:11px"')}
    <circle cx="200" cy="172" r="54" fill="none" stroke="var(--teal)" stroke-width="1.8"/>
    <circle cx="200" cy="172" r="84" fill="none" stroke="var(--accent)" stroke-width="1.8" stroke-dasharray="5 4"/>
    <circle cx="200" cy="172" r="118" fill="none" stroke="var(--gold)" stroke-width="2"/>
    <ellipse cx="152" cy="148" rx="115" ry="44" transform="rotate(-28 152 148)" fill="none" stroke="#8b5cf6" stroke-width="1.6" stroke-dasharray="3 3"/>
    ${txt(254, 152, 'LEO (<2,000 km)', 'dg-mono', 'start', 'style="font-size:10px"')}
    ${txt(272, 122, 'MEO (GPS 20,200 km)', 'dg-mono', 'start', 'style="font-size:10px"')}
    ${txt(252, 66, 'GEO (35,786 km)', 'dg-mono', 'start', 'style="font-size:10px"')}
    ${txt(62, 224, 'HEO / Molniya', 'dg-sub')}

    ${line(425, 22, 425, 298, 'dg-line-soft')}
    ${txt(622, 24, 'B. 3-GEO Global Coverage (120 deg spacing)', 'dg-text')}
    ${circle(610, 172, 52, 'dg-box-teal')}
    ${txt(610, 194, 'O (R_E)', 'dg-mono', 'middle', 'style="font-size:10px"')}
    ${circle(775, 172, 7, 'dg-box-accent')}${txt(775, 194, 'GEO 1 (S)', 'dg-mono', 'middle', 'style="font-size:10px"')}
    ${circle(528, 30, 7, 'dg-box-accent')}${txt(528, 18, 'GEO 2', 'dg-mono', 'middle', 'style="font-size:10px"')}
    ${circle(528, 304, 7, 'dg-box-accent')}${txt(578, 308, 'GEO 3', 'dg-mono', 'start', 'style="font-size:10px"')}
    ${line(610, 172, 775, 172, 'dg-line-accent')}
    ${line(610, 172, 626, 122, 'dg-line')}
    ${line(626, 122, 775, 172, 'dg-line-teal')}
    ${txt(626, 112, 'H (90 deg)', 'dg-mono', 'middle', 'style="font-size:10px"')}
    ${txt(640, 162, 'theta', 'dg-mono', 'start', 'style="font-size:10.5px"')}
    ${txt(692, 188, 'r = 42,164 km', 'dg-sub')}
    ${txt(622, 260, 'cos(theta) = R_E / r = 6378 / 42164  =>  theta = 81.3 deg', 'dg-mono', 'middle', 'style="font-size:10.5px"')}
    ${txt(622, 278, 'Each GEO spans 2*theta = 162.6 deg (42.4% area)', 'dg-sub')}
  `, 'Satellite orbit classifications and 3-GEO coverage geometry');

  /* 4 ─ m2-1: Kepler's three laws & circular force balance */
  D['kepler-laws'] = () => svg(820, 300, `
    ${txt(250, 24, 'Kepler 1st & 2nd Laws (Equal Areas in Equal Time)', 'dg-text')}
    <ellipse cx="240" cy="158" rx="185" ry="104" fill="none" stroke="var(--accent)" stroke-width="2.2"/>
    <polygon points="335,158 425,158 411,116" fill="rgba(15,118,110,.20)" stroke="var(--teal)" stroke-width="1.4"/>
    <polygon points="335,158 57,142 57,174" fill="rgba(2,132,199,.18)" stroke="var(--accent)" stroke-width="1.4"/>
    ${circle(335, 158, 18, 'dg-box-navy')}${txt(335, 162, 'Earth', 'dg-text-light', 'middle', 'style="font-size:9.5px"')}
    ${txt(335, 192, 'Focus (GM)', 'dg-sub')}
    ${txt(386, 146, 'A1', 'dg-mono')}${txt(182, 162, 'A2 = A1', 'dg-mono')}
    ${txt(425, 182, 'Perigee (Fast)', 'dg-mono', 'end', 'style="font-size:10.5px"')}
    ${txt(55, 128, 'Apogee (Slow)', 'dg-mono', 'start', 'style="font-size:10.5px"')}
    ${txt(240, 284, 'Law 3: T^2 = (4*pi^2 / mu) * a^3', 'dg-mono')}

    ${line(480, 20, 480, 284, 'dg-line-soft')}
    ${txt(650, 24, 'Circular Speed Balance', 'dg-text')}
    <circle cx="645" cy="162" r="88" fill="none" stroke="var(--teal)" stroke-width="2"/>
    ${circle(645, 162, 24, 'dg-box-navy')}${txt(645, 166, 'M_E', 'dg-text-light', 'middle', 'style="font-size:10px"')}
    ${circle(733, 162, 7, 'dg-box-gold')}
    ${arr(733, 162, 676, 162, 'dg-line-gold dg-arrow-gold')}
    ${arr(733, 162, 733, 84, 'dg-line-accent dg-arrow-accent')}
    ${txt(703, 180, 'F_g = GMm/r^2', 'dg-mono', 'middle', 'style="font-size:10px"')}
    ${txt(744, 96, 'v = sqrt(mu/r)', 'dg-mono', 'start', 'style="font-size:10.5px"')}
    ${txt(650, 278, 'GMm / r^2 = m*v^2 / r', 'dg-mono')}
  `, 'Kepler laws and circular orbital speed balance');

  /* 5 ─ m2-2: Elliptical orbit geometry */
  D['ellipse-geometry'] = () => svg(820, 290, `
    <ellipse cx="390" cy="142" rx="250" ry="105" fill="rgba(2,132,199,.04)" stroke="var(--accent)" stroke-width="2.2"/>
    ${line(140, 142, 640, 142, 'dg-line')}
    ${line(390, 37, 390, 247, 'dg-line-soft')}
    ${circle(390, 142, 3.5, 'dg-box-accent')}${txt(378, 130, 'Centre C', 'dg-sub', 'end')}
    ${circle(510, 142, 22, 'dg-box-navy')}${txt(510, 146, 'Earth', 'dg-text-light', 'middle', 'style="font-size:10px"')}
    ${circle(640, 142, 6, 'dg-box-teal')}${txt(654, 138, 'Perigee', 'dg-text', 'start')}
    ${txt(654, 155, 'r_p = R_E + h_p', 'dg-mono', 'start', 'style="font-size:10.5px"')}
    ${circle(140, 142, 6, 'dg-box-gold')}${txt(126, 138, 'Apogee', 'dg-text', 'end')}
    ${txt(126, 155, 'r_a = R_E + h_a', 'dg-mono', 'end', 'style="font-size:10.5px"')}
    ${txt(450, 160, 'a*e', 'dg-mono')}${txt(578, 132, 'r_p = a(1-e)', 'dg-mono', 'middle', 'style="font-size:10px"')}
    ${txt(310, 132, 'r_a = a(1+e)', 'dg-mono', 'middle', 'style="font-size:10px"')}
    ${txt(402, 92, 'b = a*sqrt(1-e^2)', 'dg-mono', 'start', 'style="font-size:10px"')}
    ${line(140, 266, 390, 266, 'dg-line-accent')}${line(390, 266, 640, 266, 'dg-line-teal')}
    ${txt(265, 282, 'Semi-major axis a = (r_a + r_p)/2', 'dg-mono', 'middle', 'style="font-size:10.5px"')}
    ${txt(515, 282, 'Eccentricity e = (r_a - r_p)/(r_a + r_p)', 'dg-mono', 'middle', 'style="font-size:10.5px"')}
  `, 'Elliptical orbit geometry with apogee, perigee, semi-major axis and eccentricity');

  /* 6 ─ m2-3: Sidereal vs Solar day & GEO conditions */
  D['sidereal-geo'] = () => svg(820, 290, `
    ${txt(230, 24, 'A. Sidereal Day (360 deg) vs Solar Day (~360.99 deg)', 'dg-text')}
    ${circle(92, 152, 34, 'dg-box-gold')}${txt(92, 156, 'Sun', 'dg-text')}
    <path d="M 310 245 A 220 220 0 0 0 310 60" fill="none" stroke="var(--line-strong)" stroke-width="1.6" stroke-dasharray="5 4"/>
    ${circle(325, 206, 20, 'dg-box-navy')}${txt(325, 240, 'Day 0 (Noon)', 'dg-sub')}
    ${arr(305, 206, 140, 164, 'dg-line-gold dg-arrow-gold')}
    ${circle(325, 96, 20, 'dg-box-navy')}${txt(325, 64, '1 Sidereal Day (23h 56m 4s)', 'dg-mono', 'middle', 'style="font-size:10px"')}
    ${arr(305, 96, 232, 96, 'dg-line-teal dg-arrow-teal')}
    ${arr(307, 104, 140, 142, 'dg-line-accent dg-arrow-accent')}
    ${txt(232, 82, 'To distant star (360 deg)', 'dg-sub')}
    ${txt(230, 142, '+0.986 deg (~3m 56s) to face Sun', 'dg-mono', 'middle', 'style="font-size:10px"')}

    ${line(465, 20, 465, 274, 'dg-line-soft')}
    ${txt(642, 24, 'B. Geostationary (GEO) Conditions', 'dg-text')}
    <circle cx="642" cy="146" r="88" fill="none" stroke="var(--accent)" stroke-width="2"/>
    ${circle(642, 146, 30, 'dg-box-teal')}${txt(642, 150, 'Equator', 'dg-mono', 'middle', 'style="font-size:9.5px"')}
    ${circle(730, 146, 7, 'dg-box-gold')}
    ${line(672, 146, 723, 146, 'dg-line-soft')}
    ${path('M 665 80 A 70 70 0 0 1 710 116', 'dg-line-accent dg-arrow-accent')}
    ${txt(695, 76, 'Eastward (omega_E)', 'dg-mono', 'start', 'style="font-size:10px"')}
    ${txt(642, 256, 'i = 0 deg, e = 0, T = 86,164 s, h = 35,786 km', 'dg-mono', 'middle', 'style="font-size:10.5px"')}
    ${txt(642, 274, 'Tilted geosynchronous traces a figure-8 ground track', 'dg-sub')}
  `, 'Sidereal day versus solar day and GEO equatorial orbit');

  /* 7 ─ m2-4: Look angles (Elevation side view + Azimuth top view) */
  D['look-angles'] = () => svg(820, 290, `
    ${txt(205, 24, '1. Side View: Elevation Angle (El)', 'dg-text')}
    ${line(36, 224, 376, 224, 'dg-line')}
    ${txt(332, 244, 'Local Horizon Plane', 'dg-sub')}
    ${circle(92, 224, 6, 'dg-box-teal')}${txt(92, 246, 'Earth Station', 'dg-text')}
    ${arr(92, 224, 92, 76, 'dg-line-soft dg-arrow')}${txt(92, 64, 'Zenith (90 deg)', 'dg-sub')}
    ${arr(92, 224, 338, 102, 'dg-line-accent dg-arrow-accent')}
    ${circle(346, 98, 8, 'dg-box-gold')}${txt(346, 78, 'Satellite', 'dg-text')}
    <path d="M 164 224 A 72 72 0 0 0 156 192" fill="none" stroke="var(--accent)" stroke-width="2"/>
    ${txt(196, 206, 'Elevation El', 'dg-mono')}
    ${txt(224, 144, 'Slant range d', 'dg-mono', 'middle', 'style="font-size:10.5px"')}

    ${line(415, 20, 415, 272, 'dg-line-soft')}
    ${txt(618, 24, '2. Top View: Azimuth Angle (Az from True North)', 'dg-text')}
    ${circle(600, 168, 76, 'dg-box-soft')}
    ${arr(600, 168, 600, 62, 'dg-line dg-arrow')}${txt(600, 50, 'True North (0 deg)', 'dg-mono')}
    ${arr(600, 168, 712, 168, 'dg-line dg-arrow')}${txt(754, 172, 'East (90 deg)', 'dg-mono')}
    ${line(600, 168, 600, 256, 'dg-line-soft')}${txt(600, 272, 'South (180 deg)', 'dg-sub')}
    ${line(600, 168, 510, 168, 'dg-line-soft')}${txt(474, 172, 'West', 'dg-sub')}
    ${arr(600, 168, 684, 222, 'dg-line-teal dg-arrow-teal')}
    ${circle(690, 226, 6, 'dg-box-gold')}${txt(704, 244, 'Sub-satellite projection', 'dg-sub', 'start')}
    <path d="M 600 124 A 44 44 0 0 1 637 192" fill="none" stroke="var(--teal)" stroke-width="2.2"/>
    ${txt(654, 142, 'Az (clockwise)', 'dg-mono', 'start', 'style="font-size:10.5px"')}
  `, 'Look angles: elevation above local horizon and azimuth clockwise from true north');

  /* 8 ─ m2-5: Hohmann transfer launch into GEO */
  D['hohmann-transfer'] = () => svg(820, 300, `
    ${circle(260, 154, 26, 'dg-box-navy')}${txt(260, 158, 'Earth', 'dg-text-light', 'middle', 'style="font-size:10px"')}
    <circle cx="260" cy="154" r="54" fill="none" stroke="var(--teal)" stroke-width="2"/>
    <circle cx="260" cy="154" r="124" fill="none" stroke="var(--accent)" stroke-width="2"/>
    <path d="M 206 154 A 89 82 0 0 1 384 154" fill="none" stroke="var(--gold)" stroke-width="2.8"/>
    <path d="M 384 154 A 89 82 0 0 1 206 154" fill="none" stroke="var(--gold)" stroke-width="1.5" stroke-dasharray="4 4"/>
    ${circle(206, 154, 6, 'dg-box-gold')}${arr(206, 154, 206, 108, 'dg-line-gold dg-arrow-gold')}
    ${circle(384, 154, 6, 'dg-box-accent')}${arr(384, 154, 384, 202, 'dg-line-accent dg-arrow-accent')}
    ${txt(194, 158, 'Burn 1 (Perigee)', 'dg-mono', 'end', 'style="font-size:10.5px"')}
    ${txt(194, 173, 'Enter GTO', 'dg-sub', 'end')}
    ${txt(396, 158, 'Burn 2 (Apogee AKM)', 'dg-mono', 'start', 'style="font-size:10.5px"')}
    ${txt(396, 173, 'Circularise + i -> 0 deg', 'dg-sub', 'start')}
    ${txt(260, 92, 'Parking LEO (r1)', 'dg-sub')}
    ${txt(275, 58, 'Elliptical GTO (a_t = (r1+r2)/2)', 'dg-mono', 'middle', 'style="font-size:10px"')}
    ${txt(260, 22, 'Final GEO Circle (r2 = 42,164 km)', 'dg-mono', 'middle', 'style="font-size:10.5px"')}

    ${box(545, 34, 250, 52, '1. Earth Oblateness (J2)', 'Node regression & E-W GEO drift', 'dg-box-soft')}
    ${box(545, 96, 250, 52, '2. Sun & Moon Gravity', 'Out-of-plane pull -> N-S inclination', 'dg-box-soft')}
    ${box(545, 158, 250, 52, '3. Solar Radiation Pressure', 'Alters eccentricity e (high area/mass)', 'dg-box-soft')}
    ${box(545, 220, 250, 52, '4. Atmospheric Drag (LEO)', 'Removes energy -> orbital decay', 'dg-box-soft')}
  `, 'Hohmann transfer into GEO and four orbital perturbations');

  /* 9 ─ m3-1: Spacecraft hierarchy & electrical power subsystem */
  D['spacecraft-power'] = () => svg(820, 320, `
    ${navyBox(295, 14, 230, 44, ['COMMUNICATION SATELLITE'])}
    ${box(90, 82, 200, 46, 'Payload', 'Antennas + Transponders', 'dg-box-accent')}
    ${box(500, 82, 240, 46, 'Spacecraft Bus', 'EPS · AOCS · Thermal · TTC&M', 'dg-box-teal')}
    ${path('M410 58 V70 H190 V82', 'dg-line dg-arrow')}${path('M410 58 V70 H620 V82', 'dg-line dg-arrow')}

    ${line(24, 148, 796, 148, 'dg-line-soft')}
    ${txt(410, 170, 'Electrical Power Subsystem (EPS): Sunlit Charge & Eclipse Discharge', 'dg-text')}
    ${box(28, 192, 150, 54, 'Solar Array', 'PV cells (DC in sun)', 'dg-box-gold')}
    ${box(224, 192, 176, 54, 'Power Controller', 'Bus voltage & charge reg.', 'dg-box-accent')}
    ${box(446, 192, 146, 54, 'Regulated DC Bus', '28 V / 50 V / 100 V', 'dg-box')}
    ${box(636, 192, 156, 54, 'Spacecraft Loads', 'HPAs, heaters, TTC&M', 'dg-box-teal')}
    ${box(224, 266, 176, 44, 'Rechargeable Battery', 'NiH2 / Li-ion / NiCd', 'dg-box-blue')}
    ${arr(178, 219, 224, 219)}${arr(400, 219, 446, 219)}${arr(592, 219, 636, 219)}
    ${arr(286, 246, 286, 266, 'dg-line-accent dg-arrow-accent')}
    ${arr(338, 266, 338, 246, 'dg-line-teal dg-arrow-teal')}
    ${txt(244, 260, 'Charge', 'dg-sub', 'end')}${txt(382, 260, 'Eclipse discharge', 'dg-sub', 'start')}
  `, 'Satellite payload/bus hierarchy and electrical power subsystem');

  /* 10 ─ m3-2: Bent-pipe transponder & single/double conversion */
  D['transponder-chains'] = () => svg(820, 320, `
    ${txt(410, 22, '1. Transparent (Bent-Pipe) Transponder Channelisation', 'dg-text')}
    ${box(28, 40, 86, 46, 'Rx BPF', '6 GHz band', 'dg-box')}
    ${amp(134, 42, 54, 42, 'LNA', 'dg-box-teal')}
    ${mixer(228, 63, 17)}
    ${box(200, 98, 56, 24, 'LO (2G)', '', 'dg-box-soft', { fs1: 10 })}
    ${arr(228, 98, 228, 80)}
    <polygon points="274,44 330,30 330,96 274,82" class="dg-box-accent"/>
    ${txt(302, 67, 'IMUX', 'dg-mono')}
    ${amp(370, 26, 56, 34, 'TWTA 1', 'dg-box-gold')}
    ${amp(370, 68, 56, 34, 'TWTA 2', 'dg-box-gold')}
    <polygon points="466,30 522,44 522,82 466,96" class="dg-box-accent"/>
    ${txt(494, 67, 'OMUX', 'dg-mono')}
    ${box(560, 40, 102, 46, 'Tx Antenna', '4 GHz down', 'dg-box-teal')}
    ${arr(114, 63, 134, 63)}${arr(188, 63, 211, 63)}${arr(245, 63, 274, 63)}
    ${arr(330, 44, 370, 44)}${arr(330, 84, 370, 84)}${arr(426, 44, 466, 44)}${arr(426, 84, 466, 84)}${arr(522, 63, 560, 63)}
    ${txt(742, 56, 'No demodulation:', 'dg-mono', 'middle', 'style="font-size:10.5px"')}
    ${txt(742, 74, 'uplink noise passes', 'dg-sub')}

    ${line(24, 136, 796, 136, 'dg-line-soft')}
    ${txt(410, 156, '2. Double Conversion (6 GHz -> 1 GHz IF -> 4 GHz) vs Regenerative Baseband', 'dg-text')}
    ${box(28, 174, 82, 42, 'LNA 6G', '', 'dg-box-teal')}${mixer(146, 195, 15)}${txt(146, 228, 'LO1=5G', 'dg-mono-muted')}
    ${box(184, 174, 96, 42, 'IF BPF+Amp', 'f_IF = 1 GHz', 'dg-box-accent')}${mixer(316, 195, 15)}${txt(316, 228, 'LO2=3G', 'dg-mono-muted')}
    ${box(354, 174, 84, 42, 'BPF 4G', '', 'dg-box')}${box(460, 174, 84, 42, 'HPA', '4 GHz out', 'dg-box-gold')}
    ${arr(110, 195, 131, 195)}${arr(161, 195, 184, 195)}${arr(280, 195, 301, 195)}${arr(331, 195, 354, 195)}${arr(438, 195, 460, 195)}

    ${box(28, 254, 114, 44, 'Rx RF -> IF', '', 'dg-box-teal')}
    ${box(168, 254, 118, 44, 'Demodulator', 'symbol decisions', 'dg-box-accent')}
    ${box(312, 254, 134, 44, 'FEC Decode/Encode', 'strips waveform noise', 'dg-box-blue')}
    ${box(472, 254, 118, 44, 'Remodulator', 'fresh carrier', 'dg-box-accent')}
    ${box(616, 254, 114, 44, 'HPA -> Tx', 'Regenerative', 'dg-box-gold')}
    ${arr(142, 276, 168, 276)}${arr(286, 276, 312, 276)}${arr(446, 276, 472, 276)}${arr(590, 276, 616, 276)}
  `, 'Satellite transponder architectures: bent-pipe, double-conversion and regenerative');

  /* 11 ─ m3-3: TTC&M Architecture */
  D['ttcm-arch'] = () => svg(820, 310, `
    ${navyBox(275, 18, 270, 70, ['SPACECRAFT TTC&M SUBSYSTEM', 'Sensors -> MUX -> Telemetry Tx | Cmd Rx -> Decoder -> Verify'])}
    ${box(44, 148, 200, 56, '1. Telemetry Receiver', 'Demodulates health frames', 'dg-box-teal')}
    ${box(310, 148, 200, 56, '2. Tracking Unit', 'Range (delay) + Doppler + Angle', 'dg-box-accent')}
    ${box(576, 148, 200, 56, '3. Command Transmitter', 'Encodes & uplinks instructions', 'dg-box-gold')}
    ${box(210, 244, 400, 50, '4. Ground Control Computer & Monitoring Console', 'Checks safe limits · estimates orbit · verifies command execution', 'dg-box-blue')}
    ${arr(315, 88, 155, 148, 'dg-line-teal dg-arrow-teal')}
    ${arr(398, 148, 398, 88, 'dg-line-accent dg-arrow-accent')}
    ${arr(422, 88, 422, 148, 'dg-line-accent dg-arrow-accent')}
    ${arr(665, 148, 505, 88, 'dg-line-gold dg-arrow-gold')}
    ${path('M144 204 V269 H210', 'dg-line dg-arrow')}
    ${arr(410, 204, 410, 244)}
    ${path('M610 269 H676 V204', 'dg-line-gold dg-arrow-gold')}
    ${txt(175, 112, 'Health downlink', 'dg-mono', 'end', 'style="font-size:10px"')}
    ${txt(466, 118, '2-way ranging', 'dg-mono', 'start', 'style="font-size:10px"')}
    ${txt(640, 112, 'Validated cmd uplink', 'dg-mono', 'start', 'style="font-size:10px"')}
  `, 'Telemetry, Tracking, Command and Monitoring block diagram');

  /* 12 ─ m3-4: AOCS closed-loop & stabilisation */
  D['aocs-loop'] = () => svg(820, 310, `
    ${txt(410, 22, '1. Closed-Loop Attitude Pointing Control (Negative Feedback)', 'dg-text')}
    ${box(28, 52, 126, 50, 'Desired Attitude', 'Roll, Pitch, Yaw', 'dg-box-soft')}
    ${circle(200, 77, 17, 'dg-box-accent')}${txt(193, 75, '+', 'dg-mono')}${txt(202, 90, '-', 'dg-mono')}
    ${box(252, 52, 142, 50, 'AOCS Controller', 'Control law', 'dg-box-accent')}
    ${box(430, 52, 166, 50, 'Actuators', 'Reaction wheels / thrusters', 'dg-box-gold')}
    ${box(632, 52, 158, 50, 'Spacecraft Body', 'Attitude dynamics', 'dg-box-navy', { cls1: 'dg-text-light', cls2: 'dg-sub-light' })}
    ${box(340, 130, 220, 44, 'Attitude Sensors & Estimator', 'Earth, Sun, Star tracker, Gyros', 'dg-box-teal')}
    ${arr(154, 77, 183, 77)}${arr(217, 77, 252, 77)}${arr(394, 77, 430, 77)}${arr(596, 77, 632, 77)}
    ${path('M711 102 V152 H560', 'dg-line dg-arrow')}
    ${path('M340 152 H200 V94', 'dg-line-teal dg-arrow-teal')}
    ${txt(234, 66, 'Error', 'dg-mono-muted')}${txt(614, 66, 'Torque', 'dg-mono-muted')}

    ${line(24, 194, 796, 194, 'dg-line-soft')}
    ${txt(210, 216, '2A. Dual-Spin Stabilisation', 'dg-text')}
    ${rect(162, 246, 96, 46, 'dg-box-accent', 8)}${txt(210, 273, 'Spinning Drum', 'dg-mono', 'middle', 'style="font-size:10px"')}
    ${rect(152, 226, 116, 18, 'dg-box-teal', 4)}${txt(210, 239, 'Despun Antenna Deck', 'dg-mono', 'middle', 'style="font-size:9.5px"')}
    <path d="M138 272 C138 298 282 298 282 272" fill="none" stroke="var(--accent)" stroke-width="1.8" marker-end="url(#dgArrowAccent)"/>

    ${line(420, 202, 420, 298, 'dg-line-soft')}
    ${txt(616, 216, '2B. Three-Axis Stabilisation', 'dg-text')}
    ${rect(592, 244, 48, 38, 'dg-box-gold', 6)}
    ${rect(530, 253, 56, 20, 'dg-box-accent', 3)}${rect(646, 253, 56, 20, 'dg-box-accent', 3)}
    ${arr(616, 244, 616, 222, 'dg-line dg-arrow')}${txt(630, 230, 'Yaw (Nadir)', 'dg-mono-muted', 'start')}
    ${arr(702, 263, 744, 263, 'dg-line dg-arrow')}${txt(748, 267, 'Roll (v)', 'dg-mono-muted', 'start')}
    ${arr(592, 282, 558, 300, 'dg-line dg-arrow')}${txt(550, 302, 'Pitch', 'dg-mono-muted', 'end')}
  `, 'AOCS attitude control feedback loop, dual-spin and three-axis stabilisation');

  /* 13 ─ m3-5: Earth station & parabolic dish */
  D['earth-station'] = () => svg(820, 310, `
    ${tag(28, 24, 'TRANSMIT CHAIN (IF -> RF -> HPA)')}
    ${box(28, 36, 108, 48, 'Baseband +', 'Encoder/MUX', 'dg-box-soft')}
    ${box(156, 36, 104, 48, 'IF Modulator', '70/140 MHz', 'dg-box')}
    ${mixer(298, 60, 16)}${txt(298, 96, 'Up-LO', 'dg-mono-muted')}
    ${box(336, 36, 86, 48, 'RF BPF', '6 GHz', 'dg-box')}
    ${amp(444, 39, 64, 42, 'HPA', 'dg-box-gold')}
    ${arr(136, 60, 156, 60)}${arr(260, 60, 282, 60)}${arr(314, 60, 336, 60)}${arr(422, 60, 444, 60)}

    ${tag(28, 184, 'RECEIVE CHAIN (LNA -> RF-TO-IF -> DEMOD)')}
    ${box(28, 198, 108, 48, 'Decoder +', 'DEMUX Out', 'dg-box-soft')}
    ${box(156, 198, 104, 48, 'IF Demod', 'recovers bits', 'dg-box')}
    ${box(280, 198, 84, 48, 'IF BPF', 'channel sel.', 'dg-box')}
    ${mixer(402, 222, 16)}${txt(402, 258, 'Down-LO', 'dg-mono-muted')}
    ${amp(442, 201, 64, 42, 'LNA', 'dg-box-teal')}
    ${arr(156, 222, 136, 222)}${arr(280, 222, 260, 222)}${arr(386, 222, 364, 222)}${arr(442, 222, 418, 222)}

    ${box(542, 116, 102, 52, 'Diplexer', 'Tx/Rx isolation', 'dg-box-accent')}
    ${path('M508 60 H593 V116', 'dg-line-gold dg-arrow-gold')}
    ${path('M593 168 V222 H506', 'dg-line-teal dg-arrow-teal')}

    <path d="M 712 64 Q 656 142 712 220" fill="none" stroke="var(--ink)" stroke-width="3.2"/>
    ${circle(728, 142, 6, 'dg-box-gold')}${txt(728, 162, 'Feed (Focus)', 'dg-mono-muted')}
    ${line(644, 142, 722, 142, 'dg-line')}
    ${line(712, 84, 728, 142, 'dg-line-soft')}${line(712, 200, 728, 142, 'dg-line-soft')}
    ${arr(712, 84, 804, 84, 'dg-line-accent dg-arrow-accent')}
    ${arr(804, 200, 712, 200, 'dg-line-teal dg-arrow-teal')}
    ${txt(690, 286, 'Parabolic Gain: G = eta * (pi * D / lambda)^2  |  Beamwidth ~ 70*lambda/D deg', 'dg-mono', 'end', 'style="font-size:10.5px"')}
  `, 'Earth station transmit and receive chains with shared parabolic reflector');

  /* 14 ─ m4-1: Solar eclipse geometry & max GEO duration */
  D['eclipse-geometry'] = () => svg(820, 280, `
    ${circle(76, 140, 44, 'dg-box-gold')}${txt(76, 145, 'SUN', 'dg-text')}
    ${arr(128, 92, 250, 92, 'dg-line-gold dg-arrow-gold')}
    ${arr(128, 140, 250, 140, 'dg-line-gold dg-arrow-gold')}
    ${arr(128, 188, 250, 188, 'dg-line-gold dg-arrow-gold')}
    <rect x="308" y="92" width="380" height="96" fill="rgba(15,23,42,.13)" stroke="var(--line-strong)" stroke-dasharray="4 4"/>
    ${circle(308, 140, 48, 'dg-box-navy')}${txt(308, 144, 'Earth', 'dg-text-light')}
    ${line(308, 140, 308, 92, 'dg-line-teal')}${txt(296, 118, 'R_E', 'dg-mono', 'end')}
    <path d="M 608 32 A 315 240 0 0 1 608 248" fill="none" stroke="var(--accent)" stroke-width="2.2"/>
    ${line(308, 140, 620, 92, 'dg-line-accent')}
    ${line(308, 140, 626, 140, 'dg-line-soft')}
    ${line(308, 140, 620, 188, 'dg-line-accent')}
    ${circle(620, 92, 6, 'dg-box-accent')}${circle(626, 140, 7, 'dg-box-red')}${circle(620, 188, 6, 'dg-box-accent')}
    ${txt(420, 134, 'alpha = 8.70 deg', 'dg-mono')}
    ${txt(520, 82, 'r = 42,164 km', 'dg-mono')}
    ${txt(704, 144, 'GEO in Umbra', 'dg-text', 'start')}
    ${txt(704, 162, '2*alpha = 17.40 deg', 'dg-mono', 'start', 'style="font-size:10.5px"')}
    ${txt(410, 264, 'sin(alpha) = R_E / r = 6378 / 42164  =>  t_max = 1436.07 min * (17.40 / 360) = 69.4 min', 'dg-mono')}
  `, 'Maximum GEO solar eclipse duration geometry at equinox');

  /* 15 ─ m4-2: Solar eclipse vs Sun transit outage */
  D['eclipse-vs-outage'] = () => svg(820, 290, `
    ${txt(410, 24, '1. Satellite Solar Eclipse: Sun -> Earth -> Satellite (Power & Thermal Loss)', 'dg-text')}
    ${circle(88, 86, 30, 'dg-box-gold')}${txt(88, 90, 'Sun', 'dg-text')}
    <rect x="292" y="58" width="275" height="56" fill="rgba(15,23,42,.12)"/>
    ${circle(292, 86, 28, 'dg-box-navy')}${txt(292, 90, 'Earth', 'dg-text-light', 'middle', 'style="font-size:10px"')}
    ${box(470, 64, 130, 44, 'Satellite', 'Battery ON', 'dg-box-accent')}
    ${arr(124, 86, 258, 86, 'dg-line-gold dg-arrow-gold')}
    ${txt(698, 82, 'Remedy: Onboard battery', 'dg-mono', 'middle', 'style="font-size:10.5px"')}
    ${txt(698, 100, '+ heaters & MLI blankets', 'dg-sub')}

    ${line(24, 144, 796, 144, 'dg-line-soft')}
    ${txt(410, 170, '2. Sun Transit Outage: Sun -> Satellite -> Receiving Dish (Severe Thermal Noise)', 'dg-text')}
    ${circle(88, 232, 30, 'dg-box-gold')}${txt(88, 236, 'Sun', 'dg-text')}
    ${box(252, 210, 130, 44, 'Satellite', 'Power OK!', 'dg-box-teal')}
    <polygon points="560,232 240,192 240,272" fill="rgba(192,57,43,.09)" stroke="var(--red)" stroke-dasharray="4 4"/>
    ${box(560, 208, 152, 48, 'Rx Earth Station', 'C/N collapses!', 'dg-box-red')}
    ${arr(124, 232, 248, 232, 'dg-line-gold dg-arrow-gold')}
    ${arr(386, 232, 556, 232, 'dg-line-gold dg-arrow-gold')}
    ${txt(472, 222, 'Signal + Solar Noise', 'dg-mono', 'middle', 'style="font-size:10px"')}
    ${txt(714, 276, 'Remedy: Reroute traffic via spare satellite', 'dg-sub', 'end')}
  `, 'Alignment comparison between satellite solar eclipse and sun transit outage');

  /* 16 ─ m4-3: Doppler shift pass & S-curve */
  D['doppler-pass'] = () => svg(820, 290, `
    ${txt(250, 24, 'A. LEO Pass Radial Velocity Geometry', 'dg-text')}
    <path d="M 44 102 Q 245 42 446 102" fill="none" stroke="var(--accent)" stroke-width="2" stroke-dasharray="5 4"/>
    ${circle(92, 88, 8, 'dg-box-teal')}${arr(92, 88, 148, 76, 'dg-line-teal dg-arrow-teal')}
    ${circle(245, 72, 8, 'dg-box-gold')}${arr(245, 72, 302, 72, 'dg-line-gold dg-arrow-gold')}
    ${circle(398, 88, 8, 'dg-box-red')}${arr(398, 88, 450, 102, 'dg-line-gold dg-arrow-gold')}
    ${box(185, 222, 120, 44, 'Ground Station', 'f_r = f_t + df', 'dg-box')}
    ${arr(98, 96, 218, 220, 'dg-line-teal dg-arrow-teal')}
    ${line(245, 80, 245, 222, 'dg-line-soft')}
    ${arr(392, 96, 272, 220, 'dg-line dg-arrow')}
    ${txt(116, 166, 'Approaching', 'dg-mono', 'end', 'style="font-size:10px"')}
    ${txt(116, 182, 'v_r < 0 => +df', 'dg-sub', 'end')}
    ${txt(245, 148, 'theta=90 deg (df=0)', 'dg-mono', 'middle', 'style="font-size:10px"')}
    ${txt(374, 166, 'Receding', 'dg-mono', 'start', 'style="font-size:10px"')}
    ${txt(374, 182, 'v_r > 0 => -df', 'dg-sub', 'start')}

    ${line(486, 20, 486, 274, 'dg-line-soft')}
    ${txt(652, 24, 'B. Received Frequency f_r(t)', 'dg-text')}
    ${arr(524, 244, 524, 52, 'dg-line dg-arrow')}
    ${arr(524, 150, 790, 150, 'dg-line dg-arrow')}
    ${line(524, 86, 780, 86, 'dg-line-soft')}${line(524, 214, 780, 214, 'dg-line-soft')}
    <path d="M 532 88 C 618 88, 636 110, 654 150 C 672 190, 690 212, 778 212" fill="none" stroke="var(--accent)" stroke-width="2.8"/>
    ${txt(518, 90, 'f_t + df_max', 'dg-mono-muted', 'end')}
    ${txt(518, 153, 'f_t', 'dg-mono', 'end')}
    ${txt(518, 217, 'f_t - df_max', 'dg-mono-muted', 'end')}
    ${txt(788, 168, 'Time t', 'dg-sub', 'end')}
    ${txt(654, 266, 'df = -(f_t * v_r) / c', 'dg-mono')}
  `, 'Satellite Doppler frequency shift during an overhead pass');

  /* 17 ─ m5-1: Friis flux density & effective aperture */
  D['friis-flux'] = () => svg(820, 280, `
    ${box(34, 112, 134, 58, 'Transmitter', 'Power P_t, Gain G_t', 'dg-box-accent')}
    ${circle(210, 141, 6, 'dg-box-gold')}${txt(210, 166, 'EIRP = P_t*G_t', 'dg-mono')}
    <path d="M 350 74 A 160 160 0 0 1 350 208" fill="none" stroke="var(--line-strong)" stroke-dasharray="4 4"/>
    <path d="M 530 34 A 270 270 0 0 1 530 248" fill="none" stroke="var(--accent)" stroke-width="2"/>
    ${arr(216, 141, 558, 141, 'dg-line-accent dg-arrow-accent')}
    ${arr(216, 137, 544, 72, 'dg-line-soft dg-arrow')}
    ${arr(216, 145, 544, 210, 'dg-line-soft dg-arrow')}
    ${txt(386, 130, 'Range R (metres)', 'dg-mono')}
    ${txt(450, 50, 'Sphere area = 4*pi*R^2', 'dg-sub')}
    ${rect(558, 102, 26, 78, 'dg-box-teal', 6)}
    ${txt(571, 90, 'Effective Aperture A_e', 'dg-mono')}
    ${txt(571, 198, 'A_e = G_r * lambda^2 / (4*pi)', 'dg-mono', 'middle', 'style="font-size:10.5px"')}
    ${box(634, 112, 154, 58, 'Received Power', 'P_r = Phi * A_e', 'dg-box-teal')}
    ${arr(584, 141, 634, 141)}
    ${txt(410, 264, 'Phi = P_t*G_t / (4*pi*R^2)  =>  P_r = P_t*G_t*G_r * (lambda / (4*pi*R))^2 = P_t*G_t*G_r / L_fs', 'dg-mono')}
  `, 'Friis transmission equation from power flux density and effective aperture');

  /* 18 ─ m5-2: Three-stage receiver noise cascade */
  D['receiver-cascade'] = () => svg(820, 280, `
    <path d="M 48 92 L 72 128 L 96 92 M 72 128 V 156" fill="none" stroke="var(--ink)" stroke-width="2.2"/>
    ${txt(72, 176, 'Antenna', 'dg-text')}${txt(72, 194, 'Noise T_in (T_a)', 'dg-mono', 'middle', 'style="font-size:10.5px"')}
    ${line(150, 48, 150, 224, 'dg-line-accent', 'stroke-dasharray="5 4"')}
    ${txt(150, 38, 'Input Reference Plane', 'dg-mono', 'middle', 'style="font-size:10.5px"')}
    ${box(196, 98, 140, 64, 'Stage 1: RF LNA', 'Gain G_1, Temp T_1', 'dg-box-teal')}
    ${mixer(412, 130, 22)}
    ${txt(412, 92, 'Stage 2: Mixer', 'dg-text')}${txt(412, 174, 'G_2, T_2', 'dg-mono')}
    ${box(382, 204, 60, 28, 'LO', '', 'dg-box-soft')}${arr(412, 204, 412, 152)}
    ${box(488, 98, 146, 64, 'Stage 3: IF Amp', 'Gain G_3, Temp T_3', 'dg-box-accent')}
    ${box(678, 106, 114, 48, 'To Detector', 'Bandwidth B', 'dg-box-gold')}
    ${arr(72, 130, 196, 130)}${arr(336, 130, 390, 130)}${arr(434, 130, 488, 130)}${arr(634, 130, 678, 130)}
    ${txt(480, 260, 'T_s = T_in + T_1 + T_2 / G_1 + T_3 / (G_1 * G_2)   [all gains G_1, G_2 in linear ratios!]', 'dg-mono')}
  `, 'Three-stage cascaded satellite receiver for system noise temperature derivation');

  /* 19 ─ m5-3: Satellite link budget dB level diagram */
  D['link-budget-flow'] = () => svg(820, 290, `
    ${arr(56, 250, 56, 28, 'dg-line dg-arrow')}
    ${txt(46, 36, 'dBW', 'dg-mono', 'end')}
    ${line(56, 232, 780, 232, 'dg-line-soft')}
    <path d="M 80 120 L 175 46 L 245 58 L 535 196 L 640 132 L 750 132" fill="none" stroke="var(--accent)" stroke-width="3"/>
    ${circle(80, 120, 5, 'dg-box-accent')}${txt(86, 138, 'P_t (dBW)', 'dg-mono', 'start', 'style="font-size:10.5px"')}
    ${circle(175, 46, 5, 'dg-box-gold')}${txt(175, 32, 'EIRP = P_t + G_t - L_t', 'dg-mono', 'middle', 'style="font-size:10.5px"')}
    ${txt(388, 114, '- Free-Space & Atm Loss (-L)', 'dg-mono', 'middle', 'style="font-size:10.5px"')}
    ${circle(535, 196, 5, 'dg-box')}${txt(535, 216, 'At Rx Dish', 'dg-sub')}
    ${circle(640, 132, 5, 'dg-box-teal')}${txt(685, 120, 'Carrier C (dBW)', 'dg-mono')}
    ${txt(578, 152, '+ G_r', 'dg-mono')}
    ${line(620, 212, 770, 212, 'dg-line-gold')}
    ${txt(695, 226, 'Noise Floor N = k*T_s*B', 'dg-mono', 'middle', 'style="font-size:10px"')}
    ${line(620, 174, 770, 174, 'dg-line-soft')}
    ${txt(695, 188, 'Required C_min', 'dg-sub')}
    ${arr(756, 212, 756, 134, 'dg-line-teal dg-arrow-teal')}
    ${txt(748, 160, 'C/N (dB)', 'dg-mono', 'end', 'style="font-size:10.5px"')}
    ${arr(650, 174, 650, 134, 'dg-line-accent dg-arrow-accent')}
    ${txt(658, 156, 'Margin', 'dg-mono', 'start', 'style="font-size:10px"')}
    ${txt(420, 274, '(C/N)_dB = EIRP - L_total + (G/T) + 228.6 - 10*log10(B)', 'dg-mono')}
  `, 'Satellite link budget power-level diagram');

  /* 20 ─ m5-4: Rain attenuation slant path & site diversity */
  D['rain-diversity'] = () => svg(820, 280, `
    ${circle(720, 38, 10, 'dg-box-gold')}${txt(698, 42, 'Satellite (>10 GHz Ku/Ka)', 'dg-mono', 'end')}
    <rect x="92" y="102" width="250" height="72" rx="28" fill="rgba(2,132,199,.15)" stroke="var(--accent)" stroke-dasharray="5 3"/>
    ${txt(217, 132, 'Warm Rain Cell (T_m ~ 275 K)', 'dg-mono', 'middle', 'style="font-size:10.5px"')}
    ${txt(217, 150, 'Absorbs + Scatters + Emits Noise', 'dg-sub')}
    ${line(36, 232, 784, 232, 'dg-line')}
    ${line(60, 102, 360, 102, 'dg-line-soft')}${txt(62, 94, '0 deg C Isotherm Height h_R', 'dg-sub', 'start')}
    ${box(86, 198, 138, 34, 'Site A (In Heavy Rain)', '', 'dg-box-red', { fs1: 11 })}
    ${box(436, 198, 154, 34, 'Site B (Clear Sky, ~15 km)', '', 'dg-box-teal', { fs1: 11 })}
    ${arr(712, 44, 155, 198, 'dg-line-gold dg-arrow-gold')}
    ${arr(714, 46, 512, 198, 'dg-line-teal dg-arrow-teal')}
    ${arr(436, 215, 224, 215, 'dg-line-accent dg-arrow-accent')}
    ${txt(330, 208, ' Terrestrial Diversity Fiber Link ', 'dg-mono', 'middle', 'style="font-size:10px"')}
    ${txt(260, 186, 'Elevation El', 'dg-mono-muted')}
    ${txt(410, 264, 'Slant rain path L_s = (h_R - h_s) / sin(El)   |   Dual hit: Carrier C drops AND Sky Noise T_a rises!', 'dg-mono', 'middle', 'style="font-size:10.5px"')}
  `, 'Rain attenuation slant path and site diversity switching');

  /* 21 ─ m6-1: FM transmitter/receiver & FM-PM conversion */
  D['fm-chains'] = () => svg(820, 310, `
    ${tag(28, 22, '1. ANALOGUE FM TRANSMITTER & RECEIVER (WITH AMPLITUDE LIMITER)')}
    ${box(28, 34, 114, 44, 'Message m(t)', '+ Pre-emphasis', 'dg-box-soft')}
    ${box(164, 34, 118, 44, 'FM Modulator', 'f_i = f_c + k_f*m', 'dg-box-accent')}
    ${box(304, 34, 118, 44, 'Up-Conv + BPF', 'IF -> 6 GHz', 'dg-box')}
    ${box(444, 34, 118, 44, 'Saturated HPA', 'constant env.', 'dg-box-gold')}
    ${arr(142, 56, 164, 56)}${arr(282, 56, 304, 56)}${arr(422, 56, 444, 56)}

    ${box(28, 102, 114, 44, 'LNA + Mixer', '4 GHz -> IF', 'dg-box-teal')}
    ${box(164, 102, 118, 44, 'IF BPF + Amp', 'Carson BW', 'dg-box')}
    ${box(304, 102, 118, 44, 'Amplitude Limiter', 'clips AM noise', 'dg-box-accent')}
    ${box(444, 102, 128, 44, 'FM Discriminator', 'freq -> voltage', 'dg-box-gold')}
    ${box(594, 102, 124, 44, 'De-emphasis', 'recovered m(t)', 'dg-box-soft')}
    ${arr(142, 124, 164, 124)}${arr(282, 124, 304, 124)}${arr(422, 124, 444, 124)}${arr(572, 124, 594, 124)}

    ${line(24, 168, 796, 168, 'dg-line-soft')}
    ${tag(28, 190, '2. EQUIVALENCE BETWEEN FM AND PM MODULATORS')}
    ${box(44, 204, 130, 40, 'Message m(t)', '', 'dg-box-soft')}
    ${box(210, 204, 160, 40, 'Integrator (int m dt)', '', 'dg-box-teal')}
    ${box(406, 204, 160, 40, 'PM Modulator', '', 'dg-box-accent')}
    ${box(602, 204, 150, 40, 'FM Output Signal', '', 'dg-box-gold')}
    ${arr(174, 224, 210, 224)}${arr(370, 224, 406, 224)}${arr(566, 224, 602, 224)}

    ${box(44, 258, 130, 40, 'Message m(t)', '', 'dg-box-soft')}
    ${box(210, 258, 160, 40, 'Differentiator (dm/dt)', '', 'dg-box-teal')}
    ${box(406, 258, 160, 40, 'FM Modulator', '', 'dg-box-accent')}
    ${box(602, 258, 150, 40, 'PM Output Signal', '', 'dg-box-gold')}
    ${arr(174, 278, 210, 278)}${arr(370, 278, 406, 278)}${arr(566, 278, 602, 278)}
  `, 'FM transmitter and receiver chains and FM-PM conversion blocks');

  /* 22 ─ m6-2: BPSK vs QPSK constellations & I/Q modulator */
  D['bpsk-qpsk'] = () => svg(820, 280, `
    ${txt(135, 26, 'BPSK (1 bit/symbol)', 'dg-text')}
    ${arr(42, 136, 228, 136, 'dg-line dg-arrow')}${arr(135, 220, 135, 52, 'dg-line dg-arrow')}
    ${txt(238, 140, 'I', 'dg-mono')}${txt(135, 42, 'Q', 'dg-mono')}
    ${circle(75, 136, 7, 'dg-box-accent')}${txt(75, 118, '1 (180 deg)', 'dg-mono', 'middle', 'style="font-size:10px"')}
    ${circle(195, 136, 7, 'dg-box-teal')}${txt(195, 118, '0 (0 deg)', 'dg-mono', 'middle', 'style="font-size:10px"')}
    ${txt(135, 254, 'R_s = R_b  |  BW = 2*R_b', 'dg-mono', 'middle', 'style="font-size:10.5px"')}

    ${txt(385, 26, 'QPSK Gray-Coded (2 bits/symbol)', 'dg-text')}
    ${arr(292, 136, 478, 136, 'dg-line dg-arrow')}${arr(385, 220, 385, 52, 'dg-line dg-arrow')}
    ${txt(488, 140, 'I', 'dg-mono')}${txt(385, 42, 'Q', 'dg-mono')}
    <circle cx="385" cy="136" r="64" fill="none" stroke="var(--line-strong)" stroke-dasharray="4 4"/>
    ${circle(430, 91, 7, 'dg-box-teal')}${txt(446, 84, '00 (45 deg)', 'dg-mono', 'start', 'style="font-size:10px"')}
    ${circle(340, 91, 7, 'dg-box-accent')}${txt(326, 84, '01 (135 deg)', 'dg-mono', 'end', 'style="font-size:10px"')}
    ${circle(340, 181, 7, 'dg-box-gold')}${txt(326, 196, '11 (225 deg)', 'dg-mono', 'end', 'style="font-size:10px"')}
    ${circle(430, 181, 7, 'dg-box-blue')}${txt(446, 196, '10 (315 deg)', 'dg-mono', 'start', 'style="font-size:10px"')}
    ${txt(385, 254, 'R_s = R_b / 2  |  BW = R_b (Half BPSK!)', 'dg-mono', 'middle', 'style="font-size:10.5px"')}

    ${line(520, 20, 520, 264, 'dg-line-soft')}
    ${txt(670, 26, 'QPSK Quadrature Modulator', 'dg-text')}
    ${box(540, 112, 84, 48, 'Serial to', 'Parallel', 'dg-box-soft')}
    ${mixer(676, 78, 14)}${mixer(676, 194, 14)}
    ${box(652, 122, 48, 28, '-90 deg', '', 'dg-box-teal', { fs1: 10 })}
    ${circle(758, 136, 16, 'dg-box-gold')}${txt(758, 140, '+', 'dg-mono')}
    ${path('M624 124 H640 V78 H662', 'dg-line dg-arrow')}${txt(642, 66, 'I(t)', 'dg-mono-muted')}
    ${path('M624 148 H640 V194 H662', 'dg-line dg-arrow')}${txt(642, 214, 'Q(t)', 'dg-mono-muted')}
    ${arr(676, 122, 676, 92)}${arr(676, 150, 676, 180)}
    ${path('M690 78 H758 V120', 'dg-line dg-arrow')}${path('M690 194 H758 V152', 'dg-line dg-arrow')}
    ${txt(670, 254, 'Constant amplitude -> TWTA friendly', 'dg-sub')}
  `, 'BPSK and QPSK constellations and quadrature modulator');

  /* 23 ─ m6-3: FDMA vs TDMA vs CDMA resource planes */
  D['ma-comparison'] = () => svg(820, 270, `
    ${txt(145, 26, '1. FDMA (Frequency Bands)', 'dg-text')}
    ${arr(42, 216, 42, 46, 'dg-line dg-arrow')}${arr(42, 216, 252, 216, 'dg-line dg-arrow')}
    ${txt(30, 56, 'f', 'dg-mono')}${txt(258, 220, 't', 'dg-mono')}
    ${box(54, 62, 182, 36, 'Station A (f1)', '', 'dg-box-accent', { fs1: 11 })}
    ${box(54, 114, 182, 36, 'Station B (f2)', '', 'dg-box-teal', { fs1: 11 })}
    ${box(54, 166, 182, 36, 'Station C (f3)', '', 'dg-box-gold', { fs1: 11 })}
    ${txt(145, 109, 'guard band', 'dg-mono-muted', 'middle')}
    ${txt(145, 248, 'Needs HPA back-off (IMD)', 'dg-sub')}

    ${txt(412, 26, '2. TDMA (Time Slots)', 'dg-text')}
    ${arr(308, 216, 308, 46, 'dg-line dg-arrow')}${arr(308, 216, 518, 216, 'dg-line dg-arrow')}
    ${txt(296, 56, 'f', 'dg-mono')}${txt(524, 220, 't', 'dg-mono')}
    ${box(320, 62, 52, 140, 'Slot A', '', 'dg-box-accent', { fs1: 11 })}
    ${box(384, 62, 52, 140, 'Slot B', '', 'dg-box-teal', { fs1: 11 })}
    ${box(448, 62, 52, 140, 'Slot C', '', 'dg-box-gold', { fs1: 11 })}
    ${txt(412, 248, '1 carrier at a time (0 IMD, strict sync)', 'dg-sub')}

    ${txt(678, 26, '3. CDMA (Orthogonal PN Codes)', 'dg-text')}
    ${arr(574, 216, 574, 46, 'dg-line dg-arrow')}${arr(574, 216, 784, 216, 'dg-line dg-arrow')}
    ${txt(562, 56, 'f', 'dg-mono')}${txt(790, 220, 't', 'dg-mono')}
    ${rect(588, 62, 180, 140, 'dg-box-blue', 10)}
    ${txt(678, 114, 'Users A + B + C overlap', 'dg-text')}
    ${txt(678, 136, 'in full time & bandwidth', 'dg-sub')}
    ${txt(678, 162, 'Code c_A * c_B = 0', 'dg-mono')}
    ${txt(678, 248, 'Needs uplink power control (near-far)', 'dg-sub')}
  `, 'FDMA, TDMA and CDMA frequency-time resource allocation comparison');

  /* 24 ─ m6-4: TDMA frame & traffic burst anatomy */
  D['tdma-frame'] = () => svg(820, 290, `
    ${txt(410, 24, 'One Repeating TDMA Frame (Period T_f, e.g. 2 ms)', 'dg-text')}
    ${arr(36, 44, 784, 44, 'dg-line-accent dg-arrow-accent')}
    ${box(36, 58, 132, 54, 'Reference Burst', 'Frame sync timing', 'dg-box-gold')}
    ${rect(168, 58, 18, 54, 'dg-box-soft', 3)}${txt(177, 89, 'G', 'dg-mono-muted')}
    ${box(186, 58, 186, 54, 'Traffic Burst 1', 'Station 1', 'dg-box-accent')}
    ${rect(372, 58, 18, 54, 'dg-box-soft', 3)}${txt(381, 89, 'G', 'dg-mono-muted')}
    ${box(390, 58, 186, 54, 'Traffic Burst 2', 'Station 2', 'dg-box-teal')}
    ${rect(576, 58, 18, 54, 'dg-box-soft', 3)}${txt(585, 89, 'G', 'dg-mono-muted')}
    ${box(594, 58, 172, 54, 'Traffic Burst N', 'Station N', 'dg-box-blue')}
    ${rect(766, 58, 18, 54, 'dg-box-soft', 3)}${txt(775, 89, 'G', 'dg-mono-muted')}

    ${line(186, 112, 60, 174, 'dg-line-soft')}${line(372, 112, 760, 174, 'dg-line-soft')}
    ${txt(410, 162, 'Expanded Anatomy of One Traffic Burst', 'dg-text')}
    ${box(60, 174, 136, 56, 'CBR', 'Carrier & bit timing', 'dg-box-teal')}
    ${box(196, 174, 106, 56, 'UW', 'Unique word', 'dg-box-gold')}
    ${box(302, 174, 92, 56, 'TTY /SC', 'Ctrl + ID', 'dg-box-soft')}
    ${box(394, 174, 286, 56, 'User Information Payload', 'b = R_user * T_f bits', 'dg-box-accent')}
    ${box(680, 174, 80, 56, 'Guard', 'Time t_g', 'dg-box-red')}
    ${line(60, 244, 394, 244, 'dg-line-teal')}${txt(227, 260, 'Preamble Overhead (no user payload)', 'dg-mono', 'middle', 'style="font-size:10.5px"')}
    ${txt(577, 260, 'Efficiency eta = (Total Payload Bits / Total Frame Bits) * 100%', 'dg-mono', 'middle', 'style="font-size:10.5px"')}
  `, 'TDMA frame and expanded traffic burst structure');

  window.Diagrams = D;
})();
