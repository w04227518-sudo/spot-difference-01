// Twin Tales — a spot-the-difference storybook.
// Campaign of 12 pictures, a daily picture, and an endless trail.
// Click either picture; found differences ring on both sides.
import { LEVELS, buildField, buildDifferences } from "./scenes.js";
import { drawPicture } from "./draw.js";
import { sfx, setMuted, isMuted } from "./audio.js";

const $ = (id) => document.getElementById(id);
const left = $("left"), right = $("right");
const lctx = left.getContext("2d"), rctx = right.getContext("2d");

const state = {
  screen: "menu", // menu | play | win | lose
  mode: "campaign", // campaign | daily | endless
  levelIndex: 0,
  seed: 1,
  field: null,
  diffs: [],
  found: 0,
  score: 0,
  streak: 0,
  bestStreak: 0,
  misses: 0,
  hints: 3,
  timeLeft: 0,
  paused: false,
  hintPulse: null,
  marks: [],
  endlessRound: 0,
  totalScore: Number(localStorage.getItem("twin-tales-score") || 0),
  stars: JSON.parse(localStorage.getItem("twin-tales-stars") || "{}"),
  log: [],
};

function level() { return LEVELS[state.levelIndex % LEVELS.length]; }

function startLevel(index, mode, seed) {
  state.mode = mode;
  state.levelIndex = index;
  state.seed = seed;
  const lv = level();
  state.field = buildField(index % LEVELS.length, seed);
  state.diffs = buildDifferences(lv, state.field, seed);
  state.found = 0;
  state.score = 0;
  state.streak = 0;
  state.bestStreak = 0;
  state.misses = 0;
  state.hints = 3;
  state.timeLeft = lv.time + (mode === "endless" ? Math.max(0, 40 - state.endlessRound * 5) : 0);
  state.paused = false;
  state.hintPulse = null;
  state.marks = [];
  state.log = [`${lv.name} — find ${lv.diffs} differences.`];
  state.screen = "play";
  renderChrome();
}

function dailySeed() {
  const d = new Date();
  return d.getFullYear() * 372 + (d.getMonth() + 1) * 31 + d.getDate();
}

function remaining() { return state.diffs.length - state.found; }

function renderChrome() {
  const lv = level();
  $("levelName").textContent = state.mode === "daily" ? `Daily Picture · ${lv.name}`
    : state.mode === "endless" ? `Endless Trail · Round ${state.endlessRound + 1} · ${lv.name}`
    : `${lv.place} — ${lv.name}`;
  $("remaining").textContent = `${remaining()} to find`;
  $("foundCount").textContent = `${state.found} / ${state.diffs.length} found`;
  $("score").textContent = `Score ${state.score}`;
  $("streak").textContent = state.streak > 1 ? `Streak ×${state.streak}` : "Streak —";
  $("hints").textContent = `Hint (${state.hints})`;
  $("timer").textContent = formatTime(state.timeLeft);
  $("timer").classList.toggle("danger", state.timeLeft <= 20 && state.screen === "play");
  $("progressFill").style.width = `${state.diffs.length ? (state.found / state.diffs.length) * 100 : 0}%`;
  $("log").innerHTML = state.log.slice(-5).map((line) => `<div>${line}</div>`).join("");
  $("menu").style.display = state.screen === "menu" ? "flex" : "none";
  $("overlay").style.display = state.screen === "win" || state.screen === "lose" ? "flex" : "none";
  buildLevelGrid();
}

function formatTime(sec) {
  sec = Math.max(0, Math.ceil(sec));
  return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;
}

function buildLevelGrid() {
  const grid = $("levelGrid");
  if (!grid || grid.childElementCount === LEVELS.length) {
    if (grid) [...grid.children].forEach((btn, i) => {
      btn.querySelector(".stars").textContent = "★".repeat(state.stars[i] || 0) + "☆".repeat(3 - (state.stars[i] || 0));
    });
    return;
  }
  LEVELS.forEach((lv, i) => {
    const btn = document.createElement("button");
    btn.className = "level-card";
    btn.innerHTML = `<span class="num">${i + 1}</span><span class="lname">${lv.name}</span><span class="lmeta">${lv.diffs} differences · ${formatTime(lv.time)}</span><span class="stars"></span>`;
    btn.onclick = () => { sfx.click(); startLevel(i, "campaign", 1000 + i * 37); };
    grid.appendChild(btn);
  });
  buildLevelGrid();
}

function onPictureClick(event, canvas) {
  if (state.screen !== "play" || state.paused) return;
  const rect = canvas.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width;
  const y = (event.clientY - rect.top) / rect.height;
  const hit = state.diffs.find((d) => !d.found && Math.hypot(d.x - x, (d.y - y) * 0.875) < d.r);
  if (hit) {
    hit.found = true;
    state.found++;
    state.streak++;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    const gained = 100 + (state.streak - 1) * 25;
    state.score += gained;
    state.log.push(`✓ ${hit.label} (+${gained})`);
    if (state.streak === 3) { state.score += 50; state.log.push("★ Three in a row — combo bonus +50!"); }
    if (state.streak === 5) { state.score += 100; state.log.push("★★ Five in a row — combo bonus +100!"); }
    sfx.found(state.streak);
    if (remaining() === 0) return finish(true);
  } else {
    state.misses++;
    state.streak = 0;
    state.score = Math.max(0, state.score - 40);
    state.timeLeft = Math.max(0, state.timeLeft - 5);
    state.marks.push({ x, y, at: performance.now() });
    state.log.push("✗ Not there — −5 seconds.");
    sfx.miss();
  }
  renderChrome();
}

function useHint() {
  if (state.screen !== "play" || state.hints <= 0) return;
  const leftDiffs = state.diffs.filter((d) => !d.found);
  if (!leftDiffs.length) return;
  state.hints--;
  state.score = Math.max(0, state.score - 60);
  state.hintPulse = { diff: leftDiffs[Math.floor(Math.random() * leftDiffs.length)], until: performance.now() + 2400 };
  state.log.push("✦ A hint glimmers on both pictures (−60).");
  sfx.hint();
  renderChrome();
}

function finish(won) {
  state.screen = won ? "win" : "lose";
  const lv = level();
  let stars = 0;
  if (won) {
    const timeBonus = Math.round(state.timeLeft) * 5;
    state.score += timeBonus;
    stars = state.misses === 0 && state.hints === 3 ? 3 : state.misses <= 3 ? 2 : 1;
    if (state.mode === "campaign") {
      state.stars[state.levelIndex] = Math.max(state.stars[state.levelIndex] || 0, stars);
      localStorage.setItem("twin-tales-stars", JSON.stringify(state.stars));
    }
    state.totalScore += state.score;
    localStorage.setItem("twin-tales-score", String(state.totalScore));
    sfx.win();
  } else {
    sfx.lose();
  }
  $("overlayTitle").textContent = won ? "Picture complete!" : "Time's up";
  $("overlayStars").textContent = won ? "★".repeat(stars) + "☆".repeat(3 - stars) : "";
  $("overlayText").innerHTML =
    `${lv.name} · found ${state.found} of ${state.diffs.length}<br>` +
    `Score <b>${state.score}</b> · best streak ×${Math.max(state.bestStreak, 1)} · misses ${state.misses}<br>` +
    (won ? `Time left ${formatTime(state.timeLeft)} · lifetime score ${state.totalScore}` : `${remaining()} differences stayed hidden.`);
  $("nextBtn").textContent = state.mode === "endless" ? "Next picture →"
    : state.levelIndex < LEVELS.length - 1 ? "Next chapter →" : "Back to the book";
  renderChrome();
}

function draw(t) {
  if (state.field) {
    const idx = state.levelIndex % LEVELS.length;
    drawPicture(lctx, level(), idx, state.field, state.diffs, 0, t);
    drawPicture(rctx, level(), idx, state.field, state.diffs, 1, t);
    [lctx, rctx].forEach((ctx) => {
      state.diffs.filter((d) => d.found).forEach((d) => ring(ctx, d, "#2ecc71", t));
      if (state.hintPulse && t < state.hintPulse.until) {
        ring(ctx, state.hintPulse.diff, "#f1c40f", t, true);
      }
    });
    state.marks = state.marks.filter((m) => t - m.at < 700);
    state.marks.forEach((m) => {
      [lctx, rctx].forEach((ctx) => {
        ctx.strokeStyle = "rgba(231,76,60,0.9)";
        ctx.lineWidth = 5;
        const x = m.x * 640, y = m.y * 560, r = 16;
        ctx.beginPath();
        ctx.moveTo(x - r, y - r); ctx.lineTo(x + r, y + r);
        ctx.moveTo(x + r, y - r); ctx.lineTo(x - r, y + r);
        ctx.stroke();
      });
    });
    if (state.paused) {
      [lctx, rctx].forEach((ctx) => {
        ctx.fillStyle = "rgba(24,18,48,0.72)";
        ctx.fillRect(0, 0, 640, 560);
        ctx.fillStyle = "#fff";
        ctx.font = "bold 44px Georgia, serif";
        ctx.textAlign = "center";
        ctx.fillText("Paused", 320, 285);
      });
    }
  }
  requestAnimationFrame(draw);
}

function ring(ctx, d, color, t, pulse = false) {
  const x = d.x * 640, y = d.y * 560;
  const r = d.r * 640 * (pulse ? 1 + Math.sin(t / 140) * 0.18 : 1);
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 6;
  ctx.shadowColor = color;
  ctx.shadowBlur = 12;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = "rgba(255,255,255,0.9)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x, y, r + 5, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

// Clock
let lastTick = performance.now();
setInterval(() => {
  const now = performance.now();
  const dt = (now - lastTick) / 1000;
  lastTick = now;
  if (state.screen === "play" && !state.paused) {
    state.timeLeft -= dt;
    if (state.timeLeft <= 0) { state.timeLeft = 0; finish(false); }
    $("timer").textContent = formatTime(state.timeLeft);
    $("timer").classList.toggle("danger", state.timeLeft <= 20);
  }
}, 200);

// Wiring
left.addEventListener("click", (e) => onPictureClick(e, left));
right.addEventListener("click", (e) => onPictureClick(e, right));
$("hints").onclick = useHint;
$("pauseBtn").onclick = () => { state.paused = !state.paused; $("pauseBtn").textContent = state.paused ? "Resume" : "Pause"; };
$("menuBtn").onclick = () => { state.screen = "menu"; renderChrome(); };
$("soundBtn").onclick = () => { setMuted(!isMuted()); $("soundBtn").textContent = isMuted() ? "Sound off" : "Sound on"; };
$("dailyBtn").onclick = () => { sfx.click(); const s = dailySeed(); startLevel(s % LEVELS.length, "daily", s); };
$("endlessBtn").onclick = () => { sfx.click(); state.endlessRound = 0; startLevel(Math.floor(Math.random() * LEVELS.length), "endless", Date.now() % 100000); };
$("nextBtn").onclick = () => {
  sfx.click();
  if (state.mode === "endless") {
    state.endlessRound++;
    startLevel(Math.floor(Math.random() * LEVELS.length), "endless", Date.now() % 100000);
  } else if (state.screen === "win" && state.levelIndex < LEVELS.length - 1) {
    startLevel(state.levelIndex + 1, "campaign", 1000 + (state.levelIndex + 1) * 37);
  } else if (state.screen === "lose") {
    startLevel(state.levelIndex, state.mode, state.seed);
  } else {
    state.screen = "menu"; renderChrome();
  }
};
$("againBtn").onclick = () => { sfx.click(); startLevel(state.levelIndex, state.mode, state.seed); };
document.addEventListener("keydown", (e) => {
  if (e.key === "h" || e.key === "H") useHint();
  if (e.key === "p" || e.key === "P" || e.key === " ") { e.preventDefault(); $("pauseBtn").click(); }
  if (e.key === "Escape") { state.screen = "menu"; renderChrome(); }
});

// Demo states for screenshots: ?shot=play|menu|win|deep
const shot = new URLSearchParams(location.search).get("shot");
if (shot === "menu") {
  startLevel(4, "campaign", 1148);
  state.screen = "menu";
} else if (shot === "win") {
  startLevel(0, "campaign", 1000);
  state.diffs.forEach((d) => { d.found = true; });
  state.found = state.diffs.length;
  state.score = 740; state.bestStreak = 5; state.timeLeft = 83;
  finish(true);
} else if (shot === "deep") {
  startLevel(10, "campaign", 1370);
  state.diffs.slice(0, 5).forEach((d) => { d.found = true; });
  state.found = 5; state.score = 685; state.streak = 3; state.timeLeft = 96; state.hints = 2;
  state.log = ["✓ A star charm changed colour (+100)", "✓ A star charm vanished (+125)", "✦ A hint glimmers on both pictures (−60)"];
} else {
  startLevel(0, "campaign", 1000);
  if (shot === "play") {
    state.diffs.slice(0, 2).forEach((d) => { d.found = true; });
    state.found = 2; state.score = 225; state.streak = 2; state.timeLeft = 121;
    state.log = ["Sunrise Garden — find 5 differences.", "✓ A flower changed colour (+100)", "✓ A flower vanished (+125)"];
  }
}
renderChrome();
requestAnimationFrame(draw);
