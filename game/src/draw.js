// Canvas painter for Twin Tales. drawPicture renders one side;
// `variant` 0 is the original, 1 applies the level's differences.
import { PALETTES } from "./scenes.js";

const W = 640, H = 560;

export function drawPicture(ctx, level, levelIndex, field, diffs, variant, t) {
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, level.sky[0]);
  sky.addColorStop(1, level.sky[1]);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  drawSunMoon(ctx, levelIndex);
  field.sky.forEach((o, i) => drawSkyObject(ctx, level, o, i, t));
  drawFarLayer(ctx, level, levelIndex);
  drawGround(ctx, level);
  drawHero(ctx, level, levelIndex, t);

  const changed = new Map(diffs.map((d) => [d.index, d]));
  field.items.forEach((item, i) => {
    const diff = variant === 1 ? changed.get(i) : null;
    if (diff && diff.type === "gone") return;
    const it = { ...item };
    if (diff && diff.type === "color") it.c = (it.c + 2) % 5;
    if (diff && diff.type === "grow") it.s *= 1.55;
    if (diff && diff.type === "shrink") it.s *= 0.55;
    if (diff && diff.type === "swap") it.flip = !it.flip;
    drawItem(ctx, level, levelIndex, it, t);
  });

  // Soft vignette so the picture reads as a framed illustration.
  const v = ctx.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, H * 0.95);
  v.addColorStop(0, "rgba(0,0,0,0)");
  v.addColorStop(1, "rgba(20,10,40,0.18)");
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, W, H);
}

function drawSunMoon(ctx, idx) {
  const night = idx === 4 || idx === 10;
  ctx.save();
  ctx.fillStyle = night ? "#f7f3d0" : "#fff3b0";
  ctx.shadowColor = night ? "#f7f3d0" : "#ffd93d";
  ctx.shadowBlur = 42;
  ctx.beginPath();
  ctx.arc(W * 0.84, H * 0.16, night ? 34 : 44, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  if (night) {
    ctx.fillStyle = "rgba(180,175,140,0.5)";
    [[0.82, 0.14, 7], [0.87, 0.19, 5], [0.845, 0.2, 4]].forEach(([x, y, r]) => {
      ctx.beginPath(); ctx.arc(W * x, H * y, r, 0, Math.PI * 2); ctx.fill();
    });
  }
}

function drawSkyObject(ctx, level, o, i, t) {
  const x = o.x * W, y = o.y * H + Math.sin(t / 900 + i) * 3;
  const night = level.sky[0] === "#2b2a5e" || level.sky[0] === "#141b3d";
  if (night) {
    ctx.fillStyle = "rgba(255,244,180,0.9)";
    star(ctx, x, y, 5 * o.s, 2.2 * o.s);
    return;
  }
  if (i % 3 === 0) {
    ctx.fillStyle = "rgba(255,255,255,0.85)";
    [[0, 0, 26], [24, 4, 20], [-24, 5, 18]].forEach(([dx, dy, r]) => {
      ctx.beginPath(); ctx.arc(x + dx * o.s, y + dy * o.s, r * o.s, 0, Math.PI * 2); ctx.fill();
    });
  } else {
    ctx.strokeStyle = "rgba(60,50,80,0.75)";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(x - 9 * o.s, y, 9 * o.s, Math.PI * 1.15, Math.PI * 1.85);
    ctx.arc(x + 9 * o.s, y, 9 * o.s, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
  }
}

function drawFarLayer(ctx, level, idx) {
  ctx.fillStyle = level.far;
  ctx.globalAlpha = 0.55;
  ctx.beginPath();
  ctx.moveTo(0, H * 0.52);
  for (let x = 0; x <= W; x += 32) {
    ctx.lineTo(x, H * 0.52 - Math.abs(Math.sin(x * 0.011 + idx * 2.3)) * H * 0.17);
  }
  ctx.lineTo(W, H * 0.56);
  ctx.lineTo(0, H * 0.56);
  ctx.closePath();
  ctx.fill();
  ctx.globalAlpha = 1;
}

function drawGround(ctx, level) {
  const g = ctx.createLinearGradient(0, H * 0.52, 0, H);
  g.addColorStop(0, level.ground);
  g.addColorStop(1, level.ground2);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(0, H * 0.54);
  ctx.quadraticCurveTo(W * 0.5, H * 0.47, W, H * 0.54);
  ctx.lineTo(W, H);
  ctx.lineTo(0, H);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.16)";
  ctx.lineWidth = 3;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(0, H * (0.63 + i * 0.1));
    ctx.quadraticCurveTo(W * 0.5, H * (0.59 + i * 0.1), W, H * (0.63 + i * 0.1));
    ctx.stroke();
  }
}

function drawHero(ctx, level, idx, t) {
  const x = W * 0.5, base = H * 0.56;
  ctx.save();
  ctx.translate(x, base);
  const hero = level.hero;
  if (hero === "tree" || hero === "palm") {
    ctx.fillStyle = "#7a4a2b";
    ctx.fillRect(-9, -120, 18, 120);
    ctx.fillStyle = hero === "palm" ? "#2e9e6b" : "#3f9142";
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2 + Math.sin(t / 1600) * 0.03;
      ctx.beginPath();
      ctx.ellipse(Math.cos(a) * 58, -150 + Math.sin(a) * 34, 52, 26, a, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = "#e74c3c";
    [[-40, -140], [30, -170], [55, -120], [-65, -115], [0, -185]].forEach(([dx, dy]) => {
      ctx.beginPath(); ctx.arc(dx, dy, 8, 0, Math.PI * 2); ctx.fill();
    });
  } else if (hero === "lighthouse" || hero === "tower") {
    ctx.fillStyle = "#f5f6fa";
    ctx.beginPath(); ctx.moveTo(-34, 0); ctx.lineTo(-22, -190); ctx.lineTo(22, -190); ctx.lineTo(34, 0); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#e74c3c";
    [-150, -95, -40].forEach((y) => ctx.fillRect(-30 + (y + 190) * -0.03, y, 60 - (y + 190) * -0.06, 26));
    ctx.fillStyle = "#2d3436";
    ctx.fillRect(-26, -222, 52, 34);
    ctx.fillStyle = "#ffeaa7";
    ctx.shadowColor = "#ffeaa7"; ctx.shadowBlur = 30;
    ctx.beginPath(); ctx.arc(0, -205, 13, 0, Math.PI * 2); ctx.fill();
  } else if (hero === "shop" || hero === "house") {
    ctx.fillStyle = "#fdf3e3";
    ctx.fillRect(-95, -130, 190, 130);
    ctx.fillStyle = "#c0392b";
    ctx.beginPath(); ctx.moveTo(-115, -130); ctx.lineTo(0, -205); ctx.lineTo(115, -130); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#8a5a3b";
    ctx.fillRect(-24, -78, 48, 78);
    ctx.fillStyle = "#ffe9a8";
    [-68, 44].forEach((dx) => ctx.fillRect(dx, -105, 36, 36));
    ctx.strokeStyle = "#8a5a3b"; ctx.lineWidth = 4;
    [-68, 44].forEach((dx) => ctx.strokeRect(dx, -105, 36, 36));
    ctx.fillStyle = "#e84393";
    for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.arc(-80 + i * 32, -128, 13, 0, Math.PI); ctx.fill(); }
  } else if (hero === "tent") {
    ctx.fillStyle = "#e67e22";
    ctx.beginPath(); ctx.moveTo(-110, 0); ctx.lineTo(0, -150); ctx.lineTo(110, 0); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#a04000";
    ctx.beginPath(); ctx.moveTo(-38, 0); ctx.lineTo(0, -95); ctx.lineTo(38, 0); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "#7a4a2b"; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(0, -150); ctx.lineTo(0, -185); ctx.stroke();
    ctx.fillStyle = "#e74c3c";
    ctx.beginPath(); ctx.moveTo(0, -185); ctx.lineTo(42, -172); ctx.lineTo(0, -158); ctx.closePath(); ctx.fill();
  } else if (hero === "wheel") {
    ctx.strokeStyle = "#dfe6e9"; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.arc(0, -150, 118, 0, Math.PI * 2); ctx.stroke();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + t / 9000;
      const px = Math.cos(a) * 118, py = -150 + Math.sin(a) * 118;
      ctx.beginPath(); ctx.moveTo(0, -150); ctx.lineTo(px, py); ctx.stroke();
      ctx.fillStyle = PALETTES[idx][i % 5];
      ctx.beginPath(); ctx.arc(px, py + 12, 15, 0, Math.PI * 2); ctx.fill();
    }
    ctx.strokeStyle = "#b2bec3";
    ctx.beginPath(); ctx.moveTo(0, -150); ctx.lineTo(-70, 0); ctx.moveTo(0, -150); ctx.lineTo(70, 0); ctx.stroke();
  } else if (hero === "falls") {
    const grad = ctx.createLinearGradient(0, -230, 0, 0);
    grad.addColorStop(0, "#a8ecff"); grad.addColorStop(1, "#ffffff");
    ctx.fillStyle = grad;
    ctx.fillRect(-52, -230, 104, 230);
    ctx.strokeStyle = "rgba(80,180,230,0.55)"; ctx.lineWidth = 5;
    for (let i = -3; i <= 3; i++) {
      ctx.beginPath(); ctx.moveTo(i * 14, -230);
      ctx.quadraticCurveTo(i * 18, -110, i * 14, 0); ctx.stroke();
    }
    ["#e74c3c", "#f39c12", "#f1c40f", "#27ae60", "#2980b9"].forEach((c, i) => {
      ctx.strokeStyle = c; ctx.lineWidth = 9; ctx.globalAlpha = 0.75;
      ctx.beginPath(); ctx.arc(0, -40, 150 - i * 11, Math.PI, Math.PI * 2); ctx.stroke();
    });
    ctx.globalAlpha = 1;
  } else if (hero === "telescope") {
    ctx.fillStyle = "#dfe6e9";
    ctx.fillRect(-80, -70, 160, 70);
    ctx.beginPath(); ctx.arc(0, -70, 82, Math.PI, Math.PI * 2); ctx.fill();
    ctx.save(); ctx.translate(20, -120); ctx.rotate(-0.6);
    ctx.fillStyle = "#f39c12"; ctx.fillRect(0, -13, 130, 26);
    ctx.fillStyle = "#2d3436"; ctx.fillRect(118, -17, 20, 34);
    ctx.restore();
    ctx.fillStyle = "#ffe9a8"; ctx.fillRect(-16, -52, 32, 52);
  }
  ctx.restore();
}

function star(ctx, x, y, r, inner) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : inner;
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
    const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
    i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
  }
  ctx.closePath(); ctx.fill();
}

function drawItem(ctx, level, idx, item, t) {
  const x = item.x * W, y = item.y * H;
  const s = item.s * 26;
  const color = PALETTES[idx][item.c];
  ctx.save();
  ctx.translate(x, y);
  if (item.flip) ctx.scale(-1, 1);
  ctx.fillStyle = "rgba(0,0,0,0.16)";
  ctx.beginPath(); ctx.ellipse(0, s * 0.72, s * 0.75, s * 0.2, 0, 0, Math.PI * 2); ctx.fill();
  const kind = level.kind;
  if (kind === "flower" || kind === "mushroom") {
    ctx.strokeStyle = "#2f7d3a"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(0, s * 0.7); ctx.quadraticCurveTo(3, 0, 0, -s * 0.35); ctx.stroke();
    if (kind === "flower") {
      ctx.fillStyle = color;
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        ctx.beginPath(); ctx.ellipse(Math.cos(a) * s * 0.42, -s * 0.5 + Math.sin(a) * s * 0.42, s * 0.34, s * 0.2, a, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = "#fff3b0";
      ctx.beginPath(); ctx.arc(0, -s * 0.5, s * 0.26, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.fillStyle = "#fdf3e3"; ctx.fillRect(-s * 0.18, -s * 0.25, s * 0.36, s * 0.8);
      ctx.fillStyle = color;
      ctx.beginPath(); ctx.arc(0, -s * 0.22, s * 0.72, Math.PI, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.9)";
      [[-0.3, -0.55], [0.25, -0.7], [0.05, -0.4]].forEach(([dx, dy]) => {
        ctx.beginPath(); ctx.arc(dx * s, dy * s, s * 0.11, 0, Math.PI * 2); ctx.fill();
      });
    }
  } else if (kind === "boat") {
    ctx.fillStyle = color;
    ctx.beginPath(); ctx.moveTo(-s, 0); ctx.lineTo(s, 0); ctx.lineTo(s * 0.65, s * 0.55); ctx.lineTo(-s * 0.65, s * 0.55); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "#7a4a2b"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -s * 1.25); ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.moveTo(2, -s * 1.25); ctx.lineTo(s * 0.85, -s * 0.15); ctx.lineTo(2, -s * 0.15); ctx.closePath(); ctx.fill();
    ctx.fillStyle = color;
    ctx.beginPath(); ctx.moveTo(0, -s * 1.25); ctx.lineTo(s * 0.5, -s * 1.1); ctx.lineTo(0, -s * 0.95); ctx.closePath(); ctx.fill();
  } else if (kind === "cake") {
    ctx.fillStyle = "#fdf3e3"; ctx.fillRect(-s * 0.8, -s * 0.1, s * 1.6, s * 0.75);
    ctx.fillStyle = color; ctx.fillRect(-s * 0.8, -s * 0.42, s * 1.6, s * 0.34);
    for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(-s * 0.64 + i * s * 0.32, -s * 0.08, s * 0.13, 0, Math.PI); ctx.fill(); }
    ctx.fillStyle = "#e74c3c";
    ctx.beginPath(); ctx.arc(0, -s * 0.62, s * 0.2, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#2f7d3a"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(0, -s * 0.78); ctx.quadraticCurveTo(s * 0.25, -s * 0.95, s * 0.4, -s * 0.85); ctx.stroke();
  } else if (kind === "lantern" || kind === "star") {
    ctx.strokeStyle = "rgba(255,255,255,0.5)"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, -s * 1.7); ctx.lineTo(0, -s * 0.75); ctx.stroke();
    ctx.fillStyle = color;
    ctx.shadowColor = color; ctx.shadowBlur = 22;
    if (kind === "lantern") {
      ctx.beginPath(); ctx.ellipse(0, 0, s * 0.62, s * 0.78, 0, 0, Math.PI * 2); ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = "rgba(0,0,0,0.25)";
      [-0.35, 0, 0.35].forEach((dx) => { ctx.beginPath(); ctx.ellipse(dx * s, 0, s * 0.2, s * 0.76, 0, 0, Math.PI * 2); ctx.stroke(); });
    } else {
      star(ctx, 0, 0, s * 0.85, s * 0.38);
    }
  } else if (kind === "shell") {
    ctx.fillStyle = color;
    ctx.beginPath(); ctx.arc(0, s * 0.35, s * 0.8, Math.PI, Math.PI * 2); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.75)"; ctx.lineWidth = 3;
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath(); ctx.moveTo(0, s * 0.35); ctx.lineTo(i * s * 0.34, -s * 0.38 + Math.abs(i) * s * 0.12); ctx.stroke();
    }
  } else if (kind === "book") {
    ctx.fillStyle = color; ctx.fillRect(-s * 0.55, -s * 0.85, s * 1.1, s * 1.5);
    ctx.fillStyle = "#fdf6e3"; ctx.fillRect(-s * 0.42, -s * 0.72, s * 0.84, s * 1.24);
    ctx.strokeStyle = "rgba(90,70,50,0.6)"; ctx.lineWidth = 2;
    for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-s * 0.3, -s * 0.45 + i * s * 0.26); ctx.lineTo(s * 0.3, -s * 0.45 + i * s * 0.26); ctx.stroke(); }
    ctx.fillStyle = color; ctx.fillRect(-s * 0.55, -s * 0.85, s * 0.16, s * 1.5);
  } else if (kind === "snowman") {
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.arc(0, s * 0.3, s * 0.62, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(0, -s * 0.55, s * 0.44, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = color; ctx.fillRect(-s * 0.42, -s * 0.28, s * 0.84, s * 0.2);
    ctx.fillStyle = "#2d3436";
    [-0.15, 0.15].forEach((dx) => { ctx.beginPath(); ctx.arc(dx * s, -s * 0.65, s * 0.06, 0, Math.PI * 2); ctx.fill(); });
    ctx.fillStyle = "#e67e22";
    ctx.beginPath(); ctx.moveTo(0, -s * 0.52); ctx.lineTo(s * 0.42, -s * 0.45); ctx.lineTo(0, -s * 0.4); ctx.closePath(); ctx.fill();
  } else if (kind === "cactus") {
    ctx.fillStyle = color;
    ctx.beginPath(); ctx.roundRect(-s * 0.26, -s * 0.95, s * 0.52, s * 1.6, s * 0.26); ctx.fill();
    ctx.beginPath(); ctx.roundRect(s * 0.26, -s * 0.55, s * 0.42, s * 0.3, s * 0.15); ctx.fill();
    ctx.beginPath(); ctx.roundRect(s * 0.48, -s * 0.95, s * 0.3, s * 0.7, s * 0.15); ctx.fill();
    ctx.fillStyle = "#fd79a8";
    ctx.beginPath(); ctx.arc(0, -s * 1.02, s * 0.18, 0, Math.PI * 2); ctx.fill();
  } else if (kind === "gear") {
    ctx.fillStyle = color;
    for (let i = 0; i < 8; i++) {
      ctx.save(); ctx.rotate((i / 8) * Math.PI * 2 + t / 4000);
      ctx.fillRect(-s * 0.14, -s * 0.92, s * 0.28, s * 0.4);
      ctx.restore();
    }
    ctx.beginPath(); ctx.arc(0, 0, s * 0.68, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#2d3436";
    ctx.beginPath(); ctx.arc(0, 0, s * 0.28, 0, Math.PI * 2); ctx.fill();
  } else if (kind === "butterfly") {
    const flap = 0.55 + Math.abs(Math.sin(t / 260 + item.x * 20)) * 0.45;
    ctx.fillStyle = color;
    [-1, 1].forEach((dir) => {
      ctx.beginPath(); ctx.ellipse(dir * s * 0.5 * flap, -s * 0.3, s * 0.52, s * 0.34, dir * -0.5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(dir * s * 0.42 * flap, s * 0.28, s * 0.4, s * 0.28, dir * 0.5, 0, Math.PI * 2); ctx.fill();
    });
    ctx.fillStyle = "#2d3436";
    ctx.beginPath(); ctx.ellipse(0, 0, s * 0.13, s * 0.55, 0, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}
