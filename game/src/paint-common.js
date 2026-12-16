// Shared canvas helpers. Every painter receives a `changed(id)` probe:
// false for the original picture, true for the twin where that listed
// difference has been altered. Decoration is deterministic by index so
// the two pictures can never drift apart by accident.

export function makeChanged(variant) {
  return (id) => variant === 1 && Boolean(id);
}

export function seeded(i, salt = 0) {
  const v = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return v - Math.floor(v);
}

export function grad(ctx, x, y, w, h, stops) {
  const g = ctx.createLinearGradient(x, y, x, y + h);
  for (const [at, colour] of stops) g.addColorStop(at, colour);
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
}

export function circle(ctx, x, y, r, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, colour, rot = 0) {
  ctx.fillStyle = colour;
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); ctx.fill();
}

export function roundRect(ctx, x, y, w, h, r, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, colour, width = 3) {
  ctx.strokeStyle = colour; ctx.lineWidth = width; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
}

export function poly(ctx, points, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (const [x, y] of points.slice(1)) ctx.lineTo(x, y);
  ctx.closePath(); ctx.fill();
}

export function leaf(ctx, x, y, len, angle, colour) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(angle);
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(len * 0.5, -len * 0.32, len, 0);
  ctx.quadraticCurveTo(len * 0.5, len * 0.32, 0, 0);
  ctx.fill();
  ctx.strokeStyle = "rgba(20,60,35,.45)"; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(2, 0); ctx.lineTo(len - 3, 0); ctx.stroke();
  ctx.restore();
}

export function fern(ctx, x, y, scale, colour, dark) {
  for (let i = 0; i < 9; i++) {
    const a = -Math.PI / 2 + (i - 4) * 0.34;
    const len = (58 + seeded(i, x) * 34) * scale;
    const tipX = x + Math.cos(a) * len, tipY = y + Math.sin(a) * len * 0.92;
    ctx.strokeStyle = dark; ctx.lineWidth = 2.4 * scale; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + Math.cos(a) * len * 0.5, y + Math.sin(a) * len * 0.62, tipX, tipY);
    ctx.stroke();
    for (let j = 1; j <= 5; j++) {
      const t = j / 6;
      const px = x + (tipX - x) * t, py = y + (tipY - y) * t - Math.sin(t * Math.PI) * 7 * scale;
      leaf(ctx, px, py, (20 - j * 2) * scale, a - 0.75, colour);
      leaf(ctx, px, py, (20 - j * 2) * scale, a + 0.75, colour);
    }
  }
}

export function flower(ctx, x, y, r, petal, centre) {
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    ellipse(ctx, x + Math.cos(a) * r * 0.72, y + Math.sin(a) * r * 0.72, r * 0.62, r * 0.4, petal, a);
  }
  circle(ctx, x, y, r * 0.42, centre);
}

export function star(ctx, x, y, r, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 ? r * 0.45 : r;
    const px = x + Math.cos(a) * rr, py = y + Math.sin(a) * rr;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath(); ctx.fill();
}

export function pine(ctx, x, y, h, colour, trunk = "#5a4030") {
  roundRect(ctx, x - 5, y - h * 0.14, 10, h * 0.16, 3, trunk);
  for (let i = 0; i < 4; i++) {
    const w = h * (0.52 - i * 0.1), top = y - h * (0.18 + i * 0.2);
    poly(ctx, [[x - w / 2, top], [x + w / 2, top], [x, top - h * 0.3]], colour);
  }
}

export function clipPanel(ctx, x, y, w, h) {
  ctx.save();
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 14); ctx.clip();
  ctx.translate(x, y);
}
