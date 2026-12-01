# Phase 07 — STILL Breathing Studio

**Status:** Implemented on `main`; production deployment verification pending.

## Objective
Replace the breathing placeholder with a focused, accurate, comfort-first breathing experience that gives users clear rhythms, controls, and a gentle visual guide.

## Experience delivered

### 1. Three breathing rhythms
- Equal breathing — 4 seconds in, 4 seconds out; no holds.
- Longer exhale — 4 seconds in, 6 seconds out; no holds.
- Box breathing — 4 seconds in, 4 seconds hold, 4 seconds out, 4 seconds rest.
- Pattern changes reset the current session and are disabled while a session is running.

### 2. Session controls
- One-, three-, and five-minute sessions.
- Accurate one-second phase and session countdowns.
- Animated breathing orb expands/contracts with inhale/exhale phases.
- Begin, pause, continue, start over, and completion state.
- Phase progress indicator and remaining session time.
- Completion offers a gentle invitation to begin another moment.

### 3. Comfort and safety
- No forced deep breathing or required breath holds.
- Clear instruction to keep breathing naturally and comfortably.
- Users are told to stop if dizzy, short of breath, or uncomfortable, and may simply notice their surroundings instead.
- Box breathing explicitly notes that holds can be skipped if uncomfortable.
- The experience is a simple self-guided wellness exercise, not medical treatment or a substitute for clinical advice.

## Privacy and implementation
- Runs entirely in the browser; no account, server, AI, microphone, camera, or cloud service.
- No breathing-session data is persisted or transmitted.
- Uses a one-second interval while active and clears it on pause/unmount.
- Respects the app's reduced-motion preference.

## Acceptance checklist
- [x] Three distinct breathing patterns with correct phase durations.
- [x] No mandatory breath holds in equal or longer-exhale patterns.
- [x] One-, three-, and five-minute session choices.
- [x] Accurate phase and session timing.
- [x] Begin, pause, continue, reset, and completion states.
- [x] Comfort-first safety copy.
- [x] Responsive layout and reduced-motion handling.
- [ ] Production build and deployment verification.
- [ ] Manual device and assistive-technology QA.

## Next
Phase 08 builds the Sleep Sanctuary: a calm destination for wind-down routines, sleep-oriented guidance, and soundscape-ready experiences. Audio playback and background playback will be implemented only when the platform and licensing approach are ready.
