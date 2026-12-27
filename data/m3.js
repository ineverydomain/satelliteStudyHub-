window.SAT = window.SAT || { modules: [], addModule(m) { this.modules.push(m); } };
window.SAT.addModule({
  id: 'm3', num: '03', title: 'Satellite Sub-systems & Earth Station', short: 'Sub-systems',
  color: '#1d4ed8', grad: 'linear-gradient(135deg,#132758,#1d4ed8)', soft: '#e3ecff',
  blurb: 'Payload vs bus, electrical power & reliability, bent-pipe & regenerative transponders, TTC&M, AOCS, and Earth station dishes.',
  description: 'Architecture, block diagrams, and design equations for spacecraft power/reliability, transponders, TTC&M, attitude/orbit control, and parabolic reflector Earth terminals.',
  topics: [
    {
      id: 'm3-1', title: 'Spacecraft Architecture, Electrical Power & Reliability', minutes: 8,
      oneLiner: 'A satellite divides into its revenue-earning Payload and its supporting Spacecraft Bus; solar arrays plus eclipse batteries power the bus, while exponential reliability R(t) = exp(-lambda*t) dictates onboard redundancy.',
      sections: [
        {
          h: 'Definitions: Payload vs Bus, Power Subsystem & Bathtub Curve',
          html: `<ul>
            <li><strong>Payload vs Spacecraft Bus:</strong> The <strong>Payload</strong> (communication antennas + transponders) directly handles user traffic; the <strong>Spacecraft Bus</strong> provides the physical platform and support subsystems &mdash; <em>Structure, Thermal Control (MLI blankets, radiators, heaters), Electrical Power Subsystem (EPS), Attitude &amp; Orbit Control (AOCS), Propulsion, and TTC&amp;M</em>.</li>
            <li><strong>Electrical Power Subsystem (EPS):</strong> Photovoltaic <strong>solar arrays</strong> (GaAs multi-junction cells) supply DC bus power in sunlight while charging rechargeable <strong>secondary batteries</strong> (historically NiCd, then NiH<sub>2</sub>, modern Li-ion) through a Power Conditioning &amp; Charge Controller; during solar eclipse, batteries discharge onto the regulated DC bus.</li>
            <li><strong>Spacecraft Reliability &amp; Redundancy:</strong> Reliability <code>R(t)</code> is the probability that a unit performs within specification for time <code>t</code>. Component hazard rate <code>&lambda;(t)</code> follows the <strong>bathtub curve</strong>: (1) decreasing early infant-mortality burn-in, (2) constant random failure rate <code>&lambda;</code> during useful mission life, and (3) rising wear-out (propellant/battery ageing). Critical units (TWTAs, receivers, processors) use <strong>parallel or ring standby redundancy</strong> (e.g. 12-for-10 TWTA ring).</li>
          </ul>`
        },
        {
          h: 'Derivations: Eclipse Battery Sizing & Exponential Reliability Law',
          html: `<div class="deriv-box"><div class="deriv-title">1. Minimum Rated Battery Energy for Eclipse Operation</div><ol class="deriv-steps">
            <li><span><strong>Load energy consumed during eclipse:</strong> For total spacecraft load <code>P</code> (W) over maximum eclipse duration <code>t_ec</code> (hours):</span><code class="eq-line">E_load = P &times; t_ec   (Wh)</code></li>
            <li><span><strong>Account for discharge efficiency <code>&eta;_d</code> and allowable Depth of Discharge <code>DOD = d</code>:</strong> To prevent premature cell degradation, only fraction <code>d</code> of nominal stored energy is drawn:</span><code class="eq-line">E_rated &ge; E_load / (&eta;_d &times; d) = (P &times; t_ec) / (&eta;_d &times; d)   (Wh),   C_Ah = E_rated / V_bus</code></li>
          </ol></div>
          <div class="deriv-box"><div class="deriv-title">2. Constant-Hazard Exponential Reliability &amp; Redundancy (2025-26 Q11)</div><ol class="deriv-steps">
            <li><span><strong>Differential survival rate:</strong> Out of <code>N(t)</code> surviving items with constant failure rate <code>&lambda;</code> in useful life, <code>dN = &minus;&lambda; N dt</code>. Dividing by initial count <code>N_0</code> (with <code>R(t) = N/N_0</code> and <code>R(0) = 1</code>):</span><code class="eq-line">dR / dt = &minus;&lambda; R   &rArr;   &int;(1/R) dR = &minus;&int; &lambda; dt   &rArr;   ln R(t) = &minus;&lambda; t</code><code class="eq-line">R(t) = e^(&minus;&lambda; t),   MTTF = 1 / &lambda;</code></li>
            <li><span><strong>Series vs Parallel Redundancy:</strong> Series chain of <code>n</code> essential subsystems: <code>R_sys = R_1 R_2 &hellip; R_n</code>; Parallel active pair: <code>R_par = 1 &minus; (1 &minus; R_1)(1 &minus; R_2)</code>.</span></li>
          </ol></div>`
        }
      ],
      diagram: { id: 'spacecraft-power', caption: 'Spacecraft payload/bus hierarchy and electrical power charge-discharge loop', note: 'Draw separate Charge and Discharge arrows between the Power Controller and Battery so sunlit vs eclipse flow is unmistakable.' },
      formula: { label: 'Battery capacity & spacecraft reliability', expr: 'E_rated \u2265 (P \u00d7 t_eclipse) / (\u03b7_d \u00d7 DOD)   \u00b7   R(t) = e^(\u2212\u03bb t)   \u00b7   R_parallel = 1 \u2212 (1 \u2212 R_1)(1 \u2212 R_2)', note: 'Convert eclipse minutes to hours (<strong>70 min = 70/60 h</strong>) before multiplying by Watts so battery rating is in <strong>Watt-hours (Wh)</strong>.' },
      example: {
        title: 'GEO eclipse battery capacity sizing',
        q: 'A GEO satellite draws 600 W during a 70-minute equinox eclipse. If battery discharge efficiency is 90% and maximum allowable depth of discharge (DOD) is 80%, find the minimum rated battery energy.',
        steps: [
          'Load energy required: <code>E_load = 600 W &times; (70 / 60) h = 700 Wh</code>.',
          'Minimum nominal battery rating: <code>E_rated = 700 / (0.90 &times; 0.80) = 700 / 0.72 = 972.2 Wh (&approx; 1 kWh)</code>.'
        ],
        ans: 'E_load = 700 Wh; minimum rated battery capacity = 972.2 Wh'
      },
      revision: [
        'Payload = antennas + transponders; Bus = EPS, AOCS, Propulsion, Thermal, TTC&M, Structure.',
        'Solar panels power loads + charge batteries in sunlight; batteries feed the regulated DC bus during eclipse.',
        'Bathtub curve has 3 regions (infant mortality, constant-lambda useful life R = e^(-lambda*t), wear-out); redundancy raises parallel reliability.'
      ],
      video: { id: 's50shK_yBBA', t: '0:30', channel: 'Padmasri Naban', label: 'Primary electrical power subsystem of a communication satellite' },
      pyqs: [
        { q: 'Draw the complete subsystem hierarchy of a communication satellite separating payload and spacecraft bus, and explain the role of each major subsystem.', year: '2024-25', marks: 15, ans: '<p>Split the satellite into <strong>Payload</strong> and <strong>Spacecraft Bus</strong>:<br><strong>1. Communication Payload:</strong> High-gain spot/contour antennas and transponders (BPF, LNA, frequency converters, IMUX, TWTAs/SSPAs, OMUX) that receive, translate and retransmit user traffic.<br><strong>2. Electrical Power Subsystem (EPS):</strong> Solar arrays, power conditioning unit, regulated DC bus and rechargeable Li-ion/NiH<sub>2</sub> batteries for eclipse support.<br><strong>3. Attitude &amp; Orbit Control (AOCS) &amp; Propulsion:</strong> Earth/Sun/star sensors, gyros, reaction wheels and thrusters keeping antennas pointed and station-keeping within &plusmn;0.1&deg;.<br><strong>4. Telemetry, Tracking, Command &amp; Monitoring (TTC&amp;M):</strong> Downlinks health sensors, supports two-way ranging and executes validated ground commands.<br><strong>5. Thermal Control &amp; Structure:</strong> Multi-layer insulation (MLI), optical solar reflectors, heat pipes and heaters keeping electronics within safe temperature limits while bearing launch loads.</p>' },
        { q: 'Draw and explain the electrical power subsystem of a satellite showing sunlit charging and eclipse discharging.', year: '2024-25', marks: 5, ans: '<p>Draw <strong>Solar Array &rarr; Power Conditioning/Charge Controller &rarr; Regulated DC Bus &rarr; Spacecraft Loads</strong>, with a bidirectional branch to the <strong>Rechargeable Battery</strong>. In sunlight, photovoltaic arrays supply all bus loads and route surplus current through the charge regulator to recharge the battery while preventing overcharge. During solar eclipse, array output drops to zero and the discharge regulator feeds battery power seamlessly onto the DC bus.</p>' },
        { q: 'Define spacecraft reliability, sketch the bathtub failure-rate curve, derive R(t) = e^(-\u03bbt) for constant failure rate, and explain why redundancy is used onboard.', year: '2025-26', marks: 10, ans: '<p><strong>Reliability R(t)</strong> is the probability that a device performs its specified function without failure over duration <code>[0, t]</code> under stated conditions. The <strong>bathtub curve</strong> plots hazard rate <code>&lambda;(t)</code> vs operating time in three phases: falling early/burn-in failures, flat constant random failure rate <code>&lambda;</code> during useful life, and rising wear-out failures. In the flat region, <code>dR/dt = &minus;&lambda;R</code>; separating variables <code>dR/R = &minus;&lambda; dt</code> and integrating from <code>0</code> to <code>t</code> with <code>R(0) = 1</code> gives <code>ln R = &minus;&lambda;t &rArr; R(t) = e^(&minus;&lambda;t)</code>. Because in-orbit repair is impossible, <strong>standby/ring redundancy</strong> (e.g. spare LNA or TWTA switched in via waveguide switches) raises subsystem reliability to <code>1 &minus; (1 &minus; R)&sup2;</code>, trading extra mass and cost against catastrophic mission loss.</p>' },
        { q: 'Name a rechargeable battery chemistry commonly used in communication satellites.', year: '2023-24', marks: 1, ans: '<p><strong>Nickel&ndash;Cadmium (NiCd)</strong> in early satellites, <strong>Nickel&ndash;Hydrogen (NiH<sub>2</sub>)</strong> in high-cycle GEO platforms, and <strong>Lithium-ion (Li-ion)</strong> in modern spacecraft.</p>' }
      ]
    },
    {
      id: 'm3-2', title: 'Communication Payload: Transponders & Frequency Conversion', minutes: 9,
      oneLiner: 'A bent-pipe transponder translates and amplifies RF waveforms without touching bits, whereas a regenerative transponder demodulates and rebuilds clean digital symbols onboard.',
      sections: [
        {
          h: 'Definitions: Bent-Pipe vs Regenerative, IMUX/OMUX & Single/Double Conversion',
          html: `<ul>
            <li><strong>Transponder:</strong> The RF-to-RF repeater chain onboard a satellite connecting the receive antenna to the transmit antenna for a specific channel bandwidth (typically 36 MHz, 54 MHz, or 72 MHz).</li>
            <li><strong>Channelisation Blocks:</strong> Wideband <strong>Rx BPF</strong> &rarr; <strong>LNA</strong> &rarr; <strong>Mixer/LO</strong> &rarr; <strong>Input Multiplexer (IMUX)</strong> splits the band into individual transponder channels so each channel gets its own <strong>HPA (TWTA or SSPA)</strong> (minimising multi-carrier intermodulation) &rarr; <strong>Output Multiplexer (OMUX)</strong> recombines channels into the downlink antenna.</li>
          </ul>
          <div class="table-wrap"><table class="data-table"><thead><tr><th>Feature</th><th>Transparent (Bent-Pipe) Transponder</th><th>Regenerative (Onboard Processing) Transponder</th></tr></thead><tbody>
            <tr><td><strong>Signal Operation</strong></td><td>Filters, frequency-translates and amplifies RF waveform only.</td><td>Demodulates to baseband bits, decodes/corrects errors, re-encodes and remodulates.</td></tr>
            <tr><td><strong>Uplink + Downlink Noise</strong></td><td>Uplink thermal noise passes directly onto downlink (<code>1/&gamma;_tot = 1/&gamma;_u + 1/&gamma;_d</code>).</td><td>Decouples uplink from downlink: waveform noise is stripped (only bit errors propagate: <code>P_e &approx; P_eu + P_ed</code>).</td></tr>
            <tr><td><strong>Modulation Flexibility</strong></td><td>Format-agnostic: handles analogue or any new digital standard within passband.</td><td>Locked to onboard modem/codec waveforms (unless software-defined FPGA).</td></tr>
            <tr><td><strong>Complexity &amp; Power</strong></td><td>Simple, lightweight, lower DC bus demand, proven reliability.</td><td>Higher onboard mass, DC power, latency and digital complexity; enables beam routing.</td></tr>
          </tbody></table></div>`
        },
        {
          h: 'Formulation: Single-Conversion vs Double-Conversion Frequency Translation',
          html: `<div class="deriv-box"><div class="deriv-title">Mixer frequency equations for a 6/4 GHz C-band transponder (2022-23 Q11c)</div><ol class="deriv-steps">
            <li><span><strong>1. Mixer output products:</strong> Multiplying input carrier <code>f_in</code> with local oscillator <code>f_LO</code> produces sum and difference sidebands <code>|f_in &plusmn; f_LO|</code>; a post-mixer BPF selects the desired band.</span></li>
            <li><span><strong>2. Single-Conversion (Direct RF &rarr; RF, e.g. 6/4 GHz C-band):</strong> One mixer with <code>f_LO = 2.225 GHz</code> (simplified textbook <code>2 GHz</code>) translates uplink directly to downlink:</span><code class="eq-line">f_down = |f_up &minus; f_LO| = |6 GHz &minus; 2 GHz| = 4 GHz</code></li>
            <li><span><strong>3. Double-Conversion (RF &rarr; IF &rarr; RF, preferred for Ku/Ka 14/12 or 30/20 GHz):</strong> First mixer shifts uplink down to a convenient fixed Intermediate Frequency (e.g. <code>f_IF = 1 GHz</code> or <code>70/140 MHz</code>) where high-Q SAW/cavity filtering and stable high-gain amplification are much easier; second mixer up-converts IF to downlink RF:</span><code class="eq-line">Stage 1 (LO1 = 5 GHz):   f_IF = |f_up &minus; f_LO1| = |6 &minus; 5| = 1 GHz   (filter + IF amp)</code><code class="eq-line">Stage 2 (LO2 = 3 GHz):   f_down = f_IF + f_LO2 = 1 + 3 = 4 GHz</code></li>
          </ol></div>`
        }
      ],
      diagram: { id: 'transponder-chains', caption: 'Bent-pipe channelised transponder, double-conversion IF chain and regenerative payload', note: 'Notice that a double-conversion transponder is STILL transparent (bent-pipe) unless it demodulates and makes symbol/bit decisions!' },
      formula: { label: 'Frequency translation equations', expr: 'Single: f_down = |f_up \u2212 f_LO|   \u00b7   Double: f_IF = |f_up \u2212 f_LO1|,  f_down = f_IF + f_LO2', note: 'Standard commercial C-band translation uses <strong>f<sub>LO</sub> = 2,225 MHz</strong> (shifting 5.925&ndash;6.425 GHz down to 3.7&ndash;4.2 GHz).' },
      example: {
        title: 'Local oscillator selection for a 14.25 / 11.95 GHz Ku-band double-conversion transponder',
        q: 'A Ku-band double-conversion transponder receives an uplink channel centred at 14.25 GHz, down-converts it to a 1.05 GHz IF for SAW filtering, and up-converts it to an 11.95 GHz downlink. Find the required low-side LO frequencies f_LO1 and f_LO2.',
        steps: [
          'First mixer (low-side injection <code>f_IF = f_up &minus; f_LO1</code>): <code>f_LO1 = 14.25 &minus; 1.05 = 13.20 GHz</code>.',
          'Second mixer (sum product <code>f_down = f_IF + f_LO2</code>): <code>f_LO2 = 11.95 &minus; 1.05 = 10.90 GHz</code>.'
        ],
        ans: 'f_LO1 = 13.20 GHz and f_LO2 = 10.90 GHz'
      },
      revision: [
        'Bent-pipe chain: Rx Antenna -> BPF -> LNA -> Mixer (LO) -> IMUX -> TWTA/SSPA per channel -> OMUX -> Tx Antenna.',
        'Transparent relays analog/digital waveforms + uplink noise; Regenerative demodulates/decodes/remodulates and isolates uplink noise.',
        'Double conversion inserts an IF stage for sharp channel selectivity and stable high gain without RF oscillation.'
      ],
      video: { id: '687660yAp3s', t: '0:40', channel: 'Dr. Sapna Katiyar', label: 'Satellite transponders: single conversion, double conversion & regenerative' },
      pyqs: [
        { q: 'Draw the block diagram of a bent-pipe (transparent) satellite transponder and explain the function of BPF, LNA, mixer, IMUX, HPA and OMUX.', year: '2024-25', marks: 5, ans: '<p><strong>BPF:</strong> Selects the 500 MHz uplink band and rejects out-of-band interference. <strong>LNA:</strong> Boosts the picowatt uplink carrier while setting a low receiver noise figure. <strong>Mixer + LO:</strong> Shifts the entire uplink band to the downlink frequency (e.g. 6 GHz &rarr; 4 GHz via 2.225 GHz LO). <strong>IMUX (Input Multiplexer):</strong> Bank of narrow band-pass filters splitting the wideband spectrum into individual 36 MHz channels. <strong>HPAs (TWTA/SSPA):</strong> Separate power amplifier per channel to avoid multi-carrier intermodulation. <strong>OMUX (Output Multiplexer):</strong> Low-loss waveguide combiner merging amplified channels onto the transmit antenna.</p>' },
        { q: 'Differentiate between transparent and regenerative satellite transponders.', year: '2022-23', marks: 3, ans: '<p>A <strong>transparent (bent-pipe) transponder</strong> only filters, translates carrier frequency and amplifies the RF waveform without demodulating data; uplink noise adds to downlink noise, but any modulation format within the passband works. A <strong>regenerative transponder</strong> demodulates, decodes and remodulates digital symbols onboard, preventing uplink waveform noise accumulation and allowing onboard packet switching, at the cost of higher power, mass and format specificity.</p>' },
        { q: 'Draw and compare single-conversion and double-conversion transponders for a 6/4 GHz link, indicating illustrative local oscillator frequencies at each stage.', year: '2022-23', marks: 8, ans: '<p><strong>Single-conversion:</strong> <code>Rx (6 GHz) &rarr; LNA &rarr; Mixer (LO = 2 GHz) &rarr; BPF (4 GHz) &rarr; HPA &rarr; Tx (4 GHz)</code>. Uses minimal hardware (one mixer/LO) and works well in C-band where RF filters are practical.<br><strong>Double-conversion:</strong> <code>Rx (6 GHz) &rarr; LNA &rarr; Mixer 1 (LO1 = 5 GHz) &rarr; IF BPF &amp; IF Amp (1 GHz) &rarr; Mixer 2 (LO2 = 3 GHz) &rarr; RF BPF (4 GHz) &rarr; HPA &rarr; Tx (4 GHz)</code>. Translating down to a lower IF enables sharp channel filtering, automatic gain control (AGC), and high total amplification distributed across three frequencies (6, 1, 4 GHz) without parasitic feedback oscillation, making it essential at Ku/Ka bands.</p>' },
        { q: 'What does a satellite transponder do?', year: 'Practice Bank', marks: 1, ans: '<p>It receives the weak uplink carrier, filters out-of-band noise, translates its carrier frequency to the downlink band, and amplifies it to high power for retransmission to Earth.</p>' }
      ]
    },
    {
      id: 'm3-3', title: 'Telemetry, Tracking, Command & Monitoring (TTC&M)', minutes: 8,
      oneLiner: 'TTC&M is the spacecraft\u2019s nervous system and remote leash: Telemetry reports health down, Tracking measures orbit range and velocity, Command sends verified instructions up, and Monitoring closes the safety loop.',
      sections: [
        {
          h: 'Definitions & Roles of the Four TTC&M Functions',
          html: `<p><strong>TTC&amp;M Subsystem:</strong> Dedicated, ultra-reliable bidirectional control link (operating via omnidirectional antenna during launch/spin and spot/horn antenna on station) connecting spacecraft subsystems to the Satellite Control Centre.</p>
          <div class="table-wrap"><table class="data-table"><thead><tr><th>Unit</th><th>Direction</th><th>Core Role &amp; Concrete Example</th></tr></thead><tbody>
            <tr><td><strong>1. Telemetry</strong></td><td>Space &rarr; Ground</td><td>Hundreds of transducers measure temperatures, bus/battery voltages, tank pressures, wheel speeds and switch states &rarr; TDM multiplexer &rarr; PCM encoder &rarr; low-rate downlink carrier.</td></tr>
            <tr><td><strong>2. Tracking</strong></td><td>Two-Way / Down</td><td>Measures slant range (round-trip tone/PN code delay), range-rate (two-way coherent Doppler shift), and azimuth/elevation angles (monopulse/step-track) to compute orbital elements.</td></tr>
            <tr><td><strong>3. Command</strong></td><td>Ground &rarr; Space</td><td>Sends encrypted, address-tagged instructions (e.g. fire station-keeping thruster, switch to spare TWTA, shed non-vital load). Uses <strong>command-verify-execute</strong> safeguard before actuation.</td></tr>
            <tr><td><strong>4. Monitoring</strong></td><td>Ground Loop</td><td>Flight computer checks incoming telemetry against red/yellow safety limits, triggers operator alarms, and confirms via fresh telemetry that an executed command succeeded.</td></tr>
          </tbody></table></div>`
        },
        {
          h: 'Formulation: Two-Way Ranging & Coherent Doppler Range-Rate',
          html: `<div class="deriv-box"><div class="deriv-title">Tracking measurement equations</div><ol class="deriv-steps">
            <li><span><strong>1. Two-way slant range <code>R</code>:</strong> A ranging tone or pseudo-random code transmitted from ground is looped back by the TTC&amp;M transponder after calibrated internal turnaround delay <code>&tau;_sat</code>. From measured round-trip elapsed time <code>&Delta;t</code>:</span><code class="eq-line">R = c (&Delta;t &minus; &tau;_sat) / 2</code></li>
            <li><span><strong>2. Two-way coherent range-rate <code>v_r = dR/dt</code>:</strong> When the transponder locks its downlink turnaround carrier by ratio <code>K</code> (or 1:1) to the uplink carrier <code>f_0</code>, the signal experiences Doppler shift on <em>both</em> uplink and downlink:</span><code class="eq-line">&Delta;f_2way &approx; &minus;2 f_0 v_r / c   &rArr;   v_r = &minus;(c &Delta;f_2way) / (2 f_0)</code></li>
          </ol></div>`
        }
      ],
      diagram: { id: 'ttcm-arch', caption: 'Spacecraft and ground-station TTC&M closed-loop architecture', note: 'Always include the command verification step onboard (Receiver -> Demodulator -> Decoder -> Validation/Verify -> Execute) so noise never triggers a false thruster burn!' },
      formula: { label: 'Two-way ranging & range-rate', expr: 'R = c (\u0394t \u2212 \u03c4_sat) / 2   \u00b7   v_r = \u2212(c \u0394f_2way) / (2 f_0)', note: 'During launch and emergencies before attitude lock, TTC&amp;M switches to a wide-coverage <strong>omnidirectional / toroidal antenna</strong> so ground control is never lost if the spacecraft tumbles.' },
      example: {
        title: 'Two-way ranging distance from turnaround delay',
        q: 'A ground tracking station sends a PN ranging code to a GEO satellite and receives the echoed code after &Delta;t = 250.412 ms. If the calibrated transponder internal turnaround delay is &tau;_sat = 12 &mu;s, find the slant range (c = 299,792.458 km/s).',
        steps: [
          'Net free-space propagation time: <code>&Delta;t_prop = 0.250412 &minus; 0.000012 = 0.250400 s</code>.',
          'Slant range: <code>R = (299,792.458 &times; 0.250400) / 2 = 37,534.02 km</code>.'
        ],
        ans: 'Slant range R = 37,534.02 km'
      },
      revision: [
        'Telemetry = health down; Tracking = orbit range/angle/Doppler; Command = verified instructions up; Monitoring = ground limit checks.',
        'Onboard command safety sequence: Receive -> Decode -> Store & Echo/Validate -> Execute strobe -> Confirm via fresh telemetry.',
        'Omnidirectional antenna is mandatory for launch/transfer and attitude-loss recovery.'
      ],
      video: { id: 'zaDrAr0Wz74', t: '0:35', channel: 'Dr. Sapna Katiyar', label: 'Telemetry, Tracking, Command and Monitoring (TTC&M) subsystem' },
      pyqs: [
        { q: 'Explain the Telemetry, Tracking, Command and Monitoring (TTC&M) subsystem of a satellite with a neat block diagram showing both spacecraft and ground segments. Give one concrete example each of a telemetry reading, a tracking measurement, and an uplink command.', year: '2023-24', marks: 10, ans: '<p>Draw both segments:<br><strong>Spacecraft TTC&amp;M:</strong> (1) <em>Telemetry chain:</em> sensors (e.g. <strong>battery voltage / TWTA temperature</strong>) &rarr; conditioning &amp; TDM MUX &rarr; PCM encoder &rarr; telemetry modulator/Tx; (2) <em>Tracking transponder:</em> loops back ranging tones/PN codes coherently; (3) <em>Command chain:</em> command Rx &rarr; demodulator &rarr; address/encryption decoder &rarr; verification register &rarr; execute pulse to subsystem relays/thrusters.<br><strong>Ground TTC&amp;M:</strong> Telemetry receiver, tracking processor (measuring <strong>two-way range delay and Doppler range-rate</strong>), command transmitter (e.g. <strong>commanding changeover to a standby HPA or firing an E&ndash;W station-keeping burn</strong>), and the flight-control monitoring computer that checks safety limits and verifies post-command telemetry.</p>' },
        { q: 'Explain how ground control uses TT&C and AOCS together to detect and correct satellite orbital drift.', year: '2025-26', marks: 5, ans: '<p><strong>1. Track:</strong> Ground stations measure range, Doppler range-rate and angles over several hours to estimate orbital drift from the assigned GEO box.<br><strong>2. Check Health (Telemetry):</strong> Controllers inspect propellant tank pressure, thruster valve temperatures and battery state to ensure a burn is safe.<br><strong>3. Command:</strong> Flight computer uplinks a time-tagged, validated thruster-burn command specifying attitude orientation and burn duration.<br><strong>4. Verify:</strong> Fresh post-burn tracking and telemetry confirm that the orbit and antenna pointing are restored.</p>' },
        { q: 'Distinguish between telemetry and command subsystems using their signal directions and functions.', year: 'Practice Bank', marks: 3, ans: '<p><strong>Telemetry</strong> is a <em>downlink (space-to-Earth)</em> diagnostic stream carrying multiplexed sensor measurements of spacecraft health and configuration. <strong>Command</strong> is an <em>uplink (Earth-to-space)</em> control stream carrying authenticated instructions that trigger state changes, switching or thruster burns onboard.</p>' }
      ]
    },
    {
      id: 'm3-4', title: 'Attitude and Orbit Control System (AOCS)', minutes: 9,
      oneLiner: 'Attitude control rotates the spacecraft about its centre of mass (roll, pitch, yaw) to keep antennas pointed at Earth, while orbit control applies external thruster force to keep the centre of mass inside its orbital slot.',
      sections: [
        {
          h: 'Definitions: Attitude vs Orbit Control & Dual-Spin vs Three-Axis Stabilisation',
          html: `<div class="table-wrap"><table class="data-table"><thead><tr><th>Aspect</th><th>Attitude Control</th><th>Orbit Control (Station Keeping)</th></tr></thead><tbody>
            <tr><td><strong>Physical Quantity</strong></td><td>Rotational orientation about centre of mass: <strong>Roll</strong> (along velocity), <strong>Pitch</strong> (normal to orbit), <strong>Yaw</strong> (towards nadir/Earth centre).</td><td>Translational position and velocity of the spacecraft&rsquo;s centre of mass along its trajectory.</td></tr>
            <tr><td><strong>Sensors</strong></td><td>Earth horizon infrared sensors, Sun sensors, Star trackers, Rate gyroscopes.</td><td>Ground TT&amp;C ranging/Doppler tracking and onboard GNSS receivers.</td></tr>
            <tr><td><strong>Actuators</strong></td><td>Internal momentum/reaction wheels, magnetic torquers, coupled torque-thruster pairs.</td><td>External chemical or electric (ion/Hall) thrusters producing a net linear force (<code>&Delta;v</code>).</td></tr>
          </tbody></table></div>
          <div class="table-wrap"><table class="data-table"><thead><tr><th>Feature</th><th>Spin / Dual-Spin Stabilisation</th><th>Three-Axis (Body) Stabilisation</th></tr></thead><tbody>
            <tr><td><strong>Principle</strong></td><td>Cylindrical body spins at ~30&ndash;100 rpm like a gyroscope for pitch stiffness; a motor drives a <strong>despun antenna platform</strong> facing Earth.</td><td>Non-spinning box body actively stabilised along Roll, Pitch and Yaw by orthogonally mounted reaction/momentum wheels.</td></tr>
            <tr><td><strong>Solar Array Efficiency</strong></td><td>Body-mounted drum cells: only ~<code>1/&pi; &approx; 31.8%</code> of cells face the Sun at any instant (power-limited).</td><td>Flat sun-tracking solar wings face the Sun continuously (supports multi-kW high-power payloads).</td></tr>
            <tr><td><strong>Trade-Off</strong></td><td>Simple passive gyroscopic stiffness, but requires a mechanical rotary despin bearing/joint and limits solar power.</td><td>High power and agile multi-beam pointing, but requires continuous closed-loop sensor/computer/wheel feedback and wheel momentum dumping.</td></tr>
          </tbody></table></div>`
        },
        {
          h: 'Formulation: Closed-Loop Attitude Feedback & Momentum Exchange',
          html: `<div class="deriv-box"><div class="deriv-title">Reaction-wheel torque and closed-loop pointing law</div><ol class="deriv-steps">
            <li><span><strong>1. Negative-feedback pointing error:</strong> Attitude sensors estimate current body angle <code>&theta;_meas</code> and subtract it from target reference <code>&theta;_ref</code>:</span><code class="eq-line">e(t) = &theta;_ref(t) &minus; &theta;_meas(t)</code></li>
            <li><span><strong>2. Conservation of angular momentum (internal wheel):</strong> With zero external torque, total angular momentum of spacecraft body (<code>I_s &omega;_s</code>) plus reaction wheel (<code>I_w &omega;_w</code>) is constant:</span><code class="eq-line">d/dt (I_s &omega;_s + I_w &omega;_w) = 0   &rArr;   I_s (d&omega;_s / dt) = &minus;I_w (d&omega;_w / dt) = &minus;&tau;_wheel</code></li>
            <li><span><strong>3. Proportional-Derivative (PD) control law &amp; momentum dumping:</strong> Accelerating the wheel in one sense rotates the spacecraft in the opposite sense without expending fuel:</span><code class="eq-line">&tau;_cmd = K_p e(t) + K_d (de/dt)   (thrusters fire only when wheel saturates at &omega;_max)</code></li>
          </ol></div>`
        }
      ],
      diagram: { id: 'aocs-loop', caption: 'Negative-feedback attitude control loop, dual-spin despun deck, and three-axis roll/pitch/yaw', note: 'Remember: reaction wheels can ONLY rotate the satellite (attitude); changing the orbit requires an external force from thrusters!' },
      formula: { label: 'Attitude axes & momentum exchange', expr: 'e = \u03b8_ref \u2212 \u03b8_meas   \u00b7   I_s \u03b1_s = \u2212I_w \u03b1_w   \u00b7   Roll = velocity axis, Pitch = orbit-normal, Yaw = nadir', note: 'A <strong>0.2&deg;</strong> attitude pointing error on a narrow 0.5&deg; spot beam can drop edge-of-coverage EIRP by several dB even when the orbit itself is exact.' },
      example: {
        title: 'Reaction wheel speed change to slewing spacecraft pitch',
        q: 'A three-axis satellite has pitch moment of inertia I_s = 1,200 kg&middot;m&sup2; and a pitch reaction wheel of I_w = 0.08 kg&middot;m&sup2; initially at rest. What wheel speed (in rpm) is produced when stopping an external disturbance rate of &Delta;&omega;_s = 0.02 rad/s?',
        steps: [
          'By angular momentum conservation: <code>|&Delta;&omega;_w| = (I_s / I_w) |&Delta;&omega;_s|</code>.',
          '<code>|&Delta;&omega;_w| = (1,200 / 0.08) &times; 0.02 = 15,000 &times; 0.02 = 300 rad/s</code>.',
          'Convert to rpm: <code>N = 300 &times; 60 / (2&pi;) = 2,864.8 rpm</code>.'
        ],
        ans: 'Wheel spins up to 300 rad/s (2,865 rpm)'
      },
      revision: [
        'Attitude = orientation (Roll, Pitch, Yaw) via sensors + wheels; Orbit = trajectory via tracking + net-force thrusters.',
        'Dual-spin = spinning drum for gyro stiffness + counter-rotating despun antenna deck.',
        'Three-axis = non-spinning box with 3 wheels + sun-tracking flat solar wings (highest power & pointing precision).'
      ],
      video: { id: 'H0bzc4kOm58', t: '0:40', channel: 'Dr. Sapna Katiyar', label: 'Attitude and Orbit Control System (AOCS): sensors & stabilisation methods' },
      pyqs: [
        { q: 'Distinguish clearly between attitude control and orbit control of a satellite in terms of objective, controlled variables, sensors, actuators and examples.', year: '2023-24', marks: 5, ans: '<p><strong>Attitude control</strong> maintains spacecraft rotational orientation (roll, pitch, yaw) so antennas stay aimed at Earth and solar panels face the Sun; it uses Earth/Sun/star sensors and gyros driving internal reaction/momentum wheels or torque-thruster pairs. <strong>Orbit control (station keeping)</strong> maintains the centre-of-mass trajectory (altitude, inclination, GEO longitude); it uses TT&amp;C tracking data and fires external thrusters producing a net translational force (e.g. East&ndash;West and North&ndash;South station-keeping burns).</p>' },
        { q: 'Compare dual-spin stabilisation and three-axis stabilisation of a communication satellite with neat sketches.', year: '2023-24', marks: 5, ans: '<p><strong>Dual-spin stabilisation:</strong> Main cylindrical drum spins (~30&ndash;100 rpm) providing passive gyroscopic stiffness along the pitch axis, while an electric despin motor counter-rotates the upper antenna platform so beams continuously face Earth. Simple control, but solar cells wrap around the drum (only ~1/&pi; illuminated) and the rotary bearing is a mechanical single-point risk.<br><strong>Three-axis stabilisation:</strong> Spacecraft body does not spin; active feedback loops using star/Earth sensors and reaction/momentum wheels control roll, pitch and yaw independently. Requires continuous active computation and momentum dumping, but allows huge flat Sun-tracking solar wings (multi-kW payloads) and rigid body-mounted multi-beam antennas.</p>' },
        { q: 'Draw the closed-loop attitude feedback control block diagram and explain how a satellite corrects a pointing error.', year: '2023-24', marks: 5, ans: '<p>Draw <strong>Reference Attitude &rarr; Comparator (+) &rarr; Error e &rarr; Controller &rarr; Actuator (Reaction Wheel / Torque Thruster) &rarr; Spacecraft Dynamics &rarr; Measured Attitude</strong>, with <strong>Sensors &amp; Attitude Estimator (Earth/star sensors + gyros)</strong> in the negative feedback path to <code>(&minus;)</code>. When a disturbance tilts the spacecraft, sensors detect <code>&theta;_meas &ne; &theta;_ref</code>; the controller computes corrective torque command <code>&tau;</code>, spinning the reaction wheel to apply opposite reaction torque on the body until <code>e = &theta;_ref &minus; &theta;_meas &rarr; 0</code>.</p>' }
      ]
    },
    {
      id: 'm3-5', title: 'Earth Station Architecture & Parabolic Reflector Antenna', minutes: 9,
      oneLiner: 'An Earth station up-converts baseband traffic to high-power uplink RF and down-converts weak downlink RF via an LNA/LNB sharing one high-gain parabolic reflector whose gain scales as (D*f)^2.',
      sections: [
        {
          h: 'Definitions: Earth Station Transmit/Receive Chains & Parabolic Dish',
          html: `<ul>
            <li><strong>Transmit Chain:</strong> Baseband Source &rarr; FEC Encoder &amp; Multiplexer &rarr; IF Modulator (70/140 MHz or L-band) &rarr; <strong>Up-Converter (Mixer + LO)</strong> &rarr; RF Band-Pass Filter &rarr; <strong>High-Power Amplifier (HPA: Klystron/TWTA/SSPA)</strong> &rarr; <strong>Diplexer</strong> &rarr; Parabolic Dish.</li>
            <li><strong>Receive Chain:</strong> Parabolic Dish &rarr; <strong>Diplexer</strong> (frequency duplexer isolating high-power Tx from weak Rx) &rarr; <strong>LNA</strong> mounted right at the feed (or integrated <strong>LNB = Low-Noise Block downconverter</strong>) &rarr; <strong>Down-Converter (Mixer + LO)</strong> &rarr; IF BPF &rarr; Demodulator &rarr; DEMUX &amp; FEC Decoder.</li>
            <li><strong>Why Parabolic Reflectors?</strong> (1) Geometric property of a parabola reflects all incoming axial plane rays in phase to one <strong>focal feed</strong> (and reciprocally collimates feed radiation into a narrow plane beam); (2) Large aperture gives very high directive gain (<code>35&ndash;65 dBi</code>); (3) Narrow beamwidth (<code>~0.1&deg;&ndash;2&deg;</code>) rejects interference from adjacent GEO satellites spaced <code>2&deg;&ndash;3&deg;</code> apart. <em>Limitation:</em> narrow beam demands stiff wind-resistant mounting and accurate pointing/tracking.</li>
          </ul>`
        },
        {
          h: 'Derivation: Parabolic Dish Gain, Beamwidth & Equal-Gain Diameter Scaling',
          html: `<div class="deriv-box"><div class="deriv-title">Deriving G = &eta;(&pi; D / &lambda;)&sup2; and constant-gain frequency scaling</div><ol class="deriv-steps">
            <li><span><strong>1. Physical vs effective aperture:</strong> A circular dish of diameter <code>D</code> has physical area <code>A_phys = &pi; D&sup2; / 4</code>. Illumination taper, spillover and feed blockage give aperture efficiency <code>&eta;</code> (typically <code>0.55&ndash;0.70</code>):</span><code class="eq-line">A_e = &eta; A_phys = &eta; (&pi; D&sup2; / 4)</code></li>
            <li><span><strong>2. Substitute into universal antenna gain&ndash;aperture theorem <code>G = 4&pi; A_e / &lambda;&sup2;</code>:</strong></span><code class="eq-line">G = (4&pi; / &lambda;&sup2;) &times; (&eta; &pi; D&sup2; / 4) = &eta; (&pi; D / &lambda;)&sup2; = &eta; (&pi; D f / c)&sup2;</code><code class="eq-line">G_dBi = 10 log10 &eta; + 20 log10( &pi; D f / c )   |   &theta;_3dB &approx; 70 &lambda; / D  (degrees)</code></li>
            <li><span><strong>3. Equal-gain diameter scaling across bands (MAKAUT 2022-23 Q1xii):</strong> For two dishes of identical aperture efficiency <code>&eta;</code> achieving the same gain <code>G_1 = G_2</code> at frequencies <code>f_1</code> and <code>f_2</code>:</span><code class="eq-line">&eta; (&pi; D_1 f_1 / c)&sup2; = &eta; (&pi; D_2 f_2 / c)&sup2;   &rArr;   D_1 f_1 = D_2 f_2   &rArr;   D_2 = D_1 (f_1 / f_2)</code></li>
          </ol></div>`
        }
      ],
      diagram: { id: 'earth-station', caption: 'Earth station transmit and receive chains sharing a parabolic reflector via diplexer', note: 'Mount the LNA directly at the antenna feed before long waveguide runs — any feeder loss ahead of the LNA adds directly to system noise!' },
      formula: { label: 'Parabolic reflector gain & beamwidth', expr: 'G = \u03b7 (\u03c0 D / \u03bb)\u00b2 = \u03b7 (\u03c0 D f / c)\u00b2   \u00b7   \u03b8_3dB \u2248 70 \u03bb / D\u00b0   \u00b7   Equal gain: D_1 f_1 = D_2 f_2', note: 'Doubling dish diameter <strong>D</strong> or doubling carrier frequency <strong>f</strong> multiplies linear gain by <strong>4 (+6.02 dB)</strong> and halves the 3-dB beamwidth.' },
      sim: 'sim-dish',
      example: {
        title: 'MAKAUT 2022-23 Q1(xii): Dish diameter for equal uplink gain in Ka-band',
        q: 'A 30 m diameter Earth-station dish operates in the 6/4 GHz band. Find the diameter required for equal uplink gain in the 30/20 GHz band assuming unchanged aperture efficiency. Also find its 6 GHz gain if &eta; = 0.60.',
        steps: [
          'Select <strong>uplink</strong> frequencies from both pairs: <code>f_1 = 6 GHz</code> and <code>f_2 = 30 GHz</code> (4 and 20 GHz are downlinks).',
          'For equal gain and efficiency: <code>D_2 = D_1 (f_1 / f_2) = 30 &times; (6 / 30) = 6 m</code>.',
          'Gain at 6 GHz (<code>&lambda; = 0.05 m</code>, <code>D = 30 m</code>, <code>&eta; = 0.60</code>): <code>G = 0.60 &times; (&pi; &times; 30 / 0.05)&sup2; = 2.132 &times; 10&#8310; = 63.29 dBi</code>.'
        ],
        ans: 'D_2 = 6 m; Gain = 63.29 dBi'
      },
      revision: [
        'Tx chain: Baseband -> Encoder/MUX -> IF Modulator -> Up-Converter -> BPF -> HPA -> Diplexer -> Dish.',
        'Rx chain: Dish -> Diplexer -> LNA (at feed) -> Down-Converter -> IF BPF -> Demodulator -> DEMUX/Decoder.',
        'Parabolic dish focuses plane waves to one feed, giving high G = eta*(pi*D/lambda)^2 and narrow interference-rejecting beamwidth ~ 70*lambda/D.'
      ],
      video: { id: '1kEXSa1IVvI', t: '0:35', channel: 'Elementrix Classes', label: 'Earth station block diagram: transmit chain, receive chain & parabolic dish' },
      pyqs: [
        { q: 'Draw and explain the block diagram of a satellite Earth station showing both transmit and receive chains sharing a single antenna. State the role of the diplexer.', year: '2023-24', marks: 5, ans: '<p><strong>Transmit path:</strong> Source &rarr; FEC Encoder &amp; MUX &rarr; IF Modulator &rarr; Up-Converter (IF to uplink RF via LO) &rarr; RF BPF &rarr; High-Power Amplifier (HPA) &rarr; Diplexer &rarr; Parabolic Dish.<br><strong>Receive path:</strong> Dish &rarr; Diplexer &rarr; Low-Noise Amplifier (LNA placed right at feed) &rarr; Down-Converter (RF to IF) &rarr; IF BPF &rarr; Demodulator &rarr; DEMUX &amp; Decoder.<br><strong>Role of diplexer:</strong> A sharp frequency-selective waveguide duplexer allowing one reflector to transmit high-power uplink (e.g. 6 GHz, kW level) and receive weak downlink (e.g. 4 GHz, pW level) simultaneously without overloading or burning out the LNA.</p>' },
        { q: 'Why do satellite Earth stations use parabolic reflector antennas? State one limitation.', year: '2023-24', marks: 5, ans: '<p><strong>Reasons:</strong> (1) <em>Phase-coherent focusing:</em> paraboloid geometry reflects incoming parallel rays onto a single focal feed; (2) <em>High directive gain:</em> <code>G = &eta;(&pi;D/&lambda;)&sup2;</code> captures weak downlinks after ~200 dB free-space loss and produces high uplink EIRP; (3) <em>Narrow half-power beamwidth</em> (<code>~70&lambda;/D</code>) isolates adjacent satellites spaced only 2&deg;&ndash;3&deg; apart along the GEO arc.<br><strong>Limitation:</strong> Very narrow beamwidth requires precise mechanical alignment/tracking and rigid wind-load support structures (plus feed/subreflector aperture blockage in front-fed designs).</p>' },
        { q: 'A 30 m dish works in the 6/4 GHz band. Find the dish diameter required for the same uplink gain in the 30/20 GHz band (assume equal efficiency).', year: '2022-23', marks: 1, ans: '<p>Using uplink frequencies <code>f_1 = 6 GHz</code> and <code>f_2 = 30 GHz</code> with <code>D_1 f_1 = D_2 f_2</code>: <code>D_2 = 30 &times; (6 / 30) = 6 m</code>.</p>' },
        { q: 'Which Earth-station stage translates IF to RF, and what does an LNB combine?', year: '2024-25', marks: 2, ans: '<p>The <strong>Up-converter</strong> (mixer + local oscillator + RF band-pass filter) translates IF to uplink RF. An <strong>LNB (Low-Noise Block downconverter)</strong> at a receive dish feed combines a Low-Noise Amplifier (LNA), local oscillator, mixer and IF amplifier in one weatherproof feed unit to send lower-loss L-band IF down the coaxial cable.</p>' }
      ]
    }
  ]
});
