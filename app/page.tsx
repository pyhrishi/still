"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  AudioLines,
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
type Tab = "Home" | "Explore" | "Breathe" | "Reflect" | "You";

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
    ? { title: "Rest without rushing", detail: "A gentle wind-down", duration: "6 min", tab: "Explore" as Tab, action: "Find a softer moment" }
    : checkIn === "A little tense" || checkIn === "A lot on my mind"
      ? { title: "Come back to your breath", detail: "A guided breathing pause", duration: "4 min", tab: "Breathe" as Tab, action: "Begin breathing" }
      : hour >= 20 || interests.includes("Sleep better")
        ? { title: "Ease into the evening", detail: "A quiet transition toward rest", duration: "8 min", tab: "Explore" as Tab, action: "Explore sleep" }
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
          <p className="subheading">You don't need to arrive as anyone but yourself.</p>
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
          <button className="pathway-item" onClick={() => onNavigate("Explore")}><span className="pathway-icon sleep-icon"><MoonStar size={20} /></span><span><strong>Rest</strong><small>Sleep and sound</small></span><ChevronRight size={16} /></button>
          <button className="pathway-item" onClick={() => onNavigate("Reflect")}><span className="pathway-icon reflect-icon"><Leaf size={20} /></span><span><strong>Reflect</strong><small>Make room within</small></span><ChevronRight size={16} /></button>
        </div>
      </section>
      <p className="home-footnote">There is no behind. There is only here.</p>
    </div>
  );
}

function ExploreView() {
  const [query, setQuery] = useState("");
  const options = [
    { title: "Meditation", detail: "A little quiet, guided or not", icon: Moon, color: "lavender" },
    { title: "Sleep", detail: "Stories and sounds for the night", icon: CloudMoon, color: "blue" },
    { title: "Soundscapes", detail: "Build your own atmosphere", icon: AudioLines, color: "sand" },
    { title: "Focus", detail: "Find a gentle flow", icon: Sparkles, color: "sage" },
    { title: "Walking", detail: "Bring awareness along", icon: Leaf, color: "green" },
  ];
  const filtered = options.filter((item) => item.title.toLowerCase().includes(query.toLowerCase()));
  return (
    <div className="page-content inner-page">
      <p className="eyebrow">A WORLD OF STILLNESS</p>
      <h1>Explore <em>at your pace.</em></h1>
      <p className="subheading">Follow a feeling. Find what meets you there.</p>
      <label className="search-box"><Search size={18} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="What are you looking for?" /><span>⌘ K</span></label>
      <div className="explore-feature">
        <div><span className="eyebrow">NOT SURE WHERE TO BEGIN?</span><h2>Start with<br /><em>how you feel.</em></h2><p>A small prompt can help you find a place to start.</p></div>
        <span className="feature-orb"><Orb /></span>
      </div>
      <div className="section-heading"><div><p className="eyebrow">THE STILL COLLECTION</p><h2>Find your space.</h2></div></div>
      <div className="explore-list">
        {filtered.map((item) => {
          const Icon = item.icon;
          return <button className="explore-row" key={item.title}>
            <span className={"explore-icon " + item.color}><Icon size={21} /></span>
            <span><strong>{item.title}</strong><small>{item.detail}</small></span>
            <ChevronRight size={17} />
          </button>;
        })}
        {filtered.length === 0 && <p className="empty-note">Nothing here just yet. Try another search.</p>}
      </div>
    </div>
  );
}

function BreatheView() {
  const [active, setActive] = useState(false);
  const [pattern, setPattern] = useState("Box breathing");
  const [phase, setPhase] = useState("Ready when you are");
  useEffect(() => {
    if (!active) { setPhase("Ready when you are"); return; }
    const phases = ["Breathe in", "Hold gently", "Breathe out", "Rest"];
    let index = 0;
    setPhase(phases[index]);
    const timer = window.setInterval(() => {
      index = (index + 1) % phases.length;
      setPhase(phases[index]);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [active, pattern]);
  return (
    <div className="page-content breathe-page">
      <p className="eyebrow">RETURN TO YOURSELF</p>
      <h1>Just <em>breathe.</em></h1>
      <p className="subheading">Nothing to fix. Nowhere else to be.</p>
      <div className={active ? "breath-stage breathing" : "breath-stage"}>
        <div className="breath-rings"><span /><span /><span /></div>
        <Orb />
        <div className="breath-phase"><strong>{phase}</strong><small>{active ? "Follow a rhythm that feels comfortable" : "A small pause is enough"}</small></div>
      </div>
      <div className="breath-controls">
        <p className="eyebrow">CHOOSE YOUR RHYTHM</p>
        <div className="pattern-options">
          {["Box breathing", "Equal breathing", "Free breathing"].map((item) => (
            <button key={item} className={pattern === item ? "pattern-chip active" : "pattern-chip"} onClick={() => { setPattern(item); setActive(false); }}>{item}</button>
          ))}
        </div>
        <button className="button button-primary breath-start" onClick={() => setActive(!active)}>
          {active ? <><span className="pause-symbol">Ⅱ</span> Pause gently</> : <><Play size={16} fill="currentColor" /> Begin breathing</>}
        </button>
        <p className="breath-safety">Let your breath stay comfortable. Stop whenever you need to.</p>
      </div>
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
            {tab === "Explore" && <ExploreView />}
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