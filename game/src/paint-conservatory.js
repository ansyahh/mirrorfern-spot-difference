// Scene 1: Fernlight Conservatory — a glasshouse at golden hour.
import { circle, ellipse, fern, flower, grad, leaf, line, poly, roundRect, seeded } from "./paint-common.js";

export function paintConservatory(ctx, changed) {
  grad(ctx, 0, 0, 600, 520, [[0, "#bfe6d8"], [0.55, "#e8f3cf"], [1, "#f7e3ae"]]);
  paintGlassDome(ctx);
  paintSun(ctx, changed("sun-ray"));
  paintDistantHills(ctx);
  paintFloor(ctx);
  paintHangingPlants(ctx, changed("hanging-leaf"));
  paintLanternString(ctx, changed("lantern-glow"));
  paintButterfly(ctx, 392, 150, changed("butterfly-dot"));
  paintBird(ctx, 196, 118);
  paintBenchAndSign(ctx, changed("sign-arrow"));
  paintBigPots(ctx, changed("pot-stripe"));
  paintWateringCan(ctx, 196, 438, changed("can-flower"));
  paintFrog(ctx, 452, 392, changed("frog-hat"));
  paintFlowerBed(ctx);
}

function paintGlassDome(ctx) {
  ctx.strokeStyle = "rgba(70,130,110,.5)"; ctx.lineWidth = 3;
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.arc(300, 430, 150 + i * 62, Math.PI, Math.PI * 2);
    ctx.stroke();
  }
  for (let i = 0; i <= 8; i++) {
    const a = Math.PI + (i / 8) * Math.PI;
    line(ctx, 300 + Math.cos(a) * 140, 430 + Math.sin(a) * 140,
      300 + Math.cos(a) * 470, 430 + Math.sin(a) * 470, "rgba(70,130,110,.35)", 2.5);
  }
  ellipse(ctx, 150, 70, 90, 26, "rgba(255,255,255,.35)", -0.4);
  ellipse(ctx, 440, 46, 70, 20, "rgba(255,255,255,.3)", -0.4);
}

function paintSun(ctx, missingRay) {
  const cx = 512, cy = 74;
  ctx.strokeStyle = "#f2a93b"; ctx.lineWidth = 5; ctx.lineCap = "round";
  for (let i = 0; i < 8; i++) {
    if (missingRay && i === 2) continue; // the vanished ray, upper right
    const a = (i / 8) * Math.PI * 2 + 0.3;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * 34, cy + Math.sin(a) * 34);
    ctx.lineTo(cx + Math.cos(a) * 50, cy + Math.sin(a) * 50);
    ctx.stroke();
  }
  circle(ctx, cx, cy, 29, "#ffd45e");
  circle(ctx, cx, cy, 23, "#ffe89a");
  circle(ctx, cx - 8, cy - 3, 3, "#8a5a1d");
  circle(ctx, cx + 8, cy - 3, 3, "#8a5a1d");
  ctx.strokeStyle = "#8a5a1d"; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.arc(cx, cy + 3, 10, 0.25, Math.PI - 0.25); ctx.stroke();
}

function paintDistantHills(ctx) {
  poly(ctx, [[0, 300], [120, 238], [250, 292], [380, 230], [520, 288], [600, 252], [600, 360], [0, 360]], "#9ccb8e");
  poly(ctx, [[0, 336], [160, 282], [330, 330], [470, 286], [600, 326], [600, 380], [0, 380]], "#77b877");
  for (let i = 0; i < 14; i++) {
    const x = 24 + i * 42 + seeded(i, 3) * 16;
    circle(ctx, x, 306 + seeded(i, 4) * 34, 13 + seeded(i, 5) * 9, i % 2 ? "#5da463" : "#6fb56e");
  }
  // a hedge row and two round topiary trees along the glass
  for (let i = 0; i < 18; i++) {
    const x = 18 + i * 34;
    circle(ctx, x, 362 + seeded(i, 6) * 8, 17 + seeded(i, 7) * 7, i % 2 ? "#4c9451" : "#5da463");
    circle(ctx, x - 5, 354 + seeded(i, 6) * 8, 6, "rgba(255,255,220,.35)");
  }
  for (const tx of [428, 556]) {
    roundRect(ctx, tx - 5, 316, 10, 44, 4, "#7a5636");
    circle(ctx, tx, 292, 34, "#4c9451");
    circle(ctx, tx - 24, 308, 23, "#5da463");
    circle(ctx, tx + 24, 308, 23, "#55aa6b");
    for (let i = 0; i < 6; i++) {
      circle(ctx, tx - 22 + seeded(i, tx) * 44, 272 + seeded(i, tx + 2) * 40, 3.4, "#ffd45e");
    }
  }
}

function paintFloor(ctx) {
  grad(ctx, 0, 368, 600, 152, [[0, "#d9b77c"], [1, "#b98d55"]]);
  ctx.strokeStyle = "rgba(120,80,40,.35)"; ctx.lineWidth = 2;
  for (let i = 0; i < 7; i++) {
    ctx.beginPath(); ctx.moveTo(0, 384 + i * 22); ctx.lineTo(600, 384 + i * 22); ctx.stroke();
  }
  for (let i = 0; i < 9; i++) {
    const x = 40 + i * 66;
    ellipse(ctx, x, 492 - (i % 2) * 12, 30, 10, "rgba(255,240,205,.5)");
  }
  ellipse(ctx, 300, 470, 150, 26, "rgba(90,60,30,.18)");
}

function paintHangingPlants(ctx, missingLeaf) {
  const pots = [[118, 96], [300, 62], [472, 128]];
  pots.forEach(([x, y], pi) => {
    line(ctx, x, 0, x, y - 12, "#6b4f35", 2.5);
    poly(ctx, [[x - 26, y - 12], [x + 26, y - 12], [x + 17, y + 22], [x - 17, y + 22]], pi % 2 ? "#c46b4a" : "#a85438");
    roundRect(ctx, x - 29, y - 18, 58, 11, 4, "#8f452c");
    for (let i = 0; i < 7; i++) {
      if (missingLeaf && pi === 0 && i === 5) continue; // one leaf gone
      const a = Math.PI * (0.15 + i * 0.12);
      leaf(ctx, x + Math.cos(a) * 8, y - 14 + Math.sin(a) * 4, 34 + seeded(i, pi) * 16, a - 0.5, i % 2 ? "#3e8f57" : "#55aa6b");
    }
    for (let i = 0; i < 4; i++) {
      const vx = x - 20 + i * 13;
      ctx.strokeStyle = "#3e8f57"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(vx, y + 18);
      ctx.quadraticCurveTo(vx + 6, y + 44, vx - 3, y + 62 + seeded(i, pi + 9) * 18); ctx.stroke();
      leaf(ctx, vx - 3, y + 58 + seeded(i, pi + 9) * 18, 15, 2.4, "#55aa6b");
    }
  });
}

function paintLanternString(ctx, darkLantern) {
  ctx.strokeStyle = "rgba(90,60,35,.7)"; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(30, 52);
  ctx.quadraticCurveTo(300, 138, 570, 44); ctx.stroke();
  for (let i = 0; i < 7; i++) {
    const t = 0.08 + i * 0.14;
    const x = 30 + (570 - 30) * t;
    const y = 52 + (138 - 52) * 2 * t * (1 - t) + (44 - 52) * t * t + 16;
    const dark = darkLantern && i === 3;
    line(ctx, x, y - 16, x, y - 4, "#6b4f35", 2);
    if (!dark) circle(ctx, x, y + 8, 19, "rgba(255,190,80,.35)");
    ellipse(ctx, x, y + 8, 13, 16, dark ? "#7a6a58" : (i % 2 ? "#ffb84d" : "#ff8f5e"));
    ctx.strokeStyle = "rgba(120,60,20,.55)"; ctx.lineWidth = 1.6;
    for (const dx of [-7, 0, 7]) {
      ctx.beginPath(); ctx.moveTo(x + dx, y - 6); ctx.lineTo(x + dx, y + 22); ctx.stroke();
    }
    roundRect(ctx, x - 7, y - 10, 14, 6, 2, "#6b4f35");
  }
}

function paintButterfly(ctx, x, y, missingDot) {
  ellipse(ctx, x - 22, y - 12, 24, 15, "#8e6fd8", -0.6);
  ellipse(ctx, x + 22, y - 12, 24, 15, "#8e6fd8", 0.6);
  ellipse(ctx, x - 18, y + 13, 19, 12, "#b79af0", 0.55);
  ellipse(ctx, x + 18, y + 13, 19, 12, "#b79af0", -0.55);
  circle(ctx, x - 24, y - 14, 5, "#ffe89a");
  if (!missingDot) circle(ctx, x + 24, y - 14, 5, "#ffe89a");
  circle(ctx, x - 16, y + 14, 3.5, "#5b3fa8");
  circle(ctx, x + 16, y + 14, 3.5, "#5b3fa8");
  ellipse(ctx, x, y, 6, 20, "#3c2a63");
  circle(ctx, x, y - 21, 7, "#3c2a63");
  line(ctx, x - 3, y - 26, x - 16, y - 40, "#3c2a63", 2);
  line(ctx, x + 3, y - 26, x + 16, y - 40, "#3c2a63", 2);
  circle(ctx, x - 17, y - 41, 3, "#ffd45e");
  circle(ctx, x + 17, y - 41, 3, "#ffd45e");
}

function paintBird(ctx, x, y) {
  ellipse(ctx, x, y, 24, 17, "#4a90c2", -0.25);
  circle(ctx, x + 20, y - 12, 12, "#5ea8d8");
  poly(ctx, [[x + 30, y - 14], [x + 44, y - 9], [x + 30, y - 5]], "#f2a93b");
  circle(ctx, x + 23, y - 15, 2.6, "#17303f");
  ellipse(ctx, x - 4, y - 2, 16, 9, "#35719e", -0.5);
  poly(ctx, [[x - 22, y + 4], [x - 44, y - 6], [x - 40, y + 12]], "#35719e");
  ellipse(ctx, x + 8, y + 9, 13, 8, "#eaf6ff", -0.2);
  line(ctx, x - 40, y + 26, x + 52, y + 18, "#6b4f35", 4);
  leaf(ctx, x + 40, y + 19, 20, -0.5, "#55aa6b");
  leaf(ctx, x - 34, y + 25, 18, 2.7, "#3e8f57");
}

function paintBenchAndSign(ctx, flippedArrow) {
  // signpost, left
  roundRect(ctx, 78, 318, 10, 96, 4, "#7a5636");
  roundRect(ctx, 38, 306, 92, 34, 7, "#a9743f");
  roundRect(ctx, 43, 311, 82, 24, 5, "#c98f52");
  ctx.fillStyle = "#4a2f16";
  ctx.font = "bold 15px Georgia, serif"; ctx.textAlign = "center";
  ctx.fillText(flippedArrow ? "← FERNS" : "FERNS →", 84, 328);
  circle(ctx, 84, 314, 3, "#5a3a1c");
  // bench, centre-left
  for (let i = 0; i < 3; i++) roundRect(ctx, 150, 356 + i * 15, 150, 10, 4, i % 2 ? "#9a6a3d" : "#b07c47");
  roundRect(ctx, 146, 402, 158, 12, 5, "#8a5c33");
  roundRect(ctx, 158, 414, 12, 34, 4, "#5f4023");
  roundRect(ctx, 282, 414, 12, 34, 4, "#5f4023");
  // a book left on the bench
  roundRect(ctx, 238, 388, 38, 14, 3, "#7a4a8f");
  roundRect(ctx, 242, 391, 30, 8, 2, "#f3e8ff");
  line(ctx, 257, 388, 257, 402, "#5b3570", 2);
}

function paintBigPots(ctx, missingStripe) {
  const pots = [[330, 452, 1], [520, 462, 0.78], [66, 466, 0.66]];
  pots.forEach(([x, y, s], pi) => {
    fern(ctx, x, y - 34 * s, s, pi % 2 ? "#4da463" : "#3e8f57", "#2c6b42");
    poly(ctx, [[x - 44 * s, y - 36 * s], [x + 44 * s, y - 36 * s], [x + 33 * s, y + 34 * s], [x - 33 * s, y + 34 * s]], pi === 1 ? "#b85c3e" : "#c46b4a");
    roundRect(ctx, x - 48 * s, y - 46 * s, 96 * s, 15 * s, 5, "#9a4c30");
    ctx.fillStyle = "#f2d49b";
    const stripes = pi === 0 && missingStripe ? [8] : [-16, 8];
    for (const dy of stripes) ctx.fillRect(x - 38 * s, y + dy * s, 76 * s, 7 * s);
    for (let i = 0; i < 5; i++) circle(ctx, x - 28 * s + i * 14 * s, y - 20 * s, 3.2 * s, "#f7e3ae");
  });
}

function paintWateringCan(ctx, x, y, hasFlower) {
  ellipse(ctx, x, y + 34, 52, 9, "rgba(90,60,30,.25)");
  roundRect(ctx, x - 38, y - 18, 76, 56, 12, "#4a90a4");
  roundRect(ctx, x - 38, y - 18, 76, 14, 7, "#67b3c6");
  poly(ctx, [[x - 34, y + 2], [x - 76, y - 26], [x - 66, y - 36], [x - 30, y - 14]], "#3d7d90");
  ellipse(ctx, x - 72, y - 32, 12, 7, "#67b3c6", -0.7);
  ctx.strokeStyle = "#35707f"; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.arc(x + 42, y + 8, 24, -1.2, 1.25); ctx.stroke();
  ctx.beginPath(); ctx.arc(x, y - 20, 26, Math.PI, Math.PI * 2); ctx.stroke();
  for (let i = 0; i < 4; i++) {
    ctx.strokeStyle = "rgba(140,210,235,.8)"; ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(x - 80 + i * 5, y - 22 + i * 3);
    ctx.quadraticCurveTo(x - 92 + i * 5, y + 6, x - 88 + i * 6, y + 30);
    ctx.stroke();
  }
  circle(ctx, x - 12, y + 14, 4, "#dff4fa");
  circle(ctx, x + 14, y + 24, 3, "#dff4fa");
  if (hasFlower) {
    line(ctx, x + 4, y - 20, x + 10, y - 46, "#3e8f57", 3.5);
    leaf(ctx, x + 6, y - 34, 18, -0.5, "#55aa6b");
    flower(ctx, x + 12, y - 52, 13, "#ff8fb3", "#ffd45e");
  }
}

function paintFrog(ctx, x, y, partyHat) {
  ellipse(ctx, x, y + 42, 58, 13, "#7fb069");
  ellipse(ctx, x, y + 42, 44, 9, "#95c47e");
  flower(ctx, x - 40, y + 38, 8, "#ffb3cd", "#fff3b0");
  ellipse(ctx, x, y + 16, 34, 27, "#58a65c");
  ellipse(ctx, x, y + 26, 21, 16, "#dff0c8");
  circle(ctx, x - 17, y - 12, 12, "#58a65c");
  circle(ctx, x + 17, y - 12, 12, "#58a65c");
  circle(ctx, x - 17, y - 13, 8, "#ffffff");
  circle(ctx, x + 17, y - 13, 8, "#ffffff");
  circle(ctx, x - 15, y - 13, 3.6, "#1d2b1d");
  circle(ctx, x + 19, y - 13, 3.6, "#1d2b1d");
  ctx.strokeStyle = "#2c5c33"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(x, y + 8, 17, 0.3, Math.PI - 0.3); ctx.stroke();
  circle(ctx, x - 26, y + 10, 6, "rgba(255,150,150,.55)");
  circle(ctx, x + 26, y + 10, 6, "rgba(255,150,150,.55)");
  ellipse(ctx, x - 38, y + 36, 15, 8, "#4c9451");
  ellipse(ctx, x + 38, y + 36, 15, 8, "#4c9451");
  if (partyHat) {
    poly(ctx, [[x - 14, y - 18], [x + 14, y - 18], [x + 2, y - 56]], "#ff8f5e");
    circle(ctx, x + 2, y - 58, 7, "#ffd45e");
    circle(ctx, x, y - 32, 4, "#ffffff");
    circle(ctx, x - 6, y - 24, 3, "#7fd08a");
  } else {
    ellipse(ctx, x, y - 20, 30, 8, "#e8c96a");
    ellipse(ctx, x, y - 27, 17, 11, "#f2d98c");
    roundRect(ctx, x - 17, y - 24, 34, 6, 3, "#c46b4a");
  }
}

function paintFlowerBed(ctx) {
  const colours = ["#ff8fb3", "#ffd45e", "#b79af0", "#ff8f5e", "#ffffff"];
  for (let i = 0; i < 16; i++) {
    const x = 26 + i * 37 + seeded(i, 21) * 14;
    const y = 500 + seeded(i, 22) * 12;
    line(ctx, x, y + 12, x, y - 4, "#3e8f57", 2.5);
    flower(ctx, x, y - 8, 8 + seeded(i, 23) * 3, colours[i % colours.length], "#fff3b0");
  }
}
