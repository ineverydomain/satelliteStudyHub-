/* Extra PYQs decoded from MAKAUT PE-EC701B papers 2022-23, 2023-24, 2024-25.
   Loaded after data/m1..m6.js, before app.js flattens topics. */
(function () {
  'use strict';
  var mods = window.SAT.modules;
  function mod(id) { return mods.filter(function (m) { return m.id === id; })[0]; }
  function topic(id) {
    var found = null;
    mods.forEach(function (m) { m.topics.forEach(function (t) { if (t.id === id) found = t; }); });
    return found;
  }
  function add(id, pyqs) { var t = topic(id); if (t) pyqs.forEach(function (p) { t.pyqs.push(p); }); }

  /* ---- NEW TOPIC: phased array / electronic beam steering (2024-25 Q1XII) ---- */
  mod('m1').topics.push({
    id: 'm1-4', title: 'Phased Array Antennas & Electronic Beam Steering', minutes: 8,
    oneLiner: 'A phased array steers its beam by phasing N element radiators (no dish movement): element spacing d and progressive phase \u0394\u03c6 point the beam to sin\u03b8=\u03bb\u0394\u03c6/(2\u03c0d).',
    sections: [
      {
        h: 'Explanation: Steering Without Moving',
        html: `<p><strong>Phased array antenna:</strong> an array of N radiating elements (patches/antennas) fed through controllable phase shifters (or true-time-delay) and amplifiers. By imposing a progressive phase shift across elements, the summed wavefront tilts \u2014 the beam <strong>scans electronically</strong> without mechanical dish movement (2024-25 Q1XII). Used in modern satcom user terminals, radar, 5G/mmWave base stations and electronically steered user antennas (ESUA) tracking GEO/LEO satellites.</p>
        <ul><li><strong>Array gain:</strong> \u2248 N \u00d7 element gain (plus coherent combining); <strong>beamwidth</strong> narrows as aperture N\u00b7d grows.</li>
        <li><strong>Grating lobes:</strong> if spacing d &gt; \u03bb/2 (pressure/env dependent), unwanted secondary beams appear \u2014 design keeps d \u2248 \u03bb/2.</li></ul>`
      },
      {
        h: 'Derivation: Steering Angle from Phase Gradient',
        html: `<div class="deriv-box"><div class="deriv-title">Array-factor steering condition</div><ol class="deriv-steps">
          <li><span><strong>1. Path difference</strong> between adjacent elements spaced d toward direction &theta; (from broadside): extra path = d sin&theta;.</span><code class="eq-line">&Delta;L = d sin&theta;</code></li>
          <li><span><strong>2. Phase difference</strong> corresponding to path &Delta;L at wavelength &lambda;:</span><code class="eq-line">&Delta;\u03c6 = (2&pi;/\u03bb) &Delta;L = (2&pi;d/\u03bb) sin&theta;</code></li>
          <li><span><strong>3. Steering law</strong> (impose \u0394\u03c6 electronically):</span><code class="eq-line">sin&theta; = \u03bb &Delta;\u03c6 / (2&pi;d)</code></li>
          <li><span><strong>4. Scan range:</strong> |\u0394\u03c6|max=\u03c0 (180\u00b0 per element step) with d=\u03bb/2 gives |sin&theta|max=1 \u2192 \u00b190\u00b0 theoretical (practical scan \u00b160\u00b0 due to element pattern/grating).</span></li>
        </ol></div>`
      }
    ],
    diagram: { id: 'freq-bands', caption: 'Parabolic vs electronically steered array concept (see Earth-station dish topic)', note: 'No moving parts: phase shifters before each element tilt the summed wavefront.' },
    formula: { label: 'Electronic beam steering', expr: 'sin\u03b8 = \u03bb\u0394\u03c6/(2\u03c0d)   ·   \u0394\u03c6 = (2\u03c0d/\u03bb)sin\u03b8', note: 'Delay equivalent: true-time-delay \u03c4 = d sin\u03b8/c (wideband arrays need TTD, not only phase, to avoid beam squint).' },
    revision: ['Phased array: N elements + phase shifters steer beam electronically, no mechanical motion.', 'Steering law sin\u03b8=\u03bb\u0394\u03c6/(2\u03c0d); spacing ~\u03bb/2 avoids grating lobes.', 'Uses: satcom ESUA terminals, radar, mmWave/5G beamforming.'],
    video: { id: '1kEXSa1IVvI', t: '2:00', label: 'Antenna types for satellite Earth stations' },
    pyqs: [
      { q: 'In which type of antenna can the radiated beam be steered without actual physical movement of the antenna? (2024-25 Q1XII)', year: '2024-25', marks: 1, ans: '<p><strong>Phased-array antenna</strong>: beam direction is changed electronically by progressive phase shifts across array elements (sin\u03b8=\u03bb\u0394\u03c6/(2\u03c0d)), with no mechanical dish movement.</p>' },
      { q: 'Elements spaced d=\u03bb/2 are phased progressively by \u0394\u03c6=60\u00b0. Find steering angle from broadside.', year: '2024-25', marks: 1, ans: '<p><code>sin\u03b8 = \u03bb(60\u00b0 in rad=1.047)/(2\u03c0(\u03bb/2)) = 1.047/\u03c0 = 0.333 \u2192 \u03b8 \u2248 19.5\u00b0</code> from broadside.</p>' }
    ]
  });

  /* ---- m1-1 additions ---- */
  add('m1-1', [
    { q: 'INTELSAT stands for? First commercial satellite? INSAT-1A launched from where/when? (2023-24 Q1I,IX,VII)', year: '2023-24', marks: 1, ans: '<p><strong>INTELSAT</strong> = International Telecommunications Satellite Organization. <strong>First commercial communication satellite:</strong> Intelsat I “Early Bird” (1965). <strong>INSAT-1A:</strong> India\u2019s first domestic geostationary satellite, launched 10 April 1982 from <strong>Cape Canaveral, Florida, USA</strong> (by NASA Delta rocket).</p>' },
    { q: 'Which type of satellite amplifies transmitted signals before retransmitting to Earth? (2023-24 Q1IV)', year: '2023-24', marks: 1, ans: '<p><strong>Active satellite</strong> (powered transponder amplifies/translates/retransmits). Passive satellites (Echo-1, Moon) only reflect without amplification.</p>' },
    { q: 'Which satellites provide time and location information for vehicles/ships? (2022-23 Q1I)', year: '2022-23', marks: 1, ans: '<p><strong>Navigation satellites</strong> (MEO GNSS constellations: GPS, GLONASS, Galileo, NavIC) providing position, navigation and timing (PNT) in L-band.</p>' }
  ]);

  /* ---- m1-2 additions ---- */
  add('m1-2', [
    { q: 'What frequency/antenna factors does free-space loss depend on? How does it vary with distance & frequency? (2024-25 Q4b / 2022-23 Q1X)', year: '2024-25', marks: 5, ans: '<p><code>L<sub>fs</sub>=(4\u03c0Rf/c)<sup>2</sup></code>, <code>L<sub>fs,dB</sub>=20log(4\u03c0R/\u03bb)=20logR+20logf+const</code>. Depends on <strong>distance R and frequency f</strong> (for fixed antenna gains): \u221dR<sup>2</sup>f<sup>2</sup> \u2014 doubling either adds 6.02 dB loss. (With fixed physical dish size, gain \u221df<sup>2</sup> partly compensates.)</p>' }
  ]);

  /* ---- m1-3 additions ---- */
  add('m1-3', [
    { q: 'Russia launched most satellites in which orbit? Earth coverage maximum in which orbit? (2024-25 Q1IV,V)', year: '2024-25', marks: 1, ans: '<p>Russia extensively used <strong>highly elliptical Molniya orbits</strong> (12 h, i\u224863.4\u00b0, apogee dwell over northern latitudes). Largest single-satellite instantaneous Earth coverage is <strong>GEO</strong> (\u224842.4% of surface, \u03b8\u224881.3\u00b0). Coverage in degree for GEO: half-angle \u2248<strong>81.3\u00b0</strong> (arc 162.6\u00b0) at zero elevation.</p>' },
    { q: 'Possible range of inclination? Apogee/perigee if difference 4000 km & major axis 16000 km? (2022-23 Q1II,XI)', year: '2022-23', marks: 1, ans: '<p>Inclination <strong>0\u00b0 to 180\u00b0</strong> (0 equatorial prograde, 90\u00b0 polar, &gt;90\u00b0 retrograde). Ellipse: r<sub>a</sub>+r<sub>p</sub>=major axis=16000, r<sub>a</sub>&minus;r<sub>p</sub>=4000 \u2192 <strong>r<sub>a</sub>=10000 km, r<sub>p</sub>=6000 km</strong> (radii from centre; heights subtract R<sub>E</sub>).</p>' },
    { q: 'Height for rotation equal to Earth\u2019s? Earth-to-Earth delay via GEO? (2023-24 Q1X,XI)', year: '2023-24', marks: 1, ans: '<p>GEO altitude <strong>\u224835,786 km</strong> (r=42,164 km, T=1 sidereal day). One Earth\u2192GEO\u2192Earth hop \u2248 2h/c \u2248 <strong>239\u2013270 ms</strong> slant-dependent (reply \u2248480 ms).</p>' }
  ]);

  /* ---- m2-1 additions ---- */
  add('m2-1', [
    { q: 'Satellite circular orbit altitude 9573 km: velocity? (2024-25 Q1XI)', year: '2024-25', marks: 1, ans: '<p><code>r=6378+9573=15951 km; v=\u221a(\u03bc/r)=\u221a(398600.5/15951)=5.00 km/s</code>.</p>' }
  ]);

  /* ---- m2-2 additions ---- */
  add('m2-2', [
    { q: 'Conditions for geostationary orbit [5] and Kepler laws [5] \u2014 full-paper versions. (2022-23 Q2,Q3)', year: '2022-23', marks: 5, ans: '<p><strong>GEO conditions:</strong> circular (e=0), equatorial (i=0\u00b0), prograde eastward, T=1 sidereal day 86164 s, h\u224835786 km (r=42164 km). <strong>Kepler:</strong> (1) ellipse, Earth at focus; (2) equal areas in equal times (fast perigee, slow apogee); (3) T<sup>2</sup>=(4\u03c0<sup>2</sup>/\u03bc)a<sup>3</sup>.</p>' }
  ]);

  /* ---- m2-4 additions ---- */
  add('m2-4', [
    { q: 'In which plane is elevation angle measured? (2022-23 Q1VII)', year: '2022-23', marks: 1, ans: '<p>Elevation is measured in the <strong>vertical plane</strong> containing the station\u2013satellite line of sight, upward from the local horizontal plane (0\u00b0 horizon to 90\u00b0 zenith). Azimuth is the horizontal-plane angle.</p>' }
  ]);

  /* ---- m3-2 additions ---- */
  add('m3-2', [
    { q: 'Functional blocks of bent-pipe transponder [5] \u2014 paper wording. (2024-25 Q2)', year: '2024-25', marks: 5, ans: '<p>Rx antenna \u2192 Rx bandpass filter \u2192 LNA \u2192 down-converter (mixer+LO) \u2192 IMUX channel filters \u2192 per-channel HPA (TWTA/SSPA) \u2192 OMUX \u2192 Tx antenna. Transparent: filters/translates/amplifies RF waveform without demodulating bits; uplink noise passes to downlink.</p>' },
    { q: 'Which converter converts IF to desired RF band? (2024-25 Q1VI)', year: '2024-25', marks: 1, ans: '<p><strong>Up-converter</strong> (mixer + LO + RF bandpass filter) at Earth-station transmitter (and IF\u2192RF stage in double-conversion transponder).</p>' }
  ]);

  /* ---- m3-3 additions ---- */
  add('m3-3', [
    { q: 'Isotropic antenna for TT&C likely used in which phase? Which subsystem keeps antenna pointed to fixed Earth point? (2022-23 Q1III,VIII)', year: '2022-23', marks: 1, ans: '<p><strong>Launch/early orbit &amp; emergency phase</strong> (before attitude lock / if tumbling): omni/isotropic coverage so TT&C link is never lost. Antenna pointing to fixed Earth point is ensured by <strong>AOCS (attitude &amp; orbit control)</strong>, esp. attitude control.</p>' },
    { q: '___ detects satellite signal relayed from feed, amplifies and downconverts frequency. (2023-24 Q1V)', year: '2023-24', marks: 1, ans: '<p><strong>LNB (Low-Noise Block downconverter)</strong> at dish feed: LNA + LO + mixer + IF amp combined, amplifies weak downlink with low noise and downconverts to L-band IF.</p>' }
  ]);

  /* ---- m3-4 additions ---- */
  add('m3-4', [
    { q: 'Orbital effects on satellite performance [10] & perturbation effects on link. (2024-25 Q9a / 2023-24 Q10b)', year: '2024-25', marks: 10, ans: '<p>Earth oblateness/triaxiality \u2192 E-W longitude drift; Sun/Moon gravity \u2192 N-S inclination drift (figure-8); solar radiation pressure \u2192 eccentricity/range variation; LEO drag \u2192 decay. Link effects: fixed-dish pointing loss (C/N drop), footprint wander, slant-range/Doppler variation, propellant consumption for station-keeping (life limit). Correct via TT&C tracking + E-W/N-S thruster burns.</p>' },
    { q: 'Which factor does NOT contribute to GEO drift? (2023-24 Q1III)', year: '2023-24', marks: 1, ans: '<p><strong>Atmospheric drag</strong> at GEO altitude is negligible (contributors are equatorial ellipticity, lunisolar gravity, solar radiation pressure). Wording options vary by key; drag is the standard non-contributor at 35,786 km.</p>' }
  ]);

  /* ---- m3-5 additions ---- */
  add('m3-5', [
    { q: '30 m antenna uplink gain at 6/4 GHz; same gain at 30/20 GHz \u2014 size? (2022-23 Q1XII)', year: '2022-23', marks: 1, ans: '<p>Use uplink freqs 6 &amp; 30 GHz, D<sub>1</sub>f<sub>1</sub>=D<sub>2</sub>f<sub>2</sub>: <strong>D<sub>2</sub>=30\u00d76/30=6 m</strong>.</p>' }
  ]);

  /* ---- m4 additions ---- */
  add('m4-1', [
    { q: 'When is Sun Transit Outage? When is eclipse duration maximum? (2024-25 Q1I / 2022-23 Q1IV)', year: '2024-25', marks: 1, ans: '<p><strong>Sun outage:</strong> when Sun aligns behind GEO satellite in receiving dish beam (near equinoxes, minutes/day). <strong>Eclipse max:</strong> at <strong>equinoxes</strong> (Mar/Sep) when GEO passes through centre of Earth shadow \u2014 t<sub>max</sub>\u224869.4 min.</p>' },
    { q: 'When communication satellite passes into Earth shadow, temperature drops to about ___ K? Equivalent temp of SUN? (2023-24 Q1VIII / 2022-23 Q1V)', year: '2023-24', marks: 1, ans: '<p>Unprotected surfaces can plunge toward <strong>\u2248100\u2013173 K</strong> (\u2248\u2212100\u00b0C swing quoted, design-dependent; heaters/MLI prevent full drop). Solar noise source brightness in outage is thousands of K (Sun photosphere \u2248<strong>5800 K</strong> blackbody equivalent).</p>' },
    { q: 'Which battery used by older satellites? (2023-24 Q1VI)', year: '2023-24', marks: 1, ans: '<p><strong>Nickel&ndash;cadmium (NiCd)</strong> rechargeable batteries (later NiH<sub>2</sub>, now Li-ion). Rated by eclipse energy E<sub>rated</sub>\u2265Pt<sub>ec</sub>/(\u03b7DOD).</p>' }
  ]);

  /* ---- m5-1 additions ---- */
  add('m5-1', [
    { q: 'Flux density: isotropic 200 W at equator \u2014 at 1000 km and at GEO? Difference dB? (2024-25 Q7b, GEO alt given 35768 km)', year: '2024-25', marks: 5, ans: '<p>\u03a6=P<sub>t</sub>G<sub>t</sub>/(4\u03c0R<sup>2</sup>), isotropic G=1. At 1000 km: <code>\u03a6=200/(4\u03c0(10<sup>6</sup>)<sup>2</sup>)=1.59\u00d710<sup>&minus;11</sup> W/m<sup>2</sup></code> (&minus;107.98 dBW/m<sup>2</sup>). At GEO slant/altitude 35768 km: <code>\u03a6=200/(4\u03c0(3.5768\u00d710<sup>7</sup>)<sup>2</sup>)=1.24\u00d710<sup>&minus;14</sup> W/m<sup>2</sup></code> (&minus;139.05 dBW/m<sup>2</sup>). Difference = 20log(35768/1000)=<strong>31.07 dB lower at GEO</strong>.</p>' },
    { q: 'Effective aperture of ideal isotropic antenna? (2024-25 Q1IX)', year: '2024-25', marks: 1, ans: '<p>G<sub>r</sub>=1 \u2192 <strong>A<sub>e</sub>=\u03bb<sup>2</sup>/(4\u03c0)</strong> m<sup>2</sup>.</p>' },
    { q: 'Deduce Friis equation in clear air and rainy condition. (2024-25 Q7a, 10 marks)', year: '2024-25', marks: 10, ans: '<p><strong>Clear:</strong> \u03a6=P<sub>t</sub>G<sub>t</sub>/(4\u03c0R<sup>2</sup>); A<sub>e</sub>=G<sub>r</sub>\u03bb<sup>2</sup>/(4\u03c0); P<sub>r</sub>=P<sub>t</sub>G<sub>t</sub>G<sub>r</sub>(\u03bb/4\u03c0R)<sup>2</sup>, L<sub>fs,dB</sub>=20log(4\u03c0R/\u03bb). <strong>Rain:</strong> subtract A<sub>rain</sub> (dB) from carrier and add sky-noise penalty 10log(T<sub>rain</sub>/T<sub>clear</sub>): (C/N)<sub>rain</sub>=(C/N)<sub>clear</sub>&minus;A<sub>rain</sub>&minus;\u0394N. Rain both absorbs/scatters carrier and emits thermal noise.</p>' }
  ]);

  /* ---- m5-3 additions ---- */
  add('m5-3', [
    { q: 'EIRP: 1 W at 6 GHz, gain 35 dB? And 10 W with 20 dB gain? (2024-25 Q1II,VII)', year: '2024-25', marks: 1, ans: '<p>EIRP(dBW)=P<sub>t</sub>(dBW)+G<sub>t</sub>(dBi). (a) 1 W=0 dBW +35 = <strong>35 dBW</strong> (3.16 kW). (b) 10 W=10 dBW +20 = <strong>30 dBW</strong> (1 kW). Frequency does not enter EIRP directly.</p>' },
    { q: 'C/N at receiver depends on uplink, downlink, or both? Quality measured by ___ ratio? (2024-25 Q1VIII / 2023-24 Q1XII)', year: '2024-25', marks: 1, ans: '<p><strong>Both</strong> (transparent transponder): 1/\u03b3<sub>tot</sub>=1/\u03b3<sub>u</sub>+1/\u03b3<sub>d</sub>. Space-link quality measured by <strong>C/N</strong> (carrier-to-noise ratio, or C/N<sub>0</sub>/E<sub>b</sub>/N<sub>0</sub> equivalents).</p>' },
    { q: 'Downlink C/N numerical: GEO Pt=5 W, Gt=28 dB, 4 GHz, Rx dish 3.6 m \u03b7=0.7, losses 2 dB, Tsys=350 K, B=18 MHz. Find carrier & C/N at receiver input. (2024-25 Q11b)', year: '2024-25', marks: 8, ans: '<p>Assume near-vertical GEO range R=35786 km (state assumption). EIRP=10log5+28=34.99 dBW. \u03bb=0.075 m; G<sub>r</sub>=0.7(\u03c0\u00d73.6/0.075)<sup>2</sup>=15917=42.02 dBi. L<sub>fs</sub>=20log(4\u03c0R/\u03bb)=195.54 dB. C=34.99&minus;195.54&minus;2+42.02=<strong>&minus;120.53 dBW</strong>. N=kTB=1.38\u00d710<sup>&minus;23</sup>\u00d7350\u00d718\u00d710<sup>6</sup>=8.69\u00d710<sup>&minus;14</sup> W=<strong>&minus;130.61 dBW</strong>. <strong>C/N=10.08 dB</strong> (\u224810 dB).</p>' },
    { q: 'Expression for C/N at demodulator input in terms of received power & system noise temp. (2024-25 Q11a)', year: '2024-25', marks: 7, ans: '<p>C=P<sub>r</sub> (downlink carrier after gains/losses); N<sub>0</sub>=kT<sub>s</sub>; (C/N<sub>0</sub>)=C/(kT<sub>s</sub>), (C/N)=(C/N<sub>0</sub>)/B. In dB: (C/N)=EIRP&minus;L+G<sub>r</sub>&minus;10log(kT<sub>s</sub>B) = EIRP&minus;L+G/T+228.6&minus;10logB. Demodulator input C/N equals receiver-input C/N (referenced consistently).</p>' }
  ]);

  /* ---- m6-1 additions (pre-emphasis missing topic) ---- */
  add('m6-1', [
    { q: 'Purpose of pre-emphasis and de-emphasis in FM transmission? (2024-25 Q5)', year: '2024-25', marks: 5, ans: '<p>Audio/message noise after FM demodulation is triangular (HF-weighted). <strong>Pre-emphasis</strong> at transmitter boosts HF components before modulation (deviation \u221d boosted m(t)); <strong>de-emphasis</strong> at receiver is complementary low-pass restoring flat response while attenuating HF demodulator noise \u2014 net SNR improvement in FM audio/TV sound links. Standard time constants: 75 \u03bcs (Americas FM) / 50 \u03bcs (broadcast TV/Europe).</p>' }
  ]);

  /* ---- m6-3 additions ---- */
  add('m6-3', [
    { q: 'In which multiple-access technique can each earth station access only a small part of transponder bandwidth? (2024-25 Q1III)', year: '2024-25', marks: 1, ans: '<p><strong>FDMA</strong>: transponder bandwidth subdivided into small frequency sub-bands/carriers per station (guard-banded). (TDMA instead time-shares the full carrier intermittently.)</p>' },
    { q: 'Which multiple-access technique suitable only for digital? RF channel divided into smaller bands is ___. (2022-23 Q1VI / 2023-24 Q1II)', year: '2022-23', marks: 1, ans: '<p>Dividing RF channel into smaller frequency bands = <strong>FDMA</strong> (works analog+digital). Digital-only among classic schemes: <strong>TDMA</strong> (burst/digital framing; CDMA also digital spread typically). State exam-expected TDMA.</p>' }
  ]);
})();
