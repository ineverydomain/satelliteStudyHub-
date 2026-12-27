window.SAT = window.SAT || { modules: [], addModule(m) { this.modules.push(m); } };
window.SAT.addModule({
  id: 'm5', num: '05', title: 'Satellite Link Budget, Noise & Rain', short: 'Link Budget',
  color: '#0369a1', grad: 'linear-gradient(135deg,#0c2a4d,#0369a1)', soft: '#e0f2fe',
  blurb: 'Friis equation from flux density, 3-stage noise-temperature cascade, dB link budget (EIRP/G/T/C/N), composite noise and rain fade.',
  description: 'Numerical core of PE-EC701B: linear vs dB discipline, receiver cascade Ts derivation, clear-sky and rainy C/N calculations, fade margin and site diversity.',
  topics: [
    {
      id: 'm5-1', title: 'Friis Transmission Equation: Flux Density & Free-Space Loss', minutes: 9,
      oneLiner: 'Friis combines spherical spreading (power flux density Pt*Gt/4piR^2) with receive effective aperture (Ae = Gr*lambda^2/4pi) to prove Pr = Pt Gt Gr (lambda/4piR)^2.',
      sections: [
        {
          h: 'Definitions: Power Flux Density, Effective Aperture & Free-Space Loss',
          html: `<ul>
            <li><strong>Power Flux Density (&Phi;):</strong> Transmitted power per unit area (W/m&sup2;) at distance R from an antenna of gain G_t: total EIRP spreads over sphere area <code>4&pi;R&sup2;</code>.</li>
            <li><strong>Effective Aperture (<code>A_e</code>):</strong> Capture area of receiving antenna: <code>A_e = G_r &lambda;&sup2; / (4&pi;)</code>. Larger gain / longer wavelength captures more incident flux.</li>
            <li><strong>Free-Space Path Loss (FSPL / L_fs):</strong> Attenuation due solely to spherical spreading in vacuum (no absorption): <code>L_fs = (4&pi;R/&lambda;)&sup2;</code>. It is a ratio between isotropic-antenna powers, not physical absorption.</li>
            <li><strong>Assumptions:</strong> Far-field (&gt;2D&sup2;/&lambda;), free space, polarization-matched omni-aligned antennas, impedance-matched loads.</li>
          </ul>`
        },
        {
          h: 'Derivation: Friis Equation in 4 Steps (2023-24 Q11b)',
          html: `<div class="deriv-box"><div class="deriv-title">From flux density to received power</div><ol class="deriv-steps">
            <li><span><strong>1. Power flux density at range R:</strong></span><code class="eq-line">&Phi; = P_t G_t / (4&pi; R&sup2;) &nbsp; [W/m&sup2;]</code></li>
            <li><span><strong>2. Effective aperture at receiver:</strong></span><code class="eq-line">A_e = G_r &lambda;&sup2; / (4&pi;) &nbsp; [m&sup2;]</code></li>
            <li><span><strong>3. Received power = flux remaining &times; capture area:</strong></span><code class="eq-line">P_r = &Phi; A_e = [P_t G_t / (4&pi; R&sup2;)] &times; [G_r &lambda;&sup2; / (4&pi;)] = P_t G_t G_r ( &lambda; / (4&pi; R) )&sup2;</code></li>
            <li><span><strong>4. Linear &amp; dB free-space loss:</strong></span><code class="eq-line">L_fs = (4&pi; R / &lambda;)&sup2; = (4&pi; R f / c)&sup2;, &nbsp; L_fs,dB = 20 log<sub>10</sub>(4&pi; R / &lambda;) = 20 log R + 20 log f + 32.44</code></li>
          </ol></div>
          <p><strong>Scaling laws to write after derivation:</strong> Double R &rarr; +6.02 dB loss. Double f (fixed gains) &rarr; +6.02 dB loss. Double f with fixed physical dish &rarr; G_t and G_r each +6.02 dB, cancelling higher FSPL.</p>`
        }
      ],
      diagram: { id: 'friis-flux', caption: 'Spherical spreading flux density captured by receive aperture', note: 'Always convert R and lambda to SAME unit (both metres) before log calculation. Use linear gains in Friis product.' },
      formula: { label: 'Friis transmitted power equation', expr: 'P_r = P_t G_t G_r (\u03bb / (4\u03c0 R))\u00b2   \u00b7   L_fs,dB = 20 log\u2081\u2080(4\u03c0 R / \u03bb)', note: 'With R in km and f in GHz: <strong>L<sub>fs</sub> (dB) = 92.45 + 20 log R<sub>km</sub> + 20 log f<sub>GHz</sub></strong> (or 32.44 + ... with metres/Hz).' },
      example: {
        title: 'Free-space path loss for a 36,000 km GEO downlink at 4 GHz',
        q: 'Find L_fs (dB) for R = 36,000 km at f = 4 GHz. Also state added loss if frequency doubles to 8 GHz with same antenna gains.',
        steps: [
          'Wavelength: <code>&lambda; = c/f = 3&times;10&#8312; / (4&times;10&#8313;) = 0.075 m</code>. Convert R to metres: <code>R = 36&times;10&#8310; m</code>.',
          '<code>L_fs,dB = 20 log<sub>10</sub>(4&pi; &times; 36&times;10&#8310; / 0.075) = 20 log<sub>10</sub>(6.032&times;10&#8313;) = 195.61 dB</code>.',
          'Doubling f to 8 GHz at fixed gains adds <code>20 log<sub>10</sub>2 = 6.02 dB &rArr; 201.63 dB</code>.'
        ],
        ans: 'L_fs = 195.61 dB at 4 GHz; 201.63 dB at 8 GHz (fixed gains)'
      },
      revision: [
        'Phi = Pt*Gt/(4*pi*R^2); Ae = Gr*lambda^2/(4*pi); Pr = Phi*Ae = Pt*Gt*Gr*(lambda/4piR)^2.',
        'L_fs,dB = 20log(4*pi*R* f/c). Double R or f (fixed gains) = +6.02 dB loss each.',
        'Fixed physical dish gain scales as f^2, offsetting higher FSPL at Ku/Ka.'
      ],
      video: { id: 'wGaglltMa6k', t: '0:40', channel: 'Engineering Funda', label: 'Friis transmission formula derivation with examples' },
      pyqs: [
        { q: 'Derive the Friis transmission equation starting from power flux density and effective aperture. State its assumptions.', year: '2023-24', marks: 5, ans: '<p>At range <code>R</code>, transmit power <code>P_t</code> with gain <code>G_t</code> produces flux density <code>&Phi; = P_t G_t/(4&pi;R&sup2;) W/m&sup2;</code> over sphere <code>4&pi;R&sup2;</code>. Receive antenna gain <code>G_r</code> gives effective aperture <code>A_e = G_r&lambda;&sup2;/(4&pi;)</code>. Received power <code>P_r = &Phi;A_e = P_t G_t G_r (&lambda;/(4&pi;R))&sup2;</code>. Hence <code>L_fs=(4&pi;R/&lambda;)&sup2;</code>, <code>L_fs,dB=20log(4&pi;R/&lambda;)</code>. Assumptions: far-field, free space, matched polarization and impedance, aligned boresights.</p>' },
        { q: 'At 4 GHz, wavelength is 0.075 m. For a 36,000 km path, find free-space path loss in dB.', year: '2022-23', marks: 1, ans: '<p><code>L_fs,dB = 20 log<sub>10</sub>[4&pi;(36&times;10&#8310;)/0.075] = 195.61 dB</code>.</p>' },
        { q: 'A 30 m dish works at 6 GHz uplink. What diameter gives equal gain at 30 GHz uplink with same efficiency?', year: '2022-23', marks: 1, ans: '<p>From <code>G=&eta;(&pi;Df/c)&sup2;</code>, equal G and &eta; imply <code>D<sub>1</sub>f<sub>1</sub>=D<sub>2</sub>f<sub>2</sub></code>: <code>D<sub>2</sub>=30&times;(6/30)=6 m</code>.</p>' },
        { q: 'How does free-space loss change if distance or frequency is doubled (antenna gains fixed)?', year: 'Practice Bank', marks: 2, ans: '<p><code>L_fs &prop; R&sup2; f&sup2;</code>, so doubling either R or f multiplies linear loss by 4, i.e. adds <code>20log<sub>10</sub>2 = 6.02 dB</code>.</p>' }
      ]
    },
    {
      id: 'm5-2', title: 'Receiver Noise: Factor, Figure & Cascaded System Temperature', minutes: 11,
      oneLiner: 'Noise factor F compares input vs output SNR (NF = 10logF, T_e = 290(F-1)); cascade stages are referred to input by dividing by preceding linear gains: T_s = T_in+T_1+T_2/G_1+T_3/(G_1 G_2).',
      sections: [
        {
          h: 'Definitions: SNR, F, NF, T_e, T_a & kTB',
          html: `<ul>
            <li><strong>Signal-to-Noise Ratio (SNR):</strong> Ratio of signal power S to noise power N in same bandwidth. Receiver degrades SNR.</li>
            <li><strong>Noise Factor F:</strong> Ratio of input SNR to output SNR for source at standard <code>T<sub>0</sub>=290 K</code>: <code>F = (S/N)_in / (S/N)_out &ge; 1</code> (ideal noiseless F=1).</li>
            <li><strong>Noise Figure NF:</strong> Decibel form <code>NF = 10 log<sub>10</sub> F (dB)</code>.</li>
            <li><strong>Equivalent Noise Temperature T_e:</strong> Input source temperature that would produce same output noise as device adds: <code>T_e = T_0(F&minus;1) = 290(F&minus;1) K</code>. Inverse: <code>F = 10^(NF/10)</code>.</li>
            <li><strong>Antenna Noise Temperature T_a:</strong> External noise collected by antenna (sky, atmosphere, ground sidelobes), typically 5&ndash;150 K at microwave (higher at low elevation/rain). Receiver system temp <code>T_s = T_a + T_e</code> (lossless feed).</li>
            <li><strong>Thermal Noise Power:</strong> <code>N = k T_s B</code> with <code>k = 1.38&times;10&#8315;&sup2;&sup3; J/K</code>, B in Hz.</li>
          </ul>`
        },
        {
          h: 'Derivation: 3-Stage Cascaded Receiver System Temperature (2022-23 Q8a / 2023-24 Q5)',
          html: `<div class="deriv-box"><div class="deriv-title">Input-referred cascade noise derivation (all G linear)</div><ol class="deriv-steps">
            <li><span><strong>1. Stage 1 (RF LNA, gain G_1, temp T_1) output noise</strong> (input source T_in sees both source + own noise amplified):</span><code class="eq-line">N_1 = k B (T_in + T_1) G_1</code></li>
            <li><span><strong>2. Stage 2 (Mixer, G_2, T_2) output:</strong> Refer N_1 through mixer gain then add mixer own noise kBT_2 before its gain:</span><code class="eq-line">N_2 = (N_1 + k B T_2) G_2 = k B [ (T_in + T_1) G_1 G_2 + T_2 G_2 ]</code></li>
            <li><span><strong>3. Stage 3 (IF amp, G_3, T_3) output:</strong></span><code class="eq-line">N_o = (N_2 + k B T_3) G_3 = k B [ (T_in + T_1) G_1 G_2 G_3 + T_2 G_2 G_3 + T_3 G_3 ]</code></li>
            <li><span><strong>4. Refer to input</strong> by setting <code>N_o = k B T_s G_1 G_2 G_3</code> and dividing by <code>k B G_1 G_2 G_3</code> (final gain G_3 cancels):</span><code class="eq-line">T_s = T_in + T_1 + T_2 / G_1 + T_3 / (G_1 G_2)</code></li>
            <li><span><strong>5. Receiver-only + general Friis cascade:</strong> <code>T_e = T_1 + T_2/G_1 + T_3/(G_1G_2)</code>; for n stages <code>T_e = &Sigma; T_i / &prod;_{j&lt;i} G_j</code>. Always convert dB gains first: <code>G_linear = 10^(G_dB/10)</code>.</span></li>
          </ol></div>`
        }
      ],
      diagram: { id: 'receiver-cascade', caption: 'RF LNA -> Mixer -> IF amplifier cascade with input reference plane', note: 'LO drives mixer below. Input reference plane is just BEFORE stage 1. G3 (last gain) never appears in T_s equation.' },
      formula: { label: 'Noise factor, figure & cascade temperature', expr: 'F = (S/N)in/(S/N)out   \u00b7   NF = 10log\u2081\u2080F   \u00b7   T_e = 290(F\u22121)   \u00b7   T_s = T_in + T_1 + T_2/G_1 + T_3/(G_1G_2)', note: 'Loss (negative dB gain, G&lt;1) <strong>magnifies</strong> downstream referred noise by 1/G. High-gain low-noise first LNA ahead of lossy mixer is mandatory.' },
      sim: 'sim-noise',
      example: {
        title: 'MAKAUT 2022-23 Q8(b): Effect of 10 dB mixer loss on T_s',
        q: 'T_in=25 K, T_RF=50 K, T_mix=500 K, T_IF=1000 K, RF gain=23 dB. Compute T_s for (a) unity-gain mixer and (b) -10 dB loss mixer.',
        steps: [
          'Linear RF gain: <code>G_1 = 10^(23/10) = 199.53</code>.',
          '(a) G_2=1: <code>T_s = 25+50+500/199.53+1000/199.53 = 75+2.506+5.012 = 82.52 K</code>.',
          '(b) G_2=0.1: <code>T_s = 75+2.506+1000/(199.53&times;0.1) = 77.506+50.12 = 127.62 K</code>.'
        ],
        ans: '(a) 82.52 K; (b) 127.62 K (+45.1 K penalty from mixer loss)'
      },
      revision: [
        'F = SNRin/SNRout; NF=10logF; Te=290(F-1); N=k*Ts*B (k=1.38e-23).',
        'Ts = Tin + T1 + T2/G1 + T3/(G1*G2). Linear G only; last-stage gain cancels.',
        '3 dB NF -> F=1.995 -> Te=288.6 K. Mixer loss hurts IF-stage term x10 per 10 dB.'
      ],
      video: { id: 'OCiMzOAjJUo', t: '0:40', channel: 'Dr. Sapna Katiyar', label: 'System noise temperature of cascaded satellite receiver' },
      pyqs: [
        { q: 'Derive the expression for system noise temperature of a three-stage receiver (RF amp, mixer, IF amp) referred to input.', year: '2022-23', marks: 7, ans: '<p>Let stage gains be <code>G<sub>1</sub>,G<sub>2</sub>,G<sub>3</sub></code> (linear) and equivalent input noise temps <code>T<sub>1</sub>,T<sub>2</sub>,T<sub>3</sub></code>, input source <code>T<sub>in</sub></code>. Output noises: <code>N<sub>1</sub>=kB(T<sub>in</sub>+T<sub>1</sub>)G<sub>1</sub></code>; <code>N<sub>2</sub>=(N<sub>1</sub>+kBT<sub>2</sub>)G<sub>2</sub></code>; <code>N<sub>o</sub>=(N<sub>2</sub>+kBT<sub>3</sub>)G<sub>3</sub>=kB[(T<sub>in</sub>+T<sub>1</sub>)G<sub>1</sub>G<sub>2</sub>G<sub>3</sub>+T<sub>2</sub>G<sub>2</sub>G<sub>3</sub>+T<sub>3</sub>G<sub>3</sub>]</code>. Setting <code>N<sub>o</sub>=kBT<sub>s</sub>G<sub>1</sub>G<sub>2</sub>G<sub>3</sub></code> and dividing: <code>T<sub>s</sub>=T<sub>in</sub>+T<sub>1</sub>+T<sub>2</sub>/G<sub>1</sub>+T<sub>3</sub>/(G<sub>1</sub>G<sub>2</sub>)</code>. Final gain G<sub>3</sub> cancels.</p>' },
        { q: 'Same derivation question repeated in 2023-24 paper with 5 marks.', year: '2023-24', marks: 5, ans: '<p>Identical derivation as 2022-23 Q8(a): <code>T<sub>s</sub>=T<sub>in</sub>+T<sub>1</sub>+T<sub>2</sub>/G<sub>1</sub>+T<sub>3</sub>/(G<sub>1</sub>G<sub>2</sub>)</code> with all gains linear power ratios. Emphasize referring each stage noise to input by dividing by product of preceding gains.</p>' },
        { q: 'Define noise factor, noise figure and antenna temperature. Find equivalent noise temperature for F = 2 at T0 = 290 K, and for NF = 3 dB.', year: '2023-24', marks: 5, ans: '<p><strong>Noise factor</strong> <code>F=(S/N)<sub>in</sub>/(S/N)<sub>out</sub></code> at 290 K source. <strong>NF=10logF dB</strong>. <strong>Antenna temperature T<sub>a</sub></strong> is external noise collected by antenna pattern (sky+atmosphere+ground). For <code>F=2</code>: <code>T<sub>e</sub>=290(2&minus;1)=290 K</code>. For <code>NF=3 dB</code>: <code>F=10^(0.3)=1.995</code>, <code>T<sub>e</sub>=290&times;0.995=288.6 K</code>.</p>' },
        { q: 'RF, converter and IF gains are 30, 10, 15 dB; noise temps 20, 360, 1000 K. Find receiver Te and NF (T0=290 K).', year: 'Practice Bank', marks: 8, ans: '<p><code>G<sub>1</sub>=1000, G<sub>2</sub>=10</code>. <code>T<sub>e</sub>=20+360/1000+1000/(1000&times;10)=20+0.36+0.10=20.46 K</code>. <code>F=1+20.46/290=1.07055</code>; <code>NF=10log(1.07055)=0.296 dB</code>. (15 dB final gain cancels.)</p>' },
        { q: 'Find noise power (W and dBW) for T_s = 100 K, B = 1 MHz.', year: 'Practice Bank', marks: 2, ans: '<p><code>N=kT<sub>s</sub>B=1.38&times;10&#8315;&sup2;&sup3;&times;100&times;10&#8310;=1.38&times;10&#8315;&#185;&#8309; W</code>. <code>N<sub>dBW</sub>=10log(1.38&times;10&#8315;&#185;&#8309;)=&minus;148.6 dBW</code> (check: &minus;228.6+20+60).</p>' }
      ]
    },
    {
      id: 'm5-3', title: 'Satellite Link Budget: EIRP, G/T, C/N0 & Composite C/N', minutes: 11,
      oneLiner: 'Link budget sums dB gains/losses from EIRP through FSPL to G/T to get (C/N) = EIRP-L+G/T+228.6-10logB; independent uplink/downlink noise then combine via reciprocals.',
      sections: [
        {
          h: 'Definitions: EIRP, G/T, C/N0, C/N & Fade Margin',
          html: `<ul>
            <li><strong>EIRP (Equivalent Isotropically Radiated Power):</strong> <code>EIRP = P_t + G_t &minus; L_t</code> (dBW) \u2014 power an isotropic radiator would need to produce same peak flux density.</li>
            <li><strong>Figure of Merit G/T:</strong> <code>G/T = G_r(dBi) &minus; 10log<sub>10</sub>T_s (dB/K)</code>. Higher is better receiver sensitivity.</li>
            <li><strong>C/N0:</strong> Carrier power to noise <em>density</em> (per 1 Hz): <code>(C/N<sub>0</sub>)<sub>dBHz</sub> = EIRP &minus; L + G/T + 228.6</code> where 228.6 = &minus;10log<sub>10</sub>k (k=1.38&times;10&#8315;&sup2;&sup3;).</li>
            <li><strong>C/N:</strong> In bandwidth B: <code>(C/N)<sub>dB</sub> = (C/N<sub>0</sub>) &minus; 10log<sub>10</sub>B</code>.</li>
            <li><strong>Fade Margin:</strong> <code>M = (C/N)<sub>available</sub> &minus; (C/N)<sub>required</sub></code>. Positive closes link; typically reserve 3\u20136 dB for rain/pointing.</li>
          </ul>`
        },
        {
          h: 'Derivations: From Friis to (C/N)0 and Composite Uplink+Downlink Noise',
          html: `<div class="deriv-box"><div class="deriv-title">1. Link equation from Friis in dB</div><ol class="deriv-steps">
            <li><span>Friis linear: <code>C = P_t G_t G_r / L_fs</code> with extra losses L. Take 10log:</span><code class="eq-line">C<sub>dBW</sub> = EIRP &minus; L<sub>total</sub> + G_r</code></li>
            <li><span>Noise density <code>N<sub>0</sub>=kT_s</code> so <code>C/N<sub>0</sub>=C/(kT_s)</code>:</span><code class="eq-line">(C/N<sub>0</sub>)<sub>dBHz</sub> = C<sub>dBW</sub> &minus; 10log k &minus; 10log T_s = EIRP &minus; L + (G_r &minus; 10log T_s) + 228.6 = EIRP &minus; L + (G/T) + 228.6</code><code class="eq-line">(C/N)<sub>dB</sub> = (C/N<sub>0</sub>) &minus; 10 log<sub>10</sub> B</code></li>
          </ol></div>
          <div class="deriv-box"><div class="deriv-title">2. Composite (transparent transponder) uplink + downlink C/N</div><ol class="deriv-steps">
            <li><span>Independent noise powers referred to same carrier add: <code>N_total = N_u + N_d</code>.</span><code class="eq-line">1/&gamma;_total = N_total/C = 1/&gamma;_u + 1/&gamma;_d</code></li>
            <li><span><code>&gamma;</code> here is linear C/N. Convert each dB value to linear, add reciprocals, invert, convert back. Result always <strong>below weaker link</strong>.</span></li>
          </ol></div>`
        }
      ],
      diagram: { id: 'link-budget-flow', caption: 'Power-level flow from Pt through EIRP and path loss to carrier and noise floor', note: 'Never subtract Tx feeder loss twice: if EIRP already includes -L_t, do not subtract it again in L_total.' },
      formula: { label: 'Complete link-budget chain', expr: 'EIRP = P_t + G_t \u2212 L_t   \u00b7   G/T = G_r \u2212 10log T_s   \u00b7   C/N0(dBHz) = EIRP \u2212 L + G/T + 228.6', note: 'Worked clear-sky template: EIRP=50, L=200, G/T=15 \u2192 <strong>C/N<sub>0</sub>=93.6 dB-Hz</strong>; B=1 MHz (&minus;60 dB) \u2192 <strong>C/N=33.6 dB</strong>.' },
      sim: 'sim-link',
      example: {
        title: 'Clear-sky budget + composite noise (MAKAUT templates)',
        q: '(a) Pt=20 dBW, Gt=32 dBi, Lt=2 dB, L=200 dB, G/T=15 dB/K, B=1 MHz, req=30 dB: find EIRP, C/N0, C/N, margin. (b) If uplink C/N=20 dB and downlink=15 dB, find composite.',
        steps: [
          '(a) <code>EIRP=20+32&minus;2=50 dBW</code>; <code>C/N<sub>0</sub>=50&minus;200+15+228.6=93.6 dB-Hz</code>; <code>C/N=93.6&minus;60=33.6 dB</code>; margin <code>+3.6 dB</code>.',
          '(b) Linear: <code>&gamma;_u=100, &gamma;_d=31.62</code>; <code>1/&gamma;_tot=0.01+0.03162=0.04162 &rArr; &gamma;_tot=24.03</code>; <code>(C/N)_tot=10log(24.03)=13.81 dB</code>.'
        ],
        ans: 'C/N=33.6 dB (+3.6 dB margin); composite=13.81 dB'
      },
      revision: [
        'EIRP=Pt+Gt-Lt; G/T=Gr-10logTs; C/N0=EIRP-L+G/T+228.6; C/N=C/N0-10logB.',
        '1 MHz subtracts exactly 60 dB to go C/N0 -> C/N.',
        'Composite: 1/gamma_tot = 1/gamma_u + 1/gamma_d (linear!). Always worse than weakest link.'
      ],
      video: { id: 'Op7bBz6qbwY', t: '0:40', channel: 'Lochan Jolly', label: 'Satellite link budget calculation: EIRP, G/T, C/N0 and C/N' },
      pyqs: [
        { q: 'Explain EIRP, G/T, C/N0 and C/N with equations used in a satellite link budget. Draft a clear-sky budget for Pt=20 dBW, Gt=32 dBi, Lt=2 dB, L=200 dB, G/T=15 dB/K, B=1 MHz, required C/N=30 dB.', year: '2023-24', marks: 5, ans: '<p><strong>EIRP=Pt+Gt&minus;Lt=50 dBW</strong>. <strong>G/T=Gr&minus;10logTs</strong> (receiver figure of merit, dB/K). <strong>C/N0=EIRP&minus;L+G/T+228.6=93.6 dB-Hz</strong>. <strong>C/N=C/N0&minus;10logB=93.6&minus;60=33.6 dB</strong>. Margin vs 30 dB requirement = <strong>+3.6 dB</strong>, so clear-sky link closes.</p>' },
        { q: 'Uplink (C/N)u = 20 dB, downlink (C/N)d = 15 dB (independent). Find overall composite C/N of transparent link.', year: 'Practice Bank', marks: 5, ans: '<p>Convert to linear: <code>&gamma;u=100, &gamma;d=31.62</code>. <code>1/&gamma;tot=1/100+1/31.62=0.04162 &rArr; &gamma;tot=24.03</code>. <code>(C/N)tot=10log10(24.03)=13.81 dB</code>, below both separate values as expected.</p>' },
        { q: 'Earth station dish gain 40 dBi, LNA noise 100 K, antenna noise 50 K clear sky. Find G/T. Then find C/N change if B increases 1 MHz to 10 MHz.', year: 'Practice Bank', marks: 5, ans: '<p><code>Ts=50+100=150 K</code>; <code>G/T=40&minus;10log150=40&minus;21.76=18.24 dB/K</code>. Increasing B from 1 to 10 MHz adds 10 dB noise bandwidth: <code>&Delta;(C/N)=&minus;10 dB</code> (C/N0 unchanged).</p>' },
        { q: 'Give unit of G/T.', year: 'Practice Bank', marks: 1, ans: '<p><code>dB/K</code> (decibels per kelvin) in logarithmic link-budget form.</p>' }
      ]
    },
    {
      id: 'm5-4', title: 'Rain Attenuation, Fade Margin & Site Diversity', minutes: 8,
      oneLiner: 'Rain absorbs/scatters the carrier and emits thermal noise simultaneously \u2014 a dual C\u2193 N\u2191 penalty worst above 10 GHz \u2014 countered by fade margin, uplink power control and geographically diverse sites.',
      sections: [
        {
          h: 'Definitions & Physical Effects',
          html: `<ul>
            <li><strong>Rain Attenuation:</strong> Loss along slant path through precipitation cell where droplet size becomes comparable to wavelength (severe at Ku/Ka, &lambda; &lt; 3 cm, f &gt; 10 GHz); negligible at C-band.</li>
            <li><strong>Effects (dual penalty):</strong> (1) <strong>Absorption:</strong> microwave energy converted to heat in droplets &rarr;C drops by A_rain dB; (2) <strong>Scattering:</strong> droplets redirect energy away from dish (depends on drop-size distribution, path length through cell, elevation angle: slant path <code>L_s=(h_R&minus;h_s)/sin El</code>); (3) <strong>Thermal emission:</strong> warm rain (~275 K) radiates noise upward into antenna &rarr; T_a/T_s rises &rarr; N rises. Both effects cut C/N.</li>
            <li><strong>Availability:</strong> Link percentage of time C/N exceeds threshold. ITU-R P.618 rain models give attenuation exceeded for 0.01%&ndash;1% of time.</li>
          </ul>`
        },
        {
          h: 'Formulation: Rainy C/N, Extra Noise Penalty & Mitigations',
          html: `<div class="deriv-box"><div class="deriv-title">Rainy-condition link calculation</div><ol class="deriv-steps">
            <li><span><strong>1. Carrier attenuation only:</strong></span><code class="eq-line">(C/N)_rain = (C/N)_clear &minus; A_rain</code></li>
            <li><span><strong>2. Sky-noise increase penalty:</strong> If T_s rises T_clear &rarr; T_rain:</span><code class="eq-line">&Delta;N_dB = 10 log<sub>10</sub>(T_rain / T_clear), &nbsp; (C/N)_rain,total = (C/N)_clear &minus; A_rain &minus; &Delta;N_dB</code></li>
            <li><span><strong>3. Mitigations engineered into margin:</strong> (i) <strong>Fade margin</strong> 3\u201310 dB reserved in clear-sky design; (ii) <strong>Uplink Power Control (UPC):</strong> ground HPA boosts Pt by up to A_rain (satellite TWTA may saturate); (iii) <strong>Site Diversity:</strong> second Earth station separated &gt; rain-cell diameter (~10\u201315 km) with fiber/interlink switch; (iv) <strong>Adaptive Coding &amp; Modulation (ACM):</strong> drop to QPSK \u00bc during fade; (v) lower band (favor C-band in tropics) / higher elevation site.</span></li>
          </ol></div>`
        }
      ],
      diagram: { id: 'rain-diversity', caption: 'Slant rain path, dual C/N penalty and terrestrial site-diversity switch', note: 'LOW elevation = LONG slant path through rain = WORSE fade. This is why high-latitude GEO links suffer doubly.' },
      formula: { label: 'Rainy C/N with sky-noise rise', expr: '(C/N)rain = (C/N)clear \u2212 Arain \u2212 10log(Train/Tclear)', note: 'Exam template: 33.6 dB clear, &minus;4 dB rain &rArr; 29.6 dB; plus T 100\u2192150 K (&minus;1.76 dB) \u2192 <strong>27.84 dB</strong> (fails 30 dB req).' },
      example: {
        title: 'Will clear-sky link survive 4 dB rain fade plus sky-noise rise?',
        q: 'Clear C/N=33.6 dB, req=30 dB, A_rain=4 dB. T_s rises 100 K to 150 K. Find rainy C/N and shortfall.',
        steps: [
          'Carrier only: <code>33.6&minus;4=29.6 dB</code> (already &minus;0.4 dB vs req).',
          'Noise penalty: <code>10log(150/100)=1.76 dB</code>.',
          'Total: <code>29.6&minus;1.76=27.84 dB</code>; shortfall <code>30&minus;27.84=2.16 dB</code>.'
        ],
        ans: 'Rainy C/N = 27.84 dB; fails by 2.16 dB (needs UPC/diversity/ACM)'
      },
      revision: [
        'Rain dual hit: C down (absorption+scattering) AND N up (warm-rain thermal emission).',
        'Worst above 10 GHz (Ku/Ka); low elevation lengthens slant path L_s=(h_R-h_s)/sinEl.',
        'Fixes: fade margin, uplink power control, site diversity (~15 km), ACM, C-band choice.'
      ],
      video: { id: '3pqLtSIGKzA', t: '0:30', channel: 'Padmasri Naban', label: 'Effects of rain attenuation on satellite communication links' },
      pyqs: [
        { q: 'Explain five effects of rain on satellite communication links and state mitigation techniques.', year: '2023-24', marks: 5, ans: '<p><strong>1. Absorption:</strong> droplets absorb RF energy as heat, carrier C falls. <strong>2. Scattering:</strong> energy redirected away from dish, deeper fade on longer slant paths/low elevations. <strong>3. Sky-noise rise:</strong> warm rain emits thermal noise, T_a/T_s rise so N rises. <strong>4. Depolarization &amp; scintillation</strong> can add cross-polar interference. <strong>5. Availability loss:</strong> if C/N drops below threshold, BER/outage occurs \u2014 worst in Ku/Ka (&gt;10 GHz), minimal in C-band. <strong>Mitigations:</strong> reserve fade margin, uplink power control, adaptive coding/modulation, and site diversity with a second station outside the rain cell.</p>' },
        { q: 'Clear-sky C/N = 33.6 dB, A_rain = 4 dB, noise unchanged. Find rainy C/N. If T_s 100\u2192150 K also, recompute.', year: 'Practice Bank', marks: 5, ans: '<p>Carrier only: <code>33.6&minus;4=29.6 dB</code>. With noise rise <code>10log(1.5)=1.76 dB</code>: <code>29.6&minus;1.76=27.84 dB</code>.</p>' },
        { q: 'Why are Ku/Ka links more vulnerable to rain than C-band?', year: 'Practice Bank', marks: 2, ans: '<p>Raindrop diameter (~0.1\u20135 mm, effective cell wavelengths) approaches Ku/Ka &lambda; (2.5\u20130.75 cm and below), causing Mie scattering/absorption rising steeply with f. C-band &lambda;=5\u20137.5 cm is much larger than droplets, so attenuation &lt;~1 dB even in heavy rain.</p>' }
      ]
    }
  ]
});
