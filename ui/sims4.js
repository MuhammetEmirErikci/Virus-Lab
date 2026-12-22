/* Virüs Lab — canvas simülasyonları (4/4): Dosya Bulaştırıcı, Yıkıcı ve SIMS tablosu */

/* ============================================================
   9) DOSYA BULAŞTIRICI — programlara kendini ekleme
   ============================================================ */
const IF_FILES = ["oyun.exe", "hesap.exe", "not.exe", "cizim.exe", "muzik.exe", "takvim.exe", "sohbet.exe", "araclar.exe", "medya.exe", "yedek.exe", "oyun2.exe", "kurulum.exe"];
const IF_T = [2.9, 6.2, 7.6, 9.0, 10.5, 12.0, 13.3, 14.5, 15.7, 17.3, 18.6, 19.9];
const IF_W = 150;
const IF_H = 88;
const ifC = (i) => [48 + (i % 4) * 168 + IF_W / 2, 68 + Math.floor(i / 4) * 106 + IF_H / 2];

function exeGlyph(c, x, y, infected) {
  const col = infected ? "#ff8fa3" : "#9fd8ff";
  c.save();
  c.beginPath();
  c.moveTo(x + 5, y);
  c.lineTo(x + 30, y);
  c.lineTo(x + 40, y + 10);
  c.lineTo(x + 40, y + 34);
  c.quadraticCurveTo(x + 40, y + 40, x + 34, y + 40);
  c.lineTo(x + 5, y + 40);
  c.quadraticCurveTo(x, y + 40, x, y + 34);
  c.lineTo(x, y + 5);
  c.quadraticCurveTo(x, y, x + 5, y);
  c.closePath();
  c.fillStyle = hexA(col, 0.12);
  c.fill();
  c.strokeStyle = hexA(col, 0.85);
  c.lineWidth = 1.5;
  c.stroke();
  c.beginPath();
  c.moveTo(x + 30, y);
  c.lineTo(x + 30, y + 10);
  c.lineTo(x + 40, y + 10);
  c.stroke();
  c.fillStyle = col;
  c.beginPath();
  c.moveTo(x + 13, y + 17);
  c.lineTo(x + 25, y + 24);
  c.lineTo(x + 13, y + 31);
  c.closePath();
  c.fill();
  c.restore();
}

function simInfector(c, t) {
  bg(c);
  const infCount = IF_T.filter((x) => x <= t).length;
  let lastInf = -1;
  for (let i = 0; i < IF_T.length; i++) if (IF_T[i] <= t) lastInf = i;

  text(c, "PROGRAM DOSYALARI (.exe)", 48, 38, { size: 10.5, weight: 700, color: COL.dim });
  text(c, infCount >= IF_FILES.length ? "TÜM DOSYALAR BULAŞTI" : t >= IF_T[0] ? "BULAŞMA SÜRÜYOR…" : "DOSYALAR İZLENİYOR", 702, 38, {
    size: 10.5, weight: 700, align: "right", color: infCount >= IF_FILES.length ? COL.red : t >= IF_T[0] ? COL.amber : COL.dim,
  });

  // --- kopyalama paketi (önceki dosyadan sonrakine)
  for (let i = 1; i < IF_FILES.length; i++) {
    const t0 = IF_T[i] - 0.9;
    if (t >= t0 && t < IF_T[i]) {
      const p = ifC(i - 1);
      const q = ifC(i);
      const prog = ease((t - t0) / 0.9);
      const [x, y] = quad(p, [(p[0] + q[0]) / 2, Math.min(p[1], q[1]) - 44], q, prog);
      c.save();
      c.setLineDash([4, 6]);
      c.strokeStyle = hexA(COL.red, 0.3);
      c.lineWidth = 1.4;
      c.beginPath();
      c.moveTo(p[0], p[1]);
      c.quadraticCurveTo((p[0] + q[0]) / 2, Math.min(p[1], q[1]) - 44, q[0], q[1]);
      c.stroke();
      c.restore();
      glow(c, COL.red, 14);
      c.beginPath();
      c.arc(x, y, 6, 0, TAU);
      c.fillStyle = "#ff5c7c";
      c.fill();
      noGlow(c);
      c.beginPath();
      c.arc(x, y, 11, 0, TAU);
      c.strokeStyle = hexA(COL.red, 0.45);
      c.lineWidth = 1.4;
      c.stroke();
    }
  }

  // --- dosya kutuları
  IF_FILES.forEach((name, i) => {
    const x = 48 + (i % 4) * 168;
    const y = 68 + Math.floor(i / 4) * 106;
    const infT = IF_T[i];
    const infected = t >= infT;
    const copying = t >= infT - 0.9 && t < infT;
    const pop = infected ? clamp(1 - (t - infT) / 0.35) : 0;

    c.save();
    if (pop > 0) {
      c.translate(x + IF_W / 2, y + IF_H / 2);
      c.scale(1 + pop * 0.08, 1 + pop * 0.08);
      c.translate(-(x + IF_W / 2), -(y + IF_H / 2));
    }
    fillRR(c, x, y, IF_W, IF_H, 12, infected ? "rgba(40,10,22,0.92)" : "rgba(14,26,58,0.88)");
    if (infected) glow(c, COL.red, 8);
    strokeRR(c, x, y, IF_W, IF_H, 12, infected ? hexA(COL.red, 0.85) : copying ? hexA(COL.amber, 0.5 + 0.35 * Math.sin(t * 12 + i)) : "rgba(118,152,255,0.28)", infected || copying ? 1.8 : 1.2);
    noGlow(c);

    exeGlyph(c, x + 12, y + 16, infected);
    text(c, name, x + 60, y + 30, { size: 12.5, weight: 700, color: infected ? "#ffb3c1" : "#e8f3ff" });
    text(c, infected ? "BULAŞTI" : copying ? "bulaşıyor…" : "temiz", x + 60, y + 50, {
      size: 10, weight: 700, color: infected ? COL.red : copying ? COL.amber : hexA(COL.green, 0.7),
    });

    // kod çubuğu
    fillRR(c, x + 12, y + 68, IF_W - 24, 8, 4, "rgba(255,255,255,0.07)");
    if (infected) {
      fillRR(c, x + 12, y + 68, 78, 8, 4, hexA(COL.cyan, 0.7));
      glow(c, COL.red, 6);
      fillRR(c, x + 93, y + 68, 45, 8, 4, hexA(COL.red, 0.75 + 0.2 * Math.sin(t * 5 + i)));
      noGlow(c);
    } else if (copying) {
      fillRR(c, x + 12, y + 68, IF_W - 24, 8, 4, hexA(COL.cyan, 0.5));
    } else {
      glow(c, COL.cyan, 5);
      fillRR(c, x + 12, y + 68, IF_W - 24, 8, 4, hexA(COL.cyan, 0.72));
      noGlow(c);
    }

    // bulaşma rozeti
    if (infected) {
      const bx = x + IF_W - 18;
      const by = y + 18;
      glow(c, COL.red, 8);
      c.beginPath();
      c.arc(bx, by, 6.5, 0, TAU);
      c.fillStyle = COL.red;
      c.fill();
      noGlow(c);
      c.strokeStyle = "#ffd0da";
      c.lineWidth = 1.3;
      c.beginPath();
      c.moveTo(bx - 3, by - 8);
      c.lineTo(bx - 6, by - 11);
      c.moveTo(bx + 3, by - 8);
      c.lineTo(bx + 6, by - 11);
      c.stroke();
    }
    c.restore();
  });

  // --- sağ panel
  panel(c, 724, 66, 212, 312, 16, hexA(COL.red, 0.3));
  text(c, "BULAŞMA DURUMU", 742, 88, { size: 10.5, weight: 700, color: COL.dim });
  text(c, `${infCount} / ${IF_FILES.length}`, 742, 124, { size: 30, weight: 800, color: infCount >= IF_FILES.length ? COL.red : "#ff9db0", mono: true });
  text(c, "dosya", 918, 128, { size: 11, weight: 600, color: COL.dim, align: "right" });
  fillRR(c, 742, 148, 176, 10, 5, "rgba(255,255,255,0.08)");
  if (infCount > 0) {
    glow(c, COL.red, 8);
    fillRR(c, 742, 148, Math.max(10, (176 * infCount) / IF_FILES.length), 10, 5, COL.red);
    noGlow(c);
  }
  c.strokeStyle = "rgba(118,152,255,0.16)";
  c.lineWidth = 1;
  c.beginPath();
  c.moveTo(742, 178);
  c.lineTo(918, 178);
  c.stroke();
  fillRR(c, 742, 194, 8, 8, 3, hexA(COL.cyan, 0.75));
  text(c, "Özgün program kodu", 758, 198, { size: 10.5, color: "#cfe0ff" });
  fillRR(c, 742, 214, 8, 8, 3, COL.red);
  text(c, "Eklenen zararlı kod", 758, 218, { size: 10.5, color: "#ffc2cf" });
  text(c, "Son bulaşan dosya", 742, 252, { size: 10, weight: 600, color: COL.dim });
  text(c, lastInf >= 0 ? IF_FILES[lastInf] : "—", 742, 272, { size: 13, weight: 700, color: lastInf >= 0 ? "#ff9db0" : COL.dim2, mono: true });
  text(c, "Virüs, çalışan her programa", 742, 312, { size: 10, color: COL.dim2 });
  text(c, "kendini kopyalar.", 742, 327, { size: 10, color: COL.dim2 });
  text(c, "Bu bir simülasyondur.", 742, 352, { size: 9.5, weight: 700, color: COL.dim });
}

/* ============================================================
   10) YIKICI / YAVAŞLATICI — sistemin yavaşlaması ve disk bloklarının silinmesi
   ============================================================ */
const wCorruptT = (i) => 8.6 + i * 0.17;
const wWipeT = (i) => 13.0 + i * 0.24;

function simWiper(c, t) {
  bg(c);
  let speed;
  if (t < S) speed = 100;
  else if (t < 2 * S) speed = lerp(100, 45, ease(seg(t, S, 2 * S)));
  else if (t < 3 * S) speed = lerp(45, 24, ease(seg(t, 2 * S, 3 * S)));
  else if (t < 4 * S) speed = lerp(24, 9, ease(seg(t, 3 * S, 4 * S)));
  else speed = lerp(9, 4, ease(seg(t, 4 * S, 20.5)));
  const cpu = Math.round(lerp(22, 98, ease(seg(t, S, 2 * S))));
  const speedCol = speed > 70 ? COL.cyan : speed > 40 ? COL.amber : COL.red;

  // --- sol panel: sistem hızı
  panel(c, 36, 56, 276, 344, 18, hexA(COL.cyan, 0.28));
  const gx = 174, gy = 168, gr = 84;
  const A0 = Math.PI * 0.82;
  const A1 = Math.PI * 2.18;
  c.lineCap = "round";
  c.beginPath();
  c.arc(gx, gy, gr, A0, A1);
  c.strokeStyle = "rgba(255,255,255,0.07)";
  c.lineWidth = 12;
  c.stroke();
  const ang = lerp(A1, A0, speed / 100);
  if (A1 - ang > 0.02) {
    glow(c, speedCol, 12);
    c.beginPath();
    c.arc(gx, gy, gr, ang, A1);
    c.strokeStyle = speedCol;
    c.lineWidth = 12;
    c.stroke();
    noGlow(c);
  }
  // çentikler
  for (let k = 0; k <= 4; k++) {
    const a = lerp(A0, A1, k / 4);
    c.beginPath();
    c.moveTo(gx + Math.cos(a) * (gr - 18), gy + Math.sin(a) * (gr - 18));
    c.lineTo(gx + Math.cos(a) * (gr - 9), gy + Math.sin(a) * (gr - 9));
    c.strokeStyle = "rgba(255,255,255,0.25)";
    c.lineWidth = 2;
    c.stroke();
  }
  c.lineCap = "butt";
  // ibre
  glow(c, speedCol, 10);
  c.beginPath();
  c.moveTo(gx, gy);
  c.lineTo(gx + Math.cos(ang) * (gr - 26), gy + Math.sin(ang) * (gr - 26));
  c.strokeStyle = "#ffffff";
  c.lineWidth = 3;
  c.lineCap = "round";
  c.stroke();
  noGlow(c);
  c.lineCap = "butt";
  c.beginPath();
  c.arc(gx, gy, 8, 0, TAU);
  c.fillStyle = "#0b1530";
  c.fill();
  c.strokeStyle = speedCol;
  c.lineWidth = 2.5;
  c.stroke();

  text(c, "SİSTEM HIZI", gx, 262, { size: 10.5, weight: 700, color: COL.dim, align: "center" });
  text(c, `%${Math.round(speed)}`, gx, 286, { size: 28, weight: 800, color: speedCol, align: "center", mono: true });

  text(c, "İşlemci kullanımı", 58, 318, { size: 10.5, weight: 600, color: COL.dim });
  text(c, `%${cpu}`, 290, 318, { size: 10.5, weight: 700, color: cpu > 80 ? COL.red : COL.amber, align: "right", mono: true });
  fillRR(c, 58, 330, 232, 10, 5, "rgba(255,255,255,0.08)");
  glow(c, cpu > 80 ? COL.red : COL.amber, 8);
  fillRR(c, 58, 330, Math.max(10, 232 * (cpu / 100)), 10, 5, cpu > 80 ? COL.red : COL.amber);
  noGlow(c);
  const procs = 48 + Math.floor(264 * ease(seg(t, 4.4, 16.8)));
  text(c, "Gereksiz işlem sayısı", 58, 362, { size: 10.5, weight: 600, color: COL.dim });
  text(c, String(procs), 290, 362, { size: 11.5, weight: 700, color: procs > 250 ? COL.red : COL.amber, align: "right", mono: true });
  text(c, "Bu bir simülasyondur; gerçek disk etkilenmez.", 58, 384, { size: 9, color: COL.dim2 });

  // --- sağ panel: disk blokları
  panel(c, 336, 56, 588, 344, 18, hexA(COL.purple, 0.28));
  text(c, "DİSK — C: (simülasyon)", 356, 80, { size: 10.5, weight: 700, color: COL.dim });
  let intact = 0;
  for (let i = 0; i < 32; i++) if (t < wCorruptT(i)) intact++;
  const intactCol = intact > 20 ? COL.green : intact > 6 ? COL.amber : COL.red;
  text(c, `Sağlam blok: ${intact} / 32`, 906, 80, { size: 10.5, weight: 700, color: intactCol, align: "right" });

  for (let i = 0; i < 32; i++) {
    const x = 356 + (i % 8) * 70;
    const y = 100 + Math.floor(i / 8) * 70;
    const ct = wCorruptT(i);
    const wt = wWipeT(i);
    if (t < ct) {
      fillRR(c, x, y, 62, 62, 10, "rgba(16,34,74,0.9)");
      strokeRR(c, x, y, 62, 62, 10, hexA(COL.cyan, 0.4), 1.2);
      fillRR(c, x + 14, y + 16, 34, 8, 3, hexA(COL.cyan, 0.35));
      fillRR(c, x + 14, y + 30, 22, 8, 3, hexA(COL.cyan, 0.25));
      fillRR(c, x + 14, y + 44, 28, 6, 3, hexA(COL.cyan, 0.2));
    } else if (t < wt) {
      const flashing = t >= wt - 0.35;
      c.save();
      if (flashing) c.globalAlpha = 0.55 + 0.45 * Math.abs(Math.sin(t * 34 + i));
      fillRR(c, x, y, 62, 62, 10, "rgba(84,24,18,0.92)");
      strokeRR(c, x, y, 62, 62, 10, hexA(COL.amber, 0.65 + 0.3 * Math.sin(t * 10 + i)), 1.4);
      const frame = Math.floor(t * 10);
      for (let k = 0; k < 9; k++) {
        const px = x + 6 + Math.floor(hash(i * 13 + k + frame * 7) * 44);
        const py = y + 6 + Math.floor(hash(i * 7 + k * 3 + frame * 5) * 44);
        const pk = hash(i * 5 + k * 11 + frame * 3);
        c.fillStyle = pk > 0.66 ? hexA(COL.red, 0.8) : pk > 0.33 ? hexA(COL.amber, 0.75) : hexA(COL.pink, 0.55);
        c.fillRect(px, py, 6 + Math.floor(pk * 5), 5 + Math.floor(pk * 4));
      }
      c.restore();
    } else {
      c.save();
      c.setLineDash([5, 5]);
      fillRR(c, x, y, 62, 62, 10, "rgba(255,77,109,0.05)");
      strokeRR(c, x, y, 62, 62, 10, hexA(COL.red, 0.42), 1.3);
      c.restore();
      const xa = hash(i * 3.3) * 6;
      c.strokeStyle = hexA(COL.red, 0.5);
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(x + 22 + xa, y + 22);
      c.lineTo(x + 40 - xa, y + 40);
      c.moveTo(x + 40 - xa, y + 22);
      c.lineTo(x + 22 + xa, y + 40);
      c.stroke();
    }
  }

  // --- bozukluk / çöküş efektleri
  if (t >= 16.8) {
    const frame = Math.floor(t * 9);
    for (let k = 0; k < 3; k++) {
      const y = hash(frame * 1.7 + k * 4.1) * SH;
      c.fillStyle = k === 0 ? "rgba(255,77,109,0.10)" : "rgba(34,230,255,0.06)";
      c.fillRect(0, y, SW, 2 + hash(frame + k) * 5);
    }
  }
  if (t >= 18.3) {
    const fa = 0.72 + 0.28 * hash(Math.floor(t * 12));
    c.save();
    c.globalAlpha = fa;
    glow(c, COL.red, 16);
    fillRR(c, 300, 10, 360, 32, 10, "rgba(58,8,20,0.95)");
    noGlow(c);
    strokeRR(c, 300, 10, 360, 32, 10, COL.red, 1.6);
    c.fillStyle = COL.red;
    c.beginPath();
    c.arc(324, 26, 4, 0, TAU);
    c.fill();
    text(c, "SİSTEM YANIT VERMİYOR", 490, 26.5, { size: 13, weight: 800, color: "#ffe0e6", align: "center" });
    c.restore();
  }
}

/* ============================================================
   Simülasyon kayıt tablosu
   ============================================================ */
const SIMS = {
  trojan: simTrojan,
  worm: simWorm,
  ransomware: simRansom,
  spyware: simSpyware,
  adware: simAdware,
  rootkit: simRootkit,
  keylogger: simKeylogger,
  botnet: simBotnet,
  infector: simInfector,
  wiper: simWiper,
};
