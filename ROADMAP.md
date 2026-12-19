# Lumen: calm and creative support application roadmap

## Release-status snapshot

The primary experience is intentionally simple: the app opens in Calm mode,
with breathing and grounding controls rather than a complex setup screen.

This roadmap is complete as a staged product plan. The codebase's current
release-ready MVP scope is Calm & grounding, Creative Studio, local session
export/import, local-first trusted-person text, PWA/offline shell support,
reduced-motion handling, and safety/resource copy. Clinical review,
professional/clinical partnerships, large-scale user research, account/cloud
sync, and efficacy claims are intentionally external-gate items and are not
represented as complete by this repository.

### MVP implementation status

- [x] Calm & grounding dialog and intensity check-in.
- [x] Comfortable, optional paced breathing with no holds.
- [x] 5-4-3-2-1 grounding.
- [x] Session timer and immediate close/stop.
- [x] Safety and urgent-help language.
- [x] Trusted-person note and local clear controls.
- [x] Offline/PWA shell and reduced-motion fallback.
- [x] Creative scenes and bounded live adaptation.
- [x] Canvas recording and session import/export.
- [ ] Clinical/crisis-safety review by qualified reviewers.
- [ ] Full automated accessibility audit and assistive-technology testing.
- [ ] External crisis-resource localization and maintenance process.
- [ ] Clinical efficacy and usability studies.
- [ ] Account/cloud features (not required for MVP).

## Product statement

Lumen is being developed as an opt-in, calming and creative visual/auditory
experience for moments of distress. It may support grounding and intentional
pausing, but it is not diagnosis, psychotherapy, emergency care, or a
replacement for professional or crisis support.

The product should follow three principles:

1. **Agency:** every practice is optional, skippable, adjustable, and easy to
   leave.
2. **Low pressure:** no streaks, punishment, perfect scores, forced engagement,
   or claims that the app can stop panic.
3. **Safety:** clear limits, conservative guidance, accessible help, and
   escalation for severe or unfamiliar symptoms.

## Current foundation

- Single-file, buildless canvas experience.
- Kuramoto-style self-organising firefly simulation.
- Presets, sliders, pulses, phase wheel, pause, hide, sound, and postcards.
- Creative Studio with scenes, bounded live adaptation, recording, and session
  import/export.
- Initial Calm & grounding dialog with optional breathing, 5-4-3-2-1 grounding,
  intensity check-in, a session timer, and safety language.

## Phase 1: Calm Session MVP

### Guided sessions

- [ ] Session start screen with "Quick settle", "Breathing", "Grounding", and
  "Just watch".
- [ ] One-tap mode for people who need to reduce choices during distress.
- [ ] Three-minute, five-minute, and open-ended sessions.
- [ ] Optional voice guidance with conservative, plain language.
- [ ] Pause, resume, restart, and immediate exit.
- [ ] A "returning from a previous screen" flow that does not assume consent.
- [ ] Session summary focused on what felt helpful, not performance.

### Breathing and movement

- [ ] Multiple comfortable ratios, including natural breathing and shorter
  cycles.
- [ ] No breath holds by default.
- [ ] A non-pacing "follow at your own speed" option.
- [ ] Stop and "this is uncomfortable" controls always visible.
- [ ] Safety copy warning users to stop if dizzy or uncomfortable.
- [ ] Optional haptic cue for supported devices.
- [ ] Reduced-motion fallback that replaces expansion with text or a low-contrast
  gentle pulse.

### Grounding

- [ ] 5-4-3-2-1 sensory sequence.
- [ ] Orientation to place, date, and present surroundings.
- [ ] Personal grounding prompts supplied and stored by the user.
- [ ] Object, touch, sound, image, and familiar-place options.
- [ ] Option to skip a sense rather than force smell/taste prompts.
- [ ] "Name it" validation exercise: feelings, thoughts, and sensations can be
  observed without trying to suppress them.

### Safety

- [ ] Persistent, plain-language disclaimer that Lumen is not medical care.
- [ ] Severe/unusual/worsening symptom branch.
- [ ] Local emergency-number setup and clearly labeled call action.
- [ ] Trusted-person contact card configured by the user.
- [ ] Crisis-resource section that the user can localize.
- [ ] No automatic calls or messages from an intensity selection.
- [ ] No geolocation or diagnosis inference.
- [ ] Review by qualified clinical safety and crisis-support reviewers.

## Phase 2: Personalization and accessibility

- [ ] Calm profiles for "minimal", "guided", "visual", "audio", and "silent".
- [ ] Sensory preferences: motion, brightness, flash, color, sound, and volume.
- [ ] Reduced motion and epilepsy/visual sensitivity mode.
- [ ] Screen-reader support for all calm controls and timed instructions.
- [ ] Focus trapping and restoration for dialogs.
- [ ] Captions or equivalent text for every timed and audio cue.
- [ ] Full keyboard operation and visible focus states.
- [ ] High-contrast and large-text modes.
- [ ] Touch targets no smaller than recommended platform minimums.
- [ ] Portrait, landscape, low-height, and phone/panel layouts.
- [ ] Language and locale framework.
- [ ] Offline support and a clear offline indicator.

## Phase 3: Trust, privacy, and persistence

- [ ] Local-first storage; no account required.
- [ ] Plain-language privacy dashboard.
- [ ] Optional anonymous product telemetry, off by default.
- [ ] Session check-ins stored only when explicitly enabled.
- [ ] Export and delete personal data.
- [ ] Session retention controls.
- [ ] No sale or sharing of distress-related data.
- [ ] No advertising SDKs or hidden trackers.
- [ ] Versioned, documented storage schema.
- [ ] Content/security/privacy threat model.
- [ ] Optional account/cloud sync only after a separate privacy review.

## Phase 4: Creative and performance tools

- [ ] Calm scene mixer independent of the scientific simulation controls.
- [ ] Scene timelines and automation curves.
- [ ] MIDI input and configurable control mappings.
- [ ] Generative ambient audio engine with calming, neutral, and creative modes.
- [ ] Live capture for OBS/projectors and accessibility-friendly projection mode.
- [ ] Multi-track and longer exports.
- [ ] Session recipes shared as non-executable, reviewed JSON.
- [ ] Creative Studio and Calm mode remain separate to avoid distress-state
  complexity in a performance interface.

## Phase 5: Evolving ecosystem

- [ ] A bounded, explainable adaptation model for visual pacing.
- [ ] User goals: settle, stay present, energize gently, or create.
- [ ] Candidate configurations evaluated locally without collecting personal
  distress data.
- [ ] Deterministic seeds and repeatable experiments.
- [ ] Explainable before/after metrics: motion, coherence, flash count, and
  audio density.
- [ ] Manual approval for significant changes.
- [ ] Strict safety constraints for brightness, flash, motion, and audio.
- [ ] Never use a distress check-in to infer diagnosis or evolve toward a
  treatment claim.

## Phase 6: Supporting, not replacing, care

- [ ] Evidence-oriented links and references reviewed for recency.
- [ ] Calm-plan export for use with a clinician or trusted person.
- [ ] Optional note: "what helped", "what did not", and "what I want to try
  next".
- [ ] Professional resource directory localized by region.
- [ ] Clinician-facing documentation describing scope and limitations.
- [ ] Pilot studies and usability research with appropriate ethics/consent.
- [ ] Independent review before any mental-health efficacy claim.

## Recommended architecture

The repository should eventually move from one monolithic HTML file to:

- `src/app.js`: application shell and routing.
- `src/calm/`: calm session state, check-ins, grounding, and guidance.
- `src/simulation/`: oscillator model and metrics.
- `src/render/`: canvas, reduced-motion, and projector renderer.
- `src/audio/`: Web Audio and preferences.
- `src/storage/`: local-only versioned persistence.
- `src/safety/`: bounded safety resources and escalation copy.
- `src/ui/`: reusable accessible components.
- `src/evolution/`: isolated, worker-based, bounded candidate evaluation.
- `tests/unit/`: model, state, timing, and persistence tests.
- `tests/e2e/`: browser journeys and responsive/accessibility checks.

## Initial implementation backlog

Priority 0:

- [ ] Validate and improve Calm dialog at desktop/mobile heights.
- [ ] Remove closed dialogs from assistive and tab navigation.
- [ ] Add check-in and session timer.
- [ ] Confirm timer and breathing controls stop reliably.
- [ ] Add test IDs or an automation-friendly page contract.

Priority 1:

- [ ] Split Calm mode from Creative Studio in application state.
- [ ] Add session presets and natural-paced breathing.
- [ ] Add reduced-motion behavior.
- [ ] Add trusted-person/emergency setup.
- [ ] Persist opt-in preferences only.

Priority 2:

- [ ] Modularize the app.
- [ ] Add unit/e2e tests and CI.
- [ ] Add PWA/offline support.
- [ ] Add localization.
- [ ] Add accessible audio cues and captions.

## Metrics

Collect only with explicit opt-in and preferably locally:

- Task completion: start, pause, resume, exit.
- Feature usage: breathing, grounding, or just-watch.
- Reported immediate helpfulness and comfort.
- Session duration.
- Control, reduce-motion, and sensory-preference usage.
- Technical reliability and crash reports.

Do not collect or infer:

- Diagnosis
- Suicide or crisis intent
- Precise location
- Free-text emotional data for advertising
- Health condition labels

## Acceptance bar

Before broad release:

- Calm mode is usable with keyboard-only and screen-reader flows.
- Motion/audio/flash settings are respected.
- All practices can be stopped immediately.
- Severe-symptom and emergency language has clinical safety review.
- Privacy copy matches actual data behavior.
- Offline operation is reliable.
- Model, timing, storage, and dialog behavior are tested.
- No feature claims to cure, treat, or prevent panic without evidence.
