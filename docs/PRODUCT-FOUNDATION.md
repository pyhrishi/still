# STILL — Product Foundation & PRD

**Version:** 1.0  
**Status:** Approved product foundation  
**Product:** STILL  
**Tagline:** A little space for yourself.  
**Scope:** Complete personal sanctuary  
**Primary platform:** Responsive web application / installable PWA  
**Initial audience:** Individual personal-use user

## 1. Executive summary

STILL is a personal mindfulness and wellbeing sanctuary combining meditation, breathing, sleep, soundscapes, journaling, reflection, focus and optional AI-assisted personalization. It reduces the effort required to find a useful experience and makes calm, reflection and mindful routines accessible without pressure.

### Mission
Make moments of calm, mindfulness and self-reflection accessible, personal and effortless.

### Vision
Become the one trusted place a person can turn to when they want to slow down, breathe, reflect, sleep, focus or spend intentional time with themselves.

### Core hypothesis
A beautiful, low-friction experience with thoughtful, transparent personalization can make mindfulness easier to incorporate into everyday life.

## 2. Product principles

1. Calm over complexity: minimize unnecessary decisions.
2. Personal over generic: recommendations should be relevant and explainable.
3. Presence over productivity: wellbeing is not another performance target.
4. Intelligence with restraint: AI assists; it never dictates.
5. Privacy by default: reflections remain private.
6. Beauty with purpose: visual design supports the experience.
7. Accessible to everyone: support varied abilities and preferences.
8. Consistency over intensity: encourage sustainable habits.
9. Choice over pressure: recommendations are always optional.
10. Substance over features: every feature solves a real user need.

STILL must not become a social network, competitive leaderboard, notification-heavy product, AI therapist, advertising platform or content marketplace optimized for endless browsing.

## 3. Audiences and jobs to be done

### Primary personas
- **Overwhelmed mind:** wants a quick, accessible way to slow down without choosing among many options.
- **Routine builder:** wants sustainable morning/evening rituals and gentle progress visibility.
- **Reflective individual:** wants private journaling, gratitude and optional guided reflection.
- **Sleep seeker:** wants low-effort wind-down audio, stories and timers.
- **Focus seeker:** wants ambient sound, intentional work sessions and mindful breaks.

### Core jobs
- Help me slow down when overwhelmed.
- Help me begin or end the day intentionally.
- Help me find a comfortable breathing exercise.
- Help me wind down for sleep.
- Give me a private space to reflect.
- Help me focus and take mindful breaks.
- Help me build routines without guilt.
- Recommend something relevant when I do not know what to choose.

## 4. Product pillars

1. Home — personalized sanctuary and quick actions.
2. Meditate — guided and silent sessions.
3. Breathe — paced breathing and customizable patterns.
4. Sleep — stories, meditations, ambience and timers.
5. Sound — layered soundscapes and saved mixes.
6. Reflect — private journal, gratitude and mood check-ins.
7. Companion — optional AI assistance and recommendations.
8. Unwind — short experiences for specific moments.
9. Focus — timers, ambience and mindful breaks.
10. Rituals — user-created morning/evening routines.
11. Journey — practice history and non-judgmental insights.
12. My Space — preferences, privacy, audio and data controls.

These are capability areas, not twelve permanent navigation destinations.

## 5. Release priorities

- **P0:** required for the first complete usable release.
- **P1:** important follow-on capabilities.
- **P2:** advanced future capabilities.

### P0
Home sanctuary; guided and silent meditation; meditation player; breathing patterns; sleep audio and timer; soundscape mixing; private journal; optional mood check-in; basic AI companion; contextual recommendations; basic rituals; favourites; session history; notification controls; data export and reset; offline support for core non-AI features.

### P1
Focus studio; custom meditation builder; AI reflection prompts; walking meditation; advanced journal intelligence; adaptive routines; richer personal insights; optional cloud sync.

### P2
Immersive visual meditation; advanced voice personalization; advanced adaptive routines; additional interactive environments.

## 6. Functional requirements

| ID | Requirement | Priority |
|---|---|---|
| FR-001 | Launch without mandatory account creation | P0 |
| FR-002 | Complete or skip onboarding | P0 |
| FR-003 | Select light, dark or system theme | P0 |
| FR-004 | Configure personal preferences | P0 |
| FR-005 | Show personalized home experiences | P0 |
| FR-006 | Discover meditation sessions | P0 |
| FR-007 | Filter by category and duration | P0 |
| FR-008 | Play guided meditation | P0 |
| FR-009 | Start silent meditation timer | P0 |
| FR-010 | Pause and resume sessions | P0 |
| FR-011 | Favourite experiences | P0 |
| FR-012 | Perform breathing exercises | P0 |
| FR-013 | Configure breathing duration | P0 |
| FR-014 | Access sleep audio | P0 |
| FR-015 | Set sleep timer and fade-out | P0 |
| FR-016 | Mix multiple sound layers | P0 |
| FR-017 | Save soundscape presets | P0 |
| FR-018 | Create and edit journal entries | P0 |
| FR-019 | Persist journal entries reliably | P0 |
| FR-020 | Delete journal entries | P0 |
| FR-021 | Record optional mood check-ins | P0 |
| FR-022 | Access optional AI companion | P0 |
| FR-023 | Recommend relevant experiences | P0 |
| FR-024 | Explain recommendations | P0 |
| FR-025 | Manage AI personalization permissions | P0 |
| FR-026 | View session history | P0 |
| FR-027 | Create basic routines | P0 |
| FR-028 | Manage notification preferences | P0 |
| FR-029 | Export personal data | P0 |
| FR-030 | Reset local and synchronized application data | P0 |
| FR-031 | Use core non-AI functionality offline | P0 |
| FR-032 | Synchronize data when cloud sync is enabled | P1 |
| FR-033 | Create custom meditation sessions | P1 |
| FR-034 | Generate optional AI reflection prompts | P1 |
| FR-035 | Access walking meditation | P1 |
| FR-036 | Use focus sessions | P1 |
| FR-037 | Access advanced practice insights | P1 |
| FR-038 | Customize immersive visual environments | P2 |
| FR-039 | Create advanced adaptive rituals | P2 |
| FR-040 | Personalize AI-guided audio experiences | P2 |

## 7. Non-functional requirements

- Responsive layouts for mobile, tablet and desktop.
- Fast, predictable startup and navigation.
- Semantic controls, screen-reader labels and keyboard support.
- Respect reduced-motion preferences.
- Graceful audio interruption, failure and recovery.
- Reliable persistence and recoverable sync.
- Offline support for core timers and cached/downloaded assets.
- Data minimization and private-by-default storage.
- Secure server-side credentials and authorization.
- Modular, documented and testable architecture.
- Localization-ready content and UI.
- No sensitive content in analytics or logs.

### Initial quality targets
- Lighthouse performance: target 90+ on representative production routes.
- Lighthouse accessibility: target 95+.
- First meaningful interaction: target under 2.5 seconds on a representative mobile connection.
- Core journey success: target 99% in repeatable test runs.
- Journal persistence: target 99.9% successful saves under supported conditions.
- No uncaught errors in core journeys.

Targets are hypotheses to validate on real devices, not guarantees.

## 8. AI specification

STILL Intelligence has four conceptual layers:

1. Intent understanding — identify the user's request.
2. Context management — use only permitted preferences and context.
3. Experience matching — find relevant catalog content and routines.
4. Personalization — adapt suggestions using explicit feedback and approved preferences.

Potential context: chosen interests, preferred duration, permitted time context, recent session categories, favourites and direct feedback.

AI memory must be transparent and controllable. Store only approved preferences. Journal content and mood details must not silently become persistent AI memory.

AI must not diagnose, claim clinical qualifications, promise cures, replace professional care or encourage dependence. Users can disable AI entirely. AI-generated content must be identified and reviewed against safety constraints.

## 9. Privacy and security

### Data classes
- Standard: theme and interface preferences.
- Personal: interests, favourites, routines and session history.
- Sensitive: journal entries, mood check-ins and AI conversations.
- Highly sensitive: authentication credentials and secrets.

### Requirements
- No mandatory account for local use.
- No ads or third-party advertising trackers.
- No public journal entries or social sharing by default.
- Explicit permission before AI accesses journal content.
- Export and deletion controls.
- Disable AI and cloud sync independently.
- Secure server-side AI credentials.
- Row-level authorization for cloud records.
- Encryption in transit and appropriate at-rest protection.
- No sensitive text in analytics or application logs.
- Reset must explain and handle local and remote data separately.

## 10. Content strategy

Initial target catalogue:
- 20 guided meditations.
- 5 breathing patterns.
- 12 sleep sound environments.
- 20 ambient sound layers.
- 5 sleep stories.
- 30 reflection prompts.
- 30 daily wisdom passages.
- 3 morning routines.
- 3 evening routines.

These are planning targets, not claims that assets already exist. Audio must be original or appropriately licensed. Content metadata should include stable ID, title, description, category, duration, source, artwork, tags, language, accessibility details, license and availability.

## 11. Logical data entities

UserPreferences, UserInterests, ContentItems, ContentCategories, Sessions, Favourites, JournalEntries, MoodEntries, SoundscapePresets, Rituals, RitualSteps, AIConversations, AIMemory, Recommendations, UserFeedback and DataExportJobs.

This is a logical model only. Physical tables and relationships are designed during implementation.

## 12. Success metrics

### North Star
Meaningful mindfulness experiences completed per active user per week.

### Initial targets
- Activation: 80%.
- Time to first experience: under 60 seconds.
- Onboarding completion or intentional skip: 85%.
- Session completion: 70%.
- Recommendation acceptance: 30%.
- Journal persistence: 99.9%.
- Core journey success: 99%.
- Positive explicit AI usefulness feedback: 75%.

These targets require validation. Low usage is not automatically failure if the product is being used when needed.

### Guardrails
Notification opt-outs, recommendation dismissals, audio failures, data loss, privacy complaints, AI safety incidents and crashes.

Do not optimize for screen time, compulsive streaks, notification opens or emotional dependence.

## 13. Analytics boundaries

Permitted event metadata may include experience ID, category, duration, pattern ID and completion status, subject to consent and minimization.

Never send journal text, AI conversation content, raw mood descriptions or personal reflections to analytics.

For an individual first release, non-essential analytics can remain disabled.

## 14. Risks

| Risk | Mitigation |
|---|---|
| Feature overload | Prioritize core journeys and progressive discovery |
| AI hallucinations | Constrained retrieval and safety rules |
| Privacy leakage | Local-first storage and explicit permissions |
| Audio interruptions | Playback lifecycle management |
| iOS PWA restrictions | Early real-device validation |
| Weak content | Editorial and audio quality standards |
| Intrusive personalization | Explainability and controls |
| Sync conflicts | Versioning and conflict resolution |
| Uncontrolled API costs | Budgets, quotas and local fallbacks |
| Over-designed motion | Purposeful motion and reduced-motion support |

## 15. Product acceptance checklist

- Product mission, vision and principles approved.
- Personas and jobs documented.
- P0/P1/P2 scope defined.
- Core journeys specified.
- Functional and non-functional requirements documented.
- AI boundaries and permissions defined.
- Privacy and data controls specified.
- Content and licensing approach established.
- Logical data model documented.
- Success metrics and guardrails established.
- Risks and mitigations documented.
- Each P0 requirement has a testable acceptance condition.

## 16. Locked decisions

- Name: STILL.
- Tagline: A little space for yourself.
- Scope: complete personal sanctuary.
- Themes: premium dark and light.
- AI: integrated, optional and transparent.
- Data: local-first, optional cloud synchronization.
- Authentication: not mandatory for initial local use.
- Navigation: minimal and contextual.
- Monetization: not required.
- Social features: excluded from initial scope.
- Product philosophy: calm, personal, intelligent and private.
- Delivery: sixteen sequential phases.
