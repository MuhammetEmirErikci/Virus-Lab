/* Virüs Lab — canvas simülasyonları (2/4): Fidye, Casus, Reklam */

/* ============================================================
   3) FİDYE YAZILIMI — dosyaların tek tek kilitlenmesi
   ============================================================ */
const RF = [
  ["belge.docx", "doc"], ["foto.jpg", "img"], ["butce.xlsx", "xls"], ["sunum.pdf", "pdf"],
  ["notlar.txt", "txt"], ["aile.jpg", "img"], ["proje.docx", "doc"], ["veri.xlsx", "xls"],
  ["sozlesme.pdf", "pdf"], ["tatil.jpg", "img"], ["plan.docx", "doc"], ["liste.xlsx", "xls"],
  ["rapor.pdf", "pdf"], ["ekran.jpg", "img"], ["sifre.txt", "txt"], ["yedek.docx", "doc"],
];
const EXTC = { doc: "#5b8cff", img: "#ffb547", xls: "#3cf2a4", pdf: "#ff5f7a", txt: "#22e6ff" };
const EXTL = { doc: "DOC", img: "JPG", xls: "XLS", pdf: "PDF", txt: "TXT" };
const R_X0 = 48;
const R_Y0 = 82;
const R_W = 116;
const R_H = 72;
const R_G = 12;
const rLockT = (i) => 6.0 + i * 0.62;
const rPos = (i) => [R_X0 + (i % 4) * (R_W + R_G), R_Y0 + Math.floor(i / 4) * (R_H + R_G)];

function pad2(n) {
  return String(n).padStart(2, "0");
}

function fileGlyph(c, x, y, w, h, ext, alpha) {
  const col = EXTC[ext];
  c.save();
  c.globalAlpha *= alpha === undefined ? 1 : alpha;
  c.beginPath();
  c.moveTo(x + 6, y);
  c.lineTo(x + w - 10, y);
  c.lineTo(x + w, y + 10);
  c.lineTo(x + w, y + h - 6);
  c.quadraticCurveTo(x + w, y + h, x + w - 6, y + h);
  c.lineTo(x + 6, y + h);
  c.quadraticCurveTo(x, y + h, x, y + h - 6);
  c.lineTo(x, y + 6);
  c.quadraticCurveTo(x, y, x + 6, y);
  c.closePath();
  c.fillStyle = hexA(col, 0.16);
  c.fill();
  c.strokeStyle = hexA(col, 0.85);
  c.lineWidth = 1.5;
  c.stroke();
  c.beginPath();
  c.moveTo(x + w - 10, y);
  c.lineTo(x + w - 10, y + 10);
  c.lineTo(x + w, y + 10);
  c.stroke();
  c.restore();
  text(c, EXTL[ext], x + w / 2 - 1, y + h / 2 + 5, { size: 8.5, weight: 800, color: col, align: "center", alpha: alpha });
}

function padlock(c, x, y, s, color, alpha = 1) {
  c.save();
  c.globalAlpha *= alpha;
  c.translate(x, y);
  c.scale(s, s);
  glow(c, color, 10);
  c.strokeStyle = color;
  c.lineWidth = 2.4;
  c.beginPath();
  c.arc(0, -6, 6.2, Math.PI, 0);
  c.stroke();
  c.lineTo(6.2, -1);
  c.moveTo(-6.2, -6);
  c.lineTo(-6.2, -1);
  c.stroke();
  noGlow(c);
  fillRR(c, -9.5, -1, 19, 15, 4, color);
  c.beginPath();
  c.arc(0, 5.4, 2, 0, TAU);
  c.fillStyle = "#1a0812";
  c.fill();
  c.fillRect(-1, 6.5, 2, 4.2);
  c.restore();
}

function simRansom(c, t) {
  bg(c);
  const lockedN = RF.filter((_, i) => t >= rLockT(i)).length;

  // üst HUD
  text(c, "KİLİTLENEN DOSYALAR", 48, 34, { size: 10.5, weight: 700, color: COL.dim });
  fillRR(c, 208, 28, 256, 11, 6, "rgba(255,255,255,0.08)");
  if (lockedN > 0) {
    glow(c, COL.red, 10);
    fillRR(c, 208, 28, Math.max(11, (256 * lockedN) / RF.length), 11, 6, COL.red);
    noGlow(c);
  }
  text(c, `${lockedN} / ${RF.length}`, 548, 34, { size: 12.5, weight: 700, color: COL.red, align: "right", mono: true });

  // dosyalar
  RF.forEach(([name, ext], i) => {
    const [x, y] = rPos(i);
    const extCol = EXTC[ext];
    const lockT = rLockT(i);
    const locked = t >= lockT;
    const pop = locked ? clamp(1 - (t - lockT) / 0.35) : 0;
    const aboutTo = !locked && t >= lockT - 0.45;

    c.save();
    if (pop > 0) {
      c.translate(x + R_W / 2, y + R_H / 2);
      c.scale(1 + pop * 0.09, 1 + pop * 0.09);
      c.translate(-(x + R_W / 2), -(y + R_H / 2));
    }
    fillRR(c, x, y, R_W, R_H, 12, locked ? "rgba(42,10,24,0.92)" : "rgba(14,26,58,0.88)");
    glow(c, locked ? COL.red : extCol, locked ? 10 : 4);
    strokeRR(c, x, y, R_W, R_H, 12, locked ? hexA(COL.red, 0.85) : aboutTo ? hexA(COL.amber, 0.8) : hexA(extCol, 0.42), locked || aboutTo ? 1.8 : 1.2);
    noGlow(c);

    fileGlyph(c, x + 12, y + 17, 30, 38, ext, locked ? 0.45 : 1);
    text(c, name, x + 50, y + 29, { size: 11, weight: 600, color: locked ? "#9c8696" : "#e6f1ff" });
    if (locked) {
      c.strokeStyle = hexA(COL.red, 0.7);
      c.lineWidth = 1.2;
      c.beginPath();
      c.moveTo(x + 50, y + 29);
      c.lineTo(x + 104, y + 29);
      c.stroke();
    }
    text(c, locked ? "KİLİTLİ" : aboutTo ? "şifreleniyor…" : "açık", x + 50, y + 51, {
      size: 9.5, weight: 700, color: locked ? COL.red : aboutTo ? COL.amber : hexA(COL.green, 0.75),
    });
    if (locked) padlock(c, x + R_W - 17, y + 50, 0.62, COL.red, 1);
    c.restore();
  });

  // tarama çizgisi
  const sweep = seg(t, 0.4, 7.8);
  if (t >= 0.4 && t <= 8.2) {
    const sx = 48 + 504 * ease(sweep);
    const a = Math.min(seg(t, 0.4, 0.9), 1 - seg(t, 7.6, 8.2));
    c.save();
    c.globalAlpha = a;
    const grd = c.createLinearGradient(sx - 26, 0, sx + 26, 0);
    grd.addColorStop(0, "rgba(34,230,255,0)");
    grd.addColorStop(0.5, "rgba(34,230,255,0.32)");
    grd.addColorStop(1, "rgba(34,230,255,0)");
    c.fillStyle = grd;
    c.fillRect(sx - 26, 76, 52, 334);
    c.strokeStyle = hexA(COL.cyan, 0.85);
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(sx, 78);
    c.lineTo(sx, 410);
    c.stroke();
    c.restore();
  }

  // sağ panel
  const PX = 584, PY = 56, PW = 352, PH = 344;
  const noteP = seg(t, 12.6, 13.2);
  const encA = 1 - seg(t, 12.4, 12.9);

  if (encA > 0) {
    c.save();
    c.globalAlpha = encA;
    panel(c, PX, PY, PW, PH, 18, hexA(COL.amber, 0.32));
    text(c, "ŞİFRELEME MOTORU", PX + 20, PY + 26, { size: 10.5, weight: 700, color: COL.amber });
    const cx = PX + PW / 2, cy = PY + 122;
    c.beginPath();
    c.arc(cx, cy, 46, 0, TAU);
    c.strokeStyle = "rgba(255,255,255,0.08)";
    c.lineWidth = 8;
    c.stroke();
    glow(c, COL.amber, 12);
    c.beginPath();
    c.arc(cx, cy, 46, t * 1.5, t * 1.5 + 4.2);
    c.strokeStyle = COL.amber;
    c.lineWidth = 8;
    c.lineCap = "round";
    c.stroke();
    noGlow(c);
    padlock(c, cx, cy + 2, 1.35, "#ffe0a8", 0.95);
    const pct = Math.round((lockedN / RF.length) * 100);
    text(c, `%${pct}`, cx, PY + 200, { size: 24, weight: 800, color: "#fff0d2", align: "center", mono: true });
    text(c, lockedN >= RF.length ? "tüm dosyalar şifrelendi" : "dosyalar şifreleniyor…", cx, PY + 226, { size: 12, color: COL.dim, align: "center" });
    // uzantı çipleri
    ["DOCX", "JPG", "XLSX", "PDF", "TXT"].forEach((e, i) => {
      const bx = PX + 38 + i * 57;
      fillRR(c, bx, PY + 250, 50, 24, 7, "rgba(255,181,71,0.08)");
      strokeRR(c, bx, PY + 250, 50, 24, 7, hexA(COL.amber, 0.3), 1);
      text(c, e, bx + 25, PY + 262.5, { size: 9, weight: 700, color: "#ffd899", align: "center", mono: true });
    });
    const last = lockedN > 0 ? RF[lockedN - 1][0] : null;
    text(c, last ? `${last} → ${last.split(".")[0]}.kilitli` : "dosyalar taranıyor…", cx, PY + 304, {
      size: 10.5, color: last ? "#ffb3c1" : COL.dim, align: "center", mono: true,
    });
    text(c, "Bu bir simülasyondur; gerçek şifreleme yapılmaz.", cx, PY + 328, { size: 9.5, color: COL.dim2, align: "center" });
    c.restore();
  }

  if (noteP > 0) {
    c.save();
    c.globalAlpha = ease(noteP);
    c.translate((1 - easeOut(noteP)) * 34, 0);
    glow(c, COL.red, 22);
    fillRR(c, PX, PY, PW, PH, 18, "rgba(38,8,20,0.95)");
    noGlow(c);
    strokeRR(c, PX, PY, PW, PH, 18, hexA(COL.red, 0.8), 1.8);
    const cx = PX + PW / 2;
    // tehlike şeritleri
    c.save();
    rr(c, PX, PY, PW, 10, 5);
    c.clip();
    for (let i = 0; i < 24; i++) {
      c.fillStyle = i % 2 ? hexA(COL.red, 0.75) : "rgba(255,181,71,0.7)";
      c.beginPath();
      c.moveTo(PX + i * 18 - 6, PY);
      c.lineTo(PX + i * 18 + 6, PY);
      c.lineTo(PX + i * 18 - 2, PY + 10);
      c.lineTo(PX + i * 18 - 14, PY + 10);
      c.closePath();
      c.fill();
    }
    c.restore();
    text(c, "FİDYE NOTU", cx, PY + 40, { size: 21, weight: 800, color: COL.red, align: "center" });
    padlock(c, cx, PY + 88, 1.7, "#ff8fa3", 1);
    text(c, "Dosyalarınız kilitlendi!", cx, PY + 134, { size: 16, weight: 800, color: COL.amber, align: "center" });
    text(c, "Belgeleriniz, fotoğraflarınız ve", cx, PY + 160, { size: 12, color: "#e3c9d3", align: "center" });
    text(c, "tablolarınız şifrelendi.", cx, PY + 178, { size: 12, color: "#e3c9d3", align: "center" });
    // geri sayım
    fillRR(c, PX + 36, PY + 196, PW - 72, 44, 10, "rgba(0,0,0,0.36)");
    strokeRR(c, PX + 36, PY + 196, PW - 72, 44, 10, hexA(COL.red, 0.4), 1);
    text(c, "Kalan süre", PX + 52, PY + 218, { size: 11, color: COL.dim, weight: 600 });
    const remain = Math.max(0, 72 * 3600 - (t - 12.6));
    const hh = Math.floor(remain / 3600);
    const mm = Math.floor((remain % 3600) / 60);
    const ss = Math.floor(remain % 60);
    text(c, `${pad2(hh)}:${pad2(mm)}:${pad2(ss)}`, PX + PW - 52, PY + 218, { size: 19, weight: 800, color: "#ff8fa3", align: "right", mono: true });
    // sahte buton
    fillRR(c, PX + 56, PY + 252, PW - 112, 38, 10, hexA(COL.red, 0.22));
    strokeRR(c, PX + 56, PY + 252, PW - 112, 38, 10, hexA(COL.red, 0.65), 1.2);
    text(c, "Ödeme talimatı (sahte)", cx, PY + 271.5, { size: 12.5, weight: 700, color: "#ffd9e0", align: "center" });
    text(c, "Bu bir simülasyondur;", cx, PY + 310, { size: 10, color: COL.dim2, align: "center" });
    text(c, "gerçek ödeme istenmez.", cx, PY + 325, { size: 10, color: COL.dim2, align: "center" });
    c.restore();
  }
}

/* ============================================================
   4) CASUS YAZILIM — izinsiz veri toplama
   ============================================================ */
const SPY = [
  { name: "Kamera", t: 6.2, rate: 6, tag: "kamera" },
  { name: "Mikrofon", t: 7.4, rate: 9, tag: "ses" },
  { name: "Kişiler", t: 10.4, rate: 8, tag: "kişi" },
  { name: "Konum", t: 11.4, rate: 5, tag: "konum" },
  { name: "Mesajlar", t: 12.3, rate: 4, tag: "mesaj" },
];
const SPY_STREAMS = [
  { y0: 192, y1: 180, t0: 6.2, color: COL.pink, tags: ["kamera"] },
  { y0: 238, y1: 226, t0: 7.4, color: COL.cyan, tags: ["ses"] },
  { y0: 284, y1: 272, t0: 10.4, color: COL.purple, tags: ["kişi"] },
  { y0: 326, y1: 318, t0: 11.4, color: COL.amber, tags: ["konum", "mesaj"] },
];

function simSpyware(c, t) {
  bg(c);
  const counts = SPY.map((s) => (t >= s.t ? Math.floor((t - s.t) * s.rate) + 1 : 0));
  const total = counts.reduce((a, b) => a + b, 0);
  const anyActive = t >= SPY[0].t;

  // --- cihaz paneli
  panel(c, 40, 70, 272, 320, 18, hexA(COL.cyan, 0.32));
  text(c, "SENİN CİHAZIN", 58, 98, { size: 11, weight: 700, color: COL.cyan });
  const onlineA = 0.5 + 0.5 * Math.sin(t * 3);
  c.beginPath();
  c.arc(286, 98, 3.5, 0, TAU);
  c.fillStyle = hexA(COL.green, 0.5 + onlineA * 0.5);
  c.fill();
  text(c, "çevrimiçi", 278, 98, { size: 9.5, color: COL.dim2, align: "right" });

  // sahte uygulama kurulumu
  const appA = ease(seg(t, 0.2, 1.0));
  if (appA > 0) {
    c.save();
    c.globalAlpha = appA;
    c.translate((1 - appA) * -24, 0);
    fillRR(c, 56, 114, 240, 34, 9, "rgba(255,181,71,0.09)");
    strokeRR(c, 56, 114, 240, 34, 9, hexA(COL.amber, 0.35), 1);
    fillRR(c, 65, 122, 18, 18, 5, hexA(COL.amber, 0.25));
    text(c, "+", 74, 131, { size: 14, weight: 800, color: COL.amber, align: "center" });
    text(c, "Ücretsiz Araç", 92, 131, { size: 12, weight: 600, color: "#ffe7c2" });
    text(c, "kuruldu ✓", 286, 131, { size: 9.5, weight: 700, color: COL.green, align: "right" });
    c.restore();
  }

  // sensörler
  SPY.forEach((s, i) => {
    const y = 160 + i * 42;
    const on = t >= s.t;
    const just = on ? clamp(1 - (t - s.t) / 0.6) : 0;
    fillRR(c, 56, y, 240, 32, 9, on ? "rgba(255,77,109,0.13)" : "rgba(255,255,255,0.03)");
    strokeRR(c, 56, y, 240, 32, 9, on ? hexA(COL.red, 0.5) : "rgba(118,152,255,0.16)", on ? 1.3 : 1);
    if (on) {
      const pa = 0.4 + 0.4 * Math.sin(t * 4 + i);
      glow(c, COL.red, 8);
      c.beginPath();
      c.arc(73, y + 16, 4.5, 0, TAU);
      c.fillStyle = hexA(COL.red, 0.6 + pa * 0.4);
      c.fill();
      noGlow(c);
    } else {
      c.beginPath();
      c.arc(73, y + 16, 4.5, 0, TAU);
      c.fillStyle = "#2a3a60";
      c.fill();
    }
    if (just > 0) {
      c.beginPath();
      c.arc(73, y + 16, 5 + (1 - just) * 12, 0, TAU);
      c.strokeStyle = hexA(COL.red, just * 0.7);
      c.lineWidth = 1.6;
      c.stroke();
    }
    text(c, s.name, 87, y + 16.5, { size: 12.5, weight: 600, color: on ? "#ffe4e9" : "#b9c9e6" });
    text(c, on ? "AÇIK" : "kapalı", 286, y + 16.5, { size: 10, weight: 700, color: on ? COL.red : COL.dim2, align: "right" });
  });

  // --- göz (izleme)
  const ex = 480, ey = 92;
  const blinkPhase = t % 3.4;
  const openness = blinkPhase > 3.22 ? Math.abs(Math.cos(((blinkPhase - 3.22) / 0.18) * Math.PI)) : 1;
  const eyeCol = anyActive ? COL.purple : COL.dim;
  c.save();
  c.translate(ex, ey);
  c.scale(1, Math.max(0.1, openness));
  if (anyActive) glow(c, COL.purple, 16);
  c.beginPath();
  c.moveTo(-66, 0);
  c.quadraticCurveTo(0, -46, 66, 0);
  c.quadraticCurveTo(0, 46, -66, 0);
  c.closePath();
  c.fillStyle = anyActive ? "rgba(166,107,255,0.09)" : "rgba(20,32,64,0.6)";
  c.fill();
  c.strokeStyle = hexA(eyeCol, anyActive ? 0.85 : 0.5);
  c.lineWidth = 2.2;
  c.stroke();
  noGlow(c);
  const ix = Math.sin(t * 1.5) * 24;
  glow(c, anyActive ? COL.pink : COL.blue, anyActive ? 10 : 0);
  c.beginPath();
  c.arc(ix, 0, 19, 0, TAU);
  c.fillStyle = anyActive ? hexA(COL.purple, 0.85) : "#233760";
  c.fill();
  noGlow(c);
  c.beginPath();
  c.arc(ix, 0, 8.5, 0, TAU);
  c.fillStyle = "#060b18";
  c.fill();
  c.beginPath();
  c.arc(ix - 5, -6, 3.2, 0, TAU);
  c.fillStyle = "rgba(255,255,255,0.75)";
  c.fill();
  c.restore();
  text(c, anyActive ? "Casus yazılım izliyor…" : "uygulama izleniyor…", ex, ey + 56, {
    size: 10.5, weight: 700, color: anyActive ? "#d9b8ff" : COL.dim2, align: "center",
  });

  // --- veri akışları
  SPY_STREAMS.forEach((st, k) => {
    c.save();
    c.setLineDash([5, 7]);
    c.strokeStyle = hexA(st.color, 0.22);
    c.lineWidth = 1.4;
    c.beginPath();
    c.moveTo(314, st.y0);
    c.bezierCurveTo(420, st.y0, 540, st.y1, 648, st.y1);
    c.stroke();
    c.restore();
    if (t < st.t0) return;
    const fade = seg(t, st.t0, st.t0 + 0.8);
    for (let j = 0; j < 4; j++) {
      const u = frac((t - st.t0) * 0.42 + j / 4);
      const [x, y] = cubic([314, st.y0], [420, st.y0], [540, st.y1], [648, st.y1], u);
      const a = Math.sin(Math.PI * u) * fade;
      if (a <= 0.02) continue;
      let tag = st.tags[0];
      if (st.tags.length > 1) tag = st.tags[(Math.floor(t / 2.5) + j) % st.tags.length];
      c.save();
      c.globalAlpha = a;
      const tw = 52;
      glow(c, st.color, 10);
      fillRR(c, x - tw / 2, y - 10, tw, 20, 10, "rgba(12,10,30,0.92)");
      noGlow(c);
      strokeRR(c, x - tw / 2, y - 10, tw, 20, 10, hexA(st.color, 0.8), 1.2);
      text(c, tag, x, y + 0.5, { size: 9, weight: 700, color: "#f4ecff", align: "center" });
      c.restore();
    }
  });

  // --- sunucu paneli
  panel(c, 648, 92, 272, 288, 16, hexA(COL.purple, 0.42));
  text(c, "VERİ TOPLAMA SUNUCUSU", 666, 114, { size: 10.5, weight: 700, color: COL.purple });
  const dotA = 0.4 + 0.4 * Math.sin(t * 5);
  c.beginPath();
  c.arc(902, 114, 3.5, 0, TAU);
  c.fillStyle = hexA(COL.red, 0.4 + dotA * 0.6);
  c.fill();
  SPY.forEach((s, i) => {
    const y = 152 + i * 34;
    const on = t >= s.t;
    c.strokeStyle = "rgba(118,152,255,0.12)";
    c.lineWidth = 1;
    c.beginPath();
    c.moveTo(666, y + 16);
    c.lineTo(902, y + 16);
    c.stroke();
    text(c, s.name, 666, y, { size: 12, weight: 600, color: on ? "#ffe4e9" : COL.dim2 });
    text(c, on ? `${counts[i]} kayıt` : "—", 902, y, {
      size: 11.5, weight: 700, color: on ? COL.pink : COL.dim2, align: "right", mono: true,
    });
  });
  text(c, "Toplanan toplam veri", 666, 332, { size: 11, color: COL.dim });
  text(c, `${total} kayıt`, 902, 332, { size: 15, weight: 800, color: "#ff9dd6", align: "right", mono: true });
  fillRR(c, 666, 350, 236, 9, 5, "rgba(255,255,255,0.07)");
  if (total > 0) {
    glow(c, COL.pink, 10);
    fillRR(c, 666, 350, Math.max(9, 236 * clamp(total / 140)), 9, 5, COL.pink);
    noGlow(c);
  }
}

/* ============================================================
   5) REKLAM YAZILIMI — ekranı dolduran reklam pencereleri
   ============================================================ */
const AD_POPUPS = [
  { x: 46, y: 76, w: 236, h: 122, title: "KAZANDINIZ!", body: "Bedava hediye çeki!", btn: "HEMEN AL", color: "#ffb547", t: 4.3 },
  { x: 664, y: 132, w: 244, h: 126, title: "İNDİRİM %90", body: "Bugüne özel fırsat!", btn: "FIRSATI YAKALA", color: "#ff7ad9", t: 5.6 },
  { x: 238, y: 150, w: 240, h: 118, title: "BEDAVA TELEFON", body: "Çekilişe katıl!", btn: "KATIL", color: "#22e6ff", t: 8.6 },
  { x: 574, y: 52, w: 250, h: 112, title: "SÜPER TEMİZLİK", body: "Bilgisayarını hızlandır!", btn: "TARA", color: "#3cf2a4", t: 9.6 },
  { x: 64, y: 246, w: 240, h: 124, title: "ANKET: 1 SORU", body: "Ödülünü hemen al!", btn: "BAŞLA", color: "#a66bff", t: 10.6 },
  { x: 418, y: 236, w: 244, h: 118, title: "OYUN İNDİR", body: "Bedava oyna!", btn: "OYNA", color: "#5b8cff", t: 12.8 },
  { x: 686, y: 276, w: 236, h: 112, title: "SON ŞANS!", body: "Süre doluyor!", btn: "TIKLA", color: "#ff4d6d", t: 13.9 },
  { x: 268, y: 300, w: 230, h: 104, title: "ÇEKİLİŞ VAR", body: "Hemen tıkla!", btn: "KATIL", color: "#ff4fd8", t: 15.0 },
  { x: 474, y: 300, w: 220, h: 104, title: "SÜPER FIRSAT", body: "Son 3 dakika!", btn: "AL", color: "#ffb547", t: 16.2 },
];

function adPopup(c, p, i, t) {
  const u = seg(t, p.t, p.t + 0.45);
  if (u <= 0) return;
  const s = backOut(u);
  const a = clamp(u * 2.2);
  c.save();
  c.globalAlpha = a;
  const cx = p.x + p.w / 2;
  const cy = p.y + p.h / 2;
  c.translate(cx, cy);
  c.rotate(Math.sin(t * 2.6 + i * 1.9) * 0.014);
  c.scale(0.6 + 0.4 * s, 0.6 + 0.4 * s);
  c.translate(-p.w / 2, -p.h / 2);

  fillRR(c, 0, 0, p.w, p.h, 10, "rgba(11,15,32,0.97)");
  glow(c, p.color, 14);
  strokeRR(c, 0, 0, p.w, p.h, 10, p.color, 1.6);
  noGlow(c);
  c.save();
  rr(c, 0, 0, p.w, p.h, 10);
  c.clip();
  c.fillStyle = hexA(p.color, 0.2);
  c.fillRect(0, 0, p.w, 26);
  c.restore();

  text(c, p.title, 10, 13.5, { size: 11, weight: 800, color: p.color });
  c.strokeStyle = "rgba(255,255,255,0.65)";
  c.lineWidth = 1.6;
  c.beginPath();
  c.moveTo(p.w - 19, 7);
  c.lineTo(p.w - 9, 17);
  c.moveTo(p.w - 9, 7);
  c.lineTo(p.w - 19, 17);
  c.stroke();

  text(c, p.body, 12, 46, { size: 12, weight: 600, color: "#e9f2ff" });

  const bw = Math.min(p.w - 24, 150);
  glow(c, p.color, 10);
  fillRR(c, 12, p.h - 38, bw, 26, 8, p.color);
  noGlow(c);
  text(c, p.btn, 12 + bw / 2, p.h - 24.5, { size: 10.5, weight: 800, color: "#07101f", align: "center" });
  text(c, "REKLAM", p.w - 12, p.h - 17, { size: 8.5, weight: 700, color: "rgba(255,255,255,0.35)", align: "right" });
  c.restore();
}

function simAdware(c, t) {
  bg(c);
  const shown = AD_POPUPS.filter((p) => t >= p.t).length;
  const speed = Math.max(18, Math.round(100 - shown * 8.5));

  // --- tarayıcı penceresi
  fillRR(c, 130, 34, 700, 356, 14, "rgba(9,16,36,0.92)");
  strokeRR(c, 130, 34, 700, 356, 14, "rgba(118,152,255,0.3)", 1.4);
  fillRR(c, 130, 34, 700, 32, 14, "#101c3e");
  c.fillStyle = "#101c3e";
  c.fillRect(130, 52, 700, 14);
  [150, 166, 182].forEach((x, i) => {
    c.beginPath();
    c.arc(x, 50, 4, 0, TAU);
    c.fillStyle = [COL.red, COL.amber, COL.green][i];
    c.globalAlpha = 0.8;
    c.fill();
    c.globalAlpha = 1;
  });
  fillRR(c, 204, 40, 430, 21, 10.5, "rgba(0,0,0,0.35)");
  text(c, "haberler.example", 218, 51, { size: 10.5, color: COL.dim, mono: true });
  const extA = seg(t, 2.4, 3.2);
  if (extA > 0) {
    c.save();
    c.globalAlpha = extA;
    glow(c, COL.pink, 8);
    c.beginPath();
    c.arc(660, 51, 3.5, 0, TAU);
    c.fillStyle = COL.pink;
    c.fill();
    noGlow(c);
    text(c, "Reklam Eklentisi: AÇIK", 812, 51, { size: 10, weight: 700, color: COL.pink, align: "right" });
    c.restore();
  }

  // sayfa iskeleti
  fillRR(c, 160, 92, 310, 16, 5, "rgba(255,255,255,0.13)");
  fillRR(c, 160, 122, 230, 10, 4, "rgba(255,255,255,0.08)");
  fillRR(c, 160, 140, 270, 10, 4, "rgba(255,255,255,0.06)");
  fillRR(c, 160, 170, 190, 108, 8, "rgba(118,152,255,0.08)");
  strokeRR(c, 160, 170, 190, 108, 8, "rgba(118,152,255,0.14)", 1);
  fillRR(c, 366, 170, 190, 10, 4, "rgba(255,255,255,0.07)");
  fillRR(c, 366, 192, 160, 10, 4, "rgba(255,255,255,0.06)");
  fillRR(c, 366, 214, 180, 10, 4, "rgba(255,255,255,0.06)");
  fillRR(c, 366, 236, 130, 10, 4, "rgba(255,255,255,0.05)");
  // küçük "eklenti" penceresi (adım 1)
  const inst = ease(seg(t, 3.0, 3.6));
  if (inst > 0) {
    c.save();
    c.globalAlpha = inst * (t < 8.6 ? 1 : Math.max(0.35, 1 - (t - 8.6) * 2));
    fillRR(c, 476, 86, 170, 44, 9, "rgba(255,122,217,0.1)");
    strokeRR(c, 476, 86, 170, 44, 9, hexA(COL.pink, 0.4), 1);
    text(c, "Reklam eklentisi ekleniyor…", 561, 102, { size: 10.5, weight: 600, color: "#ffd3f2", align: "center" });
    fillRR(c, 492, 114, 138, 6, 3, "rgba(255,255,255,0.08)");
    fillRR(c, 492, 114, Math.max(6, 138 * ease(seg(t, 3.0, 4.1))), 6, 3, COL.pink);
    c.restore();
  }

  // --- reklam pencereleri
  AD_POPUPS.forEach((p, i) => adPopup(c, p, i, t));

  // --- hız göstergesi
  const spCol = speed > 70 ? COL.cyan : speed > 45 ? COL.amber : COL.red;
  pill(c, `Tarayıcı hızı: %${speed}`, 480, 17, spCol, { size: 11, h: 24 });
}
