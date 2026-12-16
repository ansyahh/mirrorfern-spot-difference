// Scene 3: The Coral Post Office — mail, delivered by turtle.
import { circle, ellipse, grad, leaf, line, poly, roundRect, seeded, star } from "./paint-common.js";

export function paintReef(ctx, changed) {
  grad(ctx, 0, 0, 600, 520, [[0, "#2e7fa8"], [0.55, "#1d5f86"], [1, "#14425f"]]);
  paintLightRays(ctx);
  paintFarReef(ctx);
  paintSand(ctx);
  paintJellyfish(ctx, 108, 96, changed("jelly-spot"));
  paintFishSchool(ctx, changed("fish-stripe"));
  paintBubbles(ctx, changed("bubble-ring"));
  paintTurtle(ctx, 420, 238, changed("turtle-letter"));
  paintSeahorse(ctx, 150, 252, changed("seahorse-curl"));
  paintAnchor(ctx, 196, 356, changed("anchor-rope"));
  paintCorals(ctx, changed("weed-flower"));
  paintChest(ctx, 520, 408, changed("chest-gem"));
  paintStarfish(ctx, 92, 452, changed("starfish-arm"));
  paintShell(ctx, 252, 462, changed("shell-pearl"));
  paintCrab(ctx, 452, 470, changed("crab-claw"));
}

function paintLightRays(ctx) {
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = "rgba(190,240,255,.13)";
    const x = 40 + i * 125;
    poly(ctx, [[x, 0], [x + 46, 0], [x + 110, 400], [x + 30, 400]], "rgba(190,240,255,.13)");
  }
  for (let i = 0; i < 40; i++) {
    circle(ctx, seeded(i, 61) * 600, seeded(i, 62) * 480, 1.6, "rgba(220,245,255,.5)");
  }
}

function paintFarReef(ctx) {
  poly(ctx, [[0, 380], [90, 300], [190, 366], [300, 292], [420, 362], [520, 306], [600, 356], [600, 460], [0, 460]], "rgba(23,74,102,.85)");
  for (let i = 0; i < 12; i++) {
    const x = 30 + i * 50;
    ellipse(ctx, x, 344 + seeded(i, 63) * 40, 26, 15, "rgba(46,110,140,.8)");
  }
  for (let i = 0; i < 8; i++) {
    const x = 60 + i * 72, y = 190 + seeded(i, 64) * 90;
    ellipse(ctx, x, y, 13, 6, "rgba(160,215,240,.45)");
    poly(ctx, [[x - 12, y], [x - 22, y - 7], [x - 22, y + 7]], "rgba(160,215,240,.45)");
  }
}

function paintSand(ctx) {
  grad(ctx, 0, 428, 600, 92, [[0, "#e8d8a8"], [1, "#cbb37e"]]);
  ellipse(ctx, 140, 470, 170, 28, "rgba(255,244,205,.55)");
  ellipse(ctx, 480, 500, 170, 30, "rgba(255,244,205,.45)");
  for (let i = 0; i < 30; i++) {
    circle(ctx, seeded(i, 65) * 600, 440 + seeded(i, 66) * 70, 2.2, "rgba(160,130,80,.55)");
  }
  for (let i = 0; i < 7; i++) {
    ellipse(ctx, 50 + i * 86, 492 - (i % 3) * 9, 13, 6, i % 2 ? "#f2c9b8" : "#e8b8d0");
  }
}

function paintJellyfish(ctx, x, y, missingSpot) {
  ctx.strokeStyle = "rgba(255,180,220,.75)"; ctx.lineWidth = 3.4; ctx.lineCap = "round";
  for (let i = 0; i < 6; i++) {
    const tx = x - 26 + i * 10.5;
    ctx.beginPath(); ctx.moveTo(tx, y + 22);
    ctx.bezierCurveTo(tx - 8, y + 48, tx + 9, y + 66, tx - 4, y + 92 + (i % 3) * 10);
    ctx.stroke();
  }
  ctx.fillStyle = "rgba(255,158,205,.88)";
  ctx.beginPath(); ctx.arc(x, y + 24, 36, Math.PI, Math.PI * 2); ctx.closePath(); ctx.fill();
  ellipse(ctx, x, y + 24, 36, 9, "rgba(255,190,225,.9)");
  circle(ctx, x - 16, y - 2, 6, "rgba(255,230,245,.85)");
  if (!missingSpot) circle(ctx, x + 15, y - 8, 5, "rgba(255,230,245,.85)");
  circle(ctx, x + 2, y + 8, 4, "rgba(255,230,245,.7)");
  circle(ctx, x - 9, y + 12, 3, "#7a2a55");
  circle(ctx, x + 9, y + 12, 3, "#7a2a55");
  ctx.strokeStyle = "#7a2a55"; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.arc(x, y + 15, 7, 0.3, Math.PI - 0.3); ctx.stroke();
}

function fish(ctx, x, y, s, body, stripe, withStripe = true) {
  ellipse(ctx, x, y, 30 * s, 16 * s, body);
  poly(ctx, [[x - 26 * s, y], [x - 46 * s, y - 15 * s], [x - 46 * s, y + 15 * s]], body);
  ellipse(ctx, x - 2 * s, y - 15 * s, 13 * s, 7 * s, stripe, -0.4);
  if (withStripe) {
    ctx.save();
    ctx.beginPath(); ctx.ellipse(x, y, 30 * s, 16 * s, 0, 0, Math.PI * 2); ctx.clip();
    ctx.fillStyle = stripe;
    ctx.fillRect(x + 2 * s, y - 17 * s, 9 * s, 34 * s);
    ctx.fillRect(x - 18 * s, y - 17 * s, 7 * s, 34 * s);
    ctx.restore();
  }
  circle(ctx, x + 18 * s, y - 4 * s, 3.4 * s, "#17303f");
  circle(ctx, x + 19.4 * s, y - 5.4 * s, 1.2 * s, "#ffffff");
  ctx.strokeStyle = "rgba(23,48,63,.7)"; ctx.lineWidth = 2 * s;
  ctx.beginPath(); ctx.arc(x + 24 * s, y + 4 * s, 5 * s, 0.4, 2.2); ctx.stroke();
}

function paintFishSchool(ctx, leadLostStripe) {
  fish(ctx, 300, 132, 1.15, "#ffb84d", "#fff3d6", !leadLostStripe);
  fish(ctx, 216, 104, 0.8, "#ff8f5e", "#ffe3c2");
  fish(ctx, 232, 168, 0.72, "#ffd45e", "#fff3d6");
  fish(ctx, 384, 96, 0.66, "#6fd3d8", "#e0fbff");
  fish(ctx, 96, 196, 0.6, "#b79af0", "#efe6ff");
  fish(ctx, 520, 176, 0.7, "#ff8fb3", "#ffe0ec");
}

function paintBubbles(ctx, hasRing) {
  const bubble = (x, y, r) => {
    ctx.strokeStyle = "rgba(215,245,255,.85)"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
    circle(ctx, x - r * 0.35, y - r * 0.35, r * 0.22, "rgba(255,255,255,.85)");
  };
  bubble(452, 150, 9); bubble(472, 122, 12); bubble(448, 104, 7);
  bubble(66, 300, 8); bubble(84, 272, 11); bubble(58, 248, 6);
  bubble(556, 286, 9); bubble(540, 258, 6);
  if (hasRing) {
    ctx.strokeStyle = "rgba(215,245,255,.9)"; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.ellipse(470, 84, 26, 13, -0.25, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,.8)"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(470, 84, 26, 13, -0.25, Math.PI * 1.05, Math.PI * 1.6); ctx.stroke();
  } else {
    bubble(470, 84, 10);
  }
}

function paintTurtle(ctx, x, y, sealChanged) {
  ellipse(ctx, x - 52, y + 26, 26, 12, "#4c9a6e", 0.6);
  ellipse(ctx, x + 48, y + 30, 26, 12, "#4c9a6e", -0.5);
  ellipse(ctx, x - 44, y - 24, 22, 10, "#57ab7a", -0.7);
  ellipse(ctx, x, y, 66, 44, "#3e8f5f");
  ellipse(ctx, x, y - 4, 54, 35, "#57ab7a");
  for (const [dx, dy, r] of [[-26, -12, 15], [4, -18, 17], [30, -8, 14], [-12, 12, 15], [20, 14, 13]]) {
    ctx.strokeStyle = "rgba(28,84,50,.65)"; ctx.lineWidth = 2.6;
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const px = x + dx + Math.cos(a) * r, py = y + dy + Math.sin(a) * r * 0.8;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath(); ctx.stroke();
  }
  circle(ctx, x + 76, y - 14, 19, "#6fbc8a");
  circle(ctx, x + 82, y - 19, 3.4, "#17303f");
  circle(ctx, x + 83.4, y - 20.4, 1.3, "#ffffff");
  ctx.strokeStyle = "#2c6b42"; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.arc(x + 84, y - 8, 7, 0.4, 2.4); ctx.stroke();
  circle(ctx, x + 70, y - 6, 4.5, "rgba(255,170,150,.55)");
  // the letter, tucked under a flipper strap
  ctx.save(); ctx.translate(x - 6, y - 52); ctx.rotate(-0.14);
  roundRect(ctx, -34, -22, 68, 44, 5, "#fff6e0");
  poly(ctx, [[-34, -22], [34, -22], [0, 8]], "#f2e3ba");
  ctx.strokeStyle = "#cbb37e"; ctx.lineWidth = 2;
  ctx.strokeRect(-34, -22, 68, 44);
  circle(ctx, 0, 2, 10, sealChanged ? "#2a9d8f" : "#d64550");
  star(ctx, 0, 2, 5.5, "#fff6e0");
  ctx.restore();
}

function paintSeahorse(ctx, x, y, tailUncurled) {
  ctx.strokeStyle = "#e8a13b"; ctx.lineCap = "round";
  ctx.lineWidth = 17;
  ctx.beginPath();
  ctx.moveTo(x + 6, y - 44);
  ctx.bezierCurveTo(x - 22, y - 18, x + 20, y + 4, x - 2, y + 34);
  ctx.stroke();
  ctx.lineWidth = 12;
  ctx.beginPath(); ctx.moveTo(x - 2, y + 34);
  if (tailUncurled) {
    ctx.bezierCurveTo(x - 8, y + 58, x - 26, y + 74, x - 44, y + 78);
  } else {
    ctx.bezierCurveTo(x + 16, y + 56, x - 14, y + 74, x - 6, y + 56);
  }
  ctx.stroke();
  circle(ctx, x + 12, y - 50, 15, "#f2b04d");
  poly(ctx, [[x + 22, y - 56], [x + 46, y - 48], [x + 22, y - 40]], "#f2b04d");
  circle(ctx, x + 47, y - 48, 4, "#e8a13b");
  circle(ctx, x + 15, y - 54, 3.2, "#5a3a10");
  for (let i = 0; i < 4; i++) {
    poly(ctx, [[x - 2 + i * 3, y - 66 + i * 2], [x + 4 + i * 3, y - 80 + i * 3], [x + 10 + i * 3, y - 64 + i * 2]], "#e05e7a");
  }
  ellipse(ctx, x - 18, y - 6, 15, 8, "rgba(255,210,140,.85)", -0.7);
  ctx.strokeStyle = "rgba(160,100,25,.55)"; ctx.lineWidth = 2.4;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath(); ctx.arc(x + 1, y - 26 + i * 17, 11, -0.6, 1.5); ctx.stroke();
  }
  circle(ctx, x + 4, y - 34, 4, "rgba(255,170,150,.6)");
}

function paintAnchor(ctx, x, y, knotMissing) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(0.28);
  ctx.strokeStyle = "#5a6a7d"; ctx.lineWidth = 11; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(0, -52); ctx.lineTo(0, 44); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-34, -30); ctx.lineTo(34, -30); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 6, 46, Math.PI * 0.12, Math.PI * 0.88); ctx.stroke();
  poly(ctx, [[-52, 26], [-30, 18], [-36, 44]], "#5a6a7d");
  poly(ctx, [[52, 26], [30, 18], [36, 44]], "#5a6a7d");
  ctx.strokeStyle = "#42536a"; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(0, -66, 14, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();
  // rope up from the ring, with (or without) its knot
  ctx.strokeStyle = "#c9a86a"; ctx.lineWidth = 5; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(x - 18, y - 62);
  ctx.bezierCurveTo(x - 44, y - 96, x - 10, y - 118, x - 34, y - 146);
  ctx.stroke();
  if (!knotMissing) {
    circle(ctx, x - 30, y - 104, 10, "#b8945a");
    ctx.strokeStyle = "#8a6d3d"; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.arc(x - 30, y - 104, 7, 0.4, 4.6); ctx.stroke();
  }
  star(ctx, x + 34, y + 40, 9, "#ff9e7a");
}

function paintCorals(ctx, weedBloomed) {
  const branch = (x, y, h, colour, salt) => {
    ctx.strokeStyle = colour; ctx.lineCap = "round";
    const grow = (bx, by, len, angle, w, depth) => {
      if (depth === 0 || len < 8) { circle(ctx, bx, by, w * 0.9, colour); return; }
      const tx = bx + Math.cos(angle) * len, ty = by + Math.sin(angle) * len;
      ctx.lineWidth = w;
      ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(tx, ty); ctx.stroke();
      grow(tx, ty, len * 0.72, angle - 0.42 - seeded(depth, salt) * 0.2, w * 0.72, depth - 1);
      grow(tx, ty, len * 0.72, angle + 0.42 + seeded(depth, salt + 4) * 0.2, w * 0.72, depth - 1);
    };
    grow(x, y, h, -Math.PI / 2, 9, 4);
  };
  branch(44, 446, 42, "#ff7a8a", 71);
  branch(566, 452, 38, "#ff9e5e", 72);
  branch(318, 458, 30, "#e05e9a", 73);
  // seaweed clumps
  const weed = (x, y, h, colour) => {
    for (let i = 0; i < 5; i++) {
      ctx.strokeStyle = colour; ctx.lineWidth = 6; ctx.lineCap = "round";
      const bx = x - 16 + i * 8;
      ctx.beginPath(); ctx.moveTo(bx, y);
      ctx.bezierCurveTo(bx - 12, y - h * 0.4, bx + 12, y - h * 0.7, bx - 4, y - h);
      ctx.stroke();
      leaf(ctx, bx - 4, y - h, 17, -1.9, colour);
    }
  };
  weed(356, 470, 62, "#2e9e6e");
  weed(120, 474, 52, "#35b57e");
  weed(492, 472, 46, "#2e9e6e");
  if (weedBloomed) {
    // three little blooms on the middle clump
    for (const [dx, dy] of [[-14, -58], [2, -70], [14, -52]]) {
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2;
        circle(ctx, 356 + dx + Math.cos(a) * 6, 470 + dy + Math.sin(a) * 6, 4.6, "#ffb3cd");
      }
      circle(ctx, 356 + dx, 470 + dy, 3.4, "#ffd45e");
    }
  }
  // tube sponges
  for (const [x, h, c] of [[206, 44, "#8e6fd8"], [228, 32, "#b79af0"], [402, 38, "#6fd3d8"]]) {
    roundRect(ctx, x, 470 - h, 17, h, 7, c);
    ellipse(ctx, x + 8.5, 470 - h, 8.5, 4, "rgba(20,40,70,.55)");
  }
}

function paintChest(ctx, x, y, gemChanged) {
  ellipse(ctx, x, y + 52, 62, 12, "rgba(120,95,50,.4)");
  roundRect(ctx, x - 52, y - 6, 104, 58, 8, "#7a5238");
  for (let i = 0; i < 3; i++) line(ctx, x - 52, y + 12 + i * 17, x + 52, y + 12 + i * 17, "rgba(70,40,20,.5)", 3);
  ctx.fillStyle = "#8a5f40";
  ctx.beginPath(); ctx.arc(x, y - 6, 52, Math.PI, Math.PI * 2); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "rgba(70,40,20,.5)"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(x, y - 6, 36, Math.PI, Math.PI * 2); ctx.stroke();
  roundRect(ctx, x - 10, y - 58, 20, 110, 5, "#c9a227");
  roundRect(ctx, x - 52, y - 12, 104, 13, 5, "#c9a227");
  roundRect(ctx, x - 13, y - 16, 26, 30, 6, "#e8c84d");
  circle(ctx, x, y - 4, 6, "#7a5c10");
  roundRect(ctx, x - 2.5, y - 4, 5, 10, 2, "#7a5c10");
  // spilling coins and the gem that changes
  for (let i = 0; i < 8; i++) {
    circle(ctx, x - 62 + seeded(i, 81) * 26, y + 44 + seeded(i, 82) * 12, 7, "#f2d45e");
    circle(ctx, x + 42 + seeded(i, 83) * 26, y + 44 + seeded(i, 84) * 12, 7, "#e8c84d");
  }
  poly(ctx, [[x - 44, y - 34], [x - 30, y - 48], [x - 16, y - 34], [x - 30, y - 18]], gemChanged ? "#3fd0c9" : "#e05e7a");
  poly(ctx, [[x - 44, y - 34], [x - 16, y - 34], [x - 30, y - 18]], "rgba(255,255,255,.35)");
  star(ctx, x + 38, y - 40, 8, "#ffe89a");
}

function paintStarfish(ctx, x, y, armHidden) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(0.35);
  ctx.fillStyle = "#ff9e5e";
  ctx.beginPath();
  const arms = armHidden ? 4 : 5;
  for (let i = 0; i < arms * 2; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / arms;
    const r = i % 2 ? 17 : 40;
    const px = Math.cos(a) * r, py = Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath(); ctx.fill();
  ctx.restore();
  for (let i = 0; i < 9; i++) {
    circle(ctx, x + (seeded(i, 91) - 0.5) * 44, y + (seeded(i, 92) - 0.5) * 40, 3, "#ffd0a8");
  }
  circle(ctx, x - 6, y - 4, 2.8, "#7a3a10");
  circle(ctx, x + 7, y - 4, 2.8, "#7a3a10");
  ctx.strokeStyle = "#7a3a10"; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.arc(x, y + 2, 7, 0.3, Math.PI - 0.3); ctx.stroke();
}

function paintShell(ctx, x, y, hasPearl) {
  ellipse(ctx, x, y + 26, 48, 10, "rgba(120,95,50,.35)");
  ctx.fillStyle = "#f2b8c6";
  ctx.beginPath(); ctx.arc(x, y + 18, 44, Math.PI, Math.PI * 2); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "rgba(190,110,140,.7)"; ctx.lineWidth = 2.6;
  for (let i = 0; i <= 6; i++) {
    const a = Math.PI + (i / 6) * Math.PI;
    ctx.beginPath(); ctx.moveTo(x, y + 18);
    ctx.lineTo(x + Math.cos(a) * 42, y + 18 + Math.sin(a) * 42); ctx.stroke();
  }
  ellipse(ctx, x, y + 20, 44, 12, "#f7d3de");
  ellipse(ctx, x, y + 18, 34, 9, "#e89ab2");
  if (hasPearl) {
    circle(ctx, x, y + 8, 13, "#ffffff");
    circle(ctx, x - 4, y + 3, 4, "#ffeef6");
    star(ctx, x + 20, y - 12, 6, "#ffffff");
  }
}

function paintCrab(ctx, x, y, otherClaw) {
  ellipse(ctx, x, y + 24, 44, 9, "rgba(120,95,50,.35)");
  ctx.strokeStyle = "#c94f3d"; ctx.lineWidth = 5; ctx.lineCap = "round";
  for (const side of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(x + side * 26, y + 8 + i * 5);
      ctx.quadraticCurveTo(x + side * 48, y + 2 + i * 8, x + side * 54, y + 20 + i * 4);
      ctx.stroke();
    }
  }
  const claw = (side, raised) => {
    const cx = x + side * 42, cy = raised ? y - 38 : y - 6;
    line(ctx, x + side * 24, y - 2, cx, cy + 10, "#c94f3d", 7);
    circle(ctx, cx, cy, 15, "#e05e4a");
    poly(ctx, [[cx, cy - 4], [cx + side * 20, cy - 18], [cx + side * 6, cy + 2]], "#e05e4a");
    circle(ctx, cx - side * 3, cy - 5, 4, "rgba(255,255,255,.5)");
  };
  claw(-1, !otherClaw);
  claw(1, otherClaw);
  ellipse(ctx, x, y, 34, 24, "#e86a52");
  ellipse(ctx, x, y - 4, 26, 16, "#f2826a");
  line(ctx, x - 10, y - 18, x - 12, y - 32, "#c94f3d", 4);
  line(ctx, x + 10, y - 18, x + 12, y - 32, "#c94f3d", 4);
  circle(ctx, x - 12, y - 35, 7, "#ffffff");
  circle(ctx, x + 12, y - 35, 7, "#ffffff");
  circle(ctx, x - 12, y - 35, 3.2, "#40231c");
  circle(ctx, x + 12, y - 35, 3.2, "#40231c");
  ctx.strokeStyle = "#8a3325"; ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.arc(x, y + 4, 11, 0.3, Math.PI - 0.3); ctx.stroke();
  circle(ctx, x - 20, y + 6, 5, "rgba(255,170,150,.6)");
  circle(ctx, x + 20, y + 6, 5, "rgba(255,170,150,.6)");
}
