// Mirrorfern rules: guessing, streaks, the clock, hints, unlocking.
import { SCENES } from "./scenes.js";
import { sfx } from "./audio.js";

export const state = {
  screen: "title", // title | play | paused | clear | failed
  sceneIndex: 0,
  unlocked: 1,
  found: new Set(),
  score: 0,
  streak: 0,
  bestStreak: 0,
  hintsLeft: 3,
  hintId: null,
  hintUntil: 0,
  timeLeft: 0,
  elapsed: 0,
  wrongFlash: null, // {panel, x, y, until}
  lastFind: null, // {id, label, until}
  message: "",
  lens: false,
  mouse: { x: -999, y: -999, panel: -1 },
  reticle: { panel: 0, x: 300, y: 260, active: false },
  startedAt: 0,
  lastTickSecond: -1,
};

export function scene() { return SCENES[state.sceneIndex]; }
export function remaining() { return scene().diffs.length - state.found.size; }

export function startScene(index) {
  state.sceneIndex = index;
  state.screen = "play";
  state.found = new Set();
  state.streak = 0;
  state.hintsLeft = 3;
  state.hintId = null;
  state.timeLeft = scene().seconds;
  state.elapsed = 0;
  state.wrongFlash = null;
  state.lastFind = null;
  state.message = `Find ${scene().diffs.length} differences. Click either picture.`;
  state.startedAt = performance.now();
  state.lastTickSecond = -1;
  sfx.unlock();
}

export function guess(panel, x, y) {
  if (state.screen !== "play") return;
  const hit = scene().diffs.find(
    (d) => !state.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r + 6,
  );
  if (hit) {
    state.found.add(hit.id);
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    const points = 100 + (state.streak - 1) * 25;
    state.score += points;
    state.lastFind = { id: hit.id, label: hit.label, points, until: performance.now() + 2600 };
    state.message = `Found: ${hit.label}  (+${points})`;
    if (state.hintId === hit.id) state.hintId = null;
    sfx.found(state.streak - 1);
    if (remaining() === 0) clearScene();
  } else {
    state.streak = 0;
    state.timeLeft = Math.max(0, state.timeLeft - 5);
    state.wrongFlash = { panel, x, y, until: performance.now() + 650 };
    state.message = "Not there — five seconds gone. Look again, slowly.";
    sfx.wrong();
    if (state.timeLeft <= 0) failScene();
  }
}

function clearScene() {
  const bonus = Math.round(state.timeLeft) * 4;
  state.score += bonus;
  state.screen = "clear";
  state.message = `Scene clear! Time bonus +${bonus}.`;
  state.unlocked = Math.max(state.unlocked, Math.min(SCENES.length, state.sceneIndex + 2));
  sfx.clear();
}

function failScene() {
  state.screen = "failed";
  state.message = "The clock won this round. The differences remain smug.";
  sfx.fail();
}

export function useHint() {
  if (state.screen !== "play" || state.hintsLeft <= 0) return;
  const missing = scene().diffs.filter((d) => !state.found.has(d.id));
  if (!missing.length) return;
  const pick = missing[Math.floor(Math.random() * missing.length)];
  state.hintsLeft -= 1;
  state.hintId = pick.id;
  state.hintUntil = performance.now() + 3200;
  state.score = Math.max(0, state.score - 40);
  state.message = "A ring is circling one hiding difference…";
  sfx.hint();
}

export function togglePause() {
  if (state.screen === "play") state.screen = "paused";
  else if (state.screen === "paused") state.screen = "play";
}

export function update(dt) {
  if (state.screen !== "play") return;
  state.elapsed += dt;
  state.timeLeft -= dt;
  const whole = Math.ceil(state.timeLeft);
  if (whole <= 10 && whole > 0 && whole !== state.lastTickSecond) {
    state.lastTickSecond = whole;
    sfx.tick();
  }
  if (state.hintId && performance.now() > state.hintUntil) state.hintId = null;
  if (state.timeLeft <= 0) {
    state.timeLeft = 0;
    failScene();
  }
}

// Screenshot staging: ?shot=cover|observatory|reef|complete puts the
// game mid-hunt with markers showing, several differences still
// unfound and the counter reading how many remain.
export function stageShot(name) {
  const stage = (index, foundCount, timeLeft, score) => {
    startScene(index);
    scene().diffs.slice(0, foundCount).forEach((d) => state.found.add(d.id));
    state.timeLeft = timeLeft;
    state.score = score;
    state.streak = 3;
    state.bestStreak = 4;
    state.hintsLeft = 2;
    state.message = `${remaining()} differences still hiding. Click either picture.`;
  };
  if (name === "cover") stage(0, 3, 104, 725);
  else if (name === "observatory") stage(1, 4, 121, 1180);
  else if (name === "reef") stage(2, 5, 138, 1640);
  else if (name === "complete") {
    stage(0, 8, 41, 1425);
    state.screen = "clear";
    state.message = "Scene clear! Time bonus +164.";
    state.unlocked = 2;
  } else if (name === "title") {
    state.screen = "title";
    state.unlocked = 2;
    state.score = 725;
  }
}
