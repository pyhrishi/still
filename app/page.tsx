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
    <main className="onboarding">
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

function HomeView({ onNavigate }: { onNavigate: (tab: Tab) => void }) {
  return (
    <div className="page-content home-content">
      <div className="greeting-row">
        <div>
          <p className="eyebrow">{new Intl.DateTimeFormat("en", { weekday: "long", month: "long", day: "numeric" }).format(new Date()).toUpperCase()}</p>
          <h1>Find your <em>stillness.</em></h1>
          <p className="subheading">A little space can change the shape of a day.</p>
        </div>
        <button className="icon-button companion-button" aria-label="Open your companion" onClick={() => onNavigate("Explore")}>
          <Sparkles size={19} />
        </button>
      </div>

      <section className="hero-experience">
        <div className="hero-backdrop">
          <div className="hero-sun" />
          <div className="hero-horizon" />
          <div className="hero-mountain mountain-back" />
          <div className="hero-mountain mountain-front" />
          <div className="hero-water" />
          <div className="hero-grain" />
        </div>
        <div className="hero-topline">
          <span className="hero-kicker"><span className="live-dot" /> A MOMENT FOR YOU</span>
          <span className="hero-index">01 / 04</span>
        </div>
        <div className="hero-copy">
          <p className="hero-overline">A GENTLE RESET</p>
          <h2>Let the day<br /><em>settle.</em></h2>
          <p>Ease out of the noise with a few quiet minutes to yourself.</p>
          <button className="hero-play" onClick={() => onNavigate("Breathe")}>
            <span className="play-disc"><Play size={15} fill="currentColor" /></span>
            <span><strong>Begin your moment</strong><small>5 min · Guided breathing</small></span>
            <ArrowDownRight size={19} className="hero-arrow" />
          </button>
        </div>
        <div className="hero-orb"><Orb /></div>
      </section>

      <section className="quick-section">
        <div className="section-heading">
          <div><p className="eyebrow">START WHERE YOU ARE</p><h2>A moment for...</h2></div>
          <button className="quiet-link" onClick={() => onNavigate("Explore")}>Explore all <ArrowRight size={14} /></button>
        </div>
        <div className="quick-grid">
          <button className="quick-item" onClick={() => onNavigate("Breathe")}>
            <span className="quick-icon breathe-icon"><Wind size={21} /></span>
            <span><strong>Breathing</strong><small>Find your rhythm</small></span>
            <ChevronRight size={16} />
          </button>
          <button className="quick-item" onClick={() => onNavigate("Explore")}>
            <span className="quick-icon sleep-icon"><MoonStar size={21} /></span>
            <span><strong>Sleep</strong><small>Ease into rest</small></span>
            <ChevronRight size={16} />
          </button>
          <button className="quick-item" onClick={() => onNavigate("Reflect")}>
            <span className="quick-icon reflect-icon"><Leaf size={21} /></span>
            <span><strong>Reflect</strong><small>Clear a little space</small></span>
            <ChevronRight size={16} />
          </button>
          <button className="quick-item" onClick={() => onNavigate("Explore")}>
            <span className="quick-icon sound-icon"><AudioLines size={21} /></span>
            <span><strong>Sound</strong><small>Set the atmosphere</small></span>
            <ChevronRight size={16} />
          </button>
        </div>
      </section>

      <section className="continue-section">
        <div className="section-heading">
          <div><p className="eyebrow">A LITTLE MORE STILL</p><h2>Explore the feeling.</h2></div>
          <button className="quiet-link" onClick={() => onNavigate("Explore")}>Discover <ArrowRight size={14} /></button>
        </div>
        <div className="editorial-grid">
          <button className="editorial-card editorial-card-one" onClick={() => onNavigate("Explore")}>
            <span className="editorial-art art-morning"><span className="art-glow" /></span>
            <span className="editorial-meta">01 · MEDITATION</span>
            <strong>The art of beginning again</strong>
            <small>8 min · A gentle morning practice</small>
          </button>
          <button className="editorial-card editorial-card-two" onClick={() => onNavigate("Explore")}>
            <span className="editorial-art art-evening"><span className="art-moon" /></span>
            <span className="editorial-meta">02 · SOUND</span>
            <strong>Somewhere, it is raining</strong>
            <small>30 min · An ambient soundscape</small>
          </button>
        </div>
      </section>

      <section className="ritual-strip">
        <div className="ritual-symbol"><Sun size={21} /></div>
        <div><p className="eyebrow">YOUR DAILY RITUAL</p><strong>A softer start</strong><small>3 small moments · About 10 minutes</small></div>
        <button className="round-arrow" onClick={() => onNavigate("You")} aria-label="View rituals"><ArrowRight size={18} /></button>
      </section>
      <div className="home-footnote">There is no behind. There is only here.</div>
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
  const [mobileMenu, setMobileMenu] = useState(false);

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
            {tab === "Home" && <HomeView onNavigate={setTab} />}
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