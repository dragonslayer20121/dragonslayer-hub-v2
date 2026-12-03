import { useEffect, useRef, useState } from "react";

type CpsEntry = { name: string; clicks: number; duration: number; cps: number; date: number };
const API = "https://astravoid-api.onrender.com";
const STORAGE = "astravoidCpsLocalLeaderboardV1";

function readLocal(): CpsEntry[] {
  try { return JSON.parse(localStorage.getItem(STORAGE) || "[]") as CpsEntry[]; }
  catch { return []; }
}

export default function CPSLeaderboardPage() {
  const [name, setName] = useState("");
  const [duration, setDuration] = useState(10);
  const [timeLeft, setTimeLeft] = useState(10);
  const [clicks, setClicks] = useState(0);
  const [active, setActive] = useState(false);
  const [best, setBest] = useState(() => Number(localStorage.getItem("astravoidCpsBest") || 0));
  const [finished, setFinished] = useState(false);
  const [board, setBoard] = useState<CpsEntry[]>(readLocal);
  const [globalBoard, setGlobalBoard] = useState(false);
  const [message, setMessage] = useState("Enter a player name and start your test.");
  const endAt = useRef(0);
  const clicksRef = useRef(0);

  async function refreshBoard() {
    try {
      const response = await fetch(API + "/api/cps-leaderboard");
      if (!response.ok) throw new Error("Leaderboard unavailable");
      const rows = await response.json();
      setBoard(rows.map((row: any) => ({
        name: row.name, clicks: row.clicks, duration: row.duration,
        cps: Number(row.cps), date: new Date(row.date).getTime()
      })));
      setGlobalBoard(true);
    } catch { setGlobalBoard(false); }
  }

  useEffect(() => { void refreshBoard(); }, []);

  useEffect(() => {
    if (!active) return;
    const id = window.setInterval(() => {
      const remaining = Math.max(0, (endAt.current - Date.now()) / 1000);
      setTimeLeft(remaining);
      if (remaining <= 0) {
        window.clearInterval(id);
        setActive(false);
        setFinished(true);
        const finalClicks = clicksRef.current;
        const finalCps = finalClicks / duration;
        setBest(old => {
          const next = Math.max(old, finalCps);
          localStorage.setItem("astravoidCpsBest", String(next));
          return next;
        });
        const entry: CpsEntry = {
          name: name.trim().slice(0, 18), clicks: finalClicks,
          duration, cps: Number(finalCps.toFixed(2)), date: Date.now()
        };
        const local = [...readLocal(), entry].sort((a, b) => b.cps - a.cps || a.date - b.date).slice(0, 10);
        localStorage.setItem(STORAGE, JSON.stringify(local));
        (async () => {
          try {
            const response = await fetch(API + "/api/cps-leaderboard", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ playerName: entry.name, clicks: entry.clicks, durationSeconds: entry.duration })
            });
            if (!response.ok) throw new Error("Could not save score");
            await refreshBoard();
            setMessage("Round complete — your score was added to the global leaderboard!");
          } catch {
            setBoard(local);
            setGlobalBoard(false);
            setMessage("Round complete — score saved on this device. Global sync is unavailable.");
          }
        })();
      }
    }, 40);
    return () => window.clearInterval(id);
  }, [active, duration, name]);

  function start() {
    if (!name.trim()) { setMessage("Enter a player name first."); return; }
    clicksRef.current = 0;
    setClicks(0);
    setTimeLeft(duration);
    setFinished(false);
    setMessage("Go! Click the arena as fast as you can.");
    endAt.current = Date.now() + duration * 1000;
    setActive(true);
  }

  function clickArena() {
    if (!active) return;
    clicksRef.current += 1;
    setClicks(clicksRef.current);
  }

  const elapsed = active ? Math.max(.001, duration - timeLeft) : finished ? duration : 0;
  const cps = elapsed > 0 ? clicks / elapsed : 0;

  return <main className="page-container narrow-page">
    <div className="page-intro">
      <span className="eyebrow">◆ REFLEX & SPEED CHALLENGE</span>
      <h1>CPS TEST</h1>
      <p>Test your clicks per second, set a personal best, and compete for a place on the global leaderboard.</p>
    </div>
    <section className="cps-panel">
      <div className="cps-toolbar">
        <label className="cps-player-label">PLAYER NAME
          <input value={name} onChange={e => setName(e.target.value)} maxLength={18} placeholder="Enter a nickname" disabled={active}/>
        </label>
        <div>
          <span className="muted-label">TEST DURATION</span>
          <div className="cps-durations">{[5, 10, 30, 60].map(n =>
            <button key={n} disabled={active} className={duration === n ? "selected" : ""} onClick={() => { setDuration(n); setTimeLeft(n); setFinished(false); }}>{n}s</button>
          )}</div>
        </div>
        <div className="cps-best"><small>PERSONAL BEST</small><b>{best.toFixed(2)} <span>CPS</span></b></div>
      </div>
      <div className="cps-readouts">
        <div><small>CLICKS</small><b>{clicks}</b></div>
        <div><small>TIME LEFT</small><b>{timeLeft.toFixed(1)}s</b></div>
        <div><small>YOUR CPS</small><b>{cps.toFixed(2)}</b></div>
      </div>
      <button className={active ? "cps-click-zone active" : "cps-click-zone"} onClick={clickArena} disabled={!active}>
        <span className="cps-zone-symbol">{active ? "✦" : "◎"}</span>
        <strong>{active ? "CLICK!" : "READY?"}</strong>
        <small>{active ? "TAP / CLICK AS FAST AS YOU CAN" : finished ? "TIME'S UP — START ANOTHER ROUND" : "PRESS START TO BEGIN"}</small>
      </button>
      <div className="cps-actions">
        <button className="primary-button" onClick={start}>{active ? "RESTART TEST ↻" : finished ? "TRY AGAIN ↻" : "START TEST ↗"}</button>
        <span className="cps-status">{active ? "TEST IN PROGRESS" : finished ? "ROUND COMPLETE" : "WAITING FOR PLAYER"}</span>
      </div>
      {finished && <p className="cps-result">You made <b>{clicks} clicks</b> at an average of <b>{cps.toFixed(2)} CPS</b>. {cps >= best ? "New personal best!" : "Keep practising to beat your record."}</p>}
      <p className="hunt-note">{message}</p>
    </section>
    <section className="content-block">
      <div className="section-heading">
        <div><span className="eyebrow">{globalBoard ? "GLOBAL RANKINGS" : "LOCAL RECORDS"}</span><h2>TOP 10 CLICKERS</h2></div>
        <button className="secondary-button" onClick={refreshBoard}>REFRESH ↻</button>
      </div>
      {board.length ? board.map((entry, i) =>
        <div className="leader-row cps-leader-row" key={entry.date + "-" + i}>
          <b>#{i + 1}</b><span>{entry.name}<small>{entry.clicks} clicks · {entry.duration}s test</small></span><strong>{entry.cps.toFixed(2)} CPS</strong>
        </div>
      ) : <p className="muted-copy">No scores yet. Be the first to claim the top spot.</p>}
      <p className="hunt-note">{globalBoard ? "Scores are shared globally through the ASTRAVOID server." : "Showing scores saved on this device while the global leaderboard is unavailable."}</p>
    </section>
    <Footer/>
  </main>;
}

function Footer() {
  return <footer className="site-footer"><span>CREATOR: AAYUSH</span><span>COLLABORATORS: CHATGPT · JINWOO</span><span>ASTRAVOID</span></footer>;
}
