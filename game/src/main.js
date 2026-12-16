// Mirrorfern boot: canvas, the frame loop, and ?shot= staging so the
// screenshots are real renders of this exact code.
import { stageShot, state, update } from "./game.js";
import { draw } from "./render.js";
import { attachInput } from "./input.js";

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const shot = new URLSearchParams(location.search).get("shot");
if (shot) stageShot(shot);

attachInput(canvas);

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (!shot) update(dt);
  draw(ctx, now);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// A tiny handle for curious players in the console; not used by the game.
window.mirrorfern = { state };
