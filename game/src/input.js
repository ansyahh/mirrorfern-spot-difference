// Mouse and keyboard. Clicks land in a panel's own 600x520 space;
// the reticle gives keyboard players the same hunt.
import { PANEL, SCENES } from "./scenes.js";
import { guess, startScene, state, togglePause, useHint } from "./game.js";
import { BUTTONS, sceneCardRect } from "./render.js";
import { sfx } from "./audio.js";

function toGame(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * 1280,
    y: ((event.clientY - rect.top) / rect.height) * 800,
  };
}

function panelAt(x, y) {
  if (y < PANEL.top || y > PANEL.top + PANEL.h) return null;
  if (x >= PANEL.leftX && x <= PANEL.leftX + PANEL.w) {
    return { panel: 0, x: x - PANEL.leftX, y: y - PANEL.top };
  }
  if (x >= PANEL.rightX && x <= PANEL.rightX + PANEL.w) {
    return { panel: 1, x: x - PANEL.rightX, y: y - PANEL.top };
  }
  return null;
}

function inside(x, y, r) {
  return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
}

export function attachInput(canvas) {
  canvas.addEventListener("mousemove", (event) => {
    const p = toGame(canvas, event);
    const hit = panelAt(p.x, p.y);
    state.mouse = { x: p.x, y: p.y, panel: hit ? hit.panel : -1 };
  });

  canvas.addEventListener("click", (event) => {
    sfx.unlock();
    const p = toGame(canvas, event);
    if (state.screen === "title") {
      for (let i = 0; i < SCENES.length; i++) {
        if (i < state.unlocked && inside(p.x, p.y, sceneCardRect(i))) {
          startScene(i);
          return;
        }
      }
      return;
    }
    if (state.screen === "clear" || state.screen === "failed") {
      const b = state.screen === "clear" && state.sceneIndex < SCENES.length - 1
        ? BUTTONS.next : BUTTONS.again;
      if (inside(p.x, p.y, { ...b, y: b.y - 56 })) {
        if (state.screen === "clear" && state.sceneIndex < SCENES.length - 1) {
          startScene(state.sceneIndex + 1);
        } else if (state.screen === "clear") {
          state.score = 0;
          startScene(0);
        } else {
          startScene(state.sceneIndex);
        }
      }
      return;
    }
    if (inside(p.x, p.y, BUTTONS.hint)) { useHint(); return; }
    if (inside(p.x, p.y, BUTTONS.lens)) { state.lens = !state.lens; return; }
    if (inside(p.x, p.y, BUTTONS.pause)) { togglePause(); return; }
    if (inside(p.x, p.y, BUTTONS.restart)) { startScene(state.sceneIndex); return; }
    if (inside(p.x, p.y, BUTTONS.menu)) { state.screen = "title"; return; }
    const hit = panelAt(p.x, p.y);
    if (hit) {
      state.reticle.active = false;
      guess(hit.panel, hit.x, hit.y);
    }
  });

  window.addEventListener("keydown", (event) => {
    const key = event.key.toLowerCase();
    if (state.screen === "title") {
      const n = Number(event.key);
      if (n >= 1 && n <= SCENES.length && n <= state.unlocked) startScene(n - 1);
      return;
    }
    if (key === "h") useHint();
    else if (key === "m") state.lens = !state.lens;
    else if (key === "p" || key === "escape") togglePause();
    else if (key === "r" && state.screen !== "title") startScene(state.sceneIndex);
    else if (key === "tab") {
      event.preventDefault();
      state.reticle.panel = state.reticle.panel === 0 ? 1 : 0;
      state.reticle.active = true;
    } else if (key.startsWith("arrow")) {
      event.preventDefault();
      state.reticle.active = true;
      const step = event.shiftKey ? 42 : 14;
      if (key === "arrowleft") state.reticle.x -= step;
      if (key === "arrowright") state.reticle.x += step;
      if (key === "arrowup") state.reticle.y -= step;
      if (key === "arrowdown") state.reticle.y += step;
      state.reticle.x = Math.max(8, Math.min(PANEL.w - 8, state.reticle.x));
      state.reticle.y = Math.max(8, Math.min(PANEL.h - 8, state.reticle.y));
    } else if (key === "enter" || key === " ") {
      event.preventDefault();
      if (state.screen === "clear") {
        if (state.sceneIndex < SCENES.length - 1) startScene(state.sceneIndex + 1);
        else { state.score = 0; startScene(0); }
      } else if (state.screen === "failed") {
        startScene(state.sceneIndex);
      } else if (state.reticle.active) {
        guess(state.reticle.panel, state.reticle.x, state.reticle.y);
      }
    }
  });
}
