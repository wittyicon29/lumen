# Lumen

**No conductor. No leader. Only company.**

An interactive field study in spontaneous order. A clearing of fireflies — each with its own slightly different idea of when to flash — gradually falls into step, then into song. Nobody tells them to. They only drift near one another, and every so often a neighbourhood decides to glow at the same moment.

It is one self-contained HTML file. No build, no packages, no network, no assets: every light, shadow and tone is generated live in your browser.

![Lumen in Dusk: hundreds of ember, honey, gold, citron and mint fireflies scattered across a midnight clearing, with the conductor's glass panel on the right](preview.png)

*Dusk, scattered and at ease. Clicking sends a pulse that resets and sweeps through the lanterns, leaving streaks of afterglow:*

![Lumen after a click: a ring of fireflies ignited outward from the centre with long radial trails of light](preview-pulse.png)

## Open it

Double-click [`index.html`](index.html), or drag it into any modern browser (Chrome, Edge, Firefox, Safari). Sound is off until you ask for it. On a phone, the golden dial at the top right opens the controls.

## What to try

- **Wait a few seconds.** The opening *Chorus* begins as a field of scattered sparkles. Within roughly five seconds the harmony meter climbs past 90% and the clearing starts to pulse as one body.
- **Move the cursor through them.** You stir the air; nearby fireflies swirl away and drift back like embers in a draught.
- **Click anywhere.** A ring of phase-reset light expands from your fingertip. Lanterns flash as it passes, and their afterimages streak outward. Even *Dusk* briefly falls into step around the wave before melting back into scatter.
- **Switch atmospheres.** Each reshuffles the phases so you can watch its character emerge from scratch. Sliders never reshuffle: drag them to find the phase transitions yourself.
- **Turn the sound on** with the pill in the panel or `M`. Scattered flickers are sparse droplets of notes; as the insects agree, the notes gather into soft rolled chords on every pulse.
- **Press `H`** to dissolve the whole interface and simply watch. A small pill in the corner brings it back.
- **Press `Space`** to pause on a moment and study the phase wheel, or **`R`** to rekindle the chorus.
- **Press `Postcard`** to save a clean PNG painting of the canvas (without the glass panel) signed with the current harmony.

## The three atmospheres

| Atmosphere | Coupling K | Discord D | Reach γ | Behaviour |
|---|---:|---:|---:|---|
| **Dusk** — *Each keeps its own time* | 0.6 | 20.5% | 15% | Low coupling, widely different tempos. The field shimmers as independent flickers; global and local coherence stay low. |
| **Archipelago** — *Islands of rhythm, drifting together* | 8.0 | 18% | 0% | Purely local influence with a wider spread of natural tempos. Neighbourhoods synchronise strongly while different regions keep different time, so the pattern breaks into breathing islands of light. Local coherence climbs above 0.9 while global coherence stays partial — typically somewhere around 0.2–0.8, depending on how the islands happen to drift. |
| **Chorus** — *Many bodies, one pulse* | 2.4 | 12% | 100% | Every firefly faintly feels the whole field. A scattered start organises into near-perfect unison. |

### The sliders

- **Coupling** — how strongly neighbours pull each other's timing (0–10).
- **Discord** — how far natural tempos drift apart around the average of about 1 Hz (0–30%). At zero, everyone is a metronome; large values make agreement harder.
- **Reach** — the mix between local whispering (0%) and a field-wide mean field (100%). Pure local coupling produces the islands; even a little global reach helps distant regions agree.

## Reading the interface

- **In harmony** is the *global Kuramoto order parameter*, displayed as a percentage. Put every firefly's phase on a unit circle; average those arrows. Perfectly scattered arrows cancel to 0%. Perfectly aligned arrows give 100%.
- The italic state label adds local knowledge: *scattered → stirring → gathering → almost one → in unison*. **Islands in step** means the field disagrees globally but neighbourhoods are highly coherent locally — the Archipelago signature.
- The **phase wheel** places each firefly as a coloured fleck at its current angle in its light cycle. Scattered phases make a confetti ring. As they agree, the flecks condense into a bright bead that travels around the wheel once per pulse. The small gold mark at twelve o'clock is the flash point.
- Colour is an echo of tempo: slower natural rhythms glow ember, honey and gold; quicker ones lean toward citron and mint.

## Controls at a glance

| Input | Effect |
|---|---|
| Move pointer / drag on touch | Stir the air; fireflies swirl away from the cursor and drift home |
| Click / tap | Send a phase-reset pulse with streaks of afterglow |
| `Space` | Pause / resume |
| `R` or **Rekindle** | Reshuffle every phase while keeping the current physics |
| `1` `2` `3` | Dusk, Archipelago, Chorus (each rekindles) |
| `M` or sound pill | Toggle the Web Audio choir |
| `H` | Hide / restore the entire interface |
| `Esc` (mobile sheet) | Close the drawer |
| **Postcard** | Download a signed PNG of the moment |

## What is going on underneath

Each firefly is a phase oscillator with phase θ and natural angular frequency ω. Its tempo is set by a slow diagonal gradient across the clearing plus an individual pinch of randomness, so hue and tempo are loosely correlated. Every tick it receives a nudge from the mean phase of its neighbours (within about 13.5% of the screen height) and, according to Reach, from the global mean field. This is a spatially extended **Kuramoto model**, the same mathematics used to study firefly flashing, pacemaker cells and other self-organising synchronisers. The long stretches of darkness between flashes are real oscillator dynamics, not animation loops.

- **Motion:** fireflies hover around home positions on gentle spring-damped wander harmonics. Pointer stirring adds a radial push and tangential swirl with energy that decays after you stop moving. Pulses expand at 0.92 screen-heights per second, resetting each lantern they reach to just before its flash and giving it a small outward nudge.
- **Rendering:** pure Canvas 2D. Two pre-rendered procedural sprites per colour — a small resting ember and a wide bloom halo. Each frame fades gently toward a pre-painted midnight gradient, producing phosphor-like trails. Device pixel ratio is capped at 2 for performance.
- **Integration:** fixed 1/90 s steps with a capped accumulator for frame-rate-independent physics. Neighbour lists are symmetric typed arrays rebuilt only on resize. Colours and phases are stored in flat typed arrays.
- **Sound:** Web Audio is built lazily on first enable. Nine voices map left-to-right across the screen to a D-major pentatonic scale (D4, E4, F♯4, A4, B4, D5, E5, F♯5, A5). Each flash is a warm sine pluck with an octave glint, stereo panning and a low-passed, procedurally generated hall impulse. A token bucket ties note density to coherence: about 4.4 notes/s when scattered, up to roughly 11/s when united — enough for all nine voices to roll a chord on each collective pulse. Pure Web Audio, no samples.
- **Responsive:** desktop glass panel on the right with title, coherence readout, wheel and gesture hints on the left. Below 960 px it becomes a bottom sheet (or a side drawer in phone landscape) opened by the golden dial. The layout is checked for overflow and touch targets at 390×844, 844×390 and desktop sizes from 1024×768 to 1920×1080.

## Tinkering

Everything lives in [`index.html`](index.html): CSS at the top, then the simulation, renderer, choir and interface logic in one commented script. Presets, palette, neighbour radius, hover forces and notes are named constants.

## Calm and grounding

Lumen opens in a simple Calm mode: a quiet visual field, optional breathing,
and optional grounding. The breathing and grounding controls are intentionally
small and can be stopped or closed immediately.

- 4-second inhale / 6-second exhale practice with no breath holds.
- 5-4-3-2-1 sensory grounding.
- Plain safety and emergency guidance.
- An "Open calm mode" control after closing Calm mode.

This is a supportive visual tool, not medical care or a replacement for
professional or emergency support. See [`ROADMAP.md`](ROADMAP.md) for the
complete product, safety, privacy, accessibility, and implementation roadmap.

## Local/offline use

When served over HTTP(S), Lumen registers a service worker for the application
shell and is installable as a PWA in browsers that support it. The Calm support
person note is the only current opt-in localStorage value; use **Clear calm
data** in Calm mode to remove it. Creative/session data remains user-controlled
through export/import rather than automatic cloud sync.

## GitHub Pages

The repository includes [the Pages workflow](.github/workflows/pages.yml).
After the changes are pushed to `main`:

1. Open the repository on GitHub.
2. Go to **Settings → Pages**.
3. Set **Build and deployment → Source** to **GitHub Actions** if it is not
   already selected.
4. Push to `main` or run **Actions → Deploy Lumen to GitHub Pages → Run
   workflow**.

The published URL is normally
`https://wittyicon29.github.io/lumen/`. GitHub displays the exact URL in the
deployment job/environment.

There is also a small read-only-plus-actions handle in the console:

```js
Lumen.coherence        // global order parameter, 0…1
Lumen.localCoherence   // mean neighbourhood order, 0…1
Lumen.averageLight     // fraction of the field glowing right now
Lumen.fireflies        // colony size (scales with viewport area, 480…1500)
Lumen.averageTempo     // mean natural tempo in Hz
Lumen.setPreset('archipelago')
Lumen.pulse(0.5, 0.5)  // send a pulse at world (x, y); screen-height units
Lumen.rekindle()
```

No analytics, storage, cookies or external requests. Close the tab and the clearing goes dark.
