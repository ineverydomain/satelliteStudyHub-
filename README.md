# Satellite Study Hub · MAKAUT PE-EC701B

Interactive exam-revision website for **Satellite Communication (MAKAUT / PE-EC701B, 7th Semester ECE)** — built like the companion Embedded Study Hub, but deliberately **definition + derivation focused**: no long textbook theory.

Every topic contains:

1. **Definition block** — exact exam wording, comparison tables
2. **Step-by-step derivation** in numbered equation boxes (Kepler/Vis-Viva, GEO geometry, eclipse, Doppler, Friis/noise cascades, FM, TDMA)
3. **Redrawable SVG diagram** (orbits, transponder, TTC&M, AOCS, link budget…)
4. **Formula card** + worked MAKAUT numerical with units
5. **Interactive simulator** (10 calculators) where the topic is numerical
6. **Curated lecture link** (timed YouTube video per topic — see caveat)
7. **PYQs with hidden answers** — click *Show answer* only after attempting

Plus: PYQ Vault (filter by module/year, search, reveal-all), global search (`/`), light/dark theme, mark-as-studied progress (localStorage `sat.progress.v1`).

## Content map (6 modules, 25 topics, 121 PYQs)

| Module | Topics | Numerics / derivations drilled |
|---|---|---|
| 01 Introduction | 3 | f_up>f_down proof, 6/4 GHz latency, bands, 3-GEO coverage cosθ=R_E/r → 81.3° |
| 02 Orbital Mechanics & Launch | 5 | Kepler laws, Vis-Viva, a/e from apogee-perigee, sidereal day → GEO 35,786 km, look angles Az/El, Hohmann Δv, perturbations |
| 03 Sub-systems & Earth Station | 5 | EPS battery sizing, R(t)=e^(−λt), bent-pipe vs regenerative, single/double conversion, TTC&M ranging, AOCS dual-spin vs 3-axis, dish G=η(πD/λ)² |
| 04 Phenomena | 3 | Eclipse t_max=69.4 min derivation, eclipse vs sun outage, Doppler Δf=−f·v_r/c |
| 05 Link Budget, Noise & Rain | 4 | Friis from flux density, T_s=T_in+T_1+T_2/G_1+T_3/(G_1G_2) (82.52 K vs 127.62 K), EIRP/G/T/C/N₀, composite 1/γ, rain dual penalty |
| 06 Modulation & Multiple Access | 4 | FM f_i=f_c+k_f·m(t) (5.15 MHz at T/4), FM↔PM, BPSK/QPSK, FDMA/TDMA/CDMA, TDMA 16.064 Mbit/s @ 95.62% |

Syllabus alignment: Pratt/Bostian/Allnutt & Roddy units — Introduction, Orbital Mechanics, Sub-systems, Phenomena, Link Budget, Modulation & Multiple Access (MAKAUT sem7 syllabus, PE-EC701B).

## 10 interactive simulators

Orbit delay/coverage · Elliptical/Vis-Viva · GEO look angles · Dish gain & band scaling · Eclipse & battery · Doppler · Noise cascade · Link budget & rain/composite C/N · FM deviation · TDMA efficiency & CDMA G_p

Each has MAKAUT preset buttons (e.g. 2022-23 Q7b, Q8b, Q10c) plus free inputs. All calculations local, no server.

## Run locally

```powershell
cd web/satellite_study_hub
python -m http.server 8765 --bind 127.0.0.1
# open http://127.0.0.1:8765/
```

No build step, no npm install. Plain HTML/CSS/JS; works on Vercel as static files.

## Deploy on Vercel

- **Dashboard:** import repo / drag folder `web/satellite_study_hub` → Framework *Other*, no build command, root output.
- **CLI:** `vercel --prod` from this folder.
- **Analytics:** snippet already in `index.html` (`/_vercel/insights/script.js` + `va('pageview')` on hash routes in `app.js`). Enable **Web Analytics** in Vercel dashboard for this project, then redeploy; view under Analytics → Visitors/Pages.

## Project structure

```
index.html        shell (sidebar, search, theme, analytics snippet)
styles.css        theme + all components (sky-blue satellite theme)
app.js            hash router, home/module/topic/vault/labs, search, progress
diagrams.js       window.Diagrams — 24 original SVG diagrams
sims.js           window.Sims — 10 calculators (mount(host))
data/m1.js..m6.js window.SAT.addModule({topics:[{sections,diagram,formula,sim,example,revision,video,pyqs}]})
vercel.json       static headers only (hash routing needs no rewrites)
```

Add a topic: append object to a module's `topics`, add SVG fn in `diagrams.js`, sim in `sims.js` if needed. PYQ answers are HTML; escape `<` as `&lt;`.

## Caveats (important)

- **Source material:** MAKAUT syllabus + official sem7 syllabus PDF, Pratt/Roddy-standard equations, and local MAKAUT day-notes/question-map PDFs supplied in workspace (`Satellite Communication_Playlist.pdf`, `satellite/*Day*_Notes.pdf`). PYQ years/marks cross-checked against 2022-23 & 2023-24 papers and 2024-25/2025-26 notes where available; years labelled *Practice Bank* are fresh-value drills in identical pattern (not claimed as past papers).
- **Legacy note errors corrected:** some day-notes print Earth mass 5.98×10²⁸ kg — site uses standard μ=398,600.5 km³/s² (=GM, M_E≈5.97×10²⁴ kg) and states assumption, as MAKAUT keys do.
- **Videos:** per-topic YouTube links are the curated lectures referenced in the MAKAUT playlist PDFs (topic lectures, not a single playlist ID). Timestamps are topic-start approximations — open video and scrub to heading if chapter differs. Third-party videos may be unavailable/region-locked; site works without them.
- **Diagrams:** original simplified exam schematics (not to scale, e.g. GEO ring compressed), drawn to be redrawn in ~2 min in exam hall.
- **Conventions:** μ=398,600.5 km³/s², R_E=6,378.14 km (6,378/6,400 only where question states), T_sid=86,164 s, k=1.38×10⁻²³ J/K, −10logk=228.6 dBW/K/Hz, c≈3×10⁵ km/s for exam arithmetic. Always write units.
- Progress/theme stored only in browser localStorage.
