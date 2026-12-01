# Phase 05 — Home Sanctuary

**Status:** Implemented on `main`; production deployment verification pending.

## Objective
Make Home the calm, useful starting point for a personal sanctuary. The screen should reduce choice overload, respond gently to the user's present context, and make the next useful action obvious without turning wellbeing into a score or streak.

## Experience delivered

### 1. A quieter welcome
- Date-aware greeting and reassuring, non-demanding copy.
- Retains the STILL companion entry point as a secondary action.

### 2. Optional daily check-in
- Four simple states: Calm, A little tense, Low energy, A lot on my mind.
- One selection per local calendar day, stored on the current device.
- Selection is optional and can be changed; there is no score, streak, judgement, or requirement to check in.
- The selection is not sent to a server or AI service.

### 3. Contextual suggested moment
- One primary recommendation at a time, based on the check-in, local time, and onboarding interests.
- Routes to the existing breathing or Explore destination.
- Recommendation language is supportive and non-prescriptive.
- This is lightweight local decision logic, not an AI-generated or clinically validated recommendation.

### 4. Simplified pathways
- Three clear destinations: Breathe, Rest, Reflect.
- Removed the previous repeated quick-action grid, duplicate editorial cards, and placeholder daily ritual strip from Home.
- Kept the primary screen focused on check-in, one suggested moment, and three destinations.

## Data and privacy
- Daily check-in uses a date-keyed localStorage item: `still-checkin-YYYY-MM-DD`.
- It remains on the device and is not synced.
- Existing local-first product decisions remain unchanged.
- Reset functionality should be expanded in a later data/platform phase to clear all future STILL keys, including daily check-ins.

## Responsive and accessibility
- Mobile uses a stacked recommendation and two-column mood choices.
- Desktop uses a balanced split recommendation and four mood choices.
- Mood options expose `aria-pressed`; check-in section has a semantic heading.
- Existing visible focus styling and reduced-motion preferences are retained.
- Manual assistive-technology and physical-device QA remains outstanding.

## Acceptance checklist
- [x] Home has one clear primary recommendation.
- [x] Check-in is optional and changeable.
- [x] Recommendation reacts to check-in, time and onboarding interests.
- [x] Core destinations remain directly reachable.
- [x] Removed redundant Home sections.
- [x] Local-only check-in persistence.
- [x] Responsive styles for mobile and desktop.
- [ ] Production build and deployment verification.
- [ ] Manual iOS Safari, Android and desktop browser QA.
- [ ] Expand reset to include date-keyed check-ins during platform hardening.

## Boundaries
This phase does not implement meditation content, audio playback, sleep content, AI inference, accounts, cloud sync, analytics, or clinical guidance. Those belong to later phases and must preserve explicit consent and local-first privacy.
