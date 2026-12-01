# STILL — Premium Design System

**Phase:** 03 — Design system  
**Version:** 1.0  
**Status:** Design specification baseline  
**Depends on:** `docs/PRODUCT-FOUNDATION.md` and `docs/EXPERIENCE-ARCHITECTURE.md`  
**Scope:** Visual identity, design tokens, typography, layout, components, interaction states, imagery, motion, accessibility and responsive rules.  
**Out of scope:** Screen-by-screen final compositions, application implementation, production assets and Phase 04 onboarding implementation.

---

## 1. Design vision

STILL's visual direction is **editorial luxury meets digital sanctuary**.

The product should feel calm, warm, intelligent, refined and timeless. It should not resemble a generic meditation template, a productivity dashboard or a gamified wellness tracker.

The interface must be beautiful without becoming difficult to use. Minimalism is not an excuse to hide navigation, labels, states or controls.

### Design promise
Opening STILL should feel like entering a quiet, personal environment. The interface should reduce stimulation, clarify the next useful action and then become unobtrusive during an experience.

### Design characteristics

| Attribute | Direction |
|---|---|
| Personality | Calm, intelligent, refined |
| Visual language | Editorial minimalism |
| Surfaces | Soft, layered and understated |
| Typography | Expressive serif + modern sans-serif |
| Imagery | Cinematic nature and abstract atmosphere |
| Accent | Muted warm terracotta |
| Secondary accent | Sage |
| Motion | Slow, organic and purposeful |
| Density | Spacious, but not wasteful |
| Overall feeling | Premium, intimate and timeless |

### Anti-patterns
- Purple/blue gradient overload.
- Cards nested inside cards.
- Excessive glassmorphism or blur.
- Large decorative gradients behind every section.
- Tiny low-contrast labels.
- Overuse of pill-shaped controls.
- Emoji as primary interface iconography.
- Unnecessary charts, streaks and scores.
- Motion that delays a user's action.
- Decorative imagery that competes with text.

## 2. Brand and visual language

### Wordmark
- Text identity: STILL.
- Preferred treatment: uppercase wordmark with restrained tracking.
- Use a custom wordmark asset only after it is reviewed at small and large sizes.
- Do not depend on a complex logo for recognizability.

### Signature symbol: The STILL Orb
A simple, softly illuminated circular form can represent presence, breath and the STILL experience.

Rules:
- It must remain recognizable in monochrome.
- It must work at small sizes.
- It must not be the only indicator of state.
- Its animation is optional and respects reduced-motion settings.
- Avoid a literal AI robot or assistant avatar.

### Supporting visual motifs
1. Soft atmospheric light.
2. Organic gradients used sparingly.
3. Quiet horizon and nature photography.
4. Subtle grain or texture only when it improves depth.
5. Thin, understated separators.
6. Open space and deliberate typographic hierarchy.

## 3. Color system

All UI components must use semantic tokens. Components must not hardcode theme-specific hex values.

### 3.1 Dark theme primitives

| Token | Value | Use |
|---|---|---|
| dark-canvas | #111311 | Main application background |
| dark-surface | #191D1A | Standard surface |
| dark-surface-raised | #242A25 | Elevated surface |
| dark-surface-soft | #202521 | Secondary grouping |
| dark-text-primary | #F0EEE7 | Main text |
| dark-text-secondary | #A6ACA3 | Supporting text |
| dark-text-muted | #818980 | Muted metadata |
| dark-border | #464D46 | Standard divider/border |
| dark-border-subtle | #303730 | Low-emphasis divider |
| dark-accent | #D7A77D | Warm primary accent |
| dark-accent-pressed | #BE906B | Pressed accent |
| dark-sage | #A9C1A9 | Secondary accent |
| dark-success | #91B89A | Success |
| dark-warning | #D8B77D | Warning |
| dark-danger | #D58F86 | Destructive/error |

### 3.2 Light theme primitives

| Token | Value | Use |
|---|---|---|
| light-canvas | #F7F5EF | Main application background |
| light-surface | #FFFFFF | Standard surface |
| light-surface-raised | #ECEBE3 | Elevated surface |
| light-surface-soft | #F1F0E9 | Secondary grouping |
| light-text-primary | #252A25 | Main text |
| light-text-secondary | #747B73 | Supporting text |
| light-text-muted | #858B83 | Muted metadata |
| light-border | #E1E0D7 | Standard divider/border |
| light-border-subtle | #ECEBE5 | Low-emphasis divider |
| light-accent | #B77D5D | Warm primary accent |
| light-accent-pressed | #986448 | Pressed accent |
| light-sage | #829782 | Secondary accent |
| light-success | #477D59 | Success |
| light-warning | #946C32 | Warning |
| light-danger | #B6534D | Destructive/error |

### 3.3 Semantic tokens

| Semantic token | Dark mapping | Light mapping |
|---|---|---|
| background | dark-canvas | light-canvas |
| surface | dark-surface | light-surface |
| surface-raised | dark-surface-raised | light-surface-raised |
| surface-soft | dark-surface-soft | light-surface-soft |
| text-primary | dark-text-primary | light-text-primary |
| text-secondary | dark-text-secondary | light-text-secondary |
| text-muted | dark-text-muted | light-text-muted |
| border | dark-border | light-border |
| border-subtle | dark-border-subtle | light-border-subtle |
| accent | dark-accent | light-accent |
| accent-pressed | dark-accent-pressed | light-accent-pressed |
| accent-secondary | dark-sage | light-sage |
| success | dark-success | light-success |
| warning | dark-warning | light-warning |
| danger | dark-danger | light-danger |

### 3.4 Color usage rules
- Warm accent is reserved for primary actions and meaningful highlights.
- Sage is for secondary emphasis, calm indicators and selected supporting states.
- Success, warning and danger colors must retain conventional meaning.
- Never use color alone to communicate status.
- Avoid large saturated accent backgrounds.
- Text and controls must meet WCAG 2.2 AA contrast requirements where applicable.
- Validate actual rendered contrast for every semantic pairing before release.
- Disabled states must remain legible and distinguishable.
- Dark theme should not use pure black as its general canvas.
- Light theme should not use harsh pure white as its general canvas.

## 4. Typography

### 4.1 Typeface roles

**Display / editorial:** Instrument Serif, subject to licensing and rendering validation.

**Interface / body:** Inter, subject to licensing and rendering validation.

Provide robust system fallbacks. Typography must not block rendering while web fonts load.

### 4.2 Type scale

| Token | Size | Line height | Weight | Usage |
|---|---:|---:|---|---|
| display-xl | 56px | 1.05 | Regular | Rare hero statement |
| display-lg | 48px | 1.08 | Regular | Major experience title |
| display-md | 40px | 1.1 | Regular | Section hero |
| heading-xl | 32px | 1.2 | Medium | Page title |
| heading-lg | 26px | 1.25 | Medium | Section heading |
| heading-md | 22px | 1.3 | Medium | Component heading |
| heading-sm | 18px | 1.35 | Semibold | Card / group title |
| body-lg | 17px | 1.55 | Regular | Introductory body |
| body-md | 15px | 1.5 | Regular | Standard body |
| body-sm | 13px | 1.45 | Regular | Supporting copy |
| label | 12px | 1.35 | Medium | Metadata / labels |
| micro | 11px | 1.3 | Medium | Rare metadata only |

Values are design reference sizes. Responsive scaling and user text enlargement must be supported.

### 4.3 Typography rules
- Use serif for expressive moments, not every heading.
- Use sans-serif for navigation, controls, metadata and long-form reading.
- Avoid long all-uppercase strings.
- Keep body text comfortably readable.
- Do not use micro text for essential instructions.
- Do not truncate important labels without an accessible full name.
- Support dynamic type / browser zoom without clipping.

## 5. Spacing and layout

Use a 4px base spacing unit.

| Token | Value | Intended use |
|---|---:|---|
| space-0 | 0px | No spacing |
| space-1 | 4px | Tight icon/text gap |
| space-2 | 8px | Compact grouping |
| space-3 | 12px | Small component gap |
| space-4 | 16px | Standard component spacing |
| space-5 | 20px | Comfortable grouping |
| space-6 | 24px | Section inner spacing |
| space-8 | 32px | Section separation |
| space-10 | 40px | Large separation |
| space-12 | 48px | Major section separation |
| space-16 | 64px | Editorial breathing room |
| space-20 | 80px | Large hero spacing |

### Layout rules
- Mobile content should have consistent side gutters.
- Tablet and desktop layouts should use a centered max-width where appropriate.
- Reading widths should remain comfortable.
- Do not stretch journal or explanatory copy across very wide screens.
- Full-bleed media is allowed when it improves immersion.
- Cards should align to a deliberate grid.
- Use whitespace to group related content, not as decoration alone.
- Avoid horizontal scrolling except in deliberate, accessible carousels.

### Reference layout values
- Mobile side gutter: 20px.
- Compact mobile gutter: 16px where screen width requires it.
- Tablet gutter: 32px.
- Desktop gutter: 40px.
- Reading content max-width: 720px.
- Standard desktop content max-width: 1200px.
- Wide media max-width: 1440px.

These values may be tuned during responsive validation.

## 6. Shape, borders and elevation

### Radius tokens

| Token | Value | Usage |
|---|---:|---|
| radius-xs | 6px | Small labels and compact controls |
| radius-sm | 10px | Inputs and small surfaces |
| radius-md | 14px | Standard buttons and cards |
| radius-lg | 20px | Feature surfaces |
| radius-xl | 28px | Large immersive surfaces |
| radius-2xl | 36px | Select hero surfaces |
| radius-full | 9999px | Circular controls and selected pills |

Do not make every element a pill or oversized rounded rectangle.

### Borders
- Prefer subtle 1px borders.
- Use borders to clarify grouping and control boundaries.
- Avoid stacking multiple outlines.
- Focus indicators must be more visible than decorative borders.

### Elevation
Use elevation sparingly:
- Level 0: canvas.
- Level 1: standard surface.
- Level 2: raised menu, popover or sheet.
- Level 3: modal or critical overlay.

Prefer tonal separation over heavy shadows, especially in dark theme.

## 7. Iconography

- Use a consistent outline icon family, preferably Lucide.
- Standard icon sizes: 16, 20, 24 and 32px.
- Maintain consistent stroke weight.
- Use filled icons only for meaningful active states where appropriate.
- Avoid mixing emoji and line icons in the same navigation system.
- Icon-only controls require accessible names and visible focus.
- Decorative icons must be hidden from assistive technology.

Core icon concepts:
- Home.
- Explore/search.
- Breathe/wind.
- Reflect/notebook.
- You/user.
- Play/pause.
- Timer/clock.
- Bookmark/heart.
- Volume.
- Settings/sliders.
- Close/back.
- Download/offline.
- Moon/sleep.
- Sparkles/AI companion (used with restraint).

## 8. Imagery and media direction

### Photography
- Cinematic nature photography.
- Mist, horizon, water, mountains, forests and warm daylight.
- Restrained color grading.
- Natural texture and believable light.
- No generic stock-photo wellness clichés.
- Avoid imagery that implies a single body type, culture or lifestyle is the default.

### Abstract artwork
- Soft ambient light.
- Subtle gradients.
- Organic forms.
- Gentle translucency.
- Minimal visual noise.
- Consistent art direction across collections.

### Image handling
- Every image needs appropriate alt text when meaningful.
- Decorative images use empty alt text.
- Provide responsive sizes and optimized formats.
- Define aspect ratios to prevent layout shifts.
- Use placeholders that match the final visual tone.
- Respect reduced-data preferences where feasible.
- Do not rely on remote imagery for essential controls or core functionality.

### Audio artwork
- Content cover art must be consistent in aspect ratio.
- Audio identity should remain clear without relying on color alone.
- Sound layers should have recognizable names and accessible controls.
- Audio must never start unexpectedly.

## 9. Component inventory

Components must be reusable, theme-aware, keyboard accessible and documented with states.

### 9.1 Foundations
- App canvas.
- Content container.
- Section header.
- Divider.
- Stack and inline layout primitives.
- Responsive grid.
- Safe-area aware bottom region.

### 9.2 Navigation
- Primary navigation.
- Mobile bottom navigation.
- Desktop navigation variant.
- Back header.
- Contextual action.
- Mini-player.
- Settings list row.

### 9.3 Actions
- Primary button.
- Secondary button.
- Tertiary / text button.
- Destructive button.
- Icon button.
- Floating action button only where justified.
- Toggle.
- Checkbox.
- Radio group.
- Segmented control.
- Slider.
- Duration selector.

### 9.4 Content
- Experience card.
- Compact experience row.
- Editorial feature surface.
- Collection tile.
- Category tile.
- Recommendation surface.
- Content metadata.
- Favourite control.
- Empty state.
- Search result row.

### 9.5 Audio
- Mini-player.
- Full-screen player.
- Playback controls.
- Seek bar.
- Volume slider.
- Sound layer row.
- Soundscape mixer control.
- Sleep timer sheet.
- Audio interruption notice.

### 9.6 Reflection
- Journal editor.
- Prompt card.
- Mood selector.
- Save status.
- Journal entry row.
- Privacy/AI consent surface.

### 9.7 Breathing
- Breathing orb.
- Phase label.
- Session timer.
- Pattern selector.
- Session controls.
- Haptic/audio cue preference.

### 9.8 Overlays and feedback
- Bottom sheet.
- Dialog.
- Popover.
- Toast / inline confirmation.
- Loading placeholder.
- Error notice.
- Offline notice.
- Permission explanation.

### 9.9 Personalization and AI
- Companion entry point.
- Message bubble.
- Suggested prompt.
- Recommendation card.
- Permission confirmation.
- Memory preference row.
- AI availability / offline state.

## 10. Component behaviour and states

Every interactive component must define:
- Default.
- Hover (where relevant).
- Focus-visible.
- Pressed.
- Selected.
- Disabled.
- Loading (where relevant).
- Error (where relevant).

### Button hierarchy
**Primary:** one dominant action in a given context.  
**Secondary:** important alternative.  
**Tertiary:** low-emphasis navigation or supporting action.  
**Destructive:** delete/reset or irreversible action, clearly differentiated.

Rules:
- Avoid two competing primary actions.
- Button labels start with clear verbs.
- Do not use vague labels such as "OK" when a meaningful action name is possible.
- Loading must prevent accidental duplicate submission.
- A disabled control should explain its unavailable state when the reason is not obvious.

### Cards
- Cards are used for distinct content or actions, not as a default wrapper for every section.
- Avoid nested cards.
- Whole-card click targets must not contain conflicting nested actions.
- Provide consistent image ratios and text hierarchy.
- Keep card metadata concise.

### Inputs
- Persistent labels, not placeholder-only labels.
- Clear validation messages.
- Preserve user input after recoverable errors.
- Support keyboard and screen-reader use.
- Provide clear focus and error states.

### Bottom sheets and dialogs
- Use sheets for contextual, short tasks.
- Use dialogs for important confirmation.
- Do not hide essential navigation in a sheet.
- Provide clear close/cancel actions.
- Manage focus correctly.
- Prevent background interaction while modal where appropriate.
- On mobile, respect safe areas and keyboard resizing.

## 11. Signature experience components

### 11.1 STILL Orb
Purpose: visual motif for breathing and quiet focus.

States:
- Resting.
- Expanding.
- Contracting.
- Paused.
- Complete.
- Reduced-motion static alternative.

The orb must not imply that a user is breathing incorrectly. It is a guide, not a score.

### 11.2 Breathing visualizer
- Communicate inhale, optional hold and exhale through shape, label and timing.
- Use a predictable, smooth animation.
- Allow user to stop immediately.
- Do not depend on color alone.
- Provide text and screen-reader phase announcements at an appropriate frequency.
- Avoid excessive announcements on every animation frame.
- Offer a static accessible alternative.

### 11.3 Ambient player
- Calm artwork or abstract visual.
- Minimal playback controls.
- Clear title and playback status.
- Timer access.
- Volume controls.
- Optional dim display.
- No distracting waveform by default.

### 11.4 Soundscape mixer
- Each sound layer has a clear name, icon/artwork and volume control.
- Independent mute and volume.
- Master volume.
- Active state is visible.
- Start layers with a short fade-in to avoid sudden loudness.
- Prevent clipping through sensible gain management.
- Explain unavailable offline layers.

### 11.5 Journal editor
- Comfortable reading/writing width.
- Low-distraction surface.
- Persistent save status.
- Clear privacy indicator.
- AI actions separated from ordinary save.
- No accidental content transmission.
- Preserve drafts.

### 11.6 Companion
- Calm conversational typography.
- Distinguish user and AI messages accessibly.
- Suggested prompts are optional.
- Recommendations link to real content.
- AI status and limitations are clear.
- No animated typing theatre that delays useful responses.

## 12. Motion and interaction language

Motion should feel organic and calm, but never slow the user down.

### Motion principles
1. Purpose before decoration.
2. Short feedback for direct manipulation.
3. Longer transitions only for meaningful context changes.
4. Respect reduced-motion preferences.
5. Avoid looping motion outside active experiences.
6. No motion that blocks an action.

### Motion tokens

| Token | Duration | Use |
|---|---:|---|
| motion-instant | 100ms | Press feedback |
| motion-fast | 160ms | Small state changes |
| motion-standard | 220ms | Menus and component transitions |
| motion-gentle | 320ms | Screen/surface transitions |
| motion-atmosphere | 600ms | Ambient visual transitions |
| motion-breath | Pattern-defined | Breathing cycle only |

Suggested easing:
- Standard: cubic-bezier(0.2, 0, 0, 1).
- Enter: cubic-bezier(0.16, 1, 0.3, 1).
- Exit: cubic-bezier(0.4, 0, 1, 1).

### Reduced motion
When reduced motion is enabled:
- Replace scale and spatial transitions with opacity or immediate state changes.
- Stop ambient looping animations.
- Offer a static breathing visual with clear phase text/timer.
- Do not animate decorative background elements.
- Preserve the ability to use every feature.

## 13. Responsive design rules

Reference breakpoints:

| Name | Width | Layout intent |
|---|---:|---|
| Small mobile | < 360px | Compact, single column |
| Mobile | 360–767px | Touch-first, single column |
| Tablet | 768–1023px | Wider content, optional two-column layouts |
| Desktop | 1024–1439px | Centered content and balanced side regions |
| Wide desktop | >= 1440px | Constrained max-width, no excessive stretching |

Rules:
- Mobile-first implementation.
- No horizontal overflow.
- Main actions remain reachable by thumb where practical.
- Desktop navigation may differ structurally but preserves the same information architecture.
- Tablet layouts should not simply stretch mobile components.
- Full-screen player and breathing sessions should adapt to orientation.
- Respect iOS safe areas.
- Keyboard appearance must not hide journal actions or critical controls.
- Support landscape where useful, without requiring it.

## 14. Accessibility standards

Target WCAG 2.2 AA.

Required:
- Contrast validation for text, icons, boundaries and focus indicators.
- Full keyboard support.
- Visible focus state.
- Screen-reader labels and logical reading order.
- Semantic landmarks and headings.
- Touch targets generally at least 44×44 CSS px where feasible.
- Dynamic text and browser zoom.
- Reduced-motion support.
- No color-only status.
- Captions/transcripts for spoken content where available.
- Accessible sliders and playback controls.
- Breathing phase communicated with text, not animation alone.
- Error messages associated with inputs.
- Modal focus management.
- No flashing or strobing effects.

Accessibility must be tested in both themes and on representative mobile and desktop devices.

## 15. Design token implementation contract

The later implementation should expose tokens through CSS custom properties or an equivalent theme system.

Illustrative contract (not an implementation in this phase):

```css
:root {
  color-scheme: light;
  --color-background: #F7F5EF;
  --color-surface: #FFFFFF;
  --color-surface-raised: #ECEBE3;
  --color-text-primary: #252A25;
  --color-text-secondary: #747B73;
  --color-border: #E1E0D7;
  --color-accent: #B77D5D;
  --color-accent-secondary: #829782;

  --font-display: "Instrument Serif", Georgia, serif;
  --font-interface: Inter, system-ui, sans-serif;

  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-6: 24px;
  --space-8: 32px;

  --radius-sm: 10px;
  --radius-md: 14px;
  --radius-lg: 20px;
  --radius-xl: 28px;

  --motion-fast: 160ms;
  --motion-standard: 220ms;
}

[data-theme="dark"] {
  color-scheme: dark;
  --color-background: #111311;
  --color-surface: #191D1A;
  --color-surface-raised: #242A25;
  --color-text-primary: #F0EEE7;
  --color-text-secondary: #A6ACA3;
  --color-border: #464D46;
  --color-accent: #D7A77D;
  --color-accent-secondary: #A9C1A9;
}
```

The full token set must be implemented consistently. Components consume semantic tokens rather than raw palette values.

## 16. Design QA checklist

### Visual consistency
- [ ] Both themes have complete semantic token mappings.
- [ ] Typography hierarchy is consistent.
- [ ] Spacing follows the scale.
- [ ] Radius and elevation are consistent.
- [ ] No excessive nested cards or decorative effects.
- [ ] Image ratios and crop behaviour are defined.

### Components
- [ ] Every component has documented states.
- [ ] Buttons have clear hierarchy.
- [ ] Inputs have labels and validation.
- [ ] Sheets and dialogs manage focus.
- [ ] Player controls are consistent.
- [ ] Breathing controls work without motion.
- [ ] Journal privacy and save status are visible.

### Responsive
- [ ] Small mobile layout works.
- [ ] Mobile layout works.
- [ ] Tablet layout works.
- [ ] Desktop layout works.
- [ ] No horizontal overflow.
- [ ] Safe areas and keyboard are handled.

### Accessibility
- [ ] Contrast tested in both themes.
- [ ] Keyboard navigation works.
- [ ] Screen-reader labels are present.
- [ ] Reduced motion works.
- [ ] Dynamic text does not clip.
- [ ] Status is not color-only.
- [ ] Audio controls are accessible.

### Brand
- [ ] STILL feels calm, premium and distinctive.
- [ ] The orb works as a restrained visual signature.
- [ ] Nature and abstract artwork share a coherent direction.
- [ ] No generic wellness-template appearance.
- [ ] Visual design does not obstruct usability.

## 17. Handoff to Phase 04

Phase 04 will implement the application shell and onboarding using:
- Phase 02 navigation and screen contracts.
- Phase 03 semantic tokens and component specifications.
- Phase 01 privacy, account-free and optional-personalization requirements.

Phase 04 must use the design system rather than introduce ad-hoc styles. Any token or component changes must be reflected in this document or a versioned design-system source.

## 18. Locked Phase 03 decisions

- Visual direction: editorial luxury meets digital sanctuary.
- Dark and light are complete first-class themes.
- Dark canvas: warm charcoal, not pure black.
- Light canvas: warm ivory, not harsh white.
- Typography: expressive serif for selected display moments; modern sans-serif for interface.
- Accent: muted warm terracotta; sage as supporting accent.
- Iconography: consistent outline family.
- Motion: purposeful, restrained and reduced-motion aware.
- Cards: used selectively, never as universal wrappers.
- Accessibility: WCAG 2.2 AA target.
- Responsive: mobile-first, tablet and desktop supported.
- All components consume semantic design tokens.

**Phase 03 is complete when this design system is documented, internally consistent and ready to guide implementation. No application UI has been built in this phase.**
