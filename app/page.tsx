"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  Check,
  ChevronRight,
  CloudMoon,
  Compass,
  Heart,
  Leaf,
  Moon,
  MoonStar,
  MoreHorizontal,
  Play,
  Plus,
  Search,
  Settings2,
  Sparkles,
  Sun,
  Wind,
  X,
} from "lucide-react";

type Theme = "dark" | "light";
type Tab = "Home" | "Explore" | "Sleep" | "Breathe" | "Reflect" | "You";

const navItems: { name: Tab; icon: typeof Moon }[] = [
  { name: "Home", icon: Moon },
  { name: "Explore", icon: Compass },
  { name: "Breathe", icon: Wind },
  { name: "Reflect", icon: Leaf },
  { name: "You", icon: Heart },
];

const intentions = [
  "Feel calmer",
  "Sleep better",
  "Find focus",
  "Build a ritual",
  "Explore mindfulness",
];

function Orb({ small = false }: { small?: boolean }) {
  return (
    <span className={small ? "orb orb-small" : "orb"} aria-hidden="true">
      <span className="orb-core" />
      <span className="orb-halo" />
    </span>
  );
}

function Wordmark() {
  return (
    <div className="wordmark" aria-label="STILL">
      <span className="wordmark-mark"><Orb small /></span>
      <span>STILL<span className="wordmark-period">.</span></span>
    </div>
  );
}

function Onboarding({
  onFinish,
  theme,
  setTheme,
}: {
  onFinish: (selected: string[]) => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
}) {
  const [selected, setSelected] = useState<string[]>(["Feel calmer", "Sleep better"]);
  const [step, setStep] = useState(0);

  const toggle = (value: string) => {
    setSelected((current) =>
      current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value],
    );
  };

  return (
    <main className="onboarding" data-theme={theme}>
      <header className="onboarding-top">
        <Wordmark />
        <div className="theme-switch" aria-label="Choose appearance">
          <button
            className={theme === "light" ? "theme-choice active" : "theme-choice"}
            onClick={() => setTheme("light")}
            aria-label="Light appearance"
          ><Sun size={15} /></button>
          <button
            className={theme === "dark" ? "theme-choice active" : "theme-choice"}
            onClick={() => setTheme("dark")}
            aria-label="Dark appearance"
          ><Moon size={15} /></button>
        </div>
      </header>

      <section className="onboarding-stage">
        <div className="onboarding-art">
          <div className="art-ring ring-one" />
          <div className="art-ring ring-two" />
          <Orb />
          <span className="art-caption">A MOMENT, JUST FOR YOU</span>
        </div>

        {step === 0 ? (
          <div className="onboarding-copy">
            <p className="eyebrow">WELCOME TO STILL</p>
            <h1>Make room<br /><em>for yourself.</em></h1>
            <p className="onboarding-description">
              A quieter place to breathe, reflect and find your own rhythm.
              No pressure. No expectations. Just you.
            </p>
            <button className="button button-primary onboarding-cta" onClick={() => setStep(1)}>
              Make it yours <ArrowRight size={17} />
            </button>
            <button className="text-button" onClick={() => onFinish([])}>Skip for now</button>
          </div>
        ) : (
          <div className="onboarding-copy">
            <p className="eyebrow">A LITTLE ABOUT YOU · OPTIONAL</p>
            <h1>What would feel<br /><em>good right now?</em></h1>
            <p className="onboarding-description">
              Choose what matters to you. You can change this whenever you like.
            </p>
            <div className="intentions">
              {intentions.map((item) => (
                <button
                  key={item}
                  className={selected.includes(item) ? "intention selected" : "intention"}
                  onClick={() => toggle(item)}
                  aria-pressed={selected.includes(item)}
                >
                  <span>{item}</span>
                  {selected.includes(item) ? <Check size={16} /> : <Plus size={16} />}
                </button>
              ))}
            </div>
            <button className="button button-primary onboarding-cta" onClick={() => onFinish(selected)}>
              Enter your sanctuary <ArrowRight size={17} />
            </button>
            <button className="text-button" onClick={() => onFinish([])}>Skip personalization</button>
          </div>
        )}
      </section>
      <footer className="onboarding-footer">
        <span>YOUR SPACE. YOUR PACE.</span>
        <span>MADE FOR THE MOMENTS IN BETWEEN</span>
      </footer>
    </main>
  );
}

function HomeView({ onNavigate, interests }: { onNavigate: (tab: Tab) => void; interests: string[] }) {
  const [checkIn, setCheckIn] = useState<string | null>(null);
  const today = new Intl.DateTimeFormat("en", { weekday: "long", month: "long", day: "numeric" }).format(new Date());
  const dateKey = new Intl.DateTimeFormat("en-CA").format(new Date());

  useEffect(() => {
    try { setCheckIn(localStorage.getItem("still-checkin-" + dateKey)); } catch {}
  }, [dateKey]);

  const moods = [
    { label: "Calm", icon: Sun },
    { label: "A little tense", icon: Wind },
    { label: "Low energy", icon: Moon },
    { label: "A lot on my mind", icon: Heart },
  ];
  const hour = new Date().getHours();
  const suggestion = checkIn === "Low energy"
    ? { title: "Rest without rushing", detail: "A gentle wind-down", duration: "6 min", tab: "Sleep" as Tab, action: "Enter sleep sanctuary" }
    : checkIn === "A little tense" || checkIn === "A lot on my mind"
      ? { title: "Come back to your breath", detail: "A guided breathing pause", duration: "4 min", tab: "Breathe" as Tab, action: "Begin breathing" }
      : hour >= 20 || interests.includes("Sleep better")
        ? { title: "Ease into the evening", detail: "A quiet transition toward rest", duration: "8 min", tab: "Sleep" as Tab, action: "Enter sleep sanctuary" }
        : interests.includes("Find focus")
          ? { title: "Find a gentle flow", detail: "A little space for focused attention", duration: "5 min", tab: "Explore" as Tab, action: "Find your focus" }
          : { title: "Let the day settle", detail: "A simple guided breathing practice", duration: "5 min", tab: "Breathe" as Tab, action: "Begin your moment" };

  const chooseMood = (mood: string) => {
    setCheckIn(mood);
    try { localStorage.setItem("still-checkin-" + dateKey, mood); } catch {}
  };

  return (
    <div className="page-content home-content home-sanctuary">
      <div className="greeting-row">
        <div>
          <p className="eyebrow">{today.toUpperCase()}</p>
          <h1>Welcome to your <em>stillness.</em></h1>
          <p className="subheading">You don&apos;t need to arrive as anyone but yourself.</p>
        </div>
        <button className="icon-button companion-button" aria-label="Open your companion" onClick={() => onNavigate("Explore")}>
          <Sparkles size={19} />
        </button>
      </div>

      <section className="home-checkin" aria-labelledby="checkin-title">
        <div className="checkin-heading">
          <div><p className="eyebrow">A SMALL CHECK-IN</p><h2 id="checkin-title">How are you arriving today?</h2></div>
          {checkIn && <span className="checkin-saved"><Check size={13} /> Noted</span>}
        </div>
        <div className="mood-options">
          {moods.map(({ label, icon: Icon }) => (
            <button key={label} className={checkIn === label ? "mood-option selected" : "mood-option"} onClick={() => chooseMood(label)} aria-pressed={checkIn === label}>
              <Icon size={17} strokeWidth={1.7} /><span>{label}</span>
            </button>
          ))}
        </div>
        <p className="checkin-note">{checkIn ? "Thank you for checking in. Your space will meet you where you are." : "No need to explain. Choose what feels closest, or simply leave it blank."}</p>
      </section>

      <section className="home-recommendation" aria-label="Suggested practice">
        <div className="recommendation-art">
          <div className="recommendation-sun" /><div className="recommendation-horizon" /><div className="recommendation-orb"><Orb /></div>
          <span className="recommendation-label"><span className="live-dot" /> A MOMENT FOR YOU</span>
        </div>
        <div className="recommendation-copy">
          <p className="eyebrow">A GENTLE PLACE TO BEGIN · {suggestion.duration.toUpperCase()}</p>
          <h2>{suggestion.title.split(" ").slice(0, -2).join(" ")} <em>{suggestion.title.split(" ").slice(-2).join(" ")}</em></h2>
          <p>{suggestion.detail}. No goals to meet. Just a few minutes for yourself.</p>
          <button className="button button-primary" onClick={() => onNavigate(suggestion.tab)}>{suggestion.action} <ArrowRight size={16} /></button>
        </div>
      </section>

      <section className="home-pathways">
        <div className="section-heading"><div><p className="eyebrow">FOLLOW WHAT YOU NEED</p><h2>Choose your space.</h2></div></div>
        <div className="pathway-grid">
          <button className="pathway-item" onClick={() => onNavigate("Breathe")}><span className="pathway-icon breathe-icon"><Wind size={20} /></span><span><strong>Breathe</strong><small>Find your rhythm</small></span><ChevronRight size={16} /></button>
          <button className="pathway-item" onClick={() => onNavigate("Sleep")}><span className="pathway-icon sleep-icon"><MoonStar size={20} /></span><span><strong>Rest</strong><small>Sleep and sound</small></span><ChevronRight size={16} /></button>
          <button className="pathway-item" onClick={() => onNavigate("Reflect")}><span className="pathway-icon reflect-icon"><Leaf size={20} /></span><span><strong>Reflect</strong><small>Make room within</small></span><ChevronRight size={16} /></button>
        </div>
      </section>
      <p className="home-footnote">There is no behind. There is only here.</p>
    </div>
  );
}

const meditationSessions = [
  { id: "arrive", title: "Arrive as you are", category: "Beginner", duration: 3, description: "A gentle first step into stillness.", image: "dawn", guidance: ["Find a position that feels easy. Let your hands rest.", "Notice the places where your body meets the surface beneath you.", "There is nothing to solve in this moment. Let yourself simply be here.", "When you&apos;re ready, notice the room around you and return gently."], intention: "Settle in" },
  { id: "reset", title: "A softer reset", category: "Stress", duration: 5, description: "Set down some of the weight you're carrying.", image: "dusk", guidance: ["Allow your eyes to close, or soften your gaze.", "Notice what is here without needing to change it.", "With each exhale, imagine making a little more room.", "You do not have to carry everything all at once.", "Take one unhurried breath before returning."], intention: "Find calm" },
  { id: "body", title: "A kind body scan", category: "Body", duration: 10, description: "Move your attention through the body with curiosity.", image: "body", guidance: ["Bring attention to your feet. Notice sensation, or the absence of it.", "Let awareness travel slowly through your legs and hips.", "Notice the movement of your belly as you breathe.", "Soften around the shoulders, jaw and eyes if that feels comfortable.", "Sense the body as a whole. Nothing needs to be perfect."], intention: "Reconnect" },
  { id: "focus", title: "One thing at a time", category: "Focus", duration: 7, description: "A steady place to return your attention.", image: "focus", guidance: ["Choose one gentle anchor: the breath, a sound, or a point of contact.", "Rest your attention there without gripping tightly.", "When the mind wanders, notice it kindly and begin again.", "Each return is the practice. There is no need to get it right.", "Take this steadiness with you into one next thing."], intention: "Find focus" },
  { id: "kindness", title: "A little kindness", category: "Self-compassion", duration: 8, description: "Offer yourself the care you would give someone dear.", image: "kindness", guidance: ["Bring to mind a moment when you could use some kindness.", "Silently offer: may I meet this moment with gentleness.", "You are allowed to be a work in progress.", "Let the words settle, without forcing yourself to feel anything.", "Return to the room at your own pace."], intention: "Feel supported" },
  { id: "evening", title: "Close the day softly", category: "Sleep", duration: 12, description: "A quiet transition from doing into resting.", image: "night", guidance: ["Let the day be finished for now. There is nothing more to complete here.", "Feel the support beneath you. Let your body be held.", "Allow thoughts to pass without following each one.", "With every breath, give yourself permission to become a little quieter.", "Rest here for a moment. You can return to the rest of the world later."], intention: "Wind down" },
];

function ExploreView({ onSleep }: { onSleep: () => void }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState<(typeof meditationSessions)[number] | null>(null);
  const [running, setRunning] = useState(false);
  const [remaining, setRemaining] = useState(0);
  const [finished, setFinished] = useState(false);

  const categories = ["All", "Beginner", "Stress", "Focus", "Body", "Sleep", "Self-compassion"];
  const filtered = meditationSessions.filter((session) => {
    const matchesCategory = category === "All" || session.category === category;
    const term = query.trim().toLowerCase();
    return matchesCategory && (!term || (session.title + " " + session.description + " " + session.category).toLowerCase().includes(term));
  });

  useEffect(() => {
    if (!running || remaining <= 0) return;
    const timer = window.setInterval(() => setRemaining((value) => Math.max(0, value - 1)), 1000);
    return () => window.clearInterval(timer);
  }, [running, remaining]);

  useEffect(() => {
    if (running && remaining === 0 && selected) {
      setRunning(false);
      setFinished(true);
    }
  }, [running, remaining, selected]);

  const openSession = (session: (typeof meditationSessions)[number]) => {
    setSelected(session);
    setRemaining(session.duration * 60);
    setRunning(false);
    setFinished(false);
  };
  const closeSession = () => { setSelected(null); setRunning(false); setFinished(false); };
  const startSession = () => {
    if (finished && selected) setRemaining(selected.duration * 60);
    setFinished(false);
    setRunning(true);
  };
  const minutes = Math.floor(remaining / 60).toString().padStart(2, "0");
  const seconds = (remaining % 60).toString().padStart(2, "0");
  const elapsedRatio = selected ? 1 - remaining / (selected.duration * 60) : 0;
  const cueIndex = selected ? Math.min(selected.guidance.length - 1, Math.floor(elapsedRatio * selected.guidance.length)) : 0;

  return (
    <div className="page-content inner-page meditation-studio">
      <p className="eyebrow">THE STILL MEDITATION STUDIO</p>
      <h1>Find a little <em>stillness.</em></h1>
      <p className="subheading">Guided moments for wherever you are, just as you are.</p>
      <button className="sleep-entry-link" onClick={onSleep}><MoonStar size={17} /><span><strong>Looking for rest?</strong><small>Step into the Sleep Sanctuary</small></span><ArrowRight size={16} /></button>

      <div className="meditation-intro">
        <div><span className="eyebrow">A PLACE TO BEGIN</span><h2>There is no perfect way<br /><em>to be here.</em></h2><p>Choose a practice that feels right. You can pause or leave at any time.</p></div>
        <div className="meditation-intro-art"><div className="intro-moon" /><div className="intro-land intro-land-back" /><div className="intro-land intro-land-front" /></div>
      </div>

      <div className="meditation-library-heading">
        <div><p className="eyebrow">THE COLLECTION</p><h2>Practices for this moment</h2></div>
        <span className="session-count">{filtered.length} {filtered.length === 1 ? "practice" : "practices"}</span>
      </div>
      <label className="search-box meditation-search"><Search size={18} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by feeling or practice" aria-label="Search meditation practices" /></label>
      <div className="meditation-filters" aria-label="Filter practices">
        {categories.map((item) => <button key={item} className={category === item ? "meditation-filter active" : "meditation-filter"} onClick={() => setCategory(item)} aria-pressed={category === item}>{item}</button>)}
      </div>

      <div className="meditation-grid">
        {filtered.map((session) => (
          <button className="meditation-card" key={session.id} onClick={() => openSession(session)}>
            <span className={"meditation-art art-" + session.image}><span className="meditation-art-label">{session.category.toUpperCase()}</span><span className="meditation-play"><Play size={16} fill="currentColor" /></span></span>
            <span className="meditation-card-copy"><span className="meditation-card-meta">{session.duration} MIN · {session.intention.toUpperCase()}</span><strong>{session.title}</strong><small>{session.description}</small></span>
          </button>
        ))}
        {filtered.length === 0 && <p className="empty-note">No practices match that search. Try another word or category.</p>}
      </div>

      <p className="meditation-note">These are quiet, text-guided practices with a gentle timer. Audio narration will arrive in a later phase.</p>

      {selected && <div className="modal-backdrop meditation-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) closeSession(); }}>
        <section className="meditation-player" role="dialog" aria-modal="true" aria-labelledby="player-title">
          <button className="modal-close" onClick={closeSession} aria-label="Close practice"><X size={18} /></button>
          <div className={"player-art art-" + selected.image}><span className="player-art-wordmark">STILL.</span><div className="player-art-orb"><Orb /></div></div>
          <div className="player-content">
            <p className="eyebrow">{selected.category.toUpperCase()} · {selected.duration} MINUTES</p>
            <h2 id="player-title">{finished ? "A moment well spent." : selected.title}</h2>
            <p className="player-description">{finished ? "Take your time returning. There is no need to rush." : selected.description}</p>
            <div className="player-guidance">{finished ? "Notice how you feel. Carry only what you need from this moment." : running ? selected.guidance[cueIndex] : "When you're ready, settle in and begin. Read each gentle cue at your own pace."}</div>
            <div className="player-timer" aria-live="off">{finished ? "00:00" : minutes + ":" + seconds}</div>
            <div className="player-progress"><span style={{ width: (elapsedRatio * 100) + "%" }} /></div>
            <div className="player-actions">
              <button className="button button-secondary" onClick={() => { setRunning(false); setRemaining(selected.duration * 60); setFinished(false); }}>Restart</button>
              <button className="button button-primary" onClick={finished ? closeSession : running ? () => setRunning(false) : startSession}>{finished ? "Close practice" : running ? "Pause gently" : remaining === selected.duration * 60 ? "Begin practice" : "Continue"}</button>
            </div>
            <p className="player-footnote">{running ? "Let the timer be a gentle companion, not a goal." : "You can stop whenever you need to."}</p>
          </div>
        </section>
      </div>}
    </div>
  );
}

type BreathPattern = "Box breathing" | "Equal breathing" | "Longer exhale";

const breathPatterns: Record<BreathPattern, { phases: { label: string; seconds: number }[]; note: string }> = {
  "Box breathing": { phases: [{ label: "Breathe in", seconds: 4 }, { label: "Hold gently", seconds: 4 }, { label: "Breathe out", seconds: 4 }, { label: "Rest softly", seconds: 4 }], note: "An even four-part rhythm. Skip the holds whenever they do not feel comfortable." },
  "Equal breathing": { phases: [{ label: "Breathe in", seconds: 4 }, { label: "Breathe out", seconds: 4 }], note: "A simple, even rhythm with no breath holds." },
  "Longer exhale": { phases: [{ label: "Breathe in", seconds: 4 }, { label: "Breathe out slowly", seconds: 6 }], note: "A gentle longer exhale. Let the breath remain natural; shorten the count if needed." },
};

function BreatheView() {
  const [active, setActive] = useState(false);
  const [pattern, setPattern] = useState<BreathPattern>("Equal breathing");
  const [duration, setDuration] = useState(3);
  const [elapsed, setElapsed] = useState(0);
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [phaseElapsed, setPhaseElapsed] = useState(0);
  const [finished, setFinished] = useState(false);
  const phases = breathPatterns[pattern].phases;
  const phase = phases[phaseIndex];
  const remaining = Math.max(0, duration * 60 - elapsed);

  useEffect(() => {
    if (!active) return;
    const timer = window.setInterval(() => {
      setElapsed((value) => Math.min(duration * 60, value + 1));
      setPhaseElapsed((value) => {
        if (value + 1 >= phases[phaseIndex].seconds) {
          setPhaseIndex((index) => (index + 1) % phases.length);
          return 0;
        }
        return value + 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [active, duration, phaseIndex, phases]);

  useEffect(() => {
    if (active && elapsed >= duration * 60) {
      setActive(false);
      setFinished(true);
    }
  }, [active, elapsed, duration]);

  const reset = () => { setActive(false); setElapsed(0); setPhaseIndex(0); setPhaseElapsed(0); setFinished(false); };
  const selectPattern = (value: BreathPattern) => { setPattern(value); reset(); };
  const minutes = Math.floor(remaining / 60).toString().padStart(2, "0");
  const seconds = (remaining % 60).toString().padStart(2, "0");
  const phaseProgress = phase ? phaseElapsed / phase.seconds : 0;

  return (
    <div className="page-content breathe-page breath-studio">
      <p className="eyebrow">THE STILL BREATHING STUDIO</p>
      <h1>Come back to <em>yourself.</em></h1>
      <p className="subheading">A small rhythm to meet this moment. Nothing to force.</p>

      <section className={"breath-experience " + (active ? "is-active" : "")} aria-label="Breathing practice">
        <div className="breath-experience-top"><span className="eyebrow">YOUR BREATHING SPACE</span><span className="breath-session-time">{finished ? "COMPLETE" : minutes + ":" + seconds + " LEFT"}</span></div>
        <div className={"breath-stage " + (active ? "breathing" : "") + (phaseIndex % 2 === 0 ? " breath-in-phase" : " breath-out-phase")}>
          <div className="breath-rings"><span /><span /><span /></div>
          <div className="breath-orb-wrap"><Orb /></div>
          <div className="breath-phase" aria-live="polite">
            <strong>{finished ? "Beautifully done." : active ? phase.label : "Ready when you are"}</strong>
            <small>{finished ? "Take a moment before returning." : active ? "Follow the circle. Keep your breath easy." : "Choose a rhythm, then begin whenever you feel ready."}</small>
          </div>
        </div>
        <div className="breath-phase-progress" aria-hidden="true"><span style={{ width: (phaseProgress * 100) + "%" }} /></div>
        <div className="breath-experience-controls">
          <button className="button button-secondary" onClick={reset}>Start over</button>
          <button className="button button-primary" onClick={() => { if (finished) reset(); else setActive((value) => !value); }}>
            {finished ? "Another moment" : active ? "Pause gently" : <><Play size={16} fill="currentColor" /> {elapsed ? "Continue" : "Begin breathing"}</>}
          </button>
        </div>
      </section>

      <section className="breath-settings">
        <div className="breath-setting-group">
          <p className="eyebrow">CHOOSE YOUR RHYTHM</p>
          <div className="breath-pattern-grid">
            {(["Equal breathing", "Longer exhale", "Box breathing"] as BreathPattern[]).map((item) => (
              <button key={item} className={pattern === item ? "breath-pattern selected" : "breath-pattern"} onClick={() => selectPattern(item)} aria-pressed={pattern === item} disabled={active}>
                <strong>{item}</strong><small>{item === "Equal breathing" ? "4 in · 4 out" : item === "Longer exhale" ? "4 in · 6 out" : "4 · 4 · 4 · 4"}</small>
              </button>
            ))}
          </div>
          <p className="breath-pattern-note">{breathPatterns[pattern].note}</p>
        </div>
        <div className="breath-setting-group breath-duration-group">
          <p className="eyebrow">HOW LONG WOULD FEEL GOOD?</p>
          <div className="breath-duration-options">
            {[1, 3, 5].map((value) => <button key={value} className={duration === value ? "duration-choice selected" : "duration-choice"} onClick={() => { setDuration(value); reset(); }} aria-pressed={duration === value} disabled={active}>{value} min</button>)}
          </div>
        </div>
      </section>
      <p className="breath-safety breath-safety-card"><Heart size={16} /> Keep breathing naturally and comfortably. There is no need to take deep breaths or hold your breath. Stop if you feel dizzy, short of breath or uncomfortable. You can simply sit and notice your surroundings instead.</p>
    </div>
  );
}


type SleepRitual = { id: string; title: string; detail: string; duration: string; steps: string[] };
const sleepRituals: SleepRitual[] = [
  { id: "unwind", title: "Leave the day here", detail: "A gentle transition out of doing", duration: "5 minutes", steps: ["Let the day be complete for this moment. You can return to unfinished things tomorrow.", "Notice where your body is supported. Let your shoulders rest.", "Name one thing that can wait until morning.", "Take a quiet moment. There is nothing else you need to do right now."] },
  { id: "body", title: "Soften into rest", detail: "A quiet, unhurried body relaxation", duration: "8 minutes", steps: ["Find a position that feels comfortable. Adjust anything that asks for your attention.", "Bring gentle awareness to your feet. There is no need to change what you notice.", "Let attention move through your legs, hands and shoulders.", "Allow your jaw to soften if that feels natural.", "Feel the support beneath you. Let the next breath arrive on its own."] },
  { id: "mind", title: "Set down busy thoughts", detail: "Make a little space around a full mind", duration: "6 minutes", steps: ["Notice that thoughts are here. You do not have to follow each one.", "Imagine placing one unfinished thought on a shelf until tomorrow.", "If another thought arrives, acknowledge it and let it pass by.", "Return to the feeling of being supported in this moment."] },
];

function SleepView({ onBack, onReflect }: { onBack: () => void; onReflect: () => void }) {
  const [selected, setSelected] = useState<SleepRitual>(sleepRituals[0]);
  const [duration, setDuration] = useState(5);
  const [remaining, setRemaining] = useState(0);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);
  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => setRemaining((value) => Math.max(0, value - 1)), 1000);
    return () => window.clearInterval(timer);
  }, [running]);
  useEffect(() => {
    if (running && remaining === 0) { setRunning(false); setFinished(true); }
  }, [running, remaining]);
  const reset = () => { setRunning(false); setRemaining(duration * 60); setFinished(false); };
  const minutes = Math.floor(remaining / 60).toString().padStart(2, "0");
  const seconds = (remaining % 60).toString().padStart(2, "0");
  const progress = remaining > 0 ? 1 - remaining / (duration * 60) : 0;
  const cue = Math.min(selected.steps.length - 1, Math.floor(progress * selected.steps.length));
  return (
    <div className="page-content inner-page sleep-sanctuary">
      <button className="sleep-back-link" onClick={onBack}><ChevronRight size={15} /> Back to Explore</button>
      <p className="eyebrow">THE STILL SLEEP SANCTUARY</p>
      <h1>Let the day <em>soften.</em></h1>
      <p className="subheading">A quieter ending. A gentler way into rest.</p>
      <section className="sleep-hero">
        <div className="sleep-hero-art"><div className="sleep-moon" /><div className="sleep-hill sleep-hill-back" /><div className="sleep-hill sleep-hill-front" /><span>YOUR EVENING CAN BE SIMPLE</span></div>
        <div className="sleep-hero-copy"><p className="eyebrow">A SMALL INVITATION</p><h2>You can put today down.</h2><p>No perfect routine. No sleep score. Just a little space to transition from the day into rest.</p></div>
      </section>
      <section className="sleep-ritual-section">
        <div className="section-heading"><div><p className="eyebrow">CHOOSE WHAT YOU NEED</p><h2>A softer way to wind down</h2></div></div>
        <div className="sleep-ritual-grid">
          {sleepRituals.map((ritual) => <button key={ritual.id} className={selected.id === ritual.id ? "sleep-ritual selected" : "sleep-ritual"} onClick={() => { setSelected(ritual); reset(); }} aria-pressed={selected.id === ritual.id}><span className="sleep-ritual-icon">{ritual.id === "body" ? <Wind size={19} /> : ritual.id === "mind" ? <CloudMoon size={19} /> : <MoonStar size={19} />}</span><strong>{ritual.title}</strong><small>{ritual.detail}</small><span className="sleep-ritual-duration">{ritual.duration}</span></button>)}
        </div>
      </section>
      <section className="sleep-player">
        <div className="sleep-player-heading"><div><p className="eyebrow">YOUR WIND-DOWN MOMENT</p><h2>{finished ? "Nothing more to do." : selected.title}</h2></div><span>{finished ? "COMPLETE" : duration + " MIN"}</span></div>
        <div className="sleep-cue"><span className="eyebrow">{finished ? "A MOMENT TO KEEP" : running ? "TAKE YOUR TIME" : "WHEN YOU FEEL READY"}</span><p>{finished ? "Let yourself return gently. You can stay here for as long as you like." : running ? selected.steps[cue] : selected.steps[0]}</p></div>
        <div className="sleep-duration-options">{[5, 10, 15].map((value) => <button key={value} className={duration === value ? "duration-choice selected" : "duration-choice"} onClick={() => { setDuration(value); setRunning(false); setRemaining(0); setFinished(false); }} disabled={running}>{value} min</button>)}</div>\n        <div className="sleep-timer-row"><span>{finished ? "00:00" : !remaining ? duration.toString().padStart(2, "0") + ":00" : minutes + ":" + seconds}</span><div className="sleep-progress"><span style={{ width: (progress * 100) + "%" }} /></div></div>
        <div className="sleep-player-actions"><button className="button button-secondary" onClick={reset}>Restart</button><button className="button button-primary" onClick={() => { if (finished) reset(); else if (running) setRunning(false); else { if (!remaining) setRemaining(duration * 60); setFinished(false); setRunning(true); } }}>{finished ? "Another quiet moment" : running ? "Pause gently" : remaining ? "Continue" : "Begin wind-down"}</button></div>
        <p className="sleep-player-note">This is a quiet, text-guided wind-down. It does not play audio or monitor your sleep.</p>
      </section>
      <section className="sleep-preparation"><div><p className="eyebrow">A LITTLE PREPARATION</p><h2>Make the room feel like rest.</h2><p>Dim a light, put tomorrow&apos;s to-dos somewhere safe, and let your device rest when you&apos;re ready.</p></div><div className="sleep-prep-list"><span><Check size={15} /> Lower the lights</span><span><Check size={15} /> Find a comfortable temperature</span><span><Check size={15} /> Give yourself a screen-free pause</span></div></section>
      <div className="sleep-bottom-links"><button onClick={onReflect}><Leaf size={16} /> Leave a thought in your journal <ArrowRight size={15} /></button><button onClick={onBack}><Compass size={16} /> Explore meditation practices <ArrowRight size={15} /></button></div>
    </div>
  );
}

function ReflectView() {
  const [entry, setEntry] = useState("");
  const [saved, setSaved] = useState(false);
  useEffect(() => {
    try { setEntry(localStorage.getItem("still-journal-draft") || ""); } catch {}
  }, []);
  const save = (value: string) => {
    setEntry(value);
    setSaved(false);
    try {
      localStorage.setItem("still-journal-draft", value);
      setSaved(true);
    } catch {}
  };
  return (
    <div className="page-content inner-page reflect-page">
      <p className="eyebrow">A SPACE TO UNFOLD</p>
      <h1>Let it <em>out.</em></h1>
      <p className="subheading">A few words. A whole page. Whatever you need.</p>
      <div className="journal-card">
        <div className="journal-top"><span className="eyebrow">A NOTE TO YOURSELF</span><span className="save-state">{saved ? <><Check size={13} /> Saved on this device</> : "Private by default"}</span></div>
        <textarea value={entry} onChange={(e) => save(e.target.value)} placeholder="What's taking up space in your mind today?" aria-label="Your private journal entry" />
        <div className="journal-bottom"><span>Your words stay on this device.</span><span>{entry.length} characters</span></div>
      </div>
      <div className="prompt-card"><Sparkles size={17} /><div><span className="eyebrow">A GENTLE PROMPT</span><p>What is one thing you can give yourself permission to let go of today?</p></div></div>
    </div>
  );
}

function YouView({ theme, setTheme, interests }: { theme: Theme; setTheme: (t: Theme) => void; interests: string[] }) {
  const [showReset, setShowReset] = useState(false);
  const reset = () => {
    try {
      ["still-onboarded", "still-theme", "still-interests", "still-journal-draft"].forEach((key) => localStorage.removeItem(key));
      Object.keys(localStorage).filter((key) => key.startsWith("still-checkin-")).forEach((key) => localStorage.removeItem(key));
    } catch {}
    window.location.reload();
  };
  return (
    <div className="page-content inner-page you-page">
      <p className="eyebrow">YOUR PERSONAL SPACE</p>
      <h1>Made for <em>you.</em></h1>
      <div className="profile-surface"><div className="profile-orb"><Orb small /></div><div><strong>Your sanctuary</strong><small>Just as you left it. Just as you are.</small></div><span className="profile-edit">PERSONAL</span></div>
      <div className="settings-group">
        <p className="eyebrow">APPEARANCE</p>
        <div className="setting-row"><span><Sun size={18} /> Light sanctuary</span><button className={theme === "light" ? "setting-choice active" : "setting-choice"} onClick={() => setTheme("light")}>{theme === "light" && <Check size={14} />} Light</button></div>
        <div className="setting-row"><span><Moon size={18} /> Dark sanctuary</span><button className={theme === "dark" ? "setting-choice active" : "setting-choice"} onClick={() => setTheme("dark")}>{theme === "dark" && <Check size={14} />} Dark</button></div>
      </div>
      <div className="settings-group">
        <p className="eyebrow">YOUR PREFERENCES</p>
        <div className="preference-tags">{(interests.length ? interests : ["Choose what matters to you"]).map((item) => <span key={item}>{item}</span>)}</div>
      </div>
      <div className="settings-group">
        <p className="eyebrow">YOUR DATA</p>
        <button className="setting-row reset-row" onClick={() => setShowReset(true)}><span><Settings2 size={18} /> Reset this sanctuary</span><ChevronRight size={17} /></button>
        <p className="privacy-note">Your journal draft and preferences are stored locally on this device in this initial version. Cloud sync is not enabled.</p>
      </div>
      {showReset && <div className="modal-backdrop" role="presentation"><div className="confirm-modal" role="dialog" aria-modal="true" aria-labelledby="reset-title"><button className="modal-close" onClick={() => setShowReset(false)} aria-label="Close"><X size={18} /></button><p className="eyebrow">A FRESH BEGINNING</p><h2 id="reset-title">Start <em>again?</em></h2><p>This clears your local onboarding preferences and journal draft on this device.</p><div className="modal-actions"><button className="button button-secondary" onClick={() => setShowReset(false)}>Keep my space</button><button className="button button-danger" onClick={reset}>Reset STILL</button></div></div></div>}
    </div>
  );
}

export default function StillApp() {
  const [theme, setThemeState] = useState<Theme>("dark");
  const [onboarded, setOnboarded] = useState<boolean | null>(null);
  const [tab, setTab] = useState<Tab>("Home");
  const [interests, setInterests] = useState<string[]>([]);

  useEffect(() => {
    try {
      const storedTheme = localStorage.getItem("still-theme");
      const complete = localStorage.getItem("still-onboarded") === "true";
      const storedInterests = JSON.parse(localStorage.getItem("still-interests") || "[]");
      if (storedTheme === "light" || storedTheme === "dark") setThemeState(storedTheme);
      if (Array.isArray(storedInterests)) setInterests(storedInterests);
      setOnboarded(complete);
    } catch { setOnboarded(false); }
  }, []);

  const setTheme = (value: Theme) => {
    setThemeState(value);
    try { localStorage.setItem("still-theme", value); } catch {}
  };

  const finishOnboarding = (selected: string[]) => {
    setInterests(selected);
    setOnboarded(true);
    try {
      localStorage.setItem("still-interests", JSON.stringify(selected));
      localStorage.setItem("still-onboarded", "true");
    } catch {}
  };

  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    return hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  }, []);

  if (onboarded === null) {
    return <div className="boot-screen" data-theme={theme}><Orb /><span>STILL</span></div>;
  }

  return (
    <div className="app-shell" data-theme={theme}>
      {!onboarded ? (
        <Onboarding onFinish={finishOnboarding} theme={theme} setTheme={setTheme} />
      ) : (
        <>
          <aside className="sidebar">
            <div className="sidebar-brand"><Wordmark /><span className="sidebar-caption">YOUR PERSONAL SANCTUARY</span></div>
            <nav className="side-nav" aria-label="Main navigation">
              <span className="nav-label">YOUR SPACE</span>
              {navItems.map(({ name, icon: Icon }) => (
                <button key={name} className={tab === name ? "nav-item active" : "nav-item"} onClick={() => setTab(name)}>
                  <Icon size={18} strokeWidth={1.7} /><span>{name}</span>{tab === name && <span className="nav-indicator" />}
                </button>
              ))}
            </nav>
            <div className="sidebar-bottom">
              <div className="sidebar-note"><Orb small /><span><strong>Take your time.</strong><small>There is nowhere else to be.</small></span></div>
              <button className="sidebar-profile" onClick={() => setTab("You")}><span className="avatar">S</span><span><strong>Your sanctuary</strong><small>Personal space</small></span><MoreHorizontal size={18} /></button>
            </div>
          </aside>

          <main className="main-panel">
            <header className="topbar">
              <div className="mobile-brand"><Wordmark /></div>
              <div className="topbar-context"><span className="status-dot" /> YOUR QUIET CORNER OF THE WORLD</div>
              <div className="topbar-actions">
                <button className="icon-button theme-toggle" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label="Toggle theme">{theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}</button>
                <button className="icon-button" onClick={() => setTab("You")} aria-label="Settings"><Settings2 size={18} /></button>
              </div>
            </header>
            <div className="mobile-greeting">{greeting}, welcome back.</div>
            {tab === "Home" && <HomeView onNavigate={setTab} interests={interests} />}
            {tab === "Explore" && <ExploreView onSleep={() => setTab("Sleep")} />}
            {tab === "Sleep" && <SleepView onBack={() => setTab("Explore")} onReflect={() => setTab("Reflect")} />}
            {tab === "Breathe" && <BreatheView />}
            {tab === "Reflect" && <ReflectView />}
            {tab === "You" && <YouView theme={theme} setTheme={setTheme} interests={interests} />}
            <footer className="app-footer"><Wordmark /><span>A LITTLE SPACE FOR YOURSELF</span><span>© STILL</span></footer>
          </main>

          <nav className="mobile-nav" aria-label="Main navigation">
            {navItems.map(({ name, icon: Icon }) => (
              <button key={name} className={tab === name ? "mobile-nav-item active" : "mobile-nav-item"} onClick={() => setTab(name)} aria-current={tab === name ? "page" : undefined}>
                <Icon size={20} strokeWidth={1.7} /><span>{name}</span>
              </button>
            ))}
          </nav>
        </>
      )}
    </div>
  );
}