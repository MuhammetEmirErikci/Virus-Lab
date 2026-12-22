/* ============================================================
   Virüs Lab — canvas simülasyonları
   Muhammet Emir Erikci tarafından üretilen zararsız simülasyon.

   Bu dosyadaki her çizim yalnızca görsel bir animasyondur.
   Hiçbir dosya, ağ, sistem çağrısı veya gerçek zararlı kod içermez.
   Her simülasyon, yalnızca zamana (t) bağlı saf bir çizim fonksiyonudur;
   bu yüzden "Durdur" animasyonu anında dondurur, "Başlat" kaldığı yerden sürdürür.
   ============================================================ */

const SW = 960;
const SH = 420;
const TAU = Math.PI * 2;
const S = STEP_SECONDS; // 4.2 sn

const COL = {
  cyan: "#22e6ff",
  blue: "#5b8cff",
  purple: "#a66bff",
  pink: "#ff4fd8",
  red: "#ff4d6d",
  amber: "#ffb547",
  green: "#3cf2a4",
  text: "#eaf4ff",
  dim: "#8ea3c8",
  dim2: "#5f7096",
};

const FONT = '"Segoe UI", "Trebuchet MS", system-ui, sans-serif';
const MONO = '"Cascadia Code", Consolas, "Courier New", monospace';

/* ---------- küçük matematik yardımcıları ---------- */
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, u) => a + (b - a) * u;
const frac = (x) => x - Math.floor(x);
const seg = (t, a, b) => clamp((t - a) / (b - a));
const ease = (u) => u * u * (3 - 2 * u);
const easeOut = (u) => 1 - Math.pow(1 - u, 3);
const easeIn = (u) => u * u * u;
const backOut = (u) => {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  const v = u - 1;
  return 1 + c3 * v * v * v + c1 * v * v;
};
const hash = (n) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};
const hexA = (hex, a) =>
  hex + Math.round(clamp(a) * 255).toString(16).padStart(2, "0");

/* ---------- küçük çizim yardımcıları ---------- */
function rr(c, x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}
function fillRR(c, x, y, w, h, r, fill) {
  rr(c, x, y, w, h, r);
  c.fillStyle = fill;
  c.fill();
}
function strokeRR(c, x, y, w, h, r, stroke, lw = 1.5) {
  rr(c, x, y, w, h, r);
  c.strokeStyle = stroke;
  c.lineWidth = lw;
  c.stroke();
}
function glow(c, color, blur) {
  c.shadowColor = color;
  c.shadowBlur = blur;
}
function noGlow(c) {
  c.shadowBlur = 0;
  c.shadowColor = "transparent";
}
function text(c, str, x, y, o = {}) {
  const size = o.size || 14;
  c.save();
  c.globalAlpha *= o.alpha === undefined ? 1 : o.alpha;
  c.font = `${o.weight || 600} ${size}px ${o.mono ? MONO : FONT}`;
  c.fillStyle = o.color || COL.text;
  c.textAlign = o.align || "left";
  c.textBaseline = "middle";
  c.fillText(str, x, y);
  c.restore();
}
function panel(c, x, y, w, h, r, border, fill) {
  fillRR(c, x, y, w, h, r, fill || "rgba(12,20,44,0.84)");
  strokeRR(c, x, y, w, h, r, border || "rgba(118,152,255,0.24)", 1.2);
}
function pill(c, str, cx, cy, color, o = {}) {
  const size = o.size || 11;
  c.save();
  c.font = `700 ${size}px ${FONT}`;
  const w = c.measureText(str).width + 24;
  const h = o.h || 26;
  const x = o.align === "right" ? cx - w : o.align === "left" ? cx : cx - w / 2;
  const y = cy - h / 2;
  fillRR(c, x, y, w, h, h / 2, o.fill || "rgba(8,13,28,0.82)");
  c.globalAlpha = 0.75;
  strokeRR(c, x, y, w, h, h / 2, color, 1.2);
  c.globalAlpha = 1;
  c.fillStyle = color;
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillText(str, x + w / 2, cy + 0.5);
  c.restore();
  return w;
}
function bg(c) {
  noGlow(c);
  c.save();
  c.setLineDash([]);
  const g = c.createLinearGradient(0, 0, SW, SH);
  g.addColorStop(0, "#070b1a");
  g.addColorStop(0.55, "#090f24");
  g.addColorStop(1, "#0c0a22");
  c.fillStyle = g;
  c.fillRect(0, 0, SW, SH);
  c.strokeStyle = "rgba(100,140,255,0.06)";
  c.lineWidth = 1;
  for (let x = 24; x < SW; x += 48) {
    c.beginPath();
    c.moveTo(x, 0);
    c.lineTo(x, SH);
    c.stroke();
  }
  for (let y = 20; y < SH; y += 44) {
    c.beginPath();
    c.moveTo(0, y);
    c.lineTo(SW, y);
    c.stroke();
  }
  // köşe vinyetleri
  const v = c.createRadialGradient(SW / 2, SH / 2, SH * 0.35, SW / 2, SH / 2, SW * 0.72);
  v.addColorStop(0, "rgba(0,0,0,0)");
  v.addColorStop(1, "rgba(0,0,0,0.45)");
  c.fillStyle = v;
  c.fillRect(0, 0, SW, SH);
  c.restore();
}
function quad(p0, p1, p2, u) {
  const a = (1 - u) * (1 - u);
  const b = 2 * (1 - u) * u;
  const d = u * u;
  return [a * p0[0] + b * p1[0] + d * p2[0], a * p0[1] + b * p1[1] + d * p2[1]];
}
function cubic(p0, p1, p2, p3, u) {
  const a = Math.pow(1 - u, 3);
  const b = 3 * Math.pow(1 - u, 2) * u;
  const d = 3 * (1 - u) * u * u;
  const e = u * u * u;
  return [
    a * p0[0] + b * p1[0] + d * p2[0] + e * p3[0],
    a * p0[1] + b * p1[1] + d * p2[1] + e * p3[1],
  ];
}

/* ============================================================
   1) TRUVA ATI — zararsız görünen paketten çıkan gizli kod
   ============================================================ */
function imp(c, x, y, s, alpha = 1) {
  c.save();
  c.globalAlpha *= alpha;
  c.translate(x, y);
  c.scale(s, s);
  glow(c, COL.red, 18);
  c.fillStyle = "#ff4d6d";
  c.beginPath();
  c.moveTo(-17, 13);
  c.quadraticCurveTo(-21, -14, 0, -17);
  c.quadraticCurveTo(21, -14, 17, 13);
  c.quadraticCurveTo(9, 20, 6, 11);
  c.quadraticCurveTo(0, 20, -6, 11);
  c.quadraticCurveTo(-9, 20, -17, 13);
  c.closePath();
  c.fill();
  noGlow(c);
  c.fillStyle = "#140812";
  c.beginPath();
  c.arc(-6.5, -4, 3.6, 0, TAU);
  c.arc(6.5, -4, 3.6, 0, TAU);
  c.fill();
  c.fillStyle = "#ffe3e8";
  c.beginPath();
  c.arc(-6.5, -4, 1.5, 0, TAU);
  c.arc(6.5, -4, 1.5, 0, TAU);
  c.fill();
  c.restore();
}

function parcel(c, x, y, open, t) {
  c.save();
  c.translate(x, y);
  // gövde
  glow(c, COL.cyan, 10);
  fillRR(c, -30, -16, 60, 40, 8, "#15305f");
  noGlow(c);
  strokeRR(c, -30, -16, 60, 40, 8, hexA(COL.cyan, 0.75), 1.8);
  // kırmızı kurdele
  c.fillStyle = hexA(COL.pink, 0.9);
  c.fillRect(-4, -16, 8, 40);
  // etiket
  text(c, "ÜCRETSİZ", 0, 3, { size: 8.5, weight: 800, color: "#e8f7ff", align: "center" });
  text(c, "OYUN", 0, 14, { size: 8.5, weight: 800, color: "#e8f7ff", align: "center" });
  // kapak (açılınca yukarı ve yana devrilir)
  c.save();
  c.translate(-4, -22);
  c.rotate(-0.5 * open);
  c.translate(0, -14 * open);
  fillRR(c, -36, -9, 72, 15, 5, "#1f4488");
  strokeRR(c, -36, -9, 72, 15, 5, hexA(COL.cyan, 0.85), 1.8);
  c.fillStyle = hexA(COL.pink, 0.9);
  c.fillRect(-4, -9, 8, 15);
  c.restore();
  // kurdele fiyonu
  c.fillStyle = COL.pink;
  c.beginPath();
  c.ellipse(-9, -24 - 14 * open, 8, 4.5, -0.4, 0, TAU);
  c.ellipse(9, -24 - 14 * open, 8, 4.5, 0.4, 0, TAU);
  c.fill();
  c.restore();
}

function simTrojan(c, t) {
  bg(c);
  const p0 = ease(seg(t, 0, S));
  const p1 = ease(seg(t, S, 2 * S));

  // --- internet bulutu
  glow(c, COL.cyan, 16);
  c.fillStyle = "#0f2148";
  c.beginPath();
  c.arc(72, 206, 20, 0, TAU);
  c.arc(100, 190, 28, 0, TAU);
  c.arc(130, 206, 21, 0, TAU);
  c.rect(72, 204, 58, 22);
  c.fill();
  noGlow(c);
  text(c, "İNTERNET", 102, 254, { size: 10.5, weight: 700, color: COL.dim, align: "center" });
  // indirme oku
  const bob = Math.sin(t * 3) * 3;
  c.strokeStyle = hexA(COL.cyan, 0.7);
  c.lineWidth = 2;
  c.beginPath();
  c.moveTo(102, 158 + bob);
  c.lineTo(102, 132 + bob);
  c.moveTo(94, 140 + bob);
  c.lineTo(102, 132 + bob);
  c.lineTo(110, 140 + bob);
  c.stroke();
  text(c, "indiriliyor", 102, 118, { size: 10, color: COL.dim2, align: "center", weight: 600 });

  // --- yol
  c.save();
  c.setLineDash([6, 8]);
  c.lineDashOffset = -t * 26;
  c.strokeStyle = "rgba(118,152,255,0.28)";
  c.lineWidth = 1.6;
  c.beginPath();
  c.moveTo(156, 214);
  c.lineTo(600, 214);
  c.stroke();
  c.restore();

  // --- güvenlik kontrolü (kapı)
  const passP = seg(t, 4.6, 7.0);
  const passed = t >= 7.0;
  const scanCol = passP > 0.05 && !passed ? COL.amber : passed ? COL.green : COL.cyan;
  text(c, "GÜVENLİK KONTROLÜ", 372, 84, { size: 10, weight: 700, color: COL.dim, align: "center" });
  fillRR(c, 332, 102, 80, 16, 8, "#12224a");
  strokeRR(c, 332, 102, 80, 16, 8, hexA(scanCol, 0.7), 1.6);
  fillRR(c, 338, 118, 11, 200, 5, "#13264f");
  fillRR(c, 395, 118, 11, 200, 5, "#13264f");
  strokeRR(c, 338, 118, 11, 200, 5, hexA(scanCol, 0.65), 1.5);
  strokeRR(c, 395, 118, 11, 200, 5, hexA(scanCol, 0.65), 1.5);
  // tarayıcı ışın
  const beamA = 0.35 + 0.3 * Math.sin(t * 7);
  glow(c, scanCol, 16);
  c.strokeStyle = hexA(scanCol, passed ? 0.4 : beamA);
  c.lineWidth = 2.5;
  c.beginPath();
  c.moveTo(372, 124);
  c.lineTo(372, 312);
  c.stroke();
  noGlow(c);
  const gateLabel = passed ? "GEÇTİ ✓" : t > 4.4 ? "TARANIYOR…" : "BEKLİYOR";
  pill(c, gateLabel, 372, 344, scanCol, { size: 10.5 });

  // --- monitör
  fillRR(c, 620, 58, 280, 190, 16, "#0b1633");
  glow(c, COL.cyan, 12);
  strokeRR(c, 620, 58, 280, 190, 16, hexA(COL.cyan, 0.5), 1.6);
  noGlow(c);
  fillRR(c, 636, 74, 248, 142, 10, "#060e24");
  strokeRR(c, 636, 74, 248, 142, 10, "rgba(118,152,255,0.22)", 1);
  fillRR(c, 738, 248, 44, 14, 4, "#12224a");
  fillRR(c, 704, 262, 112, 8, 4, "#12224a");

  if (t < 11.4) {
    text(c, "ÜCRETSİZ OYUN", 760, 118, { size: 17, weight: 800, color: COL.amber, align: "center" });
    text(c, "kuruluyor…", 760, 146, { size: 12, color: COL.dim, align: "center" });
    fillRR(c, 678, 168, 164, 8, 4, "rgba(255,255,255,0.08)");
    const ip = ease(seg(t, 0.6, 9.0));
    glow(c, COL.amber, 8);
    fillRR(c, 678, 168, Math.max(8, 164 * ip), 8, 4, COL.amber);
    noGlow(c);
    text(c, "%" + Math.round(ip * 100), 760, 194, { size: 11, color: COL.dim, align: "center", mono: true });
  } else {
    const pop = clamp((t - 11.4) / 0.35);
    c.save();
    c.translate(760, 132);
    c.scale(0.85 + 0.15 * backOut(pop), 0.85 + 0.15 * backOut(pop));
    glow(c, COL.green, 14);
    c.beginPath();
    c.arc(0, 0, 24, 0, TAU);
    c.fillStyle = hexA(COL.green, 0.16);
    c.fill();
    c.strokeStyle = COL.green;
    c.lineWidth = 2.5;
    c.stroke();
    noGlow(c);
    c.strokeStyle = COL.green;
    c.lineWidth = 3;
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(-10, 1);
    c.lineTo(-3, 8);
    c.lineTo(11, -7);
    c.stroke();
    c.restore();
    text(c, "Her şey normal", 760, 178, { size: 16, weight: 800, color: "#d9ffef", align: "center" });
    text(c, "sistem sağlıklı ✓", 760, 198, { size: 11, color: COL.dim, align: "center" });
    // ekranın köşesindeki gizli kırmızı ajan nabzı
    const pa = 0.35 + 0.45 * Math.abs(Math.sin(t * 2.2));
    glow(c, COL.red, 10);
    c.beginPath();
    c.arc(868, 204, 4, 0, TAU);
    c.fillStyle = hexA(COL.red, pa);
    c.fill();
    noGlow(c);
  }

  // --- raf / perde arkası
  c.strokeStyle = "rgba(118,152,255,0.34)";
  c.lineWidth = 2;
  c.beginPath();
  c.moveTo(560, 298);
  c.lineTo(930, 298);
  c.stroke();
  text(c, "PERDE ARKASI — ARKA PLAN İŞLEMLERİ", 564, 316, { size: 9.5, weight: 700, color: COL.dim2 });

  const backA = seg(t, 12.6, 13.4);
  if (backA > 0) {
    c.save();
    c.globalAlpha = backA;
    const rows = ["Belgeler", "Şifreler", "Kişiler"];
    rows.forEach((name, i) => {
      const y = 340 + i * 22;
      text(c, name, 566, y, { size: 11, weight: 600, color: "#cfe0ff" });
      fillRR(c, 650, y - 5, 130, 10, 5, "rgba(255,255,255,0.07)");
      const rp = ease(seg(t, 13.0 + i * 0.9, 15.4 + i * 0.9));
      if (rp > 0) {
        glow(c, COL.red, 8);
        fillRR(c, 650, y - 5, Math.max(6, 130 * rp), 10, 5, COL.red);
        noGlow(c);
      }
      text(c, rp >= 1 ? "kopyalandı ✓" : rp > 0 ? "kopyalanıyor…" : "bekliyor", 876, y, {
        size: 9.5,
        color: rp >= 1 ? COL.red : COL.dim,
        align: "right",
        weight: 700,
      });
    });
    // saldırgan düğümü
    const sx = 908;
    glow(c, COL.red, 12);
    c.beginPath();
    c.arc(sx, 362, 17, 0, TAU);
    c.fillStyle = "#2a0c1a";
    c.fill();
    noGlow(c);
    c.strokeStyle = COL.red;
    c.lineWidth = 1.8;
    c.stroke();
    c.beginPath();
    c.arc(sx - 6, 360, 2.6, 0, TAU);
    c.arc(sx + 6, 360, 2.6, 0, TAU);
    c.fillStyle = "#ffd0da";
    c.fill();
    c.strokeStyle = "#ffd0da";
    c.lineWidth = 1.4;
    c.beginPath();
    c.moveTo(sx - 6, 370);
    c.lineTo(sx + 6, 370);
    c.stroke();
    c.restore();
  }

  // --- paket ve içinden çıkan ajan
  let px, py;
  if (t < S) {
    px = lerp(196, 372, ease(seg(t, 0.2, S - 0.2)));
    py = 214;
  } else {
    px = lerp(372, 596, p1);
    py = lerp(214, 270, p1);
  }
  const open = ease(seg(t, 9.0, 9.7));

  if (t < 9.9) {
    parcel(c, px, py, open, t);
  } else if (t < 11.5) {
    // ajan paketten çıkıp ekrana atlıyor
    const u = ease(seg(t, 9.9, 11.5));
    const [ix, iy] = quad([596, 250], [560, 116], [760, 142], u);
    parcel(c, 596, 270, 1, t);
    c.save();
    c.globalAlpha = 1;
    // iz
    for (let k = 1; k <= 4; k++) {
      const [tx, ty] = quad([596, 250], [560, 116], [760, 142], clamp(u - k * 0.05));
      c.beginPath();
      c.arc(tx, ty, 5 - k, 0, TAU);
      c.fillStyle = hexA(COL.red, 0.22 - k * 0.045);
      c.fill();
    }
    c.restore();
    imp(c, ix, iy, 1.05, 1);
  } else {
    parcel(c, 596, 270, 1, t);
  }
}

/* ============================================================
   2) SOLUCAN — ağda kendi kendine yayılma
   ============================================================ */
const WN = [
  [150, 216], [306, 104], [306, 316], [466, 212], [466, 86], [466, 352],
  [636, 108], [636, 316], [806, 214], [806, 98], [806, 346],
];
const WE = [
  [0, 1], [0, 2], [1, 3], [2, 3], [1, 4], [2, 5], [4, 3], [5, 3], [4, 6],
  [5, 7], [3, 6], [3, 7], [6, 8], [7, 8], [4, 9], [6, 9], [7, 10], [8, 10],
];
const WPARENT = [-1, 0, 0, 1, 1, 2, 4, 5, 6, 4, 7];
const WT = [0.4, 7.4, 7.4, 12.0, 12.0, 12.0, 15.4, 15.4, 18.6, 19.2, 19.8];

function simWorm(c, t) {
  bg(c);
  const infected = WT.filter((x) => x <= t).length;
  const all = infected === WN.length;

  // HUD
  panel(c, 22, 18, 268, 58, 14, hexA(COL.cyan, 0.3));
  text(c, "ETKİLENEN CİHAZ", 38, 36, { size: 10, weight: 700, color: COL.dim });
  text(c, `${infected} / ${WN.length}`, 274, 36, {
    size: 12.5, weight: 700, color: all ? COL.red : COL.cyan, align: "right", mono: true,
  });
  fillRR(c, 38, 50, 236, 8, 4, "rgba(255,255,255,0.08)");
  if (infected > 0) {
    glow(c, COL.red, 10);
    fillRR(c, 38, 50, Math.max(8, (236 * infected) / WN.length), 8, 4, all ? COL.red : "#ff7a93");
    noGlow(c);
  }

  // üst bilgi
  pill(c, all ? "AĞ TAMAMEN ETKİLENDİ" : t > 4.2 ? "SOLUCAN YAYILIYOR…" : "AĞ İZLENİYOR", 480, 30, all ? COL.red : t > 4.2 ? COL.amber : COL.dim, { size: 10.5 });
  text(c, "AĞ HARİTASI • 11 CİHAZ", 938, 34, { size: 10.5, weight: 700, color: COL.dim, align: "right" });

  // tarama dalgaları (adım 2)
  if (t >= 4.2 && t <= 8.4) {
    for (let k = 0; k < 3; k++) {
      const u = frac((t - 4.2) * 0.5 + k / 3);
      c.beginPath();
      c.arc(WN[0][0], WN[0][1], 28 + u * 300, 0, TAU);
      c.strokeStyle = hexA(COL.cyan, (1 - u) * 0.34);
      c.lineWidth = 2;
      c.stroke();
    }
  }

  // bağlantılar
  c.lineWidth = 1.6;
  for (const [a, b] of WE) {
    const both = WT[a] <= t && WT[b] <= t;
    c.strokeStyle = both ? "rgba(255,100,135,0.42)" : "rgba(110,150,255,0.16)";
    c.beginPath();
    c.moveTo(WN[a][0], WN[a][1]);
    c.lineTo(WN[b][0], WN[b][1]);
    c.stroke();
  }

  // yayılan kopya paketleri
  for (let i = 1; i < WN.length; i++) {
    const t0 = WT[i] - 1.5;
    if (t >= t0 && t < WT[i]) {
      const p = WN[WPARENT[i]];
      const q = WN[i];
      const prog = (t - t0) / 1.5;
      for (let k = 0; k < 3; k++) {
        const u = clamp(prog * 1.3 - k * 0.16);
        if (u <= 0 || u >= 1) continue;
        const x = lerp(p[0], q[0], u);
        const y = lerp(p[1], q[1], u);
        glow(c, COL.pink, 12);
        c.beginPath();
        c.arc(x, y, 4.2, 0, TAU);
        c.fillStyle = k === 0 ? "#ff9db0" : hexA(COL.pink, 0.75 - k * 0.16);
        c.fill();
        noGlow(c);
      }
    }
  }

  // düğümler
  WN.forEach(([x, y], i) => {
    const inf = WT[i] <= t;
    const age = t - WT[i];
    if (inf && age < 0.9) {
      const u = age / 0.9;
      c.beginPath();
      c.arc(x, y, 26 + u * 36, 0, TAU);
      c.strokeStyle = hexA(COL.red, (1 - u) * 0.85);
      c.lineWidth = 3 * (1 - u) + 0.5;
      c.stroke();
    }
    if (inf) {
      const r = 26 + 3 * Math.sin(t * 4 + i);
      glow(c, COL.red, 14);
      c.beginPath();
      c.arc(x, y, r, 0, TAU);
      c.fillStyle = "#2a0e1d";
      c.fill();
      noGlow(c);
      c.strokeStyle = COL.red;
      c.lineWidth = 2.2;
      c.stroke();
    } else {
      glow(c, COL.cyan, 8);
      c.beginPath();
      c.arc(x, y, 26, 0, TAU);
      c.fillStyle = "#0c1a3a";
      c.fill();
      noGlow(c);
      c.strokeStyle = hexA(COL.cyan, 0.55 + 0.2 * Math.sin(t * 2 + i));
      c.lineWidth = 1.8;
      c.stroke();
    }
    const ic = inf ? "#ff9db0" : "#9fe9ff";
    strokeRR(c, x - 11, y - 10, 22, 14, 2.5, ic, 1.6);
    c.fillStyle = ic;
    c.fillRect(x - 4, y + 5, 8, 2.6);
    c.fillRect(x - 8, y + 7.8, 16, 2);
    text(c, `PC ${i + 1}`, x, y + 42, {
      size: 10.5, weight: 600, color: inf ? "#ffb3c1" : COL.dim, align: "center", mono: true,
    });
    if (inf) {
      glow(c, COL.red, 8);
      c.beginPath();
      c.arc(x + 18, y - 18, 4.2, 0, TAU);
      c.fillStyle = COL.red;
      c.fill();
      noGlow(c);
    }
  });
}
