import { useEffect, useRef, useState } from "react";

const THEMES = [
  { id: "shadow", label: "SHADOW MONARCH", accent: "Violet" },
  { id: "kurama", label: "KURAMA", accent: "Flame" },
  { id: "antimagic", label: "ANTI-MAGIC", accent: "Crimson" },
  { id: "bleach", label: "SOUL REAPER", accent: "Azure" }
];

const LINKS = [
  { label: "ROBLOX", handle: "keshavthehindugod", url: "https://www.roblox.com/users/profile?username=keshavthehindugod" },
  { label: "DISCORD", handle: "deaddragon987", url: "https://discord.com/" },
  { label: "INSTAGRAM", handle: "@dragonslayerthe1st", url: "https://www.instagram.com/dragonslayerthe1st/" },
  { label: "YOUTUBE", handle: "@dragonslayer64", url: "https://www.youtube.com/@dragonslayer64" }
];

function readNumber(key, fallback = 0) {
  try {
    const value = Number(localStorage.getItem(key));
    return Number.isFinite(value) ? value : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("dsh-theme") || "shadow";
    } catch {
      return "shadow";
    }
  });
  const [xp, setXp] = useState(() => readNumber("dsh-xp"));
  const [best, setBest] = useState(() => readNumber("dsh-best"));
  const [huntState, setHuntState] = useState("ready");
  const [target, setTarget] = useState(false);
  const [roundScore, setRoundScore] = useState(0);
  const [huntMessage, setHuntMessage] = useState("Start a hunt to test your reflexes.");
  const [apiStatus, setApiStatus] = useState("checking");
  const huntTimer = useRef(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("dsh-theme", theme);
    } catch {
      // Storage may be disabled; the site still works without it.
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem("dsh-xp", String(xp));
      localStorage.setItem("dsh-best", String(best));
    } catch {
      // Progress remains available for this session.
    }
  }, [xp, best]);

  useEffect(() => {
    let active = true;
    const apiBase = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";
    async function checkApi() {
      try {
        const response = await fetch(apiBase + "/api/health", { signal: AbortSignal.timeout(4000) });
        if (!response.ok) throw new Error("API unavailable");
        if (active) setApiStatus("online");
      } catch {
        if (active) setApiStatus("offline");
      }
    }
    checkApi();
    const interval = window.setInterval(checkApi, 30000);
    return () => { active = false; window.clearInterval(interval); };
  }, []);

  useEffect(() => () => {
    if (huntTimer.current) window.clearTimeout(huntTimer.current);
  }, []);

  function startHunt() {
    if (huntTimer.current) window.clearTimeout(huntTimer.current);
    setHuntState("hunting");
    setTarget(false);
    setRoundScore(0);
    setHuntMessage("The shadows are moving. Find the target!");
    huntTimer.current = window.setTimeout(() => {
      setTarget(true);
      setHuntMessage("NOW! Tap the target before it disappears.");
      huntTimer.current = window.setTimeout(() => {
        setTarget(false);
        setHuntState("missed");
        setHuntMessage("The target escaped. Try again!");
      }, 3000);
    }, 900 + Math.random() * 1500);
  }

  function hitTarget() {
    if (!target || huntState !== "hunting") return;
    if (huntTimer.current) window.clearTimeout(huntTimer.current);
    const earned = 25;
    const nextXp = xp + earned;
    setXp(nextXp);
    setRoundScore(earned);
    setBest((current) => Math.max(current, earned));
    setTarget(false);
    setHuntState("done");
    setHuntMessage("Target captured. +25 XP added to your local profile.");
  }

  function getRank(value) {
    if (value >= 1000) return "MONARCH";
    if (value >= 500) return "SHADOW ELITE";
    if (value >= 200) return "HUNTER";
    if (value >= 50) return "AWAKENED";
    return "ROOKIE";
  }

  const activeTheme = THEMES.find((item) => item.id === theme) || THEMES[0];

  return (
    <main className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="topbar">
        <a className="brand" href="#home" aria-label="Dragonslayer Hub home">
          <span className="brand-mark">D</span>
          <span>DRAGONSLAYER<span className="brand-muted"> // HUB 2.0</span></span>
        </a>
        <nav className="nav-links" aria-label="Main navigation">
          <a href="#realms">REALMS</a>
          <a href="#hunt">SHADOW HUNT</a>
          <a href="#links">LINKS</a>
        </nav>
        <span className={"status api-status " + apiStatus}><i /> {apiStatus === "online" ? "API CONNECTED" : apiStatus === "checking" ? "CHECKING API" : "LOCAL MODE"}</span>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow"><span /> PERSONAL REALM // VERSION 2.0</p>
          <h1>ENTER THE<br /><span>UNKNOWN.</span></h1>
          <p className="hero-description">
            One hub. Multiple worlds. Your links, your games, your progress.
            Choose a realm and make it yours.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#realms">EXPLORE REALMS <span>↗</span></a>
            <a className="button button-quiet" href="#hunt">PLAY SHADOW HUNT</a>
          </div>
        </div>
        <div className="hero-panel">
          <div className="panel-top"><span>PLAYER PROFILE</span><span className="live-dot">● LIVE</span></div>
          <div className="sigil">D</div>
          <p className="profile-name">DRAGONSLAYER</p>
          <p className="profile-rank">{getRank(xp)}</p>
          <div className="profile-stats">
            <div><strong>{xp}</strong><span>TOTAL XP</span></div>
            <div><strong>{best}</strong><span>BEST ROUND</span></div>
          </div>
          <div className="xp-track"><span style={{ width: `${Math.min(100, (xp % 200) / 2)}%` }} /></div>
          <p className="xp-caption">NEXT RANK // {Math.max(0, 200 - (xp % 200))} XP TO GO</p>
        </div>
        <div className="hero-index">01 <span>/</span> 04</div>
      </section>

      <section className="section" id="realms">
        <div className="section-heading">
          <div><p className="eyebrow">01 // SELECT YOUR WORLD</p><h2>CHOOSE A REALM<span>.</span></h2></div>
          <p className="section-note">Switch the entire interface to match your energy.</p>
        </div>
        <div className="realm-grid">
          {THEMES.map((item, index) => (
            <button
              className={`realm-card realm-${item.id} ${theme === item.id ? "selected" : ""}`}
              key={item.id}
              onClick={() => setTheme(item.id)}
              aria-pressed={theme === item.id}
            >
              <span className="realm-number">0{index + 1}</span>
              <span className="realm-symbol">{["影", "狐", "黒", "斬"][index]}</span>
              <span className="realm-name">{item.label}</span>
              <span className="realm-accent">{item.accent} ENERGY</span>
              <span className="realm-select">{theme === item.id ? "ACTIVE REALM ✓" : "ENTER REALM ↗"}</span>
            </button>
          ))}
        </div>
        <p className="active-realm">CURRENT REALM: <strong>{activeTheme.label}</strong></p>
      </section>

      <section className="section hunt-section" id="hunt">
        <div className="section-heading">
          <div><p className="eyebrow">02 // TEST YOUR REFLEXES</p><h2>SHADOW HUNT<span>.</span></h2></div>
          <p className="section-note">A quick reaction challenge. Earn XP and build your rank.</p>
        </div>
        <div className="hunt-panel">
          <div className="hunt-info">
            <span className="mini-label">TRAINING SIMULATION // 001</span>
            <h3>THE HUNT<br />BEGINS.</h3>
            <p>{huntMessage}</p>
            <div className="hunt-result"><span>ROUND XP</span><strong>+{roundScore}</strong></div>
            <button className="button button-primary" onClick={startHunt} disabled={huntState === "hunting"}>
              {huntState === "hunting" ? "HUNT IN PROGRESS..." : huntState === "done" || huntState === "missed" ? "HUNT AGAIN ↻" : "START HUNT ↗"}
            </button>
          </div>
          <button
            className={`hunt-arena ${target ? "target-ready" : ""}`}
            onClick={hitTarget}
            disabled={!target}
            aria-label="Shadow Hunt target area"
          >
            {target ? <span className="target-core">✦</span> : <span className="arena-hint">{huntState === "hunting" ? "WAIT FOR IT..." : "TARGET AREA"}</span>}
          </button>
        </div>
        <p className="local-note">Your XP is currently saved on this device. Global accounts and leaderboard are part of the backend phase.</p>
      </section>

      <section className="section links-section" id="links">
        <div className="section-heading">
          <div><p className="eyebrow">03 // FIND ME ELSEWHERE</p><h2>MY CONNECTIONS<span>.</span></h2></div>
          <p className="section-note">The portals to the rest of my online world.</p>
        </div>
        <div className="link-list">
          {LINKS.map((link, index) => (
            <a className="link-row" href={link.url} target="_blank" rel="noreferrer" key={link.label}>
              <span className="link-index">0{index + 1}</span>
              <span className="link-label">{link.label}</span>
              <span className="link-handle">{link.handle}</span>
              <span className="link-arrow">↗</span>
            </a>
          ))}
        </div>
      </section>

      <footer className="footer">
        <a className="brand" href="#home"><span className="brand-mark">D</span><span>DRAGONSLAYER<span className="brand-muted"> // HUB 2.0</span></span></a>
        <span>BUILT FOR THE NEXT EVOLUTION.</span>
        <a href="#home">BACK TO TOP ↑</a>
      </footer>
    </main>
  );
}
