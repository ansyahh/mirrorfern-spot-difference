// Scene 2: Observatory Ridge — a snowy hill under a busy sky.
import { circle, ellipse, grad, line, pine, poly, roundRect, seeded, star } from "./paint-common.js";

export function paintObservatory(ctx, changed) {
  grad(ctx, 0, 0, 600, 520, [[0, "#141c3f"], [0.55, "#2c3a6e"], [1, "#5a5f96"]]);
  paintStars(ctx, changed("bright-star"));
  paintMoon(ctx, 496, 82, changed("moon-crater"));
  paintComet(ctx, 330, 112, changed("comet-tail"));
  paintAurora(ctx);
  paintMountains(ctx);
  paintSnowGround(ctx);
  paintCabin(ctx, changed("cabin-window"));
  paintObservatoryDome(ctx, changed("scope-band"));
  paintPines(ctx, changed("pine-bauble"));
  paintOwl(ctx, 540, 300, changed("owl-eyes"));
  paintSnowFigure(ctx, 238, 404, changed("scarf"));
  paintFence(ctx, changed("fence-post"));
  paintSledAndLantern(ctx);
}

function paintStars(ctx, missingBright) {
  for (let i = 0; i < 90; i++) {
    const x = seeded(i, 31) * 600, y = seeded(i, 32) * 300;
    const r = 1 + seeded(i, 33) * 1.9;
    circle(ctx, x, y, r, `rgba(255,246,214,${0.45 + seeded(i, 34) * 0.55})`);
  }
  // a small constellation, same in both pictures
  const pts = [[70, 150], [112, 126], [150, 146], [196, 118], [232, 142]];
  ctx.strokeStyle = "rgba(190,210,255,.5)"; ctx.lineWidth = 1.6;
  ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke();
  pts.forEach(([x, y]) => star(ctx, x, y, 6, "#ffeec2"));
  if (!missingBright) {
    circle(ctx, 150, 76, 17, "rgba(255,238,194,.28)");
    star(ctx, 150, 76, 13, "#fff3c4");
    star(ctx, 150, 76, 6, "#ffffff");
  }
}

function paintMoon(ctx, x, y, filledCrater) {
  circle(ctx, x, y, 52, "rgba(255,240,200,.18)");
  circle(ctx, x, y, 40, "#f7ead0");
  circle(ctx, x - 13, y - 10, 8, "#e2d0ac");
  circle(ctx, x + 15, y + 14, 6, "#e2d0ac");
  if (!filledCrater) circle(ctx, x + 8, y - 20, 7, "#d8c298");
  circle(ctx, x - 20, y + 18, 5, "#e8d8b4");
  circle(ctx, x - 6, y + 2, 3, "#7a6a4a");
  circle(ctx, x + 12, y + 2, 3, "#7a6a4a");
  ctx.strokeStyle = "#7a6a4a"; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.arc(x + 3, y + 8, 9, 0.3, Math.PI - 0.3); ctx.stroke();
  circle(ctx, x - 16, y + 9, 5, "rgba(255,170,150,.5)");
  circle(ctx, x + 22, y + 9, 5, "rgba(255,170,150,.5)");
}

function paintComet(ctx, x, y, longTail) {
  const tail = longTail ? 150 : 92;
  const g = ctx.createLinearGradient(x, y, x - tail, y - tail * 0.42);
  g.addColorStop(0, "rgba(190,230,255,.9)");
  g.addColorStop(1, "rgba(190,230,255,0)");
  ctx.fillStyle = g;
  poly(ctx, [[x - 4, y - 9], [x + 6, y + 8], [x - tail, y - tail * 0.42]], g);
  circle(ctx, x, y, 13, "rgba(200,235,255,.4)");
  circle(ctx, x, y, 8, "#eaf7ff");
  star(ctx, x + 22, y + 18, 5, "#cfe8ff");
}

function paintAurora(ctx) {
  for (let band = 0; band < 3; band++) {
    ctx.fillStyle = ["rgba(110,255,190,.16)", "rgba(140,200,255,.13)", "rgba(200,150,255,.11)"][band];
    ctx.beginPath();
    ctx.moveTo(0, 120 + band * 26);
    for (let x = 0; x <= 600; x += 40) {
      ctx.lineTo(x, 104 + band * 26 + Math.sin(x / 90 + band) * 22);
    }
    for (let x = 600; x >= 0; x -= 40) {
      ctx.lineTo(x, 158 + band * 26 + Math.sin(x / 90 + band) * 22);
    }
    ctx.closePath(); ctx.fill();
  }
}

function paintMountains(ctx) {
  poly(ctx, [[0, 330], [110, 216], [210, 318], [320, 200], [440, 322], [530, 244], [600, 310], [600, 400], [0, 400]], "#3d4a7d");
  const caps = [[110, 216], [320, 200], [530, 244]];
  for (const [x, y] of caps) {
    poly(ctx, [[x - 34, y + 42], [x, y], [x + 34, y + 42], [x + 14, y + 34], [x, y + 46], [x - 16, y + 32]], "#eef3ff");
  }
  poly(ctx, [[0, 372], [150, 300], [300, 366], [450, 302], [600, 360], [600, 430], [0, 430]], "#4c5b92");
}

function paintSnowGround(ctx) {
  grad(ctx, 0, 392, 600, 128, [[0, "#e8efff"], [1, "#c3d2f2"]]);
  ellipse(ctx, 120, 452, 150, 30, "rgba(255,255,255,.75)");
  ellipse(ctx, 470, 486, 180, 34, "rgba(255,255,255,.6)");
  for (let i = 0; i < 26; i++) {
    circle(ctx, seeded(i, 41) * 600, 404 + seeded(i, 42) * 106, 1.8, "rgba(255,255,255,.9)");
  }
  // footprints wandering to the cabin
  for (let i = 0; i < 7; i++) {
    ellipse(ctx, 300 - i * 24, 496 - i * 9, 7, 4, "rgba(140,165,215,.55)", 0.5);
    ellipse(ctx, 314 - i * 24, 488 - i * 9, 7, 4, "rgba(140,165,215,.55)", 0.5);
  }
}

function paintCabin(ctx, darkWindow) {
  const x = 52, y = 300;
  roundRect(ctx, x, y, 150, 104, 6, "#7a5238");
  for (let i = 0; i < 5; i++) line(ctx, x + 4, y + 20 + i * 20, x + 146, y + 20 + i * 20, "rgba(70,40,20,.45)", 3);
  poly(ctx, [[x - 16, y + 6], [x + 75, y - 52], [x + 166, y + 6]], "#5a3a26");
  poly(ctx, [[x - 16, y + 6], [x + 75, y - 52], [x + 166, y + 6], [x + 150, y + 6], [x + 75, y - 38], [x, y + 6]], "#f2f6ff");
  roundRect(ctx, x + 112, y - 58, 20, 38, 3, "#8a8f9e");
  for (let i = 0; i < 4; i++) {
    circle(ctx, x + 122 + Math.sin(i * 1.7) * 9, y - 70 - i * 17, 8 + i * 3.4, "rgba(235,242,255,.75)");
  }
  // two windows; the left one is the difference
  const win = (wx, lit) => {
    roundRect(ctx, wx, y + 26, 34, 38, 4, lit ? "#ffd45e" : "#33415e");
    if (lit) circle(ctx, wx + 17, y + 45, 26, "rgba(255,205,90,.3)");
    line(ctx, wx + 17, y + 26, wx + 17, y + 64, "#5a3a26", 3);
    line(ctx, wx, y + 45, wx + 34, y + 45, "#5a3a26", 3);
    roundRect(ctx, wx - 3, y + 62, 40, 7, 3, "#eef3ff");
  };
  win(x + 16, !darkWindow);
  win(x + 100, true);
  roundRect(ctx, x + 60, y + 40, 32, 64, 5, "#5f4023");
  circle(ctx, x + 84, y + 74, 3.4, "#ffd45e");
  star(ctx, x + 76, y + 24, 9, "#ffd45e");
}

function paintObservatoryDome(ctx, bandColour) {
  const x = 402, base = 392;
  roundRect(ctx, x - 78, base - 86, 156, 88, 8, "#8d99b8");
  for (let i = 0; i < 4; i++) line(ctx, x - 78, base - 64 + i * 22, x + 78, base - 64 + i * 22, "rgba(60,72,105,.5)", 3);
  ctx.fillStyle = "#aebadd";
  ctx.beginPath(); ctx.arc(x, base - 86, 82, Math.PI, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "rgba(70,84,120,.6)"; ctx.lineWidth = 3;
  for (let i = 1; i < 5; i++) {
    ctx.beginPath(); ctx.arc(x, base - 86, 82 - i * 15, Math.PI, Math.PI * 2); ctx.stroke();
  }
  // open slit with the telescope poking out
  poly(ctx, [[x + 6, base - 168], [x + 44, base - 150], [x + 30, base - 84], [x - 2, base - 84]], "#1d2748");
  ctx.save(); ctx.translate(x + 18, base - 118); ctx.rotate(-0.62);
  roundRect(ctx, -14, -58, 28, 96, 10, "#d8deeF");
  roundRect(ctx, -14, -58, 28, 18, 8, bandColour ? "#e05e7a" : "#3f7fbf");
  roundRect(ctx, -10, 30, 20, 22, 6, "#8d99b8");
  ellipse(ctx, 0, -58, 14, 6, "#9fd8ff");
  ctx.restore();
  roundRect(ctx, x - 20, base - 44, 40, 46, 6, "#54628a");
  circle(ctx, x + 11, base - 22, 3.4, "#ffd45e");
  roundRect(ctx, x - 64, base - 66, 26, 30, 4, "#ffd45e");
  line(ctx, x - 51, base - 66, x - 51, base - 36, "#54628a", 3);
}

function paintPines(ctx, missingBauble) {
  pine(ctx, 34, 470, 150, "#2c5c4a");
  pine(ctx, 66, 486, 196, "#35705a");
  pine(ctx, 566, 478, 170, "#2c5c4a");
  pine(ctx, 300, 452, 104, "#3d7d63");
  const baubles = [[52, 392, "#ff8f5e"], [80, 428, "#ffd45e"], [60, 452, "#e05e7a"], [74, 368, "#9fd8ff"]];
  baubles.forEach(([x, y, c], i) => {
    if (missingBauble && i === 2) return;
    circle(ctx, x, y, 6, c);
    circle(ctx, x - 2, y - 2, 2, "rgba(255,255,255,.8)");
  });
  star(ctx, 66, 292, 10, "#ffd45e");
  for (let i = 0; i < 6; i++) circle(ctx, 548 + seeded(i, 51) * 40, 380 + i * 16, 4, "#eef3ff");
}

function paintOwl(ctx, x, y, eyesClosed) {
  line(ctx, x - 52, y + 44, x + 56, y + 34, "#4a3524", 7);
  leafBranch(ctx, x + 44, y + 36);
  ellipse(ctx, x, y + 6, 27, 34, "#8a6a4a");
  ellipse(ctx, x, y + 16, 17, 22, "#e8d8b8");
  for (let i = 0; i < 3; i++) {
    ctx.strokeStyle = "rgba(120,90,55,.6)"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(x, y + 8 + i * 11, 10, 0.3, Math.PI - 0.3); ctx.stroke();
  }
  poly(ctx, [[x - 24, y - 24], [x - 12, y - 40], [x - 6, y - 22]], "#75573c");
  poly(ctx, [[x + 24, y - 24], [x + 12, y - 40], [x + 6, y - 22]], "#75573c");
  circle(ctx, x - 12, y - 14, 11, "#f4ead2");
  circle(ctx, x + 12, y - 14, 11, "#f4ead2");
  if (eyesClosed) {
    line(ctx, x - 19, y - 14, x - 5, y - 14, "#3a2a18", 3);
    line(ctx, x + 5, y - 14, x + 19, y - 14, "#3a2a18", 3);
  } else {
    circle(ctx, x - 12, y - 14, 5, "#2a1e10");
    circle(ctx, x + 12, y - 14, 5, "#2a1e10");
    circle(ctx, x - 14, y - 16, 1.8, "#ffffff");
    circle(ctx, x + 10, y - 16, 1.8, "#ffffff");
  }
  poly(ctx, [[x - 5, y - 4], [x + 5, y - 4], [x, y + 4]], "#f2a93b");
  ellipse(ctx, x - 27, y + 8, 9, 22, "#75573c", 0.25);
  ellipse(ctx, x + 27, y + 8, 9, 22, "#75573c", -0.25);
}

function leafBranch(ctx, x, y) {
  for (let i = 0; i < 5; i++) {
    ellipse(ctx, x + i * 4, y - 6 - i * 3, 9, 4.5, "#35705a", -0.7 + i * 0.22);
  }
}

function paintSnowFigure(ctx, x, y, stripedScarf) {
  ellipse(ctx, x, y + 66, 52, 12, "rgba(140,165,215,.4)");
  circle(ctx, x, y + 42, 38, "#f6f9ff");
  circle(ctx, x, y - 6, 27, "#ffffff");
  circle(ctx, x, y - 46, 20, "#ffffff");
  circle(ctx, x - 7, y - 52, 3, "#26304a");
  circle(ctx, x + 7, y - 52, 3, "#26304a");
  poly(ctx, [[x, y - 47], [x + 24, y - 42], [x, y - 38]], "#f28c3b");
  circle(ctx, x - 13, y - 40, 4.5, "rgba(255,160,160,.6)");
  circle(ctx, x, y - 12, 3.4, "#26304a");
  circle(ctx, x, y + 2, 3.4, "#26304a");
  circle(ctx, x, y + 34, 3.8, "#26304a");
  circle(ctx, x, y + 50, 3.8, "#26304a");
  line(ctx, x - 24, y - 14, x - 58, y - 40, "#6b4f35", 4.5);
  line(ctx, x + 24, y - 14, x + 56, y - 34, "#6b4f35", 4.5);
  // scarf: plain red, or striped teal in the twin
  roundRect(ctx, x - 21, y - 32, 42, 13, 6, stripedScarf ? "#2a9d8f" : "#d64550");
  if (stripedScarf) {
    ctx.fillStyle = "#ffd45e";
    for (const dx of [-14, -4, 6]) ctx.fillRect(x + dx, y - 32, 5, 13);
  }
  roundRect(ctx, x + 8, y - 22, 15, 34, 5, stripedScarf ? "#2a9d8f" : "#d64550");
  if (stripedScarf) { ctx.fillStyle = "#ffd45e"; ctx.fillRect(x + 8, y - 8, 15, 5); }
  ellipse(ctx, x, y - 66, 24, 6, "#33415e");
  roundRect(ctx, x - 15, y - 88, 30, 24, 4, "#3d4a6e");
  roundRect(ctx, x - 15, y - 70, 30, 7, 3, "#e05e7a");
}

function paintFence(ctx, cappedPost) {
  for (let i = 0; i < 6; i++) {
    const x = 408 + i * 34, y = 448 + (i % 2) * 4;
    roundRect(ctx, x, y - 34, 11, 52, 4, "#7a5c40");
    poly(ctx, [[x - 2, y - 34], [x + 13, y - 34], [x + 5.5, y - 46]], "#8a6a4a");
    if (cappedPost && i === 2) {
      ellipse(ctx, x + 5.5, y - 47, 13, 7, "#ffffff");
      circle(ctx, x + 5.5, y - 54, 6, "#ffffff");
    } else {
      ellipse(ctx, x + 5.5, y - 44, 9, 4, "rgba(255,255,255,.85)");
    }
  }
  line(ctx, 404, 430, 586, 434, "#6b4f35", 5);
  line(ctx, 404, 452, 586, 456, "#6b4f35", 5);
}

function paintSledAndLantern(ctx) {
  const x = 118, y = 478;
  ctx.strokeStyle = "#b03a48"; ctx.lineWidth = 5; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(x - 44, y + 16); ctx.lineTo(x + 44, y + 16);
  ctx.quadraticCurveTo(x + 62, y + 16, x + 60, y - 2); ctx.stroke();
  for (let i = 0; i < 4; i++) roundRect(ctx, x - 42 + i * 4, y - 8 - i * 1, 84, 7, 3, i % 2 ? "#c98f52" : "#b07c47");
  line(ctx, x - 30, y, x - 30, y + 14, "#7a5c40", 4);
  line(ctx, x + 30, y, x + 30, y + 14, "#7a5c40", 4);
  // lantern on a post by the path
  roundRect(ctx, 336, 428, 7, 52, 3, "#4a3524");
  circle(ctx, 340, 416, 22, "rgba(255,205,90,.35)");
  roundRect(ctx, 328, 400, 24, 30, 5, "#ffd45e");
  roundRect(ctx, 325, 394, 30, 8, 3, "#33415e");
  ellipse(ctx, 340, 392, 15, 5, "#ffffff");
}
