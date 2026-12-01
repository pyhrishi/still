# Phase 08 — STILL Sleep Sanctuary

**Status:** Implemented on `main`; production deployment verification pending.

## Objective
Create a dedicated, low-pressure destination for evening wind-down and rest without introducing another permanent navigation tab or pretending to provide sleep tracking or audio that is not implemented.

## Entry points
- Home's Rest pathway opens the Sleep Sanctuary.
- Home's evening/sleep recommendation opens the Sleep Sanctuary.
- Explore includes a clearly labelled Sleep Sanctuary entry.
- The Sleep Sanctuary links back to meditation discovery and the existing private journal.

## Experience delivered

### 1. Three wind-down rituals
- Leave the day here — a gentle transition out of doing.
- Soften into rest — a quiet body relaxation.
- Set down busy thoughts — make space around a full mind.

Each ritual has original, text-guided cues and can be selected without an account.

### 2. Flexible wind-down timer
- Five-, ten-, and fifteen-minute timer options.
- Begin, pause, continue, restart and completion states.
- A quiet progress indicator and stepwise prompts.
- Changing ritual resets the current session.
- No forced breathing, sleep targets, streaks or performance scoring.

### 3. Environment preparation
- Gentle suggestions to lower the lights, find a comfortable temperature, and take a screen-free pause.
- A clear invitation to leave the device when ready.

## Honest capability boundary
This phase provides text-guided wind-down rituals and a timer only. It does not play sleep stories, music, soundscapes, white noise or recorded narration. It does not monitor sleep, collect biometrics, diagnose sleep issues, or claim to treat insomnia. Audio playback, licensing, background playback and sleep tracking remain future, separately scoped work.

## Privacy
- No account, cloud service, microphone, camera or AI integration.
- Timer and ritual selection remain in the active page session and are not transmitted or persisted.
- Journal access routes to the existing local-only journal experience.

## Accessibility and responsive behavior
- Ritual choices expose `aria-pressed`.
- Buttons have descriptive labels and visible text.
- Layout adapts for mobile and desktop.
- Reduced-motion preference is respected.

## Acceptance checklist
- [x] Dedicated Sleep Sanctuary destination without another permanent navigation item.
- [x] Home and Explore entry points.
- [x] Three original wind-down rituals.
- [x] Five-, ten-, and fifteen-minute timer choices.
- [x] Begin, pause, continue, restart and completion states.
- [x] Link to existing journal and meditation studio.
- [x] Honest disclosure of text-only experience and no sleep monitoring.
- [x] Responsive styling and reduced-motion handling.
- [ ] Production build and deployment verification.
- [ ] Manual device and assistive-technology QA.

## Next
Phase 09 develops the Soundscape Studio. It must distinguish playable, properly sourced audio from visual prototypes and must not ship copyrighted or unlicensed recordings.
