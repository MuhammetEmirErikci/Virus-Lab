/* Virüs Lab — canvas simülasyonları (3/4): Kök Kiti, Tuş Kaydedici, Botnet */

/* ============================================================
   6) KÖK KİTİ — katmanların derinine gizlenme
   ============================================================ */
const RK_LAYERS = [
  { name: "Uygulamalar", y: 74 },
  { name: "Çekirdek (Kernel)", y: 150 },
  { name: "Sürücüler", y: 226 },
  { name: "Donanım", y: 302 },
];
const RK_TARGETS = [[170, 103], [380, 255], [150, 331]];

function hexPath(c, cx, cy, r) {
  c.beginPath();
  for (let k = 0; k < 6; k++) {
    const a = (Math.PI / 180) * (60 * k - 30);
    const x = cx + r * Math.cos(a);
    const y = cy + r * Math.sin(a);
    if (k === 0) c.moveTo(x, y);
    else c.lineTo(x, y);
  }
  c.closePath();
}

function simRootkit(c, t) {
  bg(c);
  const p0 = ease(seg(t, 0, S));
  const p1 = ease(seg(t, S, 2 * S));
  const hidden = ease(seg(t, 8.4, 9.4));
  const doorP = ease(seg(t, 12.8, 13.5));

  // --- katmanlar
  RK_LAYERS.forEach((L, i) => {
    const hot = i === 1 && t > S;
    const y = L.y;
    fillRR(c, 60, y, 440, 58, 12, hot ? "rgba(28,18,58,0.88)" : "rgba(14,26,58,0.82)");
    strokeRR(c, 60, y, 440, 58, 12, hot ? hexA(COL.purple, 0.55 + 0.15 * Math.sin(t * 3)) : "rgba(118,152,255,0.26)", 1.3);
    text(c, L.name, 78, y + 21, { size: 12.5, weight: 700, color: hot ? "#efe4ff" : "#dbe8ff" });
    text(c, "Katman " + (i + 1), 78, y + 41, { size: 9.5, weight: 600, color: COL.dim2 });
    if (t >= 12.4) text(c, "temiz ✓", 486, y + 29, { size: 10, weight: 700, color: COL.green, align: "right" });
  });

  // --- çekirdekteki gizli kapı
  fillRR(c, 452, 159, 34, 40, 6, doorP > 0 ? "rgba(22,6,16,0.9)" : "rgba(10,14,30,0.6)");
  strokeRR(c, 452, 159, 34, 40, 6, hexA(COL.red, 0.35 + doorP * 0.5), 1.2);
  if (doorP < 1) {
    c.save();
    c.translate(466, 164);
    c.fillStyle = hexA(COL.red, 0.55);
    c.beginPath();
    c.moveTo(0, 0);
    c.lineTo(10 - 8 * doorP, 2 * doorP);
    c.lineTo(10 - 8 * doorP, 30 - 2 * doorP);
    c.lineTo(0, 30);
    c.closePath();
    c.fill();
    c.restore();
  }
  if (doorP > 0.1) {
    const da = 0.7 + 0.3 * Math.sin(t * 5);
    text(c, "gizli kapı", 494, 214, { size: 9.5, weight: 700, color: hexA(COL.red, da), align: "right" });
  }

  // --- gizli kapıdan giren diğer zararlılar
  RK_TARGETS.forEach((tg, i) => {
    const st = 13.2 + i * 0.9;
    const en = st + 0.9;
    if (t < st) return;
    if (t < en) {
      const u = ease(seg(t, st, en));
      const ctrl = [i === 0 ? 380 : i === 1 ? 470 : 430, i === 0 ? 90 : i === 1 ? 300 : 410];
      const [x, y] = quad([468, 180], ctrl, tg, u);
      glow(c, COL.red, 12);
      c.beginPath();
      c.arc(x, y, 5, 0, TAU);
      c.fillStyle = "#ff6b86";
      c.fill();
      noGlow(c);
      c.beginPath();
      c.arc(x, y, 9, 0, TAU);
      c.strokeStyle = hexA(COL.red, 0.4);
      c.lineWidth = 1.4;
      c.stroke();
    } else {
      const pa = 0.55 + 0.35 * Math.sin(t * 5 + i * 1.7);
      glow(c, COL.red, 10);
      c.beginPath();
      c.arc(tg[0], tg[1], 5, 0, TAU);
      c.fillStyle = hexA(COL.red, pa);
      c.fill();
      noGlow(c);
    }
  });

  // --- kök kiti
  let rx, ry;
  if (t < S) {
    rx = lerp(96, 250, p0);
    ry = lerp(34, 103, p0);
  } else {
    rx = 250;
    ry = lerp(103, 179, p1);
  }
  const rkA = t < 8.4 ? 1 : lerp(1, 0.2 + 0.08 * Math.sin(t * 3.5), hidden);
  c.save();
  c.globalAlpha = rkA;
  glow(c, COL.red, 16);
  c.beginPath();
  c.arc(rx, ry, 13, 0, TAU);
  c.fillStyle = "#ff4d6d";
  c.fill();
  noGlow(c);
  c.fillStyle = "#1a0610";
  c.beginPath();
  c.arc(rx - 4.5, ry - 2, 2.4, 0, TAU);
  c.arc(rx + 4.5, ry - 2, 2.4, 0, TAU);
  c.fill();
  c.restore();
  if (hidden > 0.05) {
    c.save();
    c.setLineDash([4, 4]);
    c.strokeStyle = hexA(COL.amber, 0.65 * hidden);
    c.lineWidth = 1.4;
    c.beginPath();
    c.arc(rx, ry, 17, 0, TAU);
    c.stroke();
    c.restore();
  }
  text(c, hidden > 0.5 ? "gizli" : "kök kiti", rx, ry - 25, {
    size: 10.5, weight: 700, color: hidden > 0.5 ? COL.amber : COL.red, align: "center", alpha: 0.65 + 0.35 * rkA,
  });

  // --- güvenlik taraması ışını
  if (t >= 8.4 && t <= 12.6) {
    const sx = 60 + 440 * ease(seg(t, 8.4, 12.4));
    const ba = Math.min(seg(t, 8.4, 9.0), 1 - seg(t, 12.0, 12.6));
    c.save();
    c.globalAlpha = ba;
    const g = c.createLinearGradient(sx - 24, 0, sx + 24, 0);
    g.addColorStop(0, "rgba(34,230,255,0)");
    g.addColorStop(0.5, "rgba(34,230,255,0.28)");
    g.addColorStop(1, "rgba(34,230,255,0)");
    c.fillStyle = g;
    c.fillRect(sx - 24, 66, 48, 302);
    c.strokeStyle = hexA(COL.cyan, 0.9);
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(sx, 68);
    c.lineTo(sx, 366);
    c.stroke();
    c.restore();
  }

  // --- görev yöneticisi paneli
  panel(c, 560, 58, 360, 316, 16, hexA(COL.purple, 0.32));
  text(c, "GÖREV YÖNETİCİSİ", 578, 82, { size: 11, weight: 700, color: COL.cyan });
  const stText = t >= 12.9 ? "gizli kapı açık" : t >= 8.4 ? "taranıyor…" : "hazır";
  const stCol = t >= 12.9 ? COL.red : t >= 8.4 ? COL.amber : COL.dim;
  text(c, stText, 902, 82, { size: 10, weight: 700, color: stCol, align: "right" });
  fillRR(c, 578, 96, 324, 6, 3, "rgba(255,255,255,0.08)");
  const sp = clamp((t - 8.4) / 3.8);
  if (sp > 0) {
    glow(c, COL.cyan, 8);
    fillRR(c, 578, 96, Math.max(6, 324 * sp), 6, 3, sp >= 1 ? COL.green : COL.cyan);
    noGlow(c);
  }

  const rows = ["tarayıcı.exe", "sistem.exe", "güncelleme.exe", "???", "ağ_hattı.exe"];
  const glyphs = ["T", "S", "G", "?", "A"];
  rows.forEach((name, i) => {
    const y = 118 + i * 42;
    const isGhost = i === 3;
    const checked = !isGhost && t >= 8.8 + i * 0.5;
    const reveal = isGhost ? seg(t, 12.6, 13.4) : 0;
    fillRR(c, 578, y, 324, 34, 9, isGhost && reveal > 0 ? "rgba(255,77,109,0.08)" : "rgba(255,255,255,0.035)");
    strokeRR(c, 578, y, 324, 34, 9, isGhost && reveal > 0 ? hexA(COL.red, 0.35 + 0.25 * Math.sin(t * 6)) : "rgba(118,152,255,0.14)", 1);
    const gc = isGhost ? (reveal > 0.3 ? COL.red : COL.dim2) : checked ? COL.green : COL.blue;
    fillRR(c, 588, y + 8, 18, 18, 5, hexA(gc, 0.18));
    text(c, glyphs[i], 597, y + 17.5, { size: 10.5, weight: 800, color: gc, align: "center", mono: true });
    const gx = isGhost ? Math.sin(t * 37) * 1.3 * reveal : 0;
    text(c, name, 616 + gx, y + 17.5, {
      size: 11.5, weight: 600, mono: true, color: isGhost ? (reveal > 0.3 ? "#ff9db0" : COL.dim2) : "#dbe8ff",
    });
    let st, sc;
    if (isGhost) {
      st = reveal > 0.3 ? "gizli süreç" : "kayıt yok";
      sc = reveal > 0.3 ? COL.red : COL.dim2;
    } else if (checked) {
      st = "Temiz ✓";
      sc = COL.green;
    } else if (t >= 8.4) {
      st = "taranıyor…";
      sc = COL.amber;
    } else {
      st = "—";
      sc = COL.dim2;
    }
    text(c, st, 890, y + 17.5, { size: 10.5, weight: 700, color: sc, align: "right" });
  });
  const foot = t >= 12.9 ? "Gizli kapı açıldı — fark edilmedi" : t >= 12.4 ? "Sonuç: Tehdit bulunamadı ✓" : t >= 8.4 ? "Güvenlik taraması sürüyor…" : "Sistem hazır. Tarama bekleniyor.";
  const footCol = t >= 12.9 ? COL.red : t >= 12.4 ? COL.green : t >= 8.4 ? COL.amber : COL.dim;
  text(c, foot, 578, 350, { size: 11, weight: 700, color: footCol });
  text(c, "Bu bir simülasyondur; gerçek tarama yapılmaz.", 578, 365, { size: 9, color: COL.dim2 });
}

/* ============================================================
   7) TUŞ KAYDEDİCİ — yazılanların gizli günlüğe düşmesi
   ============================================================ */
const KB_ROWS = [
  { keys: "QWERTYUIOP".split(""), x: 66 },
  { keys: "ASDFGHJKLŞ".split(""), x: 66 },
  { keys: "ZXCVBNMÖÇ".split(""), x: 116 },
];
const KB_Y = [110, 160, 210];
const KW = 44;
const KH = 44;
const KG = 6;
const TYPED = "merhaba dunya";
const KT0 = 4.6;
const KCI = 0.42;

function simKeylogger(c, t) {
  bg(c);
  const n = t < KT0 ? 0 : clamp(Math.floor((t - KT0) / KCI) + 1, 0, TYPED.length);
  const latest = n > 0 ? TYPED[n - 1] : null;
  const latestT = n > 0 ? KT0 + (n - 1) * KCI : -99;
  const flash = n > 0 && t - latestT < 0.3;

  // --- yazı alanı
  fillRR(c, 44, 26, 600, 40, 10, "rgba(8,14,30,0.86)");
  strokeRR(c, 44, 26, 600, 40, 10, hexA(COL.cyan, 0.35), 1.2);
  text(c, "Kullanıcı", 60, 46, { size: 11, weight: 600, color: COL.dim });
  c.fillStyle = "rgba(118,152,255,0.25)";
  c.fillRect(122, 35, 1, 22);
  if (n === 0) {
    text(c, "yazmaya başla…", 134, 46, { size: 14, color: COL.dim2 });
  } else {
    const shown = TYPED.slice(0, n);
    c.save();
    c.font = `700 15px ${MONO}`;
    const tw = c.measureText(shown).width;
    c.restore();
    text(c, shown, 134, 46, { size: 15, weight: 700, color: "#f2f9ff", mono: true });
    if (Math.floor(t * 2.5) % 2 === 0) {
      c.fillStyle = COL.cyan;
      c.fillRect(136 + tw, 35, 2, 22);
    }
  }

  // --- klavye
  panel(c, 44, 78, 600, 240, 16, hexA(COL.cyan, 0.28));
  text(c, "KLAVYE — kullanıcı yazıyor", 62, 97, { size: 10, weight: 700, color: COL.dim });
  text(c, "her tuş kaydediliyor", 626, 97, { size: 9.5, weight: 700, color: COL.pink, align: "right" });
  KB_ROWS.forEach((row, r) => {
    row.keys.forEach((k, i) => {
      const x = row.x + i * (KW + KG);
      const y = KB_Y[r];
      const pressed = flash && latest === k;
      if (pressed) glow(c, COL.amber, 14);
      fillRR(c, x, y, KW, KH, 8, pressed ? "#ffc857" : "#0e1a38");
      noGlow(c);
      strokeRR(c, x, y, KW, KH, 8, pressed ? "#ffe3a6" : "rgba(118,152,255,0.26)", pressed ? 1.8 : 1);
      text(c, k, x + KW / 2, y + KH / 2 + 1, { size: 13, weight: 700, color: pressed ? "#1a1204" : "#cfe0ff", align: "center" });
    });
  });
  const spacePressed = flash && latest === " ";
  if (spacePressed) glow(c, COL.amber, 14);
  fillRR(c, 116, 260, 444, 44, 8, spacePressed ? "#ffc857" : "#0e1a38");
  noGlow(c);
  strokeRR(c, 116, 260, 444, 44, 8, spacePressed ? "#ffe3a6" : "rgba(118,152,255,0.26)", spacePressed ? 1.8 : 1);
  text(c, "boşluk", 338, 283, { size: 10.5, weight: 700, color: spacePressed ? "#1a1204" : COL.dim2, align: "center" });

  // --- gizli günlük paneli
  panel(c, 660, 26, 268, 292, 16, hexA(COL.pink, 0.35));
  text(c, "keylog.txt — gizli günlük", 676, 48, { size: 11, weight: 700, color: COL.pink });
  c.beginPath();
  c.arc(909, 48, 3.5, 0, TAU);
  c.fillStyle = hexA(COL.red, 0.45 + 0.45 * Math.sin(t * 5));
  c.fill();
  c.strokeStyle = "rgba(118,152,255,0.18)";
  c.lineWidth = 1;
  c.beginPath();
  c.moveTo(676, 62);
  c.lineTo(912, 62);
  c.moveTo(676, 290);
  c.lineTo(912, 290);
  c.stroke();
  if (n === 0) {
    text(c, "henüz tuş yok…", 678, 84, { size: 11, color: COL.dim2, mono: true });
  }
  const start = Math.max(0, n - 11);
  for (let j = start; j < n; j++) {
    const row = j - start;
    const y = 82 + row * 20;
    const isLast = j === n - 1;
    const label = TYPED[j] === " " ? "boşluk" : TYPED[j];
    text(c, `[${pad2(j + 1)}] tuş: "${label}"`, 678, y, {
      size: 11.5, weight: 600, mono: true, color: isLast && flash ? "#ffe08a" : "#ffd0dd",
    });
  }
  text(c, "Kayıtlı tuş: " + n, 910, 304, { size: 10.5, weight: 700, color: COL.dim, align: "right", mono: true });

  // --- saldırgana gönderim
  panel(c, 70, 340, 300, 62, 14, hexA(COL.red, 0.4));
  text(c, "SALDIRGAN SUNUCUSU", 86, 357, { size: 10.5, weight: 700, color: COL.red });
  const up = ease(seg(t, 12.8, 15.8));
  const sent = Math.floor(TYPED.length * up);
  text(c, `${sent} / ${TYPED.length} tuş`, 354, 357, { size: 10.5, weight: 700, color: "#ffb3c1", align: "right", mono: true });
  fillRR(c, 86, 369, 200, 8, 4, "rgba(255,255,255,0.08)");
  if (up > 0) {
    glow(c, COL.red, 8);
    fillRR(c, 86, 369, Math.max(8, 200 * up), 8, 4, COL.red);
    noGlow(c);
  }
  const sendState = t >= 15.8 ? "tümü alındı ✓" : t >= 12.8 ? "veri alınıyor…" : "bekliyor…";
  const sendCol = t >= 15.8 ? COL.green : t >= 12.8 ? COL.amber : COL.dim2;
  text(c, sendState, 354, 389, { size: 9.5, weight: 700, color: sendCol, align: "right" });

  // gönderim yolu ve paketler
  c.save();
  c.setLineDash([5, 7]);
  c.strokeStyle = hexA(COL.red, 0.26);
  c.lineWidth = 1.5;
  c.beginPath();
  c.moveTo(676, 318);
  c.bezierCurveTo(620, 392, 480, 330, 370, 372);
  c.stroke();
  c.restore();
  if (t >= 12.8) {
    const active = t < 16.2 ? 1 : 0.45;
    for (let k = 0; k < 4; k++) {
      const u = frac((t - 12.8) * 0.8 + k / 4);
      const [x, y] = cubic([676, 318], [620, 392], [480, 330], [370, 372], u);
      const a = Math.sin(Math.PI * u) * active;
      if (a <= 0.02) continue;
      glow(c, COL.pink, 10);
      c.beginPath();
      c.arc(x, y, 5, 0, TAU);
      c.fillStyle = hexA(COL.pink, a);
      c.fill();
      noGlow(c);
    }
  }
}

/* ============================================================
   8) BOTNET AJANI — merkezden gelen komutla toplu saldırı
   ============================================================ */
const BOTS = Array.from({ length: 10 }, (_, i) => {
  const a = ((200 + (i * 140) / 9) * Math.PI) / 180;
  return [480 + 390 * Math.cos(a), 300 + 180 * Math.sin(a)];
});
const bLinkT = (i) => 4.5 + i * 0.3;

function simBotnet(c, t) {
  bg(c);
  const attack = t >= 12.6;
  const linkedN = BOTS.filter((_, i) => t >= bLinkT(i) + 0.35).length;
  const load = ease(seg(t, 13.0, 19.2));

  // --- merkezden botlara bağlantılar
  BOTS.forEach(([bx, by], i) => {
    const lp = ease(seg(t, bLinkT(i), bLinkT(i) + 0.7));
    if (lp <= 0) return;
    const ex = lerp(480, bx, lp);
    const ey = lerp(56, by, lp);
    c.strokeStyle = attack ? `rgba(255,95,140,${0.3 + 0.22 * Math.sin(t * 7 + i)})` : "rgba(166,107,255,0.4)";
    c.lineWidth = attack ? 1.8 : 1.4;
    c.beginPath();
    c.moveTo(480, 56);
    c.lineTo(ex, ey);
    c.stroke();
    if (lp >= 1) {
      const u = frac(t * 0.55 + i * 0.13);
      glow(c, attack ? COL.red : COL.purple, 8);
      c.beginPath();
      c.arc(lerp(480, bx, u), lerp(56, by, u), 2.8, 0, TAU);
      c.fillStyle = attack ? "#ffb3c1" : "#d9c2ff";
      c.fill();
      noGlow(c);
    }
  });

  // --- botlardan hedefe saldırı ışınları
  if (attack) {
    BOTS.forEach(([bx, by], i) => {
      c.strokeStyle = `rgba(255,77,109,${0.16 + 0.3 * load})`;
      c.lineWidth = 1.5;
      c.beginPath();
      c.moveTo(bx, by);
      c.lineTo(480, 344);
      c.stroke();
      for (let k = 0; k < 2; k++) {
        const u = frac(t * 1.3 + i * 0.17 + k / 2);
        glow(c, COL.pink, 10);
        c.beginPath();
        c.arc(lerp(bx, 480, u), lerp(by, 344, u), 3.4, 0, TAU);
        c.fillStyle = k === 0 ? "#ffd0da" : hexA(COL.pink, 0.8);
        c.fill();
        noGlow(c);
      }
    });
  }

  // --- botlar
  BOTS.forEach(([x, y], i) => {
    const linked = t >= bLinkT(i) + 0.35;
    const r = 18 + (attack ? 1.8 * Math.sin(t * 9 + i) : 0);
    let fill, strokeC, ic;
    if (attack) {
      fill = "#3a0f22";
      strokeC = COL.red;
      ic = "#ffc2cf";
    } else if (linked) {
      fill = "#1e1640";
      strokeC = COL.purple;
      ic = "#d9c8ff";
    } else {
      fill = "#101d3d";
      strokeC = "rgba(118,152,255,0.35)";
      ic = "#7f96bd";
    }
    if (attack || linked) glow(c, attack ? COL.red : COL.purple, 10);
    c.beginPath();
    c.arc(x, y, r, 0, TAU);
    c.fillStyle = fill;
    c.fill();
    noGlow(c);
    c.strokeStyle = strokeC;
    c.lineWidth = attack || linked ? 2 : 1.5;
    c.stroke();
    // robot yüzü
    strokeRR(c, x - 8, y - 6, 16, 13, 3.5, ic, 1.6);
    c.beginPath();
    c.arc(x - 3.5, y + 0.5, 1.5, 0, TAU);
    c.arc(x + 3.5, y + 0.5, 1.5, 0, TAU);
    c.fillStyle = ic;
    c.fill();
    c.beginPath();
    c.moveTo(x, y - 6);
    c.lineTo(x, y - 10);
    c.stroke();
    if (linked) {
      glow(c, COL.red, 8);
      c.beginPath();
      c.arc(x + 13, y - 13, 3.8, 0, TAU);
      c.fillStyle = hexA(COL.red, 0.65 + 0.35 * Math.sin(t * 6 + i));
      c.fill();
      noGlow(c);
    }
  });

  // --- merkez sunucu
  const hubCol = attack ? COL.red : COL.purple;
  text(c, "MERKEZ SUNUCU", 480, 16, { size: 10.5, weight: 700, color: COL.dim, align: "center" });
  glow(c, hubCol, 20);
  hexPath(c, 480, 56, attack ? 31 + 2 * Math.sin(t * 8) : 30);
  c.fillStyle = attack ? "#38101f" : "#1a1140";
  c.fill();
  noGlow(c);
  hexPath(c, 480, 56, 30);
  c.strokeStyle = hubCol;
  c.lineWidth = 2.2;
  c.stroke();
  [-9, -1, 7].forEach((dy) => {
    strokeRR(c, 468, 56 + dy - 2, 24, 7, 2, attack ? "#ffc2cf" : "#e2d2ff", 1.4);
    c.beginPath();
    c.arc(472, 56 + dy + 1.5, 1.2, 0, TAU);
    c.fillStyle = attack ? "#ffc2cf" : "#e2d2ff";
    c.fill();
  });

  // --- hedef sunucu
  const shake = load > 0.75 ? Math.sin(t * 38) * 2.2 * load : 0;
  const tx = 480 + shake;
  const ty = 371;
  const tw = 260, th = 66;
  const rC = Math.round(lerp(14, 70, load));
  const gC = Math.round(lerp(26, 12, load));
  const bC = Math.round(lerp(58, 32, load));
  fillRR(c, tx - tw / 2, ty - th / 2, tw, th, 14, `rgba(${rC},${gC},${bC},0.94)`);
  if (load > 0.05) glow(c, COL.red, 14);
  strokeRR(c, tx - tw / 2, ty - th / 2, tw, th, 14, load > 0.45 ? hexA(COL.red, 0.6 + 0.35 * load) : hexA(COL.cyan, 0.55), 1.8);
  noGlow(c);
  text(c, "HEDEF SUNUCU", tx, ty - 16, { size: 10.5, weight: 700, color: load > 0.45 ? "#ffd0da" : COL.dim, align: "center" });
  fillRR(c, tx - 82, ty - 5, 164, 8, 4, "rgba(255,255,255,0.09)");
  if (load > 0) {
    glow(c, COL.red, 8);
    fillRR(c, tx - 82, ty - 5, Math.max(8, 164 * load), 8, 4, load > 0.8 ? COL.red : COL.amber);
    noGlow(c);
  }
  const tState = load <= 0.02 ? "Normal çalışıyor" : load < 0.45 ? `Zorlanıyor… %${Math.round(load * 100)}` : load < 0.9 ? `Yanıt veremiyor! %${Math.round(load * 100)}` : "ÇÖKTÜ (simülasyon) %100";
  const tCol = load <= 0.02 ? COL.green : load < 0.45 ? COL.amber : COL.red;
  text(c, tState, tx, ty + 18, { size: 11, weight: 700, color: tCol, align: "center" });

  // --- HUD
  panel(c, 22, 18, 240, 56, 14, hexA(COL.purple, 0.32));
  text(c, "BAĞLI BOT", 38, 36, { size: 10, weight: 700, color: COL.dim });
  text(c, `${linkedN} / ${BOTS.length}`, 246, 36, { size: 12.5, weight: 700, color: linkedN === BOTS.length ? (attack ? COL.red : COL.purple) : COL.cyan, align: "right", mono: true });
  fillRR(c, 38, 50, 208, 8, 4, "rgba(255,255,255,0.08)");
  if (linkedN > 0) {
    glow(c, attack ? COL.red : COL.purple, 8);
    fillRR(c, 38, 50, Math.max(8, (208 * linkedN) / BOTS.length), 8, 4, attack ? COL.red : COL.purple);
    noGlow(c);
  }

  // --- komut balonu
  const cmd = attack ? "Komut: SALDIR!" : t >= 8.4 ? "Komut: BEKLE" : t >= 4.2 ? "Komut: bağlantı kuruluyor" : "Komut: —";
  const cmdCol = attack ? COL.red : t >= 8.4 ? COL.amber : t >= 4.2 ? COL.purple : COL.dim;
  pill(c, cmd, 938, 38, cmdCol, { align: "right", size: 11.5, h: 30 });
}
