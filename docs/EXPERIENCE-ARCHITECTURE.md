# STILL — Experience Architecture

**Phase:** 02 — Experience architecture  
**Version:** 1.0  
**Status:** Approved architecture baseline  
**Depends on:** `docs/PRODUCT-FOUNDATION.md`  
**Scope:** Information architecture, navigation, screen inventory, interaction contracts, user flows, states and acceptance criteria.  
**Out of scope:** Visual design tokens, final screen styling, implementation, database schema and deployment.

## 1. Experience goals

STILL should help a person reach an appropriate experience with minimal thought and without feeling managed by the application.

### Primary experience outcomes
1. A first-time user can begin a useful experience without creating an account.
2. A returning user can resume or start something useful immediately.
3. A user who does not know what they need can describe the moment in ordinary language or choose a simple intention.
4. Each studio feels coherent while sharing common interaction rules.
5. Personal content is accessible, private and controllable.
6. Users can leave at any time without losing work or being guilted into continuing.

### UX principles
- Intent before catalogue: start with what the person needs, then offer discovery.
- One primary action per context.
- Progressive disclosure: advanced controls appear when useful.
- Consistent playback and session controls.
- No forced mood disclosure.
- No compulsory streaks or completion pressure.
- Recommendations are optional and explainable.
- Persistent navigation must not compete with an active immersive session.
- Accessibility and reduced motion are first-class behaviours.

## 2. Top-level information architecture

The product has five primary destinations:

1. **Home** — personalized starting point.
2. **Explore** — browse and search the content universe.
3. **Breathe** — immediate access to breathing tools.
4. **Reflect** — journaling and optional mood check-ins.
5. **You** — personal library, rituals, journey, preferences and privacy.

The AI companion is a globally accessible contextual action, not a mandatory permanent destination. It can be opened from Home, Explore and session completion, and may also be available from a clearly discoverable entry in You.

A persistent mini-player appears only when audio is active and the current screen is not already the full-screen player. The mini-player must never obscure primary controls.

### Navigation map

```text
STILL
├── Home
│   ├── Recommended for you
│   ├── Quick actions
│   ├── Continue listening
│   ├── Your rituals
│   ├── Recently played
│   └── Daily reflection / wisdom
│
├── Explore
│   ├── Search
│   ├── For a moment
│   │   ├── I need to unwind
│   │   ├── I want to focus
│   │   ├── I want to sleep
│   │   ├── I need a pause
│   │   └── I want to reflect
│   ├── Meditation
│   ├── Sleep
│   ├── Soundscapes
│   ├── Focus
│   ├── Walking
│   ├── Collections
│   └── Content detail
│
├── Breathe
│   ├── Recommended pattern
│   ├── Pattern library
│   ├── Pattern detail / preview
│   ├── Session setup
│   └── Active breathing session
│
├── Reflect
│   ├── New entry
│   ├── Prompt picker
│   ├── Journal history
│   ├── Entry detail / edit
│   ├── Gratitude
│   └── Optional mood check-in
│
└── You
    ├── Personal library
    │   ├── Favourites
    │   ├── Recently played
    │   └── Downloads / offline
    ├── Rituals
    │   ├── Routine list
    │   ├── Routine detail
    │   ├── Create / edit routine
    │   └── Routine player
    ├── Journey
    │   ├── Practice history
    │   ├── Weekly reflection
    │   └── Personal insights
    ├── Companion preferences
    └── Settings
        ├── Appearance
        ├── Audio
        ├── Preferences
        ├── Notifications
        ├── AI and personalization
        ├── Privacy and data
        ├── Offline and storage
        ├── About
        └── Complete reset
```

## 3. Global interaction model

### 3.1 Primary navigation
- Five destinations: Home, Explore, Breathe, Reflect and You.
- Navigation labels remain visible where space permits.
- Current destination has a clear selected state.
- Switching destinations preserves safe, recoverable state.
- An active session continues when navigating away, subject to platform audio behaviour.
- The active session is available through the mini-player.

### 3.2 Global player
The global player is a shared service and interface contract for guided meditation, sleep audio, soundscapes and other audio experiences.

Mini-player information:
- Current content title.
- Content type or source.
- Play/pause.
- Tap target to reopen full player.
- Dismiss/stop action with confirmation only when needed to prevent accidental loss of a long-running session.

Full player capabilities:
- Play/pause.
- Seek when the media supports seeking.
- Elapsed and remaining time when known.
- Volume and mix controls where relevant.
- Session timer / sleep timer where relevant.
- Audio interruption recovery.
- Exit/stop.
- Optional screen dimming or immersive display.
- Accessible labels and focus order.

Do not show meaningless seek controls for live or non-seekable sound engines.

### 3.3 Universal interaction rules
- Destructive actions require clear confirmation or an undo opportunity.
- Saving must provide quiet confirmation.
- Empty states explain what belongs there and how to begin.
- Loading states preserve layout and avoid flashing.
- Errors explain what happened and provide a next step.
- Offline states distinguish unavailable remote content from available local content.
- All controls have pressed, focused, disabled and loading states as appropriate.
- Touch targets should meet platform accessibility guidance.
- Reduced-motion mode replaces elaborate transitions with simple state changes.

## 4. Screen inventory

Screen IDs are stable identifiers for design, implementation and testing. Screen names can evolve while IDs remain stable.

### A. Onboarding and first run

| ID | Screen | Purpose | Primary action |
|---|---|---|---|
| ONB-01 | Welcome | Introduce STILL and its promise | Begin |
| ONB-02 | Intentions | Select optional interests | Continue |
| ONB-03 | Session preferences | Choose preferred durations | Continue |
| ONB-04 | Daily rhythm | Optional morning/evening preferences | Continue |
| ONB-05 | Personalization choice | Explain optional AI personalization | Choose / skip |
| ONB-06 | Notifications explanation | Explain optional reminders | Decide later / enable |
| ONB-07 | Ready | Confirm setup and enter app | Enter STILL |

Onboarding requirements:
- Every step can be skipped where the information is optional.
- No account wall.
- No mandatory mood question.
- No notification prompt before explaining its value.
- Do not repeatedly prompt after a user declines.
- Save progress locally so interrupted onboarding can resume or be skipped.
- A user can change every preference later.

### B. Home

| ID | Screen / region | Purpose |
|---|---|---|
| HOM-01 | Home sanctuary | Personalized landing screen |
| HOM-02 | Recommendation detail | Explain a suggested experience |
| HOM-03 | Quick action routing | Route intent to an appropriate studio |
| HOM-04 | Daily wisdom detail | Optional reading and reflection |

Home content hierarchy:
1. Greeting and optional context-aware message.
2. One primary recommended experience or neutral default.
3. Immediate quick actions.
4. Continue listening / resume.
5. Active or suggested ritual.
6. Recently used or favourite content.
7. Optional reflection or daily wisdom.
8. Further discovery.

Rules:
- Do not display every section at once if it creates a long, cluttered page.
- Recommendations must never block direct navigation.
- A recommendation can be dismissed.
- Avoid repeating a dismissed recommendation in the same context.
- When no personalization data exists, use a useful editorial default, not a blank home.

### C. Explore

| ID | Screen | Purpose |
|---|---|---|
| EXP-01 | Explore landing | Discover the content universe |
| EXP-02 | Search | Search content and categories |
| EXP-03 | Search results | Display relevant matches |
| EXP-04 | Category listing | Browse one content category |
| EXP-05 | Moment selector | Browse by intention |
| EXP-06 | Collection detail | Curated group of experiences |
| EXP-07 | Content detail | Explain one experience before starting |

Search behaviour:
- Search titles, descriptions, categories and supported tags.
- Show recent searches only if useful and privacy-safe.
- Provide clear empty and no-result states.
- Offer spelling-tolerant matching where feasible.
- Do not search private journal text globally by default.
- Search results should expose duration and content type.
- Filters should be easy to clear.

Explore categories:
- Meditation.
- Sleep.
- Soundscapes.
- Focus.
- Walking (when available).
- Collections.
- Moment/intention-based discovery.

### D. Meditation

| ID | Screen | Purpose |
|---|---|---|
| MED-01 | Meditation landing | Find guided or silent practice |
| MED-02 | Meditation category | Browse a theme |
| MED-03 | Meditation detail | Understand a session |
| MED-04 | Session setup | Choose duration/options |
| MED-05 | Guided player | Play guided audio |
| MED-06 | Silent session | Timer-led silent practice |
| MED-07 | Session completion | End gently and offer next steps |

Meditation detail must include:
- Title and concise description.
- Duration.
- Guide/voice metadata when applicable.
- Intended experience, without medical promises.
- Audio/ambience information.
- Start action.
- Favourite action.

Session setup should be lightweight. Do not force users through setup if the session has sensible defaults.

### E. Breathing

| ID | Screen | Purpose |
|---|---|---|
| BRE-01 | Breathing landing | Start a pattern quickly |
| BRE-02 | Pattern detail | Explain pattern and preview |
| BRE-03 | Session setup | Configure duration and cues |
| BRE-04 | Active breathing | Follow animated pacing |
| BRE-05 | Breathing completion | End and optionally reflect |

Breathing states:
- Ready.
- Inhale.
- Hold after inhale, only if pattern includes it.
- Exhale.
- Hold after exhale, only if pattern includes it.
- Paused.
- Completed.
- Stopped.
- Interrupted.

Safety and comfort:
- User can stop immediately.
- No forced holds.
- No competitive pace or breath score.
- Provide a clear stop instruction if dizzy or uncomfortable.
- Offer natural/free breathing as an alternative.
- Haptics and sound cues are optional.
- The visual must communicate phase and remaining time without requiring text-heavy instructions.

### F. Sleep

| ID | Screen | Purpose |
|---|---|---|
| SLP-01 | Sleep landing | Start a sleep experience |
| SLP-02 | Sleep category | Browse stories, sounds and meditations |
| SLP-03 | Sleep content detail | Review the selected content |
| SLP-04 | Sleep player | Low-distraction playback |
| SLP-05 | Sleep timer sheet | Configure duration and fade-out |

Sleep-specific rules:
- Minimize bright transitions and interaction requirements.
- Make timer selection easy.
- Remember the user's last timer choice only if appropriate and controllable.
- Explain whether a sound loops or ends.
- Avoid claiming to measure or improve clinical sleep.
- Background playback is best-effort within browser and OS constraints.

### G. Soundscape studio

| ID | Screen | Purpose |
|---|---|---|
| SND-01 | Soundscape landing | Browse presets |
| SND-02 | Soundscape mixer | Layer and adjust sounds |
| SND-03 | Save preset | Name and save a mix |
| SND-04 | Preset detail | Reopen or edit a saved mix |

Mixer rules:
- Each layer has independent volume and mute.
- Clearly indicate active layers.
- Provide a master volume.
- Prevent sudden loud starts; fade layers in.
- Saved presets store layer IDs and levels, not duplicated audio files.
- If a layer is unavailable offline, explain and offer available alternatives.

### H. Reflect and journal

| ID | Screen | Purpose |
|---|---|---|
| REF-01 | Reflect landing | Start writing or check in |
| REF-02 | Journal editor | Create/edit an entry |
| REF-03 | Prompt picker | Offer optional writing prompts |
| REF-04 | Journal history | Browse entries |
| REF-05 | Journal entry detail | Read, edit or delete |
| REF-06 | Mood check-in | Optional mood selection |
| REF-07 | Gratitude entry | Capture gratitude |
| REF-08 | AI reflection consent | Ask permission for a specific AI action |
| REF-09 | AI reflection result | Show generated reflection |

Journal rules:
- Autosave locally with visible save state.
- Preserve drafts during navigation and recoverable reload.
- Do not transmit content to AI without explicit, contextual consent.
- Do not use journal text for analytics.
- Deletion must be clear and reliable.
- Search remains within the journal area.
- User can use the journal without AI, mood tracking or prompts.

### I. Companion

| ID | Screen | Purpose |
|---|---|---|
| CMP-01 | Companion entry | Explain what the companion can do |
| CMP-02 | Conversation | Natural-language interaction |
| CMP-03 | Recommendation card | Show a suggested STILL experience |
| CMP-04 | Routine proposal | Review a proposed routine |
| CMP-05 | Memory and permissions | Review approved personalization |

Companion rules:
- AI is optional and clearly identified.
- Show suggested starter prompts, but never require them.
- Provide stop, clear conversation and disable AI controls.
- Explain when a suggestion uses a preference or permitted context.
- Ask before accessing journal content.
- Ask before saving a new persistent preference.
- The companion should route to real in-app experiences, not invent unavailable content.
- When offline or unavailable, show non-AI alternatives.

### J. Rituals

| ID | Screen | Purpose |
|---|---|---|
| RIT-01 | Ritual list | View routines |
| RIT-02 | Ritual detail | Review sequence |
| RIT-03 | Ritual builder | Create/edit sequence |
| RIT-04 | Ritual player | Progress through steps |
| RIT-05 | Ritual completion | End without pressure |

Ritual rules:
- Steps can be reordered, removed and skipped.
- Each step points to a real supported experience or timer.
- A routine can be started manually.
- Reminders are optional and configured separately.
- A missed routine must not create guilt language.
- Changes are saved only after explicit save or safe autosave behaviour.

### K. You, Library and Journey

| ID | Screen | Purpose |
|---|---|---|
| YOU-01 | You landing | Personal hub |
| LIB-01 | Favourites | Saved experiences |
| LIB-02 | Recently played | Recent activity |
| LIB-03 | Offline library | Cached/downloaded content |
| JRN-01 | Journey overview | Non-judgmental practice summary |
| JRN-02 | Practice history | Browse past sessions |
| JRN-03 | Weekly reflection | Review optional patterns |
| JRN-04 | Personal insights | Explain simple usage patterns |

Journey rules:
- Do not rank users or compare them to others.
- Do not use streak loss or red failure states.
- Distinguish activity facts from inferred insights.
- Do not present correlations as medical or psychological conclusions.
- Allow mood history and other sensitive sections to be hidden or disabled.

### L. Settings and data controls

| ID | Screen | Purpose |
|---|---|---|
| SET-01 | Settings landing | Settings index |
| SET-02 | Appearance | Theme and motion preferences |
| SET-03 | Audio | Playback and cue preferences |
| SET-04 | Personal preferences | Interests and durations |
| SET-05 | Notifications | Reminder controls |
| SET-06 | AI and personalization | AI access and memory controls |
| SET-07 | Privacy and data | Data explanation and controls |
| SET-08 | Export data | Create/download export |
| SET-09 | Storage and offline | Cache and downloads |
| SET-10 | Complete reset | Review and confirm reset |
| SET-11 | About and support | Version, help and licenses |

Complete reset must explain whether local records, downloaded assets, preferences, AI history and cloud-synced records will be removed. If cloud sync is active, remote deletion must be confirmed and reported accurately.

## 5. Core user flows

### Flow A — First launch

```text
Open app
  -> Welcome
  -> Optional interests
  -> Optional duration preferences
  -> Optional daily rhythm
  -> Optional AI personalization choice
  -> Optional notification choice
  -> Home
```

Exit paths:
- Skip onboarding.
- Close and resume later.
- Enter Home with default preferences.

Acceptance:
- No required account.
- No required mood disclosure.
- No permission prompt without explanation.
- Home remains useful with no preferences.

### Flow B — Find a suitable moment

```text
Home
  -> Quick action / "For this moment"
  -> Choose intention or describe need
  -> Recommendation results
  -> Content detail (if needed)
  -> Start
  -> Completion
  -> Optional feedback
```

Acceptance:
- A user can bypass suggestions and browse directly.
- Recommendation count stays small and useful.
- The user can dismiss every suggestion.
- AI failure does not block catalogue discovery.

### Flow C — Start meditation

```text
Home or Explore
  -> Meditation
  -> Category or search
  -> Content detail
  -> Optional setup
  -> Player
  -> Pause / resume / exit
  -> Completion
  -> Optional favourite or reflection
```

Acceptance:
- Sensible defaults allow a quick start.
- Leaving the player preserves recoverable progress where possible.
- Completion is not forced if the user exits early.

### Flow D — Breathing session

```text
Breathe
  -> Choose pattern
  -> Preview
  -> Configure duration/cues
  -> Ready
  -> Active phases
  -> Pause / stop / complete
  -> Optional feedback
```

Acceptance:
- Phase changes are unambiguous.
- User can stop instantly.
- Reduced-motion and no-sound modes remain usable.

### Flow E — Sleep audio

```text
Sleep
  -> Choose story / meditation / sound
  -> Optional timer
  -> Play
  -> Background / lock screen (where supported)
  -> Fade out / finish
```

Acceptance:
- Audio starts only after user action.
- Timer is optional.
- Playback limitations are handled gracefully.
- No autoplay on app launch.

### Flow F — Journal entry

```text
Reflect
  -> New entry
  -> Free write or optional prompt
  -> Autosave
  -> Entry history
  -> Optional AI action with explicit consent
```

Acceptance:
- Draft survives navigation and recoverable interruption.
- AI consent is specific and not bundled into general onboarding.
- User can delete the entry.

### Flow G — AI recommendation

```text
Open Companion
  -> Describe need
  -> Intent classification
  -> Retrieve available experiences
  -> Present concise suggestions + reason
  -> User chooses / dismisses
  -> Open selected experience
```

Acceptance:
- Recommendations refer to available catalogue items.
- AI does not invent session availability.
- A user can continue without AI.
- Sensitive context is not inferred or stored silently.

### Flow H — Create ritual

```text
You
  -> Rituals
  -> Create routine
  -> Add supported steps
  -> Reorder / set durations
  -> Review
  -> Save
  -> Start manually or configure optional reminder
```

Acceptance:
- Routine can be edited and deleted.
- Invalid or unavailable steps are identified.
- Reminders remain optional.

### Flow I — Reset data

```text
Settings
  -> Privacy and data
  -> Complete reset
  -> Explain scope and consequences
  -> User confirms
  -> Clear local data
  -> Request remote deletion if sync enabled
  -> Verify and show outcome
  -> Fresh first-run state
```

Acceptance:
- No false claim of deletion before completion.
- Remote deletion failures are reported.
- User can cancel before confirmation.
- App returns to a clean state.

## 6. Global states and edge cases

Every relevant screen must define these states.

### Loading
- Use stable layout placeholders.
- Do not flash an empty state while data is loading.
- Allow cancellation for long-running AI or export actions.

### Empty
- Explain why the area is empty.
- Offer one useful next action.
- Do not make empty states look like errors.

Examples:
- No favourites: suggest exploring an experience.
- No journal entries: offer a blank entry or prompt.
- No history: explain that history appears after a session.
- No rituals: offer to create a simple routine.

### Error
- Explain what failed in plain language.
- Preserve user-entered data.
- Offer retry or a local alternative.
- Never expose stack traces or secrets.

### Offline
- Clearly distinguish cached content from unavailable remote content.
- Breathing timers, silent meditation timers and local journal editing should remain usable.
- AI and uncached remote audio may be unavailable.
- Queue eligible local changes for sync only when cloud sync is enabled.

### Permission denied
- Continue with a non-permission alternative.
- Explain how to enable a capability later.
- Do not repeatedly prompt.

### Interrupted audio
- Preserve session state where possible.
- Explain if playback stopped due to OS/browser restrictions.
- Provide an explicit resume action.
- Do not silently restart loud audio.

### Session exit
- Allow immediate exit.
- If meaningful progress may be lost, offer a concise choice to resume later or end.
- Never shame the user for stopping.

## 7. Cross-cutting accessibility requirements

- Semantic headings and landmarks.
- Full keyboard navigation for desktop.
- Visible focus states.
- Screen-reader names for icon-only controls.
- Sufficient contrast in both themes.
- Dynamic text resizing without clipping.
- Reduced-motion support.
- Do not rely on color alone to indicate breathing phase or status.
- Captions/transcripts for spoken content where available.
- Clear control labels and playback state announcements.
- Touch targets aligned with platform accessibility guidance.
- No flashing or rapid visual effects.

## 8. Content and recommendation taxonomy

### Experience type
- Guided meditation.
- Silent meditation.
- Breathing pattern.
- Sleep story.
- Sleep meditation.
- Soundscape preset.
- Individual sound layer.
- Focus session.
- Walking meditation.
- Reflection prompt.
- Ritual.

### Intent taxonomy
- Pause.
- Unwind.
- Focus.
- Sleep.
- Reflect.
- Start the day.
- End the day.
- Ground.
- Explore.

### Metadata filters
- Duration.
- Experience type.
- Theme/category.
- Voice or guidance style.
- Ambient audio.
- Language.
- Offline availability.
- Accessibility information.

Avoid diagnostic labels. Content tags describe the experience, not a medical treatment.

## 9. Navigation and interaction decisions

| Decision | Architecture rule |
|---|---|
| Primary destinations | Five: Home, Explore, Breathe, Reflect, You |
| AI companion | Contextual entry, not a mandatory main tab |
| Player | Shared full player and conditional mini-player |
| Search | Located in Explore; excludes private journal by default |
| Rituals | Located under You and surfaced contextually on Home |
| Journey | Located under You |
| Settings | Located under You |
| Mood check-in | Optional, surfaced in Reflect or relevant context |
| Recommendations | Primarily Home and moment selector |
| Session completion | Consistent across studios, adapted to content type |

## 10. Screen-level content contracts

Every screen specification in later design and implementation must document:
1. Screen ID and purpose.
2. Entry points.
3. Primary user intent.
4. Content hierarchy.
5. Primary and secondary actions.
6. Navigation destinations.
7. Loading, empty, error and offline states.
8. Accessibility requirements.
9. Analytics events allowed (if analytics is enabled).
10. Acceptance tests.

No screen should be built without these details.

## 11. Phase 02 acceptance criteria

### Architecture
- [ ] Five primary destinations are defined.
- [ ] AI companion placement is defined.
- [ ] Global player behaviour is specified.
- [ ] All product pillars map to a clear destination.
- [ ] No duplicate or orphaned capabilities remain.
- [ ] Search and discovery rules are documented.

### Screen inventory
- [ ] Onboarding screens identified.
- [ ] Home screens and regions identified.
- [ ] Explore and search screens identified.
- [ ] Meditation screens identified.
- [ ] Breathing screens identified.
- [ ] Sleep screens identified.
- [ ] Soundscape screens identified.
- [ ] Journal and reflection screens identified.
- [ ] Companion screens identified.
- [ ] Ritual screens identified.
- [ ] Library and Journey screens identified.
- [ ] Settings and data-control screens identified.

### Flows and states
- [ ] First-run journey documented.
- [ ] Core experience journeys documented.
- [ ] AI recommendation journey documented.
- [ ] Ritual creation journey documented.
- [ ] Data reset journey documented.
- [ ] Loading, empty, error and offline states specified.
- [ ] Audio interruption and session exit specified.
- [ ] Accessibility requirements carried across all experiences.

### Quality
- [ ] No mandatory account or mood disclosure.
- [ ] No forced notification permission.
- [ ] No AI dependency for core functionality.
- [ ] No guilt-based completion patterns.
- [ ] Sensitive journal content remains outside global search and analytics.
- [ ] All screen IDs are stable and testable.

## 12. Handoff to Phase 03

Phase 03 will define the STILL design system using this architecture as its source of truth.

It will establish:
- Design tokens for dark and light themes.
- Typography and spacing.
- Component inventory.
- Buttons, cards, inputs, sheets and navigation.
- Audio player components.
- Breathing visual language.
- Motion principles.
- Accessibility and responsive rules.

Phase 03 must not change the product's navigation or scope silently. Any proposed architecture change must be documented as a decision.

## 13. Locked Phase 02 decisions

- Five primary destinations: Home, Explore, Breathe, Reflect, You.
- Companion is contextually accessible, not a compulsory sixth tab.
- One shared playback model across audio experiences.
- Mini-player appears only while audio is active.
- Explore owns global content search.
- Private journal search remains inside Reflect.
- Rituals and Journey live under You, with contextual Home surfaces.
- Mood check-ins remain optional.
- AI access to journal content requires specific consent.
- Onboarding remains skippable and account-free.
- Core offline experiences do not depend on AI or cloud connectivity.

**Phase 02 is complete when this architecture is accepted as the source of truth. No visual implementation or Phase 03 work is included in this phase.**
