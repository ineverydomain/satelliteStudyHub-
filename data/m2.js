window.SAT = window.SAT || { modules: [], addModule(m) { this.modules.push(m); } };
window.SAT.addModule({
  id: 'm2', num: '02', title: 'Orbital Mechanics & Launch', short: 'Orbital Mechanics',
  color: '#0f766e', grad: 'linear-gradient(135deg,#0b3b3c,#0f766e)', soft: '#dff4f1',
  blurb: 'Kepler laws, circular & Vis-Viva velocity derivations, apogee/perigee, sidereal day, look angles, Hohmann launch and perturbations.',
  description: 'Complete mathematical derivations and MAKAUT numericals for two-body orbital motion, GEO conditions, azimuth/elevation pointing, transfer burns and station keeping.',
  topics: [
    {
      id: 'm2-1', title: 'Kepler\u2019s Laws & Orbital Velocity Derivations (Circular & Vis-Viva)', minutes: 10,
      oneLiner: 'Kepler\u2019s three laws govern orbital shape, areal sweep rate and period; equating gravity to centripetal acceleration gives circular speed, while conserved specific energy gives the elliptical Vis-Viva equation.',
      sections: [
        {
          h: 'Definitions & Kepler\u2019s Three Laws of Satellite Motion',
          html: `<p><strong>Two-Body Geocentric Constant:</strong> <code>&mu; = G M_E = 3.986005 &times; 10&sup1;&#8308; m&sup3;/s&sup2; = 398,600.5 km&sup3;/s&sup2;</code> (combining Newton&rsquo;s gravitational constant <code>G</code> and Earth&rsquo;s mass <code>M_E &approx; 5.972 &times; 10&sup2;&#8308; kg</code> when satellite mass <code>m &ll; M_E</code>).</p>
          <ul>
            <li><strong>Kepler&rsquo;s First Law (Law of Orbits):</strong> The path of a satellite around Earth is an ellipse with Earth&rsquo;s centre of mass located at one of the two foci (a circle is the special case <code>e = 0</code>).</li>
            <li><strong>Kepler&rsquo;s Second Law (Law of Equal Areas):</strong> The radius vector joining Earth&rsquo;s centre to the satellite sweeps out equal areas in equal intervals of time (<code>dA/dt = h / 2 = constant</code>, from conservation of angular momentum). Consequently, speed is maximum at perigee and minimum at apogee.</li>
            <li><strong>Kepler&rsquo;s Third Law (Harmonic Law of Periods):</strong> The square of the orbital period <code>T</code> is directly proportional to the cube of the semi-major axis <code>a</code> of the ellipse: <code>T&sup2; = (4&pi;&sup2; / &mu;) a&sup3;</code>.</li>
          </ul>`
        },
        {
          h: 'Derivations: Circular Speed, Kepler\u2019s Third Law & Elliptical Vis-Viva Speed',
          html: `<div class="deriv-box"><div class="deriv-title">Derivation A &mdash; Circular Orbital Speed &amp; Period (MAKAUT 5-mark proof)</div><ol class="deriv-steps">
            <li><span><strong>1. Force balance:</strong> For a satellite of mass <code>m</code> in a circular orbit of radius <code>r = R_E + h</code> around Earth (mass <code>M_E</code>), Newton&rsquo;s gravitational pull supplies the inward centripetal force:</span><code class="eq-line">G M_E m / r&sup2; = m v&sup2; / r</code></li>
            <li><span><strong>2. Cancel <code>m</code> and one factor of <code>r</code>, set <code>&mu; = G M_E</code>:</strong></span><code class="eq-line">v&sup2; = G M_E / r = &mu; / r   &rArr;   v_circ = &radic;(&mu; / r)</code></li>
            <li><span><strong>3. Period of revolution:</strong> Circumference <code>2&pi; r</code> divided by constant speed <code>v_circ</code>:</span><code class="eq-line">T = 2&pi; r / &radic;(&mu; / r) = 2&pi; &radic;(r&sup3; / &mu;)   &rArr;   T&sup2; = (4&pi;&sup2; / &mu;) r&sup3;</code></li>
          </ol></div>
          <div class="deriv-box"><div class="deriv-title">Derivation B &mdash; Orbital Speed in an Ellipse (Vis-Viva Equation, 2022-23 Q5)</div><ol class="deriv-steps">
            <li><span><strong>1. Specific mechanical energy:</strong> Total kinetic plus gravitational potential energy per unit satellite mass is conserved everywhere along the orbit:</span><code class="eq-line">&varepsilon; = E / m = v&sup2; / 2 &minus; &mu; / r = constant</code></li>
            <li><span><strong>2. Value of <code>&varepsilon;</code> for a bound ellipse of semi-major axis <code>a</code>:</strong> At perigee <code>r_p = a(1&minus;e)</code> and apogee <code>r_a = a(1+e)</code>, angular momentum conservation <code>r_p v_p = r_a v_a</code> substituted into <code>v_p&sup2;/2 &minus; &mu;/r_p = v_a&sup2;/2 &minus; &mu;/r_a</code> yields:</span><code class="eq-line">&varepsilon; = &minus;&mu; / (2a)</code></li>
            <li><span><strong>3. Equate and solve for instantaneous speed <code>v</code> at any radius <code>r</code>:</strong></span><code class="eq-line">v&sup2; / 2 &minus; &mu; / r = &minus;&mu; / (2a)   &rArr;   v&sup2; = &mu; (2 / r &minus; 1 / a)</code><code class="eq-line">v = &radic;[ &mu; (2 / r &minus; 1 / a) ]   (Vis-Viva Equation)</code></li>
            <li><span><strong>4. Special cases:</strong> Circle (<code>r = a</code>): <code>v = &radic;(&mu;/r)</code>; Escape parabola (<code>a &rarr; &infin;</code>): <code>v_esc = &radic;(2&mu;/r)</code>; Perigee: <code>v_p = &radic;[(&mu;/a)(1+e)/(1&minus;e)]</code>; Apogee: <code>v_a = &radic;[(&mu;/a)(1&minus;e)/(1+e)]</code>.</span></li>
          </ol></div>`
        }
      ],
      diagram: { id: 'kepler-laws', caption: 'Kepler equal-area law in an ellipse and circular centripetal force balance', note: 'Always place Earth at one focus (not the geometric centre!) and draw velocity tangent to the orbit, gravity pointing inward to Earth.' },
      formula: { label: 'Vis-Viva, circular speed & harmonic period', expr: 'v_ellipse = \u221a[\u03bc (2/r \u2212 1/a)]   \u00b7   v_circ = \u221a(\u03bc / r)   \u00b7   T = 2\u03c0 \u221a(a\u00b3 / \u03bc)   \u00b7   \u03bc = 398,600.5 km\u00b3/s\u00b2', note: 'Keep every distance (<strong>r, a, R<sub>E</sub>, h</strong>) in <strong>km</strong> so speed comes out directly in <strong>km/s</strong> and period in <strong>seconds</strong>.' },
      sim: 'sim-orbit',
      example: {
        title: 'MAKAUT 2023-24 Q7(a): Circular orbital speed, period & speed change',
        q: 'A satellite moves in a circular orbit of radius r_1 = 41,500 km (&mu; = 398,600.5 km&sup3;/s&sup2;). Find (a) orbital speed and period, and (b) the change in circular speed if orbital radius decreases to r_2 = 36,000 km.',
        steps: [
          'At <code>r_1 = 41,500 km</code> (already measured from Earth&rsquo;s centre): <code>v_1 = &radic;(398,600.5 / 41,500) = 3.09917 km/s</code>.',
          'Period: <code>T_1 = 2&pi; r_1 / v_1 = 2&pi;(41,500) / 3.09917 = 84,136.2 s (23 h 22 min 16 s)</code>.',
          'At <code>r_2 = 36,000 km</code>: <code>v_2 = &radic;(398,600.5 / 36,000) = 3.32750 km/s</code>.',
          'Speed increase: <code>&Delta;v = v_2 &minus; v_1 = 3.32750 &minus; 3.09917 = +0.22833 km/s (+228.33 m/s)</code>.'
        ],
        ans: 'v_1 = 3.099 km/s, T_1 = 84,136 s; speed increases by 228.3 m/s at 36,000 km'
      },
      revision: [
        'Kepler 1: ellipse with Earth at one focus. Kepler 2: equal areas in equal times (fast at perigee, slow at apogee). Kepler 3: T^2 = (4*pi^2/mu)*a^3.',
        'Circular speed v = sqrt(mu/r); escape speed = sqrt(2)*v_circ; lower circular orbit always has HIGHER orbital speed.',
        'Vis-Viva v = sqrt(mu*(2/r - 1/a)) comes straight from specific energy v^2/2 - mu/r = -mu/(2a).'
      ],
      video: { id: 'yC6ak4oI2ao', t: '0:45', channel: 'Dr. Sapna Katiyar', label: 'Orbital mechanics, Kepler laws and orbital velocity equations' },
      pyqs: [
        { q: 'State and explain Kepler\u2019s three laws of planetary/satellite motion with neat sketches.', year: '2025-26', marks: 5, ans: '<p><strong>1. First Law (Law of Orbits):</strong> Every satellite orbits Earth in an ellipse with Earth&rsquo;s centre of mass at one focus: <code>r(&nu;) = a(1 &minus; e&sup2;) / (1 + e cos &nu;)</code>.<br><strong>2. Second Law (Law of Areas):</strong> The radius vector from Earth&rsquo;s centre to the satellite sweeps out equal areas in equal times (<code>dA/dt = constant</code>), meaning the satellite travels fastest at perigee and slowest at apogee.<br><strong>3. Third Law (Law of Periods):</strong> The square of the orbital period is proportional to the cube of the semi-major axis: <code>T&sup2; = (4&pi;&sup2; / &mu;) a&sup3;</code>, where <code>&mu; = GM_E = 398,600.5 km&sup3;/s&sup2;</code>.</p>' },
        { q: 'Derive the expression for the orbital velocity of a satellite moving in an elliptical orbit (Vis-Viva equation).', year: '2022-23', marks: 5, ans: '<p>Write total specific mechanical energy (kinetic + potential per unit mass): <code>&varepsilon; = v&sup2;/2 &minus; &mu;/r</code>. For a closed elliptical orbit of semi-major axis <code>a</code>, conservation of energy and angular momentum between perigee <code>r_p = a(1&minus;e)</code> and apogee <code>r_a = a(1+e)</code> gives <code>&varepsilon; = &minus;&mu;/(2a)</code>. Equating <code>v&sup2;/2 &minus; &mu;/r = &minus;&mu;/(2a)</code> and multiplying by 2 yields <code>v&sup2; = &mu;(2/r &minus; 1/a)</code>, hence <code>v = &radic;[&mu;(2/r &minus; 1/a)]</code>. Setting <code>r = a</code> recovers circular velocity <code>v = &radic;(&mu;/r)</code>.</p>' },
        { q: 'Assume a circular orbit of radius 41,500 km (&mu; = 398,600.5 km\u00b3/s\u00b2). Calculate the orbital speed and time for one revolution, and find the change in speed if radius is reduced to 36,000 km.', year: '2023-24', marks: 5, ans: '<p><code>v_1 = &radic;(398,600.5 / 41,500) = 3.099 km/s</code>; <code>T_1 = 2&pi;(41,500) / 3.09917 = 84,136.2 s (23 h 22 min 16 s)</code>. At <code>r_2 = 36,000 km</code>, <code>v_2 = &radic;(398,600.5 / 36,000) = 3.3275 km/s</code>. Speed increases by <code>&Delta;v = 3.3275 &minus; 3.0992 = 0.2283 km/s (228.3 m/s)</code>.</p>' },
        { q: 'Find the circular orbital velocity of a satellite at an altitude of 9,573 km above Earth\u2019s surface (take R_E = 6,378 km, &mu; = 398,600.5 km\u00b3/s\u00b2).', year: '2024-25', marks: 1, ans: '<p><code>r = R_E + h = 6,378 + 9,573 = 15,951 km</code>. Therefore <code>v = &radic;(398,600.5 / 15,951) = &radic;24.989 &approx; 5.00 km/s</code>.</p>' }
      ]
    },
    {
      id: 'm2-2', title: 'Elliptical Orbit Elements: Apogee, Perigee, Eccentricity & Mean Motion', minutes: 8,
      oneLiner: 'Convert surface heights to geocentric radii first (r = R_E + h); their average gives the semi-major axis a, their normalised difference gives eccentricity e, and Kepler\u2019s third law gives mean motion n.',
      sections: [
        {
          h: 'Definitions of Orbital Elements',
          html: `<ul>
            <li><strong>Perigee (<code>r_p</code>):</strong> Point of closest approach of the satellite to Earth&rsquo;s centre: <code>r_p = R_E + h_p = a(1 &minus; e)</code>.</li>
            <li><strong>Apogee (<code>r_a</code>):</strong> Point of farthest distance from Earth&rsquo;s centre: <code>r_a = R_E + h_a = a(1 + e)</code>.</li>
            <li><strong>Semi-Major Axis (<code>a</code>) &amp; Semi-Minor Axis (<code>b</code>):</strong> Half of the longest and shortest diameters of the orbital ellipse; <code>b = a &radic;(1 &minus; e&sup2;)</code>.</li>
            <li><strong>Eccentricity (<code>e</code>):</strong> Dimensionless measure of departure from circularity: <code>e = 0</code> (circle), <code>0 &lt; e &lt; 1</code> (ellipse), <code>e = 1</code> (parabola), <code>e &gt; 1</code> (hyperbola).</li>
            <li><strong>Inclination (<code>i</code>):</strong> Angle (<code>0&deg;&ndash;180&deg;</code>) between the equatorial plane and the orbital plane at the ascending node (<code>i &lt; 90&deg;</code> prograde eastward, <code>i = 90&deg;</code> polar, <code>i &gt; 90&deg;</code> retrograde westward).</li>
            <li><strong>Mean Angular Velocity / Mean Motion (<code>n</code>):</strong> Average angular rate of orbital revolution over one full period (<code>rad/s</code> or <code>rev/day</code>).</li>
          </ul>`
        },
        {
          h: 'Derivations: Semi-Major Axis, Eccentricity & Mean Angular Velocity',
          html: `<div class="deriv-box"><div class="deriv-title">Deriving a, e, and mean motion n from polar conic equation</div><ol class="deriv-steps">
            <li><span><strong>1. Polar equation of an ellipse from focus:</strong> With true anomaly <code>&nu;</code> measured from perigee:</span><code class="eq-line">r(&nu;) = a(1 &minus; e&sup2;) / (1 + e cos &nu;)</code></li>
            <li><span><strong>2. Evaluate at perigee (<code>&nu; = 0&deg;</code>) and apogee (<code>&nu; = 180&deg;</code>):</strong></span><code class="eq-line">r_p = a(1 &minus; e&sup2;) / (1 + e) = a(1 &minus; e)   and   r_a = a(1 &minus; e&sup2;) / (1 &minus; e) = a(1 + e)</code></li>
            <li><span><strong>3. Add and subtract <code>r_a</code> and <code>r_p</code>:</strong></span><code class="eq-line">r_a + r_p = 2a  &rArr;  a = (r_a + r_p) / 2</code><code class="eq-line">r_a &minus; r_p = 2ae  &rArr;  e = (r_a &minus; r_p) / (2a) = (r_a &minus; r_p) / (r_a + r_p)</code></li>
            <li><span><strong>4. Mean angular velocity (mean motion <code>n</code>):</strong> Substituting <code>T = 2&pi; &radic;(a&sup3;/&mu;)</code> into <code>n = 2&pi; / T</code>:</span><code class="eq-line">n = 2&pi; / [2&pi; &radic;(a&sup3; / &mu;)] = &radic;(&mu; / a&sup3;)  (rad/s)</code></li>
          </ol></div>`
        }
      ],
      diagram: { id: 'ellipse-geometry', caption: 'Elliptical orbit showing Earth at focus, apogee, perigee, semi-major axis and eccentricity', note: 'Exam trap: if the problem gives heights above Earth (e.g. 1,000 km and 4,000 km), add R_E = 6,378.14 km to EACH height before computing e or a!' },
      formula: { label: 'Apogee-perigee relations & mean motion', expr: 'r_p = R_E + h_p   \u00b7   r_a = R_E + h_a   \u00b7   a = (r_a + r_p)/2   \u00b7   e = (r_a \u2212 r_p)/(r_a + r_p)   \u00b7   n = \u221a(\u03bc / a\u00b3)', note: 'Note that <strong>r<sub>a</sub> &minus; r<sub>p</sub> = h<sub>a</sub> &minus; h<sub>p</sub></strong>, whereas the denominator is <strong>r<sub>a</sub> + r<sub>p</sub> = 2R<sub>E</sub> + h<sub>a</sub> + h<sub>p</sub></strong> (never forget <code>2R_E</code>!).' },
      example: {
        title: 'MAKAUT 2022-23 Q7(b): Eccentricity and period from apogee/perigee heights',
        q: 'Earth\u2019s radius is 6,378.14 km. A satellite has perigee height 1,000 km and apogee height 4,000 km. Taking &mu; = 398,600.5 km&sup3;/s&sup2;, calculate orbital eccentricity and orbital period.',
        steps: [
          'Convert heights to radii: <code>r_p = 6,378.14 + 1,000 = 7,378.14 km</code>; <code>r_a = 6,378.14 + 4,000 = 10,378.14 km</code>.',
          'Semi-major axis: <code>a = (10,378.14 + 7,378.14) / 2 = 8,878.14 km</code>.',
          'Eccentricity: <code>e = (10,378.14 &minus; 7,378.14) / 17,756.28 = 3,000 / 17,756.28 = 0.16895 &approx; 0.169</code>.',
          'Orbital period: <code>T = 2&pi; &radic;(8,878.14&sup3; / 398,600.5) = 8,325.19 s = 2 h 18 min 45 s</code>.'
        ],
        ans: 'e = 0.169; T = 8,325.19 s (2 h 18 min 45 s)'
      },
      revision: [
        'Always test whether given distances are < 6,378 km (must be heights -> add R_E) or > 6,378 km (check wording: height vs radius).',
        'Mean angular speed n = sqrt(mu / a^3) depends ONLY on semi-major axis a, independent of eccentricity e.',
        '0 <= e < 1 is mandatory for any closed bound satellite orbit.'
      ],
      video: { id: 't-3TS-lybNY', t: '0:30', channel: 'Padmasri Naban', label: 'Solved numerical problems on apogee, perigee, eccentricity and orbital period' },
      pyqs: [
        { q: 'Earth\u2019s radius is 6,378.14 km. Perigee and apogee heights of an elliptical satellite orbit are 1,000 km and 4,000 km respectively. Find the eccentricity and orbital period (&mu; = 398,600.5 km\u00b3/s\u00b2).', year: '2022-23', marks: 5, ans: '<p><code>r_p = 6,378.14 + 1,000 = 7,378.14 km</code>; <code>r_a = 6,378.14 + 4,000 = 10,378.14 km</code>. Semi-major axis <code>a = (r_a + r_p)/2 = 8,878.14 km</code>. Eccentricity <code>e = (r_a &minus; r_p)/(r_a + r_p) = 3,000 / 17,756.28 = 0.169</code>. Period <code>T = 2&pi;&radic;(a&sup3;/&mu;) = 2&pi;&radic;(8878.14&sup3; / 398600.5) = 8,325.19 s = 2 h 18 min 45 s</code>.</p>' },
        { q: 'A satellite is in an elliptical geosynchronous orbit with semi-major axis a = 42,164.8 km and eccentricity e = 0.0011. Using Earth\u2019s standard gravitational parameter &mu; = 398,600.5 km\u00b3/s\u00b2, calculate its mean angular velocity and orbital period.', year: '2023-24', marks: 7, ans: '<p>Mean angular velocity (mean motion) depends solely on semi-major axis <code>a</code> via Kepler&rsquo;s third law: <code>n = 2&pi;/T = &radic;(&mu; / a&sup3;) = &radic;[398,600.5 / (42,164.8)&sup3;] = &radic;(5.3175 &times; 10&#8315;&#8313;) = 7.2921 &times; 10&#8315;&#8309; rad/s</code>. Orbital period <code>T = 2&pi; / n = 86,164.3 s &approx; 23 h 56 min 4 s</code>. (Perigee and apogee radii are <code>a(1&minus;e) = 42,118.4 km</code> and <code>a(1+e) = 42,211.2 km</code>.)</p>' },
        { q: 'Take Earth\u2019s radius as 6,400 km. A satellite has perigee and apogee heights of 600 km and 2,600 km (&mu; = 398,600.5 km\u00b3/s\u00b2). Find r_p, r_a, a, e, T and speed at perigee.', year: 'Practice Bank', marks: 10, ans: '<p><code>r_p = 7,000 km</code>, <code>r_a = 9,000 km</code>. <code>a = (9,000 + 7,000)/2 = 8,000 km</code>. <code>e = 2,000 / 16,000 = 0.125</code>. <code>T = 2&pi;&radic;(8,000&sup3; / 398,600.5) = 7,121.3 s (1 h 58 min 41 s)</code>. Perigee speed from Vis-Viva: <code>v_p = &radic;[398,600.5 &times; (2/7000 &minus; 1/8000)] = &radic;64.0608 = 8.004 km/s</code>.</p>' }
      ]
    },
    {
      id: 'm2-3', title: 'Solar Day, Sidereal Day & Geostationary Conditions', minutes: 8,
      oneLiner: 'Earth completes a 360-degree rotation relative to fixed stars in one sidereal day (23 h 56 min 4 s = 86,164 s), yielding the exact GEO altitude of 35,786 km when coupled with zero inclination, zero eccentricity and eastward motion.',
      sections: [
        {
          h: 'Definitions: Sidereal vs Solar Day & Geosynchronous vs Geostationary',
          html: `<div class="table-wrap"><table class="data-table"><thead><tr><th>Quantity</th><th>Sidereal Day</th><th>Mean Solar Day</th></tr></thead><tbody>
            <tr><td><strong>Reference Frame</strong></td><td>Distant fixed stars (inertial frame)</td><td>Apparent position of the Sun</td></tr>
            <tr><td><strong>Earth&rsquo;s Rotation Angle</strong></td><td>Exactly <code>360&deg;</code></td><td><code>~360.9856&deg;</code> (extra ~1&deg; due to solar orbit)</td></tr>
            <tr><td><strong>Exact Duration</strong></td><td><code>23 h 56 min 4.09 s &approx; 86,164.09 s</code></td><td><code>24 h 00 min 00 s = 86,400 s</code></td></tr>
            <tr><td><strong>Engineering Role</strong></td><td>Sets true synchronous satellite orbital period</td><td>Civil clock timekeeping</td></tr>
          </tbody></table></div>
          <ul>
            <li><strong>Geosynchronous Orbit (GSO):</strong> Any orbit around Earth whose orbital period equals <strong>one sidereal day (86,164 s)</strong>; it may be inclined (<code>i &ne; 0&deg;</code>) or elliptical (<code>e &ne; 0</code>), tracing an analemma / figure-of-eight ground track.</li>
            <li><strong>Geostationary Orbit (GEO):</strong> The unique special case of a geosynchronous orbit satisfying <strong>five conditions</strong>: (1) Period <code>T = 86,164.09 s</code> (1 sidereal day), (2) Circular orbit (<code>e = 0</code>), (3) Equatorial plane (<code>i = 0&deg;</code>), (4) Prograde eastward direction matching Earth&rsquo;s spin, (5) Altitude <code>h &approx; 35,786 km</code>. Hence <em>every GEO satellite is geosynchronous, but not every geosynchronous satellite is geostationary</em>.</li>
          </ul>`
        },
        {
          h: 'Derivations: The 3 min 56 s Difference & Exact GEO Altitude',
          html: `<div class="deriv-box"><div class="deriv-title">1. Why a sidereal day is 3 min 56 s shorter than 24 hours</div><ol class="deriv-steps">
            <li><span><strong>Orbital advance per solar day:</strong> Earth orbits the Sun once in <code>365.2422</code> solar days, advancing in the same prograde sense as its spin by:</span><code class="eq-line">&Delta;&theta; = 360&deg; / 365.2422 = 0.98565&deg; per solar day</code></li>
            <li><span><strong>Total rotation between two solar noons:</strong> Earth turns <code>360&deg; + 0.98565&deg; = 360.98565&deg;</code> in <code>86,400 s</code>. Time for a pure <code>360&deg;</code> inertial turn is:</span><code class="eq-line">T_sid = 86,400 &times; (360 / 360.98565) = 86,164.09 s = 23 h 56 min 4.09 s</code><code class="eq-line">&Delta;t = 86,400 &minus; 86,164.09 = 235.9 s &approx; 3 min 56 s</code></li>
          </ol></div>
          <div class="deriv-box"><div class="deriv-title">2. Deriving Geostationary Radius, Altitude &amp; Speed</div><ol class="deriv-steps">
            <li><span><strong>Invert Kepler&rsquo;s Third Law</strong> <code>T&sup2; = (4&pi;&sup2; / &mu;) r&sup3;</code> with <code>T = 86,164.09 s</code> and <code>&mu; = 398,600.5 km&sup3;/s&sup2;</code>:</span><code class="eq-line">r_GEO = ( &mu; T_sid&sup2; / 4&pi;&sup2; )^(1/3) = ( 398,600.5 &times; 86,164.09&sup2; / 39.4784 )^(1/3) = 42,164.17 km</code></li>
            <li><span><strong>Subtract Earth&rsquo;s equatorial radius</strong> <code>R_E = 6,378.14 km</code> and find circular speed:</span><code class="eq-line">h_GEO = r_GEO &minus; R_E = 42,164.17 &minus; 6,378.14 = 35,786.03 km</code><code class="eq-line">v_GEO = &radic;(&mu; / r_GEO) = &radic;(398,600.5 / 42,164.17) = 3.0747 km/s (&approx; 11,069 km/h)</code></li>
          </ol></div>`
        }
      ],
      diagram: { id: 'sidereal-geo', caption: 'Sidereal vs solar day orbital advance and GEO prograde equatorial geometry', note: 'Never plug T = 86,400 s into the GEO radius formula unless the exam question explicitly tells you to approximate T = 24 hours!' },
      formula: { label: 'GEO golden numbers', expr: 'T_sid = 86,164.09 s   \u00b7   r_GEO = 42,164.2 km   \u00b7   h_GEO = 35,786 km   \u00b7   v_GEO = 3.075 km/s   \u00b7   \u03c9_E = 7.292 \u00d7 10\u207b\u2075 rad/s', note: 'If a satellite used <code>T = 86,400 s</code> instead of <code>86,164 s</code>, it would lag westward by <code>~0.986&deg;</code> every day!' },
      example: {
        title: 'Radius error if 24-hour solar day is mistakenly used instead of sidereal day',
        q: 'Calculate the orbital radius that would result from using T = 86,400 s instead of T_sid = 86,164.09 s (&mu; = 398,600.5 km&sup3;/s&sup2;), and find the altitude error.',
        steps: [
          'Using <code>86,400 s</code>: <code>r_solar = [398,600.5 &times; 86,400&sup2; / (4&pi;&sup2;)]^(1/3) = 42,241.10 km</code>.',
          'True GEO radius with <code>86,164.09 s</code>: <code>r_GEO = 42,164.17 km</code>.',
          'Altitude error: <code>&Delta;r = 42,241.10 &minus; 42,164.17 = +76.93 km</code> (causes ~1&deg;/day westward drift).'
        ],
        ans: 'r_solar = 42,241.1 km -> +76.9 km too high!'
      },
      revision: [
        'Sidereal day = 23 h 56 m 4 s (86,164 s, wrt fixed stars); Solar day = 24 h (86,400 s, wrt Sun); difference = 3 min 56 s.',
        'Five GEO conditions: T = 86,164 s, circular (e = 0), equatorial (i = 0 deg), eastward prograde spin, h = 35,786 km.',
        'Every GEO is geosynchronous, but a tilted or elliptical 86,164-s orbit is geosynchronous WITHOUT being geostationary.'
      ],
      video: { id: 'fgzCbPgLCLA', t: '0:35', channel: 'Lochan Jolly', label: 'Geostationary altitude derivation and worked orbital problems' },
      pyqs: [
        { q: 'Why is every geostationary satellite geosynchronous, whereas every geosynchronous satellite is not geostationary? State the five necessary conditions for a geostationary orbit.', year: '2025-26', marks: 5, ans: '<p><strong>Geosynchronous</strong> only requires an orbital period equal to Earth&rsquo;s sidereal rotation period (<code>86,164 s</code>); if inclined (<code>i &gt; 0&deg;</code>) or elliptical (<code>e &gt; 0</code>), its sub-satellite point wanders north&ndash;south and east&ndash;west in a figure-of-eight loop. A <strong>geostationary</strong> satellite satisfies that period <em>plus</em> strict geometric constraints so it hovers over a single fixed point on the equator:<br>(1) Period <code>T = 23 h 56 min 4 s (86,164 s)</code>; (2) Circular orbit (<code>e = 0</code>); (3) Equatorial plane (<code>i = 0&deg;</code>); (4) Prograde (eastward, West-to-East) motion matching Earth&rsquo;s spin; (5) Altitude <code>h &approx; 35,786 km</code> (<code>r = 42,164.2 km</code>).</p>' },
        { q: 'What is a sidereal day and how does it differ from a solar day? Explain why the sidereal day is about four minutes shorter and why it governs GEO satellites.', year: '2022-23', marks: 5, ans: '<p>A <strong>sidereal day (23 h 56 min 4 s &approx; 86,164 s)</strong> is the time Earth takes to rotate <code>360&deg;</code> relative to distant fixed stars. A <strong>mean solar day (24 h = 86,400 s)</strong> is measured between successive solar noons. Because Earth simultaneously revolves around the Sun by <code>360&deg;/365.24 &approx; 0.986&deg;</code> per day in the same direction, Earth must turn <code>360.986&deg;</code> to face the Sun again, taking an extra <code>236 s (3 min 56 s)</code>. Gravity acts in inertial space (relative to the stars, not the Sun), so a GEO satellite must match Earth&rsquo;s <code>360&deg;</code> inertial rotation period of <strong>one sidereal day</strong>.</p>' },
        { q: 'Which direction does a geostationary satellite travel around Earth?', year: 'Practice Bank', marks: 1, ans: '<p><strong>Eastward (West to East / prograde)</strong>, in the exact same rotational sense as Earth&rsquo;s spin about its polar axis.</p>' },
        { q: 'Starting from Kepler\u2019s third law, derive the orbital radius, altitude above Earth, and linear speed of a geostationary satellite.', year: '2022-23', marks: 5, ans: '<p>From <code>T&sup2; = (4&pi;&sup2;/&mu;) r&sup3;</code>, solve for <code>r = (&mu; T&sup2; / 4&pi;&sup2;)^(1/3)</code>. Substituting <code>&mu; = 398,600.5 km&sup3;/s&sup2;</code> and <code>T = 86,164.09 s</code> yields <code>r = 42,164.2 km</code>. Subtracting <code>R_E = 6,378.14 km</code> gives altitude <code>h = 35,786 km</code>. Speed <code>v = &radic;(&mu;/r) = &radic;(398,600.5 / 42,164.2) = 3.075 km/s</code>.</p>' }
      ]
    },
    {
      id: 'm2-4', title: 'Look Angles (Azimuth & Elevation) & Sub-Satellite Point', minutes: 9,
      oneLiner: 'Sub-satellite point is the nadir spot directly beneath the spacecraft; look angles tell an Earth station dish how high to tilt above the horizon (Elevation) and how far clockwise from True North to turn (Azimuth).',
      sections: [
        {
          h: 'Definitions: Sub-Satellite Point, Elevation & Azimuth',
          html: `<ul>
            <li><strong>Sub-Satellite Point (SSP):</strong> The point on Earth&rsquo;s surface where the straight line joining the satellite to Earth&rsquo;s centre intersects the globe (the satellite&rsquo;s latitude <code>L_s</code> and longitude <code>l_s</code>; for an ideal GEO, <code>L_s = 0&deg;</code>).</li>
            <li><strong>Look Angles:</strong> The pair of spherical pointing coordinates <strong>(Azimuth, Elevation)</strong> at an Earth station (<code>L_e, l_e</code>) required to align its main antenna beam directly along the line of sight to the satellite.</li>
            <li><strong>Elevation Angle (<code>El</code>):</strong> Vertical angle (<code>0&deg; &le; El &le; 90&deg;</code>) measured <em>upwards from the local horizontal plane</em> to the station&ndash;satellite line of sight (<code>0&deg;</code> = horizon, <code>90&deg;</code> = zenith directly overhead).</li>
            <li><strong>Azimuth Angle (<code>Az</code>):</strong> Horizontal compass angle (<code>0&deg; &le; Az &lt; 360&deg;</code>) measured <em>clockwise from True North</em> in the local horizontal plane to the horizontal projection of the satellite line of sight (<code>90&deg;</code> = East, <code>180&deg;</code> = South, <code>270&deg;</code> = West).</li>
          </ul>`
        },
        {
          h: 'Derivation: GEO Slant Range, Elevation & Azimuth Equations',
          html: `<div class="deriv-box"><div class="deriv-title">Deriving GEO look angles from Earth-station coordinates (L_e, l_e) and GEO longitude l_s</div><ol class="deriv-steps">
            <li><span><strong>1. Earth-centred central angle <code>&gamma;</code>:</strong> From the spherical law of cosines between Earth station <code>(L_e, l_e)</code> and equatorial GEO sub-satellite point <code>(0&deg;, l_s)</code> with longitude difference <code>B = l_e &minus; l_s</code>:</span><code class="eq-line">cos &gamma; = cos L_e cos(l_e &minus; l_s)</code></li>
            <li><span><strong>2. Slant range <code>d</code>:</strong> Apply the plane cosine rule to triangle <code>O&ndash;Station&ndash;Satellite</code> (sides <code>R_E</code>, <code>r_GEO</code>, included angle <code>&gamma;</code>):</span><code class="eq-line">d = &radic;( R_E&sup2; + r_GEO&sup2; &minus; 2 R_E r_GEO cos &gamma; )</code></li>
            <li><span><strong>3. Elevation angle <code>El</code>:</strong> Apply the plane sine rule (with angle at station equal to <code>90&deg; + El</code>): <code>r_GEO / sin(90&deg; + El) = d / sin &gamma;</code>, or equivalently in closed form:</span><code class="eq-line">El = tan&#8315;&sup1;[ (cos &gamma; &minus; R_E / r_GEO) / sin &gamma; ]</code></li>
            <li><span><strong>4. Azimuth angle <code>Az</code>:</strong> Compute acute reference angle <code>&alpha; = tan&#8315;&sup1;( tan |l_e &minus; l_s| / sin |L_e| )</code>, then map by hemisphere:<br>&bull; Northern hemisphere (<code>L_e &gt; 0</code>, e.g. India): satellite looks southward &rarr; <code>Az = 180&deg; &minus; &alpha;</code> (if satellite East of station) or <code>Az = 180&deg; + &alpha;</code> (if satellite West of station).<br>&bull; Southern hemisphere (<code>L_e &lt; 0</code>): satellite looks northward &rarr; <code>Az = &alpha;</code> (East) or <code>Az = 360&deg; &minus; &alpha;</code> (West).</span></li>
          </ol></div>`
        }
      ],
      diagram: { id: 'look-angles', caption: 'Side view of Elevation above local horizon and overhead view of Azimuth from True North', note: 'In MAKAUT 5-mark diagram questions, always draw TWO separate views: (1) vertical side view for Elevation and (2) horizontal compass top view for Azimuth.' },
      formula: { label: 'GEO look-angle equations', expr: 'cos \u03b3 = cos L_e cos(l_e \u2212 l_s)   \u00b7   d = \u221a(R_E\u00b2 + r\u00b2 \u2212 2 R_E r cos \u03b3)   \u00b7   El = tan\u207b\u00b9[(cos \u03b3 \u2212 R_E/r) / sin \u03b3]', note: 'For any station in India (<code>L_e &gt; 0</code>) pointing to an Indian GEO (<code>l_s &approx; 83&deg;E</code>), the dish always points roughly <strong>South-East or South-West</strong> (<code>Az</code> near <code>180&deg;</code>).' },
      sim: 'sim-look',
      example: {
        title: 'Look angles and slant range from Kolkata to GSAT at 83 deg E',
        q: 'Find the slant range, elevation and azimuth from Kolkata (L_e = 22.57&deg;N, l_e = 88.36&deg;E) to a GEO satellite at l_s = 83.0&deg;E (R_E = 6,378.14 km, r_GEO = 42,164.2 km).',
        steps: [
          'Longitude difference: <code>|l_e &minus; l_s| = 5.36&deg;</code> (satellite is West of Kolkata). <code>cos &gamma; = cos(22.57&deg;) cos(5.36&deg;) = 0.9234 &times; 0.9956 = 0.9194 &rArr; &gamma; = 23.16&deg;</code>.',
          'Slant range: <code>d = &radic;(6378.14&sup2; + 42164.2&sup2; &minus; 2 &times; 6378.14 &times; 42164.2 &times; 0.9194) = 36,390.6 km</code>.',
          'Elevation: <code>El = tan&#8315;&sup1;[(0.9194 &minus; 0.15127) / sin 23.16&deg;] = tan&#8315;&sup1;(0.7681 / 0.3933) = 62.89&deg;</code>.',
          'Reference angle: <code>&alpha; = tan&#8315;&sup1;(tan 5.36&deg; / sin 22.57&deg;) = 13.74&deg;</code>. Since station is North and satellite is West: <code>Az = 180&deg; + 13.74&deg; = 193.74&deg;</code>.'
        ],
        ans: 'd = 36,391 km, El = 62.89 deg, Az = 193.74 deg (South-Southwest)'
      },
      revision: [
        'Elevation starts at local horizontal plane (0 deg) up to zenith (90 deg).',
        'Azimuth starts at True North (0 deg) and turns clockwise: East = 90 deg, South = 180 deg, West = 270 deg.',
        'Visibility condition: El >= 0 deg <=> cos(gamma) >= R_E / r_GEO = 0.1513 <=> central angle gamma <= 81.3 deg.'
      ],
      video: { id: 'RwPlr_Xgoew', t: '0:40', channel: 'Dr. Sapna Katiyar', label: 'Look angles: elevation, azimuth and sub-satellite point explained' },
      pyqs: [
        { q: 'Sketch a satellite orbit marking apogee and perigee. Define elevation angle, azimuth angle and sub-satellite point with separate neat diagrams.', year: '2023-24', marks: 5, ans: '<p><strong>Apogee &amp; Perigee:</strong> Farthest (<code>r_a</code>) and closest (<code>r_p</code>) points on an elliptical orbit with Earth at one focus.<br><strong>Sub-satellite point:</strong> Surface point on Earth directly beneath the satellite along the line connecting satellite and Earth&rsquo;s centre.<br><strong>Elevation (El):</strong> Angle (<code>0&deg;&ndash;90&deg;</code>) in the vertical plane between the local horizon and the line of sight to the satellite.<br><strong>Azimuth (Az):</strong> Angle (<code>0&deg;&ndash;360&deg;</code>) in the local horizontal plane measured clockwise from True North to the projection of the satellite line of sight.</p>' },
        { q: 'What are the look angles for a GEO satellite? Explain how they are measured and state their values if a satellite appears due East at 30\u00b0 above the horizon.', year: '2025-26', marks: 5, ans: '<p>Look angles are the <strong>Azimuth (Az)</strong> and <strong>Elevation (El)</strong> coordinates required to point an Earth-station antenna at a satellite. Because a GEO satellite has a fixed sub-satellite longitude, its look angles from a given ground terminal remain virtually constant. Elevation is measured upwards from the local horizon (<code>0&deg;&ndash;90&deg;</code>); Azimuth is measured clockwise from True North around the horizon (<code>0&deg;&ndash;360&deg;</code>). For a satellite due East and 30&deg; above the horizon: <strong>Azimuth = 90&deg;</strong> and <strong>Elevation = 30&deg;</strong>.</p>' },
        { q: 'Define perigee and apogee.', year: 'Practice Bank', marks: 1, ans: '<p><strong>Perigee</strong> is the point on a satellite&rsquo;s orbit closest to Earth&rsquo;s centre; <strong>apogee</strong> is the point farthest from Earth&rsquo;s centre.</p>' }
      ]
    },
    {
      id: 'm2-5', title: 'Launch into GEO (Hohmann Transfer) & Orbital Perturbations', minutes: 9,
      oneLiner: 'Reaching GEO uses a two-burn Hohmann transfer via an elliptical GTO; once on station, non-spherical Earth gravity, Sun/Moon pulls, solar pressure and drag perturb the orbit and require thruster station keeping.',
      sections: [
        {
          h: 'Definitions: Hohmann Launch Stages, Perturbations & Station Keeping',
          html: `<ul>
            <li><strong>Launch into GEO (3 Orbits, 2 Burns):</strong> (1) Rocket injects spacecraft into a circular <strong>LEO parking orbit</strong> (<code>h_1 &approx; 200&ndash;300 km</code>); (2) At equatorial crossing (perigee), a forward burn <code>&Delta;v_1</code> injects it into an elliptical <strong>Geostationary Transfer Orbit (GTO)</strong> with apogee at <code>35,786 km</code>; (3) At GTO apogee, the <strong>Apogee Kick Motor (AKM)</strong> fires <code>&Delta;v_2</code> to circularise the orbit and simultaneously remove launch inclination (<code>i &rarr; 0&deg;</code>), followed by drift to assigned longitude.</li>
            <li><strong>Orbital Perturbation:</strong> Any small deviation of a satellite&rsquo;s real trajectory from an ideal two-body Keplerian conic due to external forces or non-spherical mass distribution.</li>
            <li><strong>Station Keeping:</strong> Periodic firing of onboard thrusters to keep a GEO satellite within its assigned <code>&plusmn;0.05&deg;&ndash;0.1&deg;</code> longitude/latitude box: <strong>East&ndash;West station keeping</strong> counters Earth&rsquo;s equatorial ellipticity; <strong>North&ndash;South station keeping</strong> counters Sun/Moon inclination drift (consumes the most propellant and sets satellite service life).</li>
          </ul>
          <div class="table-wrap"><table class="data-table"><thead><tr><th>Perturbing Force</th><th>Physical Cause</th><th>Orbital / Link Effect</th><th>Correction</th></tr></thead><tbody>
            <tr><td><strong>1. Earth&rsquo;s Oblateness (J<sub>2</sub>) &amp; Triaxiality</strong></td><td>Equatorial bulge (~21 km) and slightly elliptical equator</td><td>Rotates node/apsides in LEO; drives GEO toward stable longitudes (75&deg;E, 105&deg;W)</td><td>East&ndash;West station-keeping burns (~2 m/s/yr)</td></tr>
            <tr><td><strong>2. Lunisolar Gravity</strong></td><td>Out-of-plane gravitational pull of Moon and Sun</td><td>Tilts GEO inclination by ~0.85&deg;/year &rarr; N&ndash;S figure-8 drift</td><td>North&ndash;South station-keeping burns (~45&ndash;50 m/s/yr)</td></tr>
            <tr><td><strong>3. Solar Radiation Pressure</strong></td><td>Photon momentum hitting large solar arrays</td><td>Perturbs eccentricity <code>e</code> &rarr; radial range &amp; E&ndash;W oscillation</td><td>Eccentricity/E&ndash;W trim burns</td></tr>
            <tr><td><strong>4. Atmospheric Drag</strong></td><td>Collisions with upper thermosphere (&lt;1,000 km LEO)</td><td>Removes mechanical energy &rarr; altitude &amp; period decay</td><td>Periodic LEO re-boost burns (negligible at GEO)</td></tr>
          </tbody></table></div>`
        },
        {
          h: 'Derivation: Hohmann Transfer Velocity Increments (\u0394v_1 and \u0394v_2)',
          html: `<div class="deriv-box"><div class="deriv-title">Deriving perigee &amp; apogee velocity impulses from Vis-Viva</div><ol class="deriv-steps">
            <li><span><strong>1. Transfer ellipse semi-major axis:</strong> Connecting circular LEO radius <code>r_1</code> (perigee) to circular GEO radius <code>r_2</code> (apogee):</span><code class="eq-line">a_t = (r_1 + r_2) / 2   |   Transfer time t_trans = T_t / 2 = &pi; &radic;(a_t&sup3; / &mu;) (&approx; 5.25 hours)</code></li>
            <li><span><strong>2. Perigee boost <code>&Delta;v_1</code> (LEO circle &rarr; GTO perigee):</strong></span><code class="eq-line">v_1 = &radic;(&mu; / r_1),   v_t,p = &radic;[ &mu; (2 / r_1 &minus; 1 / a_t) ]   &rArr;   &Delta;v_1 = v_t,p &minus; v_1</code></li>
            <li><span><strong>3. Apogee circularisation + plane-change burn <code>&Delta;v_2</code> (GTO apogee &rarr; GEO circle):</strong> Plane change <code>&Delta;i</code> is performed at apogee where speed <code>v_t,a</code> is lowest (by vector cosine rule):</span><code class="eq-line">v_2 = &radic;(&mu; / r_2),   v_t,a = &radic;[ &mu; (2 / r_2 &minus; 1 / a_t) ]</code><code class="eq-line">&Delta;v_2 (coplanar, &Delta;i = 0) = v_2 &minus; v_t,a   |   &Delta;v_2 (with &Delta;i) = &radic;( v_t,a&sup2; + v_2&sup2; &minus; 2 v_t,a v_2 cos &Delta;i )</code></li>
          </ol></div>`
        }
      ],
      diagram: { id: 'hohmann-transfer', caption: 'Two-impulse Hohmann transfer into GEO and summary of the four orbital perturbations', note: 'Inclination is corrected at GTO apogee (not LEO perigee!) because speed at apogee is ~1.6 km/s vs ~10.2 km/s at perigee, saving massive propellant.' },
      formula: { label: 'Hohmann transfer impulses', expr: 'a_t = (r_1 + r_2)/2   \u00b7   \u0394v_1 = \u221a[\u03bc(2/r_1 \u2212 1/a_t)] \u2212 \u221a(\u03bc/r_1)   \u00b7   \u0394v_2 = \u221a(v_{t,a}\u00b2 + v_2\u00b2 \u2212 2 v_{t,a} v_2 cos \u0394i)', note: 'Launching near the equator (e.g. Kourou 5.2&deg;N or Sriharikota 13.7&deg;N) shrinks <strong>&Delta;i</strong>, slashing apogee propellant consumption and extending satellite life.' },
      example: {
        title: 'Coplanar Hohmann transfer from 300 km LEO parking orbit to GEO',
        q: 'Calculate the GTO transfer time and coplanar velocity increments &Delta;v_1 and &Delta;v_2 to transfer a satellite from a 300 km circular equatorial parking orbit (R_E = 6,378 km) to GEO (r_2 = 42,164 km, &mu; = 398,600.5 km&sup3;/s&sup2;).',
        steps: [
          '<code>r_1 = 6,378 + 300 = 6,678 km</code>; <code>a_t = (6,678 + 42,164) / 2 = 24,421 km</code>.',
          'Half-period coast time: <code>t_trans = &pi; &radic;(24,421&sup3; / 398,600.5) = 18,992 s &approx; 5 h 16.5 min</code>.',
          'Perigee speeds: <code>v_1 = &radic;(398,600.5 / 6,678) = 7.726 km/s</code>; <code>v_t,p = &radic;[398,600.5(2/6678 &minus; 1/24421)] = 10.152 km/s &rArr; &Delta;v_1 = 2.426 km/s</code>.',
          'Apogee speeds: <code>v_t,a = &radic;[398,600.5(2/42164 &minus; 1/24421)] = 1.597 km/s</code>; <code>v_2 = 3.075 km/s &rArr; &Delta;v_2 = 1.478 km/s</code>.'
        ],
        ans: 'Coast time = 5 h 16.5 min; dv_1 = 2.426 km/s, dv_2 = 1.478 km/s (total 3.904 km/s)'
      },
      revision: [
        'GEO launch sequence: Launch vehicle -> LEO parking orbit -> Burn 1 at perigee -> elliptical GTO -> Burn 2 (AKM) at apogee (circularise + zero inclination).',
        'Four perturbations: Earth oblateness/triaxiality, Sun & Moon gravity, solar radiation pressure, atmospheric drag (LEO only).',
        'Drift degrades fixed-dish gain (pointing loss), shifts footprint, and introduces residual range/Doppler variations; propellant exhaustion ends GEO life.'
      ],
      video: { id: '8SmP1ebOSdY', t: '0:35', channel: 'Dr. Sapna Katiyar', label: 'Mechanism of launching a satellite into GEO & orbital perturbations' },
      pyqs: [
        { q: 'Explain the mechanism of launching a satellite into a geostationary orbit with a neat sketch showing the parking orbit, transfer orbit and burn locations.', year: '2023-24', marks: 5, ans: '<p>A two-impulse Hohmann transfer is used:<br><strong>1. LEO Parking Orbit:</strong> The launch vehicle places the satellite into a low circular parking orbit (~200&ndash;300 km altitude).<br><strong>2. Perigee Burn (&Delta;v<sub>1</sub>) into GTO:</strong> When crossing the equator, an upper-stage forward burn raises speed from ~7.7 km/s to ~10.15 km/s, injecting the satellite into an elliptical Geostationary Transfer Orbit (GTO) whose apogee touches 35,786 km.<br><strong>3. Apogee Kick Motor Burn (&Delta;v<sub>2</sub>) &amp; Station Acquisition:</strong> At GTO apogee (~5.3 hours later), a second burn circularises the speed to 3.075 km/s and tilts inclination to <code>0&deg;</code>, after which small thrusters drift the spacecraft to its assigned GEO longitude.</p>' },
        { q: 'What are orbital perturbations? Explain the four main causes of satellite orbital perturbation and describe how station keeping counteracts them.', year: '2023-24', marks: 8, ans: '<p><strong>Orbital perturbations</strong> are departures from an ideal Keplerian ellipse caused by non-spherical gravity and external forces:<br><strong>1. Earth&rsquo;s oblateness &amp; equatorial ellipticity:</strong> Equatorial bulge rotates orbital nodes/apsides and causes East&ndash;West longitude drift in GEO toward gravitational wells at 75&deg;E and 105&deg;W.<br><strong>2. Solar and lunar gravity:</strong> Out-of-plane attraction pulls GEO satellites out of the equatorial plane, increasing inclination by ~0.85&deg;/yr (North&ndash;South figure-8 drift).<br><strong>3. Solar radiation pressure:</strong> Sunlight momentum acting on large solar panels alters eccentricity <code>e</code>.<br><strong>4. Atmospheric drag:</strong> In LEO (&lt;1,000 km), air friction drains orbital energy, causing altitude decay.<br><strong>Station keeping:</strong> TT&amp;C tracks drift and fires East&ndash;West thrusters (~2 m/s/yr) for longitude and North&ndash;South thrusters (~45&ndash;50 m/s/yr) for inclination to hold the satellite within its &plusmn;0.1&deg; box.</p>' },
        { q: 'How do orbital perturbations affect a satellite communication link?', year: '2025-26', marks: 5, ans: '<p><strong>(1) Off-axis pointing loss:</strong> East&ndash;West longitude drift and North&ndash;South inclination drift move the satellite out of the narrow main beam of fixed ground dishes, lowering received C/N.<br><strong>(2) Footprint shift:</strong> Coverage contour wanders at the edges of service regions.<br><strong>(3) Range &amp; Doppler variation:</strong> Non-zero eccentricity and inclination cause daily slant-range variation (<code>&Delta;t</code> buffer jitter in TDMA) and small Doppler shifts.<br><strong>(4) Service-life limit:</strong> Corrective thruster burns consume finite onboard hydrazine/xenon propellant.</p>' },
        { q: 'Define orbital perturbation and list four perturbing forces.', year: '2025-26', marks: 5, ans: '<p>An orbital perturbation is a deviation of a satellite&rsquo;s real orbit from an ideal two-body conic section. Four forces: (1) Earth&rsquo;s non-spherical oblateness/triaxiality, (2) Gravitational pull of Sun and Moon, (3) Solar radiation pressure, and (4) Upper-atmospheric drag in low Earth orbits.</p>' }
      ]
    }
  ]
});
