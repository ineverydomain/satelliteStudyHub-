window.SAT = window.SAT || { modules: [], addModule(m) { this.modules.push(m); } };
window.SAT.addModule({
  id: 'm6', num: '06', title: 'Modulation & Multiple Access (FDMA/TDMA/CDMA)', short: 'Modulation & MA',
  color: '#7c3aed', grad: 'linear-gradient(135deg,#2e1065,#7c3aed)', soft: '#ede9fe',
  blurb: 'FM vs PM chains, BPSK/QPSK, FDMA/TDMA/CDMA separation, TDMA frame efficiency and CDMA processing gain.',
  description: 'Constellation and bandwidth trade-offs, analog FM derivation for MAKAUT Q9, three resource-sharing planes, and complete TDMA numerical method.',
  topics: [
    {
      id: 'm6-1', title: 'Frequency Modulation (FM) vs Phase Modulation (PM)', minutes: 10,
      oneLiner: 'FM varies instantaneous carrier frequency with message voltage (PM varies phase); they convert by integrating/differentiating the message, and FM\u2019s constant envelope allows limiter + saturated HPA operation.',
      sections: [
        {
          h: 'Definitions: FM Transmitter/Receiver, Limiter & FM Threshold',
          html: `<ul>
            <li><strong>Frequency Modulation (FM):</strong> Angle modulation where <em>instantaneous frequency</em> varies linearly with message voltage: <code>f_i(t)=f_c+k_f m(t)</code>, amplitude ideally constant. Larger m(t) &rarr; larger deviation.</li>
            <li><strong>Phase Modulation (PM):</strong> Angle modulation where <em>phase departure</em> varies linearly with message: <code>&phi;(t)=2&pi;f_c t+k_p m(t)</code>; instantaneous frequency is derivative of message.</li>
            <li><strong>FM Transmitter:</strong> Message &rarr; FM modulator (VCO) &rarr; LO up-converter &rarr; BPF &rarr; Saturated HPA &rarr; Dish. <strong>FM Receiver:</strong> LNA &rarr; Down-converter &rarr; IF filter/amp &rarr; <strong>Amplitude Limiter</strong> (strips AM noise) &rarr; FM detector/discriminator (freq \u2192 voltage) &rarr; De-emphasis.</li>
            <li><strong>Why FM for analog satellite TV/FM links:</strong> (1) Constant envelope \u2192 efficient nonlinear saturated TWTA/SSPA; (2) Limiter removes amplitude interference; (3) Above threshold, wideband FM improves output SNR despite wider bandwidth. Cost: Carson bandwidth <code>B≈2(&Delta;f+f_m)</code> &amp; sharp threshold collapse below carrier threshold.</li>
          </ul>`
        },
        {
          h: 'Derivations: Instantaneous Frequency, FM\u2013PM Conversion & Carson Bandwidth',
          html: `<div class="deriv-box"><div class="deriv-title">1. Instantaneous frequency & MAKAUT Q9(b) evaluation</div><ol class="deriv-steps">
            <li><span><strong>FM signal definition:</strong> <code>s(t)=A_c cos[2&pi;f_c t + 2&pi;k_f &int; m(&tau;)d&tau;]</code>. Differentiate phase:</span><code class="eq-line">f_i(t) = (1/2&pi;) d&phi;/dt = f_c + k_f m(t)</code></li>
            <li><span><strong>Sinusoidal message m(t)=A_m sin(2&pi;f_m t):</strong> Peak deviation <code>&Delta;f=k_f A_m</code>, period <code>T=1/f_m</code>. At <code>t=T/4</code>, m=+A_m:</span><code class="eq-line">f_i(T/4) = f_c + k_f A_m</code></li>
          </ol></div>
          <div class="deriv-box"><div class="deriv-title">2. FM \u2194 PM conversion by calculus</div><ol class="deriv-steps">
            <li><span><strong>PM modulator fed with integrated message \u2192 FM:</strong> PM phase term is message itself; integrating first means differentiated phase (frequency) follows original m(t).</span><code class="eq-line">Message &rarr; Integrator &rarr; PM Modulator = FM signal (with gain scaling)</code></li>
            <li><span><strong>FM modulator fed with differentiated message \u2192 PM:</strong></span><code class="eq-line">Message &rarr; Differentiator &rarr; FM Modulator = PM signal</code></li>
            <li><span><strong>3. Carson bandwidth (98% power):</strong> <code>B_FM &asymp; 2(&Delta;f + f_m) = 2 f_m(&beta;+1)</code> where modulation index <code>&beta;=&Delta;f/f_m</code>.</span></li>
          </ol></div>`
        }
      ],
      diagram: { id: 'fm-chains', caption: 'FM Tx/Rx block chains with limiter and FM-PM integrator/differentiator conversions', note: 'Mark LO up/down-converters, BPFs and HPA in Tx; LNA, limiter and discriminator in Rx. Conversion arrows are favourite 5-mark subparts.' },
      formula: { label: 'FM instantaneous frequency & deviation', expr: 'f_i(t) = f_c + k_f m(t)   \u00b7   \u0394f = k_f A_m   \u00b7   fi(T/4) = f_c + \u0394f   \u00b7   B_FM \u2248 2(\u0394f + f_m)', note: 'MAKAUT template: <code>f_c=5 MHz, k_f=10 kHz/V, A_m=15 V, f_m=1 kHz</code> \u2192 <code>&Delta;f=150 kHz</code>, at T/4 <strong>f_i=5.15 MHz</strong>, at 3T/4 <strong>4.85 MHz</strong>.' },
      sim: 'sim-fm',
      example: {
        title: 'MAKAUT 2022-23 Q9(b): Instantaneous frequency at T/4',
        q: 'Carrier 5 MHz FM-modulated by m(t)=15 sin(2pi*1000 t) V, k_f=10 kHz/V. Find instantaneous frequency at t=T/4.',
        steps: [
          'Message frequency 1,000 Hz &rArr; <code>T=1 ms</code>, <code>t=T/4=0.25 ms</code>.',
          '<code>m(T/4)=15 sin(2&pi;&times;1000&times;0.25ms)=15 sin(&pi;/2)=15 V</code>.',
          'Deviation: <code>&Delta;f=10&times;15=150 kHz=0.15 MHz</code>.',
          '<code>f_i=5+0.15=5.15 MHz</code>.'
        ],
        ans: 'f_i(T/4) = 5.15 MHz (deviation +150 kHz)'
      },
      revision: [
        'FM: f_i=fc+k_f*m(t) (freq follows message). PM: phase follows message (freq follows derivative).',
        'FM via PM: integrate first. PM via FM: differentiate first.',
        'Limiter + constant envelope = saturated HPA efficiency; price is Carson BW 2(delta f+f_m).'
      ],
      video: { id: 'aas2tQSMi7s', t: '0:30', channel: 'Dr. Md Shamshad Alam', label: 'FM transmitter and receiver block diagrams with operation' },
      pyqs: [
        { q: 'Why was FM used for analogue satellite links? Explain power efficiency, noise limiting and threshold behaviour.', year: '2022-23', marks: 10, ans: '<p><strong>FM</strong> keeps carrier amplitude ideally constant while information resides in frequency deviations (<code>f_i=f_c+k_f m(t)</code>). <strong>(1) Power efficiency:</strong> constant envelope tolerates saturated nonlinear TWTA/SSPA operation at peak efficiency for a single carrier. <strong>(2) Noise reduction:</strong> receiver amplitude limiter strips AM noise/interference before FM discriminator; above threshold wideband FM improves output SNR versus AM/PM. <strong>(3) Trade-offs:</strong> larger deviation/bandwidth (<code>B&asymp;2(&Delta;f+f_m)</code>), and below FM threshold output noise rises catastrophically ("threshold effect").</p>' },
        { q: 'Draw FM transmitter and receiver block diagrams and explain each block.', year: '2022-23', marks: 10, ans: '<p><strong>Tx:</strong> Message &rarr; FM modulator/VCO &rarr; LO up-converter to uplink RF &rarr; RF BPF &rarr; HPA &rarr; dish. <strong>Rx:</strong> Dish &rarr; LNA &rarr; LO down-converter to IF &rarr; IF bandpass filter/amplifier &rarr; amplitude limiter &rarr; FM detector/discriminator &rarr; de-emphasis &rarr; recovered message. Mixers use LO to translate spectrum, BPF selects desired sideband, HPA supplies uplink EIRP, limiter clips amplitude fluctuations preserving zero-crossing frequency information.</p>' },
        { q: 'How can a PM modulator generate FM and vice versa? Give conversion block diagrams.', year: '2022-23', marks: 10, ans: '<p>FM phase departure is integral of message, PM phase departure is message itself. Therefore <strong>Message &rarr; Integrator &rarr; PM modulator outputs FM</strong> (differentiating its phase in receiver/detector follow m(t)); and <strong>Message &rarr; Differentiator &rarr; FM modulator outputs PM</strong> (integrating FM phase cancels derivative). Adjust gains to match required frequency/phase sensitivities (Hz/V vs rad/V).</p>' },
        { q: 'Carrier 5 MHz, m(t)=15 sin(2pi1000t) V, k_f=10 kHz/V. Find f_i at T/4.', year: '2022-23', marks: 5, ans: '<p><code>T=1 ms</code>; at <code>T/4</code>, <code>m=+15 V</code>; <code>&Delta;f=150 kHz</code>; <code>f_i=5.15 MHz</code>. At 3T/4 sine is &minus;1 so <code>f_i=4.85 MHz</code>.</p>' }
      ]
    },
    {
      id: 'm6-2', title: 'Digital Modulation for Satellite Links: BPSK & QPSK', minutes: 8,
      oneLiner: 'BPSK carries 1 bit/symbol in 2 opposite phases; QPSK carries 2 bits/symbol in 4 phases (I/Q quadrature modulator), halving symbol rate and bandwidth for the same bit rate at equal Eb/N0.',
      sections: [
        {
          h: 'Definitions & BPSK/QPSK Comparison',
          html: `<p><strong>Phase Shift Keying (PSK):</strong> Digital angle modulation mapping bits to discrete carrier phases. <strong>I/Q modulator:</strong> Serial bits split into In-phase (I) and Quadrature (Q) streams, pulse-shaped, multiplied by cosine/sine carriers and summed.</p>
          <div class="table-wrap"><table class="data-table"><thead><tr><th>Property</th><th>BPSK</th><th>QPSK</th></tr></thead><tbody>
            <tr><td><strong>Constellation phases</strong></td><td>2 phases separated 180&deg; (0&deg;, 180&deg;)</td><td>4 phases separated 90&deg; (45&deg;, 135&deg;, 225&deg;, 315&deg;)</td></tr>
            <tr><td><strong>Bits / symbol</strong></td><td><code>log<sub>2</sub>2 = 1 bit/symbol</code></td><td><code>log<sub>2</sub>4 = 2 bits/symbol</code></td></tr>
            <tr><td><strong>Symbol rate for R_b</strong></td><td><code>R_s = R_b</code></td><td><code>R_s = R_b / 2</code></td></tr>
            <tr><td><strong>Null-to-null BW (rect. pulses)</strong></td><td><code>2 R_s = 2 R_b</code></td><td><code>2 R_s = R_b</code> (half BPSK)</td></tr>
            <tr><td><strong>BER at same E_b/N_0</strong></td><td colspan="2">Identical coherent BER (Gray-coded QPSK) \u2014 energy per bit governs, both constant-envelope ideal for TWTA saturation</td></tr>
          </tbody></table></div>
          <p><strong>Gray coding:</strong> Adjacent QPSK points differ by only 1 bit (e.g. 00\u219201\u219211\u219210 around circle) so a nearest-neighbour symbol error causes only 1 bit error.</p>`
        },
        {
          h: 'Formulation: Symbol Rate, Bandwidth & I/Q Waveform',
          html: `<div class="deriv-box"><div class="deriv-title">Quadrature PSK signal & rate relations</div><ol class="deriv-steps">
            <li><span><strong>1. QPSK transmitted waveform</strong> with bit streams <code>I(t),Q(t) \u2208 {\u00b11}</code>:</span><code class="eq-line">s(t) = I(t) cos(2&pi;f_c t) &minus; Q(t) sin(2&pi;f_c t), &nbsp; envelope = &radic;(I&sup2;+Q&sup2;) = constant (ideal rectangular pulses)</code></li>
            <li><span><strong>2. Rate relations:</strong></span><code class="eq-line">BPSK: R_s=R_b, BW_null=2R_b &nbsp;|&nbsp; QPSK: R_s=R_b/2, BW_null=R_b &nbsp;|&nbsp; 8PSK: 3 bits/sym, R_s=R_b/3</code></li>
            <li><span><strong>3. Raised-cosine occupied BW (roll-off &alpha;):</strong> <code>B_occ=(1+&alpha;)R_s</code> per sideband convention \u2014 quoting convention (one-sided vs two-sided) consistently earns marks.</span></li>
          </ol></div>`
        }
      ],
      diagram: { id: 'bpsk-qpsk', caption: 'BPSK vs Gray-coded QPSK constellations and quadrature modulator', note: 'Label bits on all four QPSK points in Gray order 00-01-11-10 (adjacent differ in 1 bit only).' },
      formula: { label: 'Bits, symbol rate & bandwidth', expr: 'k = log\u2082M bits/sym   \u00b7   R_s = R_b / k   \u00b7   BPSK: M=2,k=1   \u00b7   QPSK: M=4,k=2', note: 'At <strong>2 Mbit/s</strong>: BPSK needs 2 Msym/s, QPSK only 1 Msym/s \u2014 satellite transponder bandwidth is money, hence QPSK dominance.' },
      example: {
        title: 'Symbol rates and bandwidths at 10 Mbit/s',
        q: 'A satellite carrier transports 10 Mbit/s. Find symbol rate and rectangular-pulse null-to-null bandwidth for BPSK and QPSK.',
        steps: [
          'BPSK: <code>R_s=10/1=10 Msym/s</code>; <code>BW=2R_s=20 MHz</code>.',
          'QPSK: <code>R_s=10/2=5 Msym/s</code>; <code>BW=2R_s=10 MHz</code>.'
        ],
        ans: 'BPSK 10 Msym/s/20 MHz; QPSK 5 Msym/s/10 MHz'
      },
      revision: [
        'BPSK 1 bit/sym, 180 deg apart; QPSK 2 bits/sym, 90 deg apart, Gray coded.',
        'Same bit rate: QPSK halves symbol rate & bandwidth, same Eb/N0 BER (coherent).',
        'Constant envelope (ideal) suits saturated satellite TWTA.'
      ],
      video: { id: 'm8DYiZP4PwM', t: '0:30', channel: 'Technical Guftgu', label: 'BPSK and QPSK modulation for digital satellite links' },
      pyqs: [
        { q: 'Compare BPSK and QPSK with constellation diagrams, bits per symbol, symbol rate and bandwidth at a given bit rate.', year: 'Practice Bank', marks: 5, ans: '<p><strong>BPSK:</strong> 2 phases 180&deg; apart, <code>k=log<sub>2</sub>2=1 bit/sym</code>, <code>R_s=R_b</code>, BW (rect)=<code>2R_b</code>. <strong>QPSK:</strong> 4 phases 90&deg; apart (45&deg;/135&deg;/225&deg;/315&deg;), Gray-coded <code>k=2 bits/sym</code>, <code>R_s=R_b/2</code>, BW=<code>R_b</code>. At 2 Mbit/s: BPSK 2 Msym/s vs QPSK 1 Msym/s. Coherent BER vs <code>E_b/N<sub>0</sub></code> is essentially identical; QPSK is spectrally twice as efficient. Both suit constant-envelope satellite HPAs.</p>' },
        { q: 'How many bits does one QPSK symbol carry?', year: 'Practice Bank', marks: 1, ans: '<p><strong>2 bits per symbol</strong> (<code>log<sub>2</sub>4=2</code>).</p>' },
        { q: 'Draw a quadrature (I/Q) modulator for QPSK and label I(t), Q(t), -90-degree branch and summer.', year: 'Practice Bank', marks: 5, ans: '<p>Serial bits \u2192 serial-to-parallel \u2192 I stream \u00d7 cos(2&pi;f_c t) mixer and Q stream \u00d7 (&minus;sin carrier via &minus;90&deg; phase shifter) mixer \u2192 summer \u2192 bandpass/HPA. I/Q signs select the four constellation quadrants ( (+,+)=45&deg;, (&minus;,+)=135&deg;, (&minus;,&minus;)=225&deg;, (+,&minus;)=315&deg; ).</p>' }
      ]
    },
    {
      id: 'm6-3', title: 'Multiple Access Principles: FDMA vs TDMA vs CDMA', minutes: 9,
      oneLiner: 'Multiple access lets many Earth stations share one satellite: FDMA separates by frequency band, TDMA by time slot and CDMA by orthogonal spreading code.',
      sections: [
        {
          h: 'Definitions & Three-Plane Comparison',
          html: `<p><strong>Multiple Access:</strong> Distributed coordination scheme by which independent Earth-station transmitters (multiplexing is local combining at one site) share a single satellite transponder\u2019s bandwidth/power without destructive collision.</p>
          <div class="table-wrap"><table class="data-table"><thead><tr><th>Feature</th><th>FDMA</th><th>TDMA</th><th>CDMA</th></tr></thead><tbody>
            <tr><td><strong>Separated Resource</strong></td><td>Separate carrier frequency band per user</td><td>Separate time slot on one common carrier</td><td>Distinct spreading (PN) code, same time+freq</td></tr>
            <tr><td><strong>Transmission Pattern</strong></td><td>Continuous while assigned (analog or digital)</td><td>Short high-rate bursts in repeating frame</td><td>Continuous spread-spectrum, users overlap</td></tr>
            <tr><td><strong>Guard Mechanism</strong></td><td>Frequency guard bands + filters</td><td>Guard times + precise frame synchronisation</td><td>Code orthogonality/correlation + power control</td></tr>
            <tr><td><strong>Key Difficulty</strong></td><td>Intermodulation in nonlinear HPA (needs back-off); idle band waste</td><td>Burst collision if timing drifts; reference/preamble overhead</td><td>Near-far effect (strong user masks weak user)</td></tr>
            <tr><td><strong>Best Fit</strong></td><td>Steady circuits, many small SCPC links</td><td>Bursty digital trunk/VSAT hub efficiency</td><td>Low-rate spread-spectrum / GPS-like &amp; resilient links</td></tr>
          </tbody></table></div>`
        },
        {
          h: 'Derivation: CDMA Processing Gain & TDMA Efficiency Preview',
          html: `<div class="deriv-box"><div class="deriv-title">1. CDMA (Direct-Sequence) processing gain</div><ol class="deriv-steps">
            <li><span>DS spreading multiplies data (rate <code>R_d</code>) by PN chip sequence (chip rate <code>R_c &gt;&gt; R_d</code>), occupying spread bandwidth <code>\u2248 R_c</code>:</span><code class="eq-line">G_p = R_c / R_d (linear), &nbsp; G_p,dB = 10 log<sub>10</sub>(R_c / R_d)</code></li>
            <li><span>Correlating receiver despreads desired user (gain G_p) while other codes appear as low noise \u2014 interference rejection \u2248 G_p.</span></li>
          </ol></div>
          <div class="deriv-box"><div class="deriv-title">2. TDMA frame efficiency (derived fully in next topic)</div><ol class="deriv-steps">
            <li><code class="eq-line">&eta; = B_payload / B_frame = 1 &minus; B_overhead/B_frame</code></li>
          </ol></div>`
        }
      ],
      diagram: { id: 'ma-comparison', caption: 'FDMA frequency strips, TDMA time slots and CDMA code overlap on f-t plane', note: 'Draw frequency vertically, time horizontally in all three sketches \u2014 examiners instantly recognise the three separation dimensions.' },
      formula: { label: 'CDMA processing gain', expr: 'G_p = R_c / R_d   \u00b7   G_p(dB) = 10 log\u2081\u2080(R_c/R_d)', note: 'Template: <code>R_c=1.2288 Mcps, R_d=9.6 kbps</code> \u2192 ratio 128 \u2192 <strong>21.07 dB</strong>.' },
      example: {
        title: 'CDMA processing gain calculation',
        q: 'Baseband data rate 9.6 kbps is spread by a 1.2288 Mcps PN code. Find processing gain in dB.',
        steps: [
          'Ratio: <code>G_p = 1.2288&times;10&#8300; / (9.6&times;10&#179;) = 128</code>.',
          'dB: <code>10 log<sub>10</sub>128 = 21.07 dB</code>.'
        ],
        ans: 'Gp = 128 = 21.07 dB'
      },
      revision: [
        'FDMA = frequency bands (guard bands, IMD/back-off). TDMA = time slots (guard times, sync). CDMA = PN codes (power control, near-far).',
        'Multiplexing = combining at ONE transmitter; Multiple Access = many independent transmitters sharing satellite.',
        'CDMA Gp = Rc/Rd (dB = 10log ratio). FH hops carrier, DS multiplies by PN continuously.'
      ],
      video: { id: 'z6TccdsNqlI', t: '0:30', channel: 'Prakash Singh Tanwar', label: 'FDMA, TDMA and CDMA multiple access schemes compared' },
      pyqs: [
        { q: 'Compare FDMA, TDMA and CDMA giving the resource that separates users, transmission pattern, guard mechanism and main difficulty for each.', year: 'Practice Bank', marks: 5, ans: '<p><strong>FDMA:</strong> separate frequency bands, continuous carriers, guard bands/filters; difficulty intermodulation (needs HPA back-off) and wasted idle spectrum. <strong>TDMA:</strong> time slots on one carrier, short bursts, guard times + frame sync from reference burst; difficulty burst synchronisation/overhead. <strong>CDMA:</strong> orthogonal PN codes sharing same time/frequency, continuous spread signals, code correlation separation; difficulty near-far masking solved by uplink power control. Example resources: FDMA &rarr; 36 MHz channel per user; TDMA &rarr; slot #3 of frame; CDMA &rarr; unique PN code per user.</p>' },
        { q: 'State advantages and limitations of FDMA (2022-23 Q6 style, 5 marks).', year: '2022-23', marks: 5, ans: '<p><strong>Definition:</strong> each active station occupies a separate carrier band simultaneously through transponder. <strong>Advantages:</strong> (1) continuous transmission/no burst synchronisation needed; (2) simple fixed assignments, analog/digital compatible, BPF readily selects user. <strong>Limitations:</strong> (1) guard bands waste spectrum, fixed band idles during pauses (inefficient for bursty traffic); (2) stringent frequency stability needed; (3) nonlinear HPA generates intermodulation products (2f1&minus;f2 etc.) forcing output back-off and lower usable power.</p>' },
        { q: 'What resource does FDMA separate? What is intermodulation distortion and its mitigation cost?', year: 'Practice Bank', marks: 3, ans: '<p>FDMA separates users by <strong>frequency</strong>. IMD: multiple carriers through nonlinear TWTA mix producing spurious products falling in adjacent channels. Mitigate by amplifier <strong>back-off</strong> (operate in linear region), costing reduced downlink power/efficiency (OBO).</p>' },
        { q: 'Explain near-far effect in CDMA and how uplink power control resolves it.', year: 'Practice Bank', marks: 3, ans: '<p>A nearby/strong Earth station\u2019s spread signal can overwhelm a distant weak user at satellite TWTA input (single nonlinear amplifier). Dynamic <strong>uplink power control</strong> adjusts each carrier so all arrive at satellite with approximately equal power, preserving code correlation margins.</p>' }
      ]
    },
    {
      id: 'm6-4', title: 'TDMA Frame Structure, Efficiency Numerical & Burst Rate', minutes: 10,
      oneLiner: 'Each TDMA user buffers one frame of bits and bursts them at high rate in its slot; counting one reference preamble plus N traffic preambles gives gross rate, compression and 95.62% efficiency in MAKAUT Q10.',
      sections: [
        {
          h: 'Definitions: Reference Burst, Preamble, Payload & Guard Time',
          html: `<ul>
            <li><strong>TDMA Principle:</strong> Stations buffer continuous input bits for one frame period, then transmit compressed high-rate bursts in assigned slots. Because stations sit at different slant ranges, each pre-adjusts transmit timing so bursts arrive in correct slots at satellite.</li>
            <li><strong>Frame Anatomy:</strong> <code>Reference Burst</code> (frame timing marker, sent by reference/track station, counted ONCE) + per user <code>Traffic Burst = Preamble (CBR carrier/bit recovery + Unique Word + telemetry/control) + Payload (user bits) + Guard Time (no transmission)</code>.</li>
            <li><strong>Guard Time:</strong> Short silent gap absorbing residual arrival-time errors, ranging uncertainty and filter transients so neighbouring bursts never overlap at satellite.</li>
            <li><strong>Receive:</strong> Earth station slot selector picks its burst, demodulates, writes receive buffer, and reads out at original continuous rate.</li>
          </ul>`
        },
        {
          h: 'Derivation: Payload Bits, Total Frame Bits, Burst Rate, Compression & Efficiency',
          html: `<div class="deriv-box"><div class="deriv-title">Step-by-step TDMA numerical method (2022-23 Q10c pattern)</div><ol class="deriv-steps">
            <li><span><strong>1. Payload per user:</strong> <code>b = R_user &times; T_f</code> (frame period in seconds gives bits accumulated per user per frame).</span><code class="eq-line">B_payload,total = N &times; b = N R_user T_f</code></li>
            <li><span><strong>2. Total frame bits:</strong> Add overhead for every burst including reference. If problem states overhead includes guard:</span><code class="eq-line">B_frame = B_payload,total + (N + N_ref) &times; b_overhead</code></li>
            <li><span><strong>3. Transmitted (burst/gross) rate:</strong></span><code class="eq-line">R_b = B_frame / T_f</code></li>
            <li><span><strong>4. Compression factor (burst vs one user continuous rate):</strong></span><code class="eq-line">K = R_b / R_user</code></li>
            <li><span><strong>5. Frame efficiency:</strong></span><code class="eq-line">&eta; = (B_payload,total / B_frame) &times; 100%</code></li>
          </ol></div>`
        }
      ],
      diagram: { id: 'tdma-frame', caption: 'TDMA frame with single reference burst and expanded traffic-burst anatomy', note: 'Count reference preamble ONCE in addition to N traffic bursts. Guard is normally inside quoted overhead \u2014 do not double-count in MAKAUT Q10 pattern.' },
      formula: { label: 'TDMA numerical toolkit', expr: 'b = R_u T_f   \u00b7   B_f = N b + (N+Nref)b_oh   \u00b7   R_b = B_f/T_f   \u00b7   \u03b7 = B_p/B_f', note: 'Template A10: 10 users \u00d7 1.536 Mbit/s \u00d7 2 ms = 30,720 payload bits; +11&times;128 overhead = 32,128 frame bits; <strong>16.064 Mbit/s, 95.62%</strong>.' },
      sim: 'sim-tdma',
      example: {
        title: 'MAKAUT 2022-23 Q10(c): 10-user TDMA frame efficiency',
        q: 'Ten users each supply 1.536 Mbit/s. Frame period 2 ms. Each traffic burst overhead (preamble+guard)=128 bits plus one reference preamble of 128 bits. Find payload, frame length, burst rate, compression and efficiency.',
        steps: [
          'Per-user payload: <code>b=1.536&times;10&#8310;&times;0.002=3,072 bits</code>; total <code>B_p=30,720 bits</code>.',
          'Overhead: <code>11&times;128=1,408 bits</code>; frame <code>B_f=32,128 bits</code>.',
          'Burst rate: <code>R_b=32,128/0.002=16.064 Mbit/s</code>; <code>K=16.064/1.536=10.46</code>.',
          'Efficiency: <code>&eta;=30,720/32,128&times;100=95.62%</code>.'
        ],
        ans: 'Bf=32,128 bits; Rb=16.064 Mbit/s; K=10.46; eta=95.62%'
      },
      revision: [
        'Burst anatomy: CBR + UW + TTY/SC preamble | payload | guard. Reference burst counted once.',
        'b=Ru*Tf; Bf=N*b+(N+Nref)*boh; Rb=Bf/Tf; K=Rb/Ru; eta=Bp/Bf.',
        'Stations pre-compensate path delay so bursts arrive slotted at GEO satellite.'
      ],
      video: { id: '4F_613NKUo4', t: '0:30', channel: 'Teck Digi Electronics', label: 'TDMA frame structure: reference burst, preamble, payload and guard time' },
      pyqs: [
        { q: 'Explain the principle of TDMA with buffer/compression and synchronisation. Draw and explain a TDMA frame.', year: '2022-23', marks: 9, ans: '<p><strong>Principle:</strong> Each station buffers continuous input bits over one frame, then transmits them compressed at high burst rate in its slot; receiver buffers and plays out continuously. A <strong>reference burst</strong> from the reference station marks frame timing; all stations adjust transmit time for differing slant-range delays. Draw frame as: <code>[Reference preamble][Guard][Preamble+Payload+Guard for User 1][Guard]...[User N]</code>. Preamble provides carrier recovery (CBR), bit-sync/unique-word and control ID; payload carries user bits; guard absorbs timing error.</p>' },
        { q: 'Ten users each 1.536 Mbit/s, 2 ms frame, 128-bit overhead per burst plus one reference preamble (guards included). Find total frame bits, transmitted bit rate, compression factor and efficiency.', year: '2022-23', marks: 6, ans: '<p><code>b=3072 bits/user</code>; <code>B_p=30,720</code>; overhead <code>11&times;128=1,408</code>; <code>B_f=32,128 bits</code>; <code>R_b=16.064 Mbit/s</code>; <code>K=10.46</code>; <code>&eta;=95.62%</code>.</p>' },
        { q: 'Four users each 1 Mbit/s, 2 ms frames, 100-bit overhead per burst plus one reference burst. Find gross rate and efficiency (mock pattern).', year: 'Practice Bank', marks: 6, ans: '<p>Payload <code>4&times;2000=8,000 bits</code>; overhead <code>5&times;100=500</code>; frame <code>8,500 bits</code>; <code>R_b=4.25 Mbit/s</code>; <code>K=4.25</code>; <code>&eta;=8000/8500=94.12%</code>.</p>' },
        { q: 'What is the function of a guard interval in TDMA?', year: 'Practice Bank', marks: 1, ans: '<p>A short silent interval between bursts that absorbs residual timing/path-delay errors and prevents neighbouring bursts from overlapping at the satellite.</p>' }
      ]
    }
  ]
});
