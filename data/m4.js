window.SAT = window.SAT || { modules: [], addModule(m) { this.modules.push(m); } };
window.SAT.addModule({
  id: 'm4', num: '04', title: 'Typical Phenomena in Satellite Communication', short: 'Phenomena',
  color: '#b45309', grad: 'linear-gradient(135deg,#451a03,#b45309)', soft: '#fef3c7',
  blurb: 'Solar eclipse duration & remedies, sun transit outage, and Doppler shift derivation (df = -f*v_r/c).',
  description: 'GEO eclipse occurs near equinoxes when Earth shadow blocks solar panels for up to 69.4 min; sun outage is solar noise entering ground dish; Doppler from changing range rate.',
  topics: [
    {
      id: 'm4-1', title: 'Solar Eclipse on Satellite: Duration Derivation, Effects & Remedies', minutes: 9,
      oneLiner: 'At equinox a GEO satellite passes through Earth\u2019s cylindrical shadow for maximum 69.4 min; solar arrays deliver zero power, so batteries and heaters must sustain the spacecraft until sunrise.',
      sections: [
        {
          h: 'Definitions & Eclipse Geometry',
          html: `<ul>
            <li><strong>Solar Eclipse (Spacecraft):</strong> Period when the satellite enters Earth\u2019s shadow (umbra) aligned Sun\u2013Earth&ndash;Satellite and photovoltaic arrays receive no sunlight. For GEO, eclipses cluster around the <strong>vernal/autumnal equinoxes</strong> (Mar 21 &amp; Sep 23) when the Sun lies in equatorial plane.</li>
            <li><strong>Umbra vs Penumbra:</strong> Umbra = total shadow where Sun completely blocked; Penumbra = partial shadow where only part of solar disc blocked. Exam calculation assumes <strong>cylindrical shadow</strong> (parallel solar rays, Sun at infinity) and a circular GEO orbit passing through shadow centre.</li>
            <li><strong>Effects:</strong> (1) Solar array output \u2192 0, battery discharges to power payload/heaters; (2) Sharp thermal transient: external surfaces cool rapidly, heaters switch ON to hold batteries/electronics within survival limits; (3) No direct effect on RF link quality while battery holds bus voltage.</li>
            <li><strong>Remedies:</strong> (1) Oversize battery energy: <code>E_rated &ge; (P &times; t_ec)/(&eta;_d &times; DOD)</code>; (2) Pre-charge batteries before predicted eclipse, shed non-essential loads; (3) Thermal design: Multi-Layer Insulation (MLI), low-conductance mounts, survival heaters.</li>
          </ul>`
        },
        {
          h: 'Derivation: Maximum GEO Eclipse Duration (2024-25 Q9b)',
          html: `<div class="deriv-box"><div class="deriv-title">Cylindrical-shadow geometry at equinox</div><ol class="deriv-steps">
            <li><span><strong>1. Right-triangle at shadow edge:</strong> Earth centre O, Earth's radius <code>R_E = 6,378 km</code> (use 6,378 km), GEO radius <code>r = 42,164 km</code>, half-angle <code>&alpha;</code> between eclipse centre &amp; shadow boundary satisfies <code>sin &alpha; = R_E / r</code>.</span><code class="eq-line">sin&alpha; = R_E / r = 6378 / 42164 = 0.15127 &nbsp;&rArr;&nbsp; &alpha; = sin&#8315;&#185;(0.15127) &asymp; 8.70&deg;</code></li>
            <li><span><strong>2. Angular fraction in shadow:</strong> Total shadow sweep is <code>2&alpha; = 17.40&deg;</code> out of <code>360&deg;</code> per orbit.</span><code class="eq-line">t_eclipse / T = 2&alpha; / 360&deg; = 17.40&deg; / 360&deg;</code></li>
            <li><span><strong>3. Substitute sidereal period:</strong> <code>T = 86,164.09 s = 1,436.07 min</code>.</span><code class="eq-line">t_eclipse &asymp; 1,436.07 &times; (17.40 / 360) &asymp; 69.4 min</code></li>
            <li><span><strong>4. General orbit:</strong></span><code class="eq-line">t_max = (T / &pi;) sin&#8315;&#185;(R_E / r)   &nbsp;[cylindrical shadow approx.]</code></li>
          </ol></div>
          <p><strong>Note:</strong> Real conical-shadow + finite solar disc reduces full umbra slightly and penumbra transitions soften ingress/egress, but MAKAUT expects <strong>69.4 min</strong> as maximum GEO figure.</p>`
        }
      ],
      diagram: { id: 'eclipse-geometry', caption: 'GEO equinox eclipse geometry: sin(alpha) = R_E / r', note: 'Draw Sun rays parallel, Earth shadow cylinder, GEO arc inside shadow swept by 2*alpha. Mark R_E perpendicular at shadow edge.' },
      formula: { label: 'Maximum eclipse duration', expr: 'sin\u03b1 = R_E / r   \u00b7   t_eclipse = T \u00d7 (2\u03b1 / 360\u00b0)   \u00b7   t_max(GEO) \u2248 69.4 min', note: 'Use <strong>T = 1,436.07 min</strong> (sidereal). Outside equinox season the Sun is offset from equatorial plane and GEO misses shadow entirely.' },
      sim: 'sim-eclipse',
      example: {
        title: 'MAKAUT 2024-25 Q9(b): Maximum GEO eclipse duration',
        q: 'Calculate the maximum duration of solar eclipse for a geostationary satellite. Given R_E = 6,378 km, orbital radius r = 42,164 km, T = 1,436.07 min. Assume cylindrical shadow and sunlight parallel.',
        steps: [
          'Half-angle: <code>&alpha; = sin&#8315;&#185;(6378/42164) = 8.70&deg;</code>.',
          'Full shadow angle: <code>2&alpha; = 17.40&deg;</code>.',
          'Duration: <code>t = 1436.07 &times; 17.40/360 = 69.4 min</code>.'
        ],
        ans: 't_max = 69.4 minutes per equinox orbit'
      },
      revision: [
        'GEO eclipse season = near equinoxes only (Mar/Sep). Outside season satellite misses Earth shadow.',
        'sin(alpha)=R_E/r; alpha=8.70 deg; t_max=69.4 min (17.4 deg of 360 deg orbit).',
        'Remedies: big eclipse battery (rated by P*t/(eta*DOD)), load shedding, survival heaters/MLI.'
      ],
      video: { id: 'pvmhhmCL6Kc', t: '0:30', channel: 'Lecture Series by Sachin Ruikar', label: 'Eclipse duration calculation and satellite eclipse effects' },
      pyqs: [
        { q: 'Calculate the maximum duration of solar eclipse for a geostationary satellite given Earth radius 6,378 km and orbital radius 42,164 km.', year: '2024-25', marks: 5, ans: '<p>Assume cylindrical shadow (parallel rays), circular GEO orbit through centre of shadow at equinox. In right triangle at shadow edge, <code>sin&alpha; = R_E/r = 6378/42164 = 0.1513 &rArr; &alpha; = 8.70&deg;</code>. Satellite traverses <code>2&alpha; = 17.40&deg;</code> of <code>360&deg;</code> orbit. With <code>T = 1436.07 min</code> (sidereal day): <code>t_eclipse = 1436.07 &times; 17.40/360 = 69.4 min</code>. This is the seasonal maximum; outside equinox season eclipses shorten/disappear.</p>' },
        { q: 'What is the effect of solar eclipse on a satellite and how is it remedied?', year: '2022-23', marks: 1, ans: '<p><strong>Effect:</strong> Earth blocks sunlight, solar array generates no power, battery discharges and spacecraft cools.</p><p><strong>Remedies:</strong> Sized rechargeable battery, pre-charging &amp; load management, heaters + multilayer insulation. Battery rating: <code>E<sub>rated</sub> &ge; P&middot;t<sub>eclipse</sub>/(&eta;<sub>d</sub>&middot;DOD)</code>.</p>' },
        { q: 'Why do GEO satellites experience eclipse only near equinoxes?', year: 'Practice Bank', marks: 2, ans: '<p>Earth&rsquo;s axis is tilted ~23.4&deg; to its orbital plane, so the Sun declination varies \u00b15023.4&deg; through year. Only near equinoxes (Sun declination ~0&deg;, in equatorial plane) does Earth\u2019s shadow cylinder intercept the GEO equatorial orbital ring. At solstices shadow passes above/below GEO orbit.</p>' }
      ]
    },
    {
      id: 'm4-2', title: 'Sun Transit Outage vs Solar Eclipse: Effects & Remedies', minutes: 7,
      oneLiner: 'Eclipse hits the satellite (power loss, solved by batteries); sun outage hits the ground receiver (Sun\u2019s thermal noise overwhelms carrier, solved by rerouting traffic).',
      sections: [
        {
          h: 'Definitions & Alignment Comparison',
          html: `<ul>
            <li><strong>Sun Transit Outage (Sun Outage / Solar Transit Interference):</strong> Brief period (few min/day for several consecutive days, twice yearly near equinox) when the Sun aligns directly behind the GEO satellite as seen from a ground dish. The Sun, a broadband thermal radio source, falls inside the antenna main beam (or sidelobes), raising antenna noise temperature <code>T_a</code> to thousands of kelvin and collapsing received C/N.</li>
            <li><strong>Key distinction:</strong> Solar eclipse affects the <em>spacecraft power/thermal bus</em>; sun outage affects the <em>ground receiver noise floor</em>. One is solved onboard, other by network operations.</li>
          </ul>
          <div class="table-wrap"><table class="data-table"><thead><tr><th>Point</th><th>Satellite Solar Eclipse</th><th>Sun Transit Outage</th></tr></thead><tbody>
            <tr><td><strong>Alignment</strong></td><td>Sun &rarr; Earth &rarr; Satellite</td><td>Sun &rarr; Satellite &rarr; Earth station</td></tr>
            <tr><td><strong>Main Cause</strong></td><td>Earth&rsquo;s shadow blocks sunlight to arrays</td><td>Antenna beam contains Sun; solar microwave noise floods LNA</td></tr>
            <tr><td><strong>Effect</strong></td><td>Array power = 0; battery discharge; cooling</td><td><code>T_sys</code> spikes; C/N plummets; possible loss of lock</td></tr>
            <tr><td><strong>Typical Duration</strong></td><td>Up to ~69.4 min/orbit at equinox GEO</td><td>~2&ndash;10 min/day for ~5&ndash;10 affected days (depends on beamwidth/location)</td></tr>
            <tr><td><strong>Remedy</strong></td><td>Battery + heaters + load shedding</td><td>Predict &amp; schedule around event; reroute via second satellite/site; accept brief outage (bigger battery cannot help)</td></tr>
          </tbody></table></div>`
        }
      ],
      diagram: { id: 'eclipse-vs-outage', caption: 'Sun-Earth-Satellite eclipse vs Sun-Satellite-Ground-station sun outage', note: 'For 5 marks, draw BOTH alignments side by side and label affected equipment: satellite power in top, ground receiver noise in bottom.' },
      formula: { label: 'Outage C/N collapse', expr: 'T_sys = T_a(sun) + T_e \u2192\u2192 \u2191\u2191   \u00b7   (C/N) \u221d 1 / (k T_sys B)  \u2193\u2193', note: 'No ground-station electronics upgrade removes solar noise physically inside the beam \u2014 <strong>diversity rerouting</strong> is the operational fix.' },
      example: {
        title: 'Order-of-magnitude sun-outage noise penalty',
        q: 'A receiver normally has T_sys = 150 K. During sun transit, solar noise raises antenna temperature so T_sys becomes 3,000 K. Find degradation in C/N (dB) with unchanged carrier power.',
        steps: [
          'C/N is inversely proportional to T_sys (linear): <code>ratio = 150 / 3000 = 0.05</code>.',
          'In dB: <code>10 log<sub>10</sub>(0.05) = &minus;13.0 dB</code>.'
        ],
        ans: 'C/N drops by 13.0 dB during sun transit'
      },
      revision: [
        'Eclipse: Sun-Earth-Satellite (satellite power problem -> battery).',
        'Sun outage: Sun-Satellite-Ground (ground noise problem -> reroute/schedule).',
        'Both peak near equinoxes because Sun crosses equatorial plane.'
      ],
      video: { id: 'N1f6HSf90kI', t: '0:30', channel: 'Lecture Series by Sachin Ruikar', label: 'Eclipse effects vs Sun transit outage in satellite communication' },
      pyqs: [
        { q: 'Differentiate between solar eclipse on satellite and sun transit outage with neat alignment diagrams and remedies.', year: '2022-23', marks: 5, ans: '<p><strong>Solar eclipse:</strong> Alignment Sun\u2013Earth\u2013Satellite; Earth&rsquo;s shadow deprives solar arrays of power for up to ~69.4 min; battery discharges, heaters maintain temperature. Remedy: <em>onboard</em> battery sizing, pre-charge, load shedding, MLI/heater thermal design.</p><p><strong>Sun transit outage:</strong> Alignment Sun\u2013Satellite\u2013Ground station; Sun&rsquo;s thermal radio noise enters dish main beam, antenna/system noise temperature skyrockets and C/N collapses for minutes per day near equinoxes. Remedy: <em>network operations</em> \u2014 accurately predict event, schedule critical traffic outside window, or reroute via unaffected satellite/earth station. A larger satellite battery does not help.</p>' },
        { q: 'What is sun transit outage? State its cause, duration and remedy.', year: '2025-26', marks: 5, ans: '<p>Sun transit outage occurs when the Sun passes directly behind a GEO satellite along the line of sight from a ground station, so intense solar microwave noise floods the receiving antenna beam (<code>T_a</code> and thus <code>T_sys</code> surge, C/N falls, BER/loss of lock). It occurs for a few minutes on consecutive days near equinoxes (~2\u201310 min/day). Remedy: predict and schedule around it, increase fade margin if possible, or reroute traffic through a second satellite/ground site outside the solar beam.</p>' },
        { q: 'Explain why a sun outage cannot be solved by installing a larger satellite battery.', year: 'Practice Bank', marks: 2, ans: '<p>Sun outage is caused by external solar radio noise entering the <em>ground receiver</em>, not by spacecraft power loss; satellite remains fully powered. Extra onboard battery changes neither ground antenna noise temperature nor C/N. Only diversity routing/scheduling helps.</p>' }
      ]
    },
    {
      id: 'm4-3', title: 'Doppler Frequency Shift: Derivation & LEO Compensation', minutes: 8,
      oneLiner: 'A moving satellite changes slant range so the received carrier shifts by df = -f*v_r/c: approach raises frequency, recession lowers it, and overhead pass (v_r=0) gives zero shift.',
      sections: [
        {
          h: 'Definitions & Sign Convention',
          html: `<ul>
            <li><strong>Doppler Shift (&Delta;f):</strong> Difference between received carrier frequency <code>f_r</code> and transmitted carrier frequency <code>f_t</code> caused by relative radial motion between satellite and ground station: <code>&Delta;f = f_r &minus; f_t</code>.</li>
            <li><strong>Radial Velocity (<code>v_r = dR/dt</code>):</strong> Line-of-sight component of relative velocity along station\u2013satellite path. <strong>Positive v_r = receding</strong> (range increasing, <code>&Delta;f &lt; 0</code>); <strong>negative v_r = approaching</strong> (range decreasing, <code>&Delta;f &gt; 0</code>); <strong>exactly overhead (<code>&theta;=90&deg;</code> to line-of-sight)</strong> <code>v_r = 0 &rArr; &Delta;f = 0</code>.</li>
            <li><strong>Why it matters:</strong> GEO satellites are near-stationary wrt ground so Doppler is negligible. LEO satellites move at ~7.5 km/s and must be tracked by receiver <strong>Automatic Frequency Control / PLL</strong>, ephemeris-based pre-compensation, or wide-bandwidth digital frequency estimation.</li>
          </ul>`
        },
        {
          h: 'Derivation: Phase-Differentiation Form of Doppler Shift',
          html: `<div class="deriv-box"><div class="deriv-title">Derivation from propagation phase phi(t) = 2*pi*f*[t - R(t)/c]</div><ol class="deriv-steps">
            <li><span><strong>1. Received signal phase:</strong> A carrier transmitted at <code>f</code> travels slant range <code>R(t)</code> with delay <code>R(t)/c</code>. Received phase at time t:</span><code class="eq-line">&phi;(t) = 2&pi; f [ t &minus; R(t) / c ]</code></li>
            <li><span><strong>2. Instantaneous received frequency:</strong> Frequency is phase rate:</span><code class="eq-line">f_r = (1 / 2&pi;) d&phi;/dt = f [ 1 &minus; (1/c) dR/dt ] = f (1 &minus; v_r / c)</code></li>
            <li><span><strong>3. Doppler shift (first-order, v_r &lt;&lt; c):</strong></span><code class="eq-line">&Delta;f = f_r &minus; f = &minus; f v_r / c = &minus; f_t v_r / c</code></li>
          </ol></div>
          <p><strong>Projection:</strong> If satellite speed is <code>v</code> at angle <code>&theta;</code> to line of sight, only <code>v_r = v cos&theta;</code> counts. Maximum |&Delta;f| occurs at horizon approach/departure; zero at closest overhead pass.</p>`
        }
      ],
      diagram: { id: 'doppler-pass', caption: 'LEO overhead-pass radial velocity and S-curve received frequency', note: 'Label signs explicitly: approaching \u2192 +df (higher f_r), overhead \u2192 0, receding \u2192 \u2212df.' },
      formula: { label: 'Doppler shift & received carrier', expr: '\u0394f = \u2212 f \u00d7 v_r / c   \u00b7   f_r = f + \u0394f   \u00b7   v_r = dR/dt', note: 'Use consistent units: if <strong>f in Hz</strong> and <strong>v_r, c in km/s</strong>, &Delta;f comes out in Hz. <code>c \u2248 3 &times; 10&#8309; km/s</code> is acceptable for exam numericals.' },
      sim: 'sim-doppler',
      example: {
        title: 'MAKAT practice: Doppler at 2 GHz for 3 km/s recession',
        q: 'A 2 GHz satellite carrier is received while range is increasing at v_r = +3 km/s. Find Doppler shift and received frequency (c = 3&times;10&#8309; km/s).',
        steps: [
          'Shift: <code>&Delta;f = &minus;(2&times;10&#8313; &times; 3) / 300,000 = &minus;20,000 Hz = &minus;20 kHz</code>.',
          'Received carrier: <code>f_r = 2000 MHz &minus; 0.020 MHz = 1999.980 MHz</code>.',
          'If approaching at &minus;3 km/s, shift reverses to +20 kHz.'
        ],
        ans: 'Delta f = -20 kHz; f_r = 1999.980 MHz'
      },
      revision: [
        'Delta f = -f*v_r/c. Receding (v_r>0) lowers frequency; approaching raises it.',
        'Only radial (line-of-sight) velocity matters: v_r = v*cos(theta). Overhead pass theta=90 deg gives zero shift.',
        'LEO needs AFC/PLL/ephemeris compensation; GEO Doppler negligible.'
      ],
      video: { id: '4odcwOkXNsA', t: '0:30', channel: 'Quaint Cosmos', label: 'Doppler shift derivation and effect in satellite communication' },
      pyqs: [
        { q: 'Derive the expression for Doppler frequency shift in a satellite link. Explain the sign convention for approaching and receding satellites.', year: '2022-23', marks: 5, ans: '<p>Received phase for carrier <code>f</code> over slant range <code>R(t)</code> is <code>&phi;(t)=2&pi;f[t&minus;R(t)/c]</code>. Instantaneous frequency <code>f_r=(1/2&pi;)d&phi;/dt=f[1&minus;(1/c)dR/dt]</code>. With radial velocity <code>v_r=dR/dt</code>, shift <code>&Delta;f=f_r&minus;f=&minus;f v_r/c</code>. <strong>Receding</strong> (<code>v_r&gt;0</code>, range increasing): <code>&Delta;f&lt;0</code>, received frequency lower. <strong>Approaching</strong> (<code>v_r&lt;0</code>): <code>&Delta;f&gt;0</code>, frequency higher. Overhead (velocity perpendicular to line of sight): <code>v_r=0 &rArr; &Delta;f=0</code>.</p>' },
        { q: 'A satellite transmitting at 2 GHz recedes with radial velocity 3 km/s. Calculate Doppler shift and received frequency. Take c = 3&times;10&#8309; km/s.', year: 'Practice Bank', marks: 5, ans: '<p><code>&Delta;f = &minus;f v_r/c = &minus;(2&times;10&#8313; &times; 3)/(3&times;10&#8309;) = &minus;20,000 Hz = &minus;20 kHz</code>. <code>f_r = 2000 &minus; 0.020 = 1999.980 MHz</code>.</p>' },
        { q: 'Why is Doppler shift severe for LEO but negligible for GEO? How does a LEO ground receiver maintain carrier lock?', year: '2025-26', marks: 5, ans: '<p>LEO orbital speed ~7.5 km/s produces large rapidly-varying radial velocity (approaching to receding sign change through overhead pass), e.g. at 2 GHz shift swings ~\u00b150 kHz and at 10 GHz ~\u00b1250 kHz. GEO satellites co-rotate with Earth so relative radial velocity is near zero. LEO terminals maintain lock using wide-bandwidth PLL/AFC, digital frequency estimation from ephemeris/orbit prediction, and pre-compensated local oscillator tuning.</p>' },
        { q: 'Find maximum Doppler shift for a LEO satellite (v_r = 7 km/s) transmitting at 10 GHz.', year: 'Practice Bank', marks: 2, ans: '<p><code>|&Delta;f| = f v_r/c = (10&times;10&#8313; &times; 7&times;10&#179;)/(3&times;10&#8312;) &asymp; 233.3 kHz</code> (sign negative if receding, positive if approaching).</p>' }
      ]
    }
  ]
});
