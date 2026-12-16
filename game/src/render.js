// Frame, HUD, markers, hint ring, magnifier lens and overlays.
// The two pictures are painted by the scene painters; everything
// around them — counter, clock, found-rings — lives here.
import { PANEL, SCENES, diffById } from "./scenes.js";
import { remaining, scene, state } from "./game.js";
import { clipPanel, makeChanged } from "./paint-common.js";
import { paintConservatory } from "./paint-conservatory.js";
import { paintObservatory } from "./paint-observatory.js";
import { paintReef } from "./paint-reef.js";

const PAINTERS = {
  conservatory: paintConservatory,
  observatory: paintObservatory,
  reef: paintReef,
};

export const BUTTONS = {
  hint: { x: 952, y: 646, w: 132, h: 44, label: "Hint (H)" },
  lens: { x: 1096, y: 646, w: 132, h: 44, label: "Lens (M)" },
  pause: { x: 952, y: 700, w: 132, h: 40, label: "Pause (P)" },
  restart: { x: 1096, y: 700, w: 132, h: 40, label: "Restart (R)" },
  menu: { x: 24, y: 700, w: 132, h: 40, label: "Scenes" },
  next: { x: 524, y: 560, w: 232, h: 56, label: "Next scene →" },
  again: { x: 524, y: 560, w: 232, h: 56, label: "Try again" },
};

export function sceneCardRect(i) {
  return { x: 84 + i * 392, y: 330, w: 356, h: 300 };
}

function fmtTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

function pill(ctx, x, y, w, h, fill) {
  ctx.fillStyle = fill;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, h / 2); ctx.fill();
}

function text(ctx, value, x, y, size, colour, align = "left", weight = "normal") {
  ctx.fillStyle = colour;
  ctx.font = `${weight} ${size}px Georgia, serif`;
  ctx.textAlign = align;
  ctx.textBaseline = "middle";
  ctx.fillText(value, x, y);
}

export function draw(ctx, now) {
  drawBackdrop(ctx);
  if (state.screen === "title") {
    drawTitle(ctx, now);
    return;
  }
  drawHud(ctx, now);
  drawPanel(ctx, 0, now);
  drawPanel(ctx, 1, now);
  drawFooter(ctx);
  if (state.lens && state.screen === "play") drawLens(ctx);
  if (state.screen === "paused") drawOverlay(ctx, "Paused", "The ferns wait. Press P to keep hunting.", null);
  if (state.screen === "clear") drawClear(ctx);
  if (state.screen === "failed") {
    drawOverlay(ctx, "Out of time", `${remaining()} differences stayed hidden.`, BUTTONS.again);
  }
}

function drawBackdrop(ctx) {
  const g = ctx.createLinearGradient(0, 0, 0, 800);
  g.addColorStop(0, "#1d4436");
  g.addColorStop(0.6, "#17362b");
  g.addColorStop(1, "#10231d");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1280, 800);
  ctx.strokeStyle = "rgba(255,235,190,.14)";
  ctx.lineWidth = 2;
  ctx.strokeRect(10, 10, 1260, 780);
}

function drawHud(ctx, now) {
  const sc = scene();
  text(ctx, "Mirrorfern", 28, 40, 34, "#f7e9c8", "left", "bold");
  text(ctx, `${sc.name} — ${sc.subtitle}`, 28, 76, 19, "#bcd8c2");
  // the counter the whole game turns on
  pill(ctx, 470, 18, 340, 62, remaining() ? "#f2c14e" : "#7fd08a");
  text(ctx, `${remaining()} to find`, 640, 42, 30, "#2c2110", "center", "bold");
  text(ctx, `${state.found.size} of ${sc.diffs.length} found`, 640, 68, 15, "#5a4517", "center");
  // clock, reddening as it drains
  const urgent = state.timeLeft <= 20 && state.screen === "play";
  const pulse = urgent ? 1 + Math.sin(now / 130) * 0.06 : 1;
  pill(ctx, 842, 18, 150, 62, urgent ? "#d64550" : "#24473a");
  ctx.save(); ctx.translate(917, 49); ctx.scale(pulse, pulse);
  text(ctx, fmtTime(state.timeLeft), 0, 0, 32, urgent ? "#ffffff" : "#f7e9c8", "center", "bold");
  ctx.restore();
  pill(ctx, 1006, 18, 246, 62, "#24473a");
  text(ctx, `Score ${state.score}`, 1129, 40, 24, "#f7e9c8", "center", "bold");
  text(ctx, state.streak > 1 ? `streak ×${state.streak} — keep going!` : `best streak ×${Math.max(state.bestStreak, state.streak)}`,
    1129, 66, 15, "#bcd8c2", "center");
  // time bar
  pill(ctx, 24, 94, 1232, 10, "rgba(255,255,255,.14)");
  const frac = Math.max(0, state.timeLeft / sc.seconds);
  if (frac > 0) pill(ctx, 24, 94, 1232 * frac, 10, urgent ? "#ff7a7a" : sc.accent);
}

function drawPanel(ctx, panel, now) {
  const x = panel === 0 ? PANEL.leftX : PANEL.rightX;
  const y = PANEL.top;
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.45)";
  ctx.shadowBlur = 18; ctx.shadowOffsetY = 6;
  ctx.fillStyle = "#0d2019";
  ctx.beginPath(); ctx.roundRect(x - 4, y - 4, PANEL.w + 8, PANEL.h + 8, 17); ctx.fill();
  ctx.restore();
  clipPanel(ctx, x, y, PANEL.w, PANEL.h);
  PAINTERS[scene().id](ctx, makeChanged(panel));
  drawMarkers(ctx, now);
  if (state.hintId) drawHintRing(ctx, now);
  if (state.wrongFlash && state.wrongFlash.panel === panel && now < state.wrongFlash.until) {
    drawWrongCross(ctx, state.wrongFlash.x, state.wrongFlash.y, now);
  }
  if (state.reticle.active && state.reticle.panel === panel && state.screen === "play") {
    drawReticle(ctx, state.reticle.x, state.reticle.y, now);
  }
  ctx.restore();
  pill(ctx, x + 12, y + 12, 118, 30, "rgba(13,32,25,.72)");
  text(ctx, panel === 0 ? "ORIGINAL" : "THE TWIN", x + 71, y + 27, 14.5,
    "#f7e9c8", "center", "bold");
}

function drawMarkers(ctx, now) {
  for (const d of scene().diffs) {
    if (!state.found.has(d.id)) continue;
    const fresh = state.lastFind && state.lastFind.id === d.id && now < state.lastFind.until;
    const r = d.r + (fresh ? Math.sin(now / 90) * 3 : 0);
    ctx.strokeStyle = "#ffd45e"; ctx.lineWidth = 4.5;
    ctx.beginPath(); ctx.arc(d.x, d.y, r, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,.9)"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(d.x, d.y, r + 4, 0, Math.PI * 2); ctx.stroke();
    // a small check badge at the ring's shoulder
    ctx.fillStyle = "#57ab7a";
    ctx.beginPath(); ctx.arc(d.x + r * 0.72, d.y - r * 0.72, 11, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2.6; ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(d.x + r * 0.72 - 5, d.y - r * 0.72);
    ctx.lineTo(d.x + r * 0.72 - 1.5, d.y - r * 0.72 + 4);
    ctx.lineTo(d.x + r * 0.72 + 5.5, d.y - r * 0.72 - 4.5);
    ctx.stroke();
  }
}

function drawHintRing(ctx, now) {
  const d = diffById(scene(), state.hintId);
  if (!d) return;
  const r = d.r + 16 + Math.sin(now / 160) * 7;
  ctx.strokeStyle = "rgba(127,208,255,.95)"; ctx.lineWidth = 4;
  ctx.setLineDash([10, 8]);
  ctx.lineDashOffset = -now / 28;
  ctx.beginPath(); ctx.arc(d.x, d.y, r, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([]);
}

function drawWrongCross(ctx, x, y, now) {
  const left = state.wrongFlash.until - now;
  ctx.strokeStyle = `rgba(255,90,90,${Math.min(1, left / 400)})`;
  ctx.lineWidth = 5; ctx.lineCap = "round";
  const r = 15;
  ctx.beginPath();
  ctx.moveTo(x - r, y - r); ctx.lineTo(x + r, y + r);
  ctx.moveTo(x + r, y - r); ctx.lineTo(x - r, y + r);
  ctx.stroke();
}

function drawReticle(ctx, x, y, now) {
  ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.arc(x, y, 17 + Math.sin(now / 200) * 2, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = "#f2c14e";
  for (const [dx, dy] of [[0, -26], [0, 26], [-26, 0], [26, 0]]) {
    ctx.beginPath();
    ctx.moveTo(x + dx * 0.72, y + dy * 0.72);
    ctx.lineTo(x + dx, y + dy);
    ctx.stroke();
  }
}

function drawFooter(ctx) {
  text(ctx, state.message, 28, 672, 20, "#f7e9c8");
  text(ctx, "Click either picture where it changed · wrong guess −5s · H hint · M lens · arrows + Enter · Tab switch",
    172, 722, 15, "rgba(188,216,194,.8)");
  for (const [key, b] of Object.entries(BUTTONS)) {
    if (key === "next" || key === "again") continue;
    const active = (key === "lens" && state.lens) || (key === "hint" && state.hintsLeft === 0);
    pill(ctx, b.x, b.y, b.w, b.h, active ? "#3d6b57" : "#24473a");
    const label = key === "hint" ? `Hint ×${state.hintsLeft} (H)` : b.label;
    text(ctx, label, b.x + b.w / 2, b.y + b.h / 2, 17, "#f7e9c8", "center", "bold");
  }
}

function drawLens(ctx) {
  const { x, y, panel } = state.mouse;
  if (panel < 0) return;
  const px = panel === 0 ? PANEL.leftX : PANEL.rightX;
  const localX = x - px, localY = y - PANEL.top;
  const R = 96, zoom = 2;
  ctx.save();
  ctx.beginPath(); ctx.arc(x, y, R, 0, Math.PI * 2); ctx.clip();
  ctx.translate(x - localX * zoom, y - localY * zoom);
  ctx.scale(zoom, zoom);
  ctx.translate(px, PANEL.top);
  PAINTERS[scene().id](ctx, makeChanged(panel));
  drawMarkers(ctx, performance.now());
  ctx.restore();
  ctx.strokeStyle = "#f2c14e"; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(x, y, R, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = "#8a6d2d"; ctx.lineWidth = 9; ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x + R * 0.72, y + R * 0.72);
  ctx.lineTo(x + R * 1.18, y + R * 1.18);
  ctx.stroke();
}

function drawOverlay(ctx, title, body, button) {
  ctx.fillStyle = "rgba(10,26,20,.72)";
  ctx.fillRect(0, 0, 1280, 800);
  pill(ctx, 390, 268, 500, 264, "#1d4436");
  text(ctx, title, 640, 348, 52, "#f7e9c8", "center", "bold");
  text(ctx, body, 640, 410, 20, "#bcd8c2", "center");
  text(ctx, `Score ${state.score} · best streak ×${state.bestStreak}`, 640, 452, 19, "#f2c14e", "center", "bold");
  if (button) {
    pill(ctx, button.x, button.y - 56, button.w, button.h, "#f2c14e");
    text(ctx, button.label, button.x + button.w / 2, button.y - 56 + button.h / 2, 23, "#2c2110", "center", "bold");
  }
}

function drawClear(ctx) {
  const isLast = state.sceneIndex >= SCENES.length - 1;
  drawOverlay(ctx, "Scene clear!",
    isLast ? "Every fern, star and letter accounted for. You win Mirrorfern."
      : `All ${scene().diffs.length} differences found with ${fmtTime(state.timeLeft)} to spare.`,
    isLast ? BUTTONS.again : BUTTONS.next);
  if (isLast) {
    text(ctx, "Play again", BUTTONS.again.x + BUTTONS.again.w / 2,
      BUTTONS.again.y - 56 + BUTTONS.again.h / 2, 23, "#2c2110", "center", "bold");
  }
}

function drawTitle(ctx, now) {
  text(ctx, "Mirrorfern", 640, 96, 76, "#f7e9c8", "center", "bold");
  text(ctx, "spot the difference, before the clock spots you", 640, 148, 24, "#bcd8c2", "center");
  text(ctx, "Two near-identical pictures. A handful of quiet lies. Click either picture where it changed —",
    640, 196, 19, "#e8f3e2", "center");
  text(ctx, "wrong guesses cost five seconds, streaks pay bonus points, and three hints ring one hiding difference.",
    640, 224, 19, "#e8f3e2", "center");
  text(ctx, `Score ${state.score} · keyboard: arrows move the reticle, Enter marks, Tab switches picture, H hint, M lens, P pause`,
    640, 268, 16.5, "rgba(188,216,194,.85)", "center");
  SCENES.forEach((sc, i) => {
    const r = sceneCardRect(i);
    const locked = i >= state.unlocked;
    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,.4)"; ctx.shadowBlur = 14; ctx.shadowOffsetY = 5;
    ctx.fillStyle = "#0d2019";
    ctx.beginPath(); ctx.roundRect(r.x - 3, r.y - 3, r.w + 6, r.h + 6, 15); ctx.fill();
    ctx.restore();
    ctx.save();
    ctx.beginPath(); ctx.roundRect(r.x, r.y, r.w, 196, 12); ctx.clip();
    ctx.translate(r.x, r.y);
    ctx.scale(r.w / PANEL.w, 196 / PANEL.h);
    PAINTERS[sc.id](ctx, makeChanged(0));
    ctx.restore();
    if (locked) {
      ctx.fillStyle = "rgba(10,26,20,.62)";
      ctx.beginPath(); ctx.roundRect(r.x, r.y, r.w, r.h, 12); ctx.fill();
      text(ctx, "🔒", r.x + r.w / 2, r.y + 92, 40, "#f7e9c8", "center");
      text(ctx, "Clear the scene before to unlock", r.x + r.w / 2, r.y + 140, 17, "#bcd8c2", "center");
    }
    text(ctx, `${i + 1}. ${sc.name}`, r.x + r.w / 2, r.y + 226, 23, "#f7e9c8", "center", "bold");
    text(ctx, sc.subtitle, r.x + r.w / 2, r.y + 254, 16, "#bcd8c2", "center");
    text(ctx, `${sc.diffs.length} differences · ${fmtTime(sc.seconds)}`, r.x + r.w / 2, r.y + 280, 16.5, sc.accent, "center", "bold");
  });
  const bob = Math.sin(now / 420) * 4;
  text(ctx, "Click a scene to begin", 640, 692 + bob, 22, "#f2c14e", "center", "bold");
}
