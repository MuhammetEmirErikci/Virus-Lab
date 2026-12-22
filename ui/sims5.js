/* Virüs Lab — canvas simülasyonları (5/8)
   Form Hırsızı, Kripto Madenci, Uzaktan Erişim Truvası, Yığın Taşması Solucanı
   Tüm çizimler yalnızca görseldir; zamana (t) bağlı saf fonksiyonlardır. */

/* ============================================================
   11) FORM HIRSIZI — sahte ödeme sayfasından kart bilgisi toplama
   ============================================================ */
function simFormjack(c, t) {
  bg(c);
  const bx = 34, by = 40, bw = 520, bh = 340;
  const cardNo = "4242 1234 5678 9012";
  const cardShown = cardNo.slice(0, Math.round(clamp((t - 4.6) / 3.4) * cardNo.length));
  const expShown = t >= 7.9 ? "08/29" : "";
  const cvvShown = t >= 8.1 ? "•••" : "";
  const copyOn = t >= 8.6;
  const sendU = seg(t, 12.6, 16.4);
  const done = t >= 16.8;

  // tarayıcı çerçevesi
  panel(c, bx, by, bw, bh, 16, hexA(COL.cyan, 0.32));
  fillRR(c, bx + 1, by + 1, bw - 2, 38, 15, "rgba(18,32,68,0.92)");
  [COL.red, COL.amber, COL.green].forEach((col, i) => {
    c.beginPath();
    c.arc(bx + 22 + i * 16, by + 20, 4.5, 0, TAU);
    c.fillStyle = col;
    c.fill();
  });
  fillRR(c, bx + 80, by + 9, 286, 22, 11, "rgba(6,12,28,0.85)");
  text(c, "magaza-ornek.com/odeme", bx + 94, by + 20.5, { size: 10.5, color: COL.dim, weight: 600, mono: true });
  text(c, "güvenli bağlantı", bx + bw - 18, by + 20.5, { size: 10, weight: 700, color: COL.green, align: "right" });

  text(c, "Ödeme Bilgileri", bx + 26, by + 64, { size: 15, weight: 800 });
  const fields = [
    ["Kart Numarası", cardShown, by + 86, t >= 4.2 && t < 8.0],
    ["Son Kullanma", expShown, by + 146, t >= 8.0 && t < 8.3],
    ["Güvenlik Kodu (CVV)", cvvShown, by + 206, t >= 8.3 && t < 8.6],
  ];
  fields.forEach(([label, val, y, focus], i) => {
    text(c, label, bx + 28, y - 9, { size: 10, weight: 700, color: COL.dim });
    fillRR(c, bx + 26, y, bw - 52, 42, 10, "rgba(6,12,28,0.85)");
    strokeRR(c, bx + 26, y, bw - 52, 42, 10, focus ? hexA(COL.cyan, 0.8) : "rgba(118,152,255,0.28)", focus ? 1.8 : 1.2);
    if (val) {
      text(c, val, bx + 42, y + 21.5, { size: 14, weight: 700, mono: true, color: "#f2f8ff" });
    } else if (focus) {
      text(c, "yazılıyor…", bx + 42, y + 21.5, { size: 11.5, color: COL.dim2, weight: 600 });
    }
    if (copyOn) {
      const ca = 0.45 + 0.35 * Math.sin(t * 6 + i);
      glow(c, COL.red, 8);
      c.beginPath();
      c.arc(bx + bw - 46, y + 21, 4.5, 0, TAU);
      c.fillStyle = hexA(COL.red, ca);
      c.fill();
      noGlow(c);
    }
  });

  // gizli katman (sayfaya sonradan eklenen kod)
  const hx = bx + 26, hy = by + 262, hw = bw - 52, hh = 58;
  c.save();
  c.setLineDash([6, 6]);
  c.lineDashOffset = -t * 14;
  fillRR(c, hx, hy, hw, hh, 10, copyOn ? "rgba(60,10,22,0.55)" : "rgba(10,16,36,0.5)");
  strokeRR(c, hx, hy, hw, hh, 10, copyOn ? hexA(COL.red, 0.75) : "rgba(118,152,255,0.22)", 1.4);
  c.restore();
  text(c, "GİZLİ KATMAN — sayfaya eklenen gizli kod", hx + 14, hy + 18, {
    size: 9.5, weight: 700, color: copyOn ? "#ff9db0" : COL.dim2,
  });
  text(c, copyOn ? "formdaki veriler buraya kopyalandı ✓" : "boş görünüyor", hx + 14, hy + 39, {
    size: 11, weight: 600, color: copyOn ? "#ffc2cf" : COL.dim2,
  });

  // bağlantı hattı
  c.save();
  c.setLineDash([5, 7]);
  c.lineDashOffset = -t * 30;
  c.strokeStyle = hexA(COL.red, sendU > 0 ? 0.65 : 0.22);
  c.lineWidth = 2;
  c.beginPath();
  c.moveTo(bx + bw, hy + hh / 2);
  c.quadraticCurveTo(572, hy + hh / 2, 590, 236);
  c.stroke();
  c.restore();
  if (sendU > 0 && !done) {
    for (let k = 0; k < 3; k++) {
      const u = clamp(sendU * 1.3 - k * 0.16);
      if (u <= 0 || u >= 1) continue;
      const [px, py] = quad([554, 331], [572, 331], [590, 236], u);
      glow(c, COL.red, 12);
      c.beginPath();
      c.arc(px, py, 5, 0, TAU);
      c.fillStyle = k === 0 ? "#ff8fa3" : hexA(COL.red, 0.7);
      c.fill();
      noGlow(c);
    }
  }

  // saldırgan sunucusu
  const sx = 590, sy = 40, sw = 336, sh = 340;
  panel(c, sx, sy, sw, sh, 16, done ? hexA(COL.red, 0.85) : hexA(COL.red, 0.32));
  text(c, "SALDIRGAN SUNUCUSU", sx + 20, sy + 28, { size: 11, weight: 700, color: COL.dim });
  const gotN = t >= 16.6 ? 3 : t >= 15.8 ? 2 : t >= 15.0 ? 1 : 0;
  text(c, `${gotN} / 3 kayıt`, sx + sw - 20, sy + 28, {
    size: 10.5, weight: 700, color: done ? COL.red : COL.dim, align: "right", mono: true,
  });
  const rows = [
    ["Kart Numarası", "4242 1234 5678 9012", 15.0],
    ["Son Kullanma", "08/29", 15.8],
    ["CVV", "•••", 16.6],
  ];
  rows.forEach(([label, val, rt], i) => {
    const y = sy + 58 + i * 66;
    const got = t >= rt;
    fillRR(c, sx + 18, y, sw - 36, 52, 10, got ? "rgba(56,10,22,0.85)" : "rgba(10,16,36,0.7)");
    strokeRR(c, sx + 18, y, sw - 36, 52, 10, got ? hexA(COL.red, 0.7) : "rgba(118,152,255,0.2)", 1.2);
    text(c, label, sx + 32, y + 17, { size: 9.5, weight: 700, color: COL.dim });
    text(c, got ? val : "—", sx + 32, y + 36, { size: 12.5, weight: 700, mono: true, color: got ? "#ffc2cf" : COL.dim2 });
    if (got) {
      glow(c, COL.red, 8);
      c.beginPath();
      c.arc(sx + sw - 40, y + 26, 6, 0, TAU);
      c.fillStyle = COL.red;
      c.fill();
      noGlow(c);
    }
  });
  if (done) pill(c, "KART BİLGİLERİ ÇALINDI", sx + sw / 2, sy + sh - 26, COL.red, { size: 10.5 });
  else pill(c, sendU > 0 ? "veri aktarılıyor…" : "veri bekleniyor", sx + sw / 2, sy + sh - 26, sendU > 0 ? COL.amber : COL.dim, { size: 10.5 });
}

/* ============================================================
   12) KRİPTO MADENCİ — işlemciyi gizlice madencilik için kullanma
   ============================================================ */
function simMiner(c, t) {
  bg(c);
  const start = ease(seg(t, 4.2, 8.4));
  const load = Math.round(lerp(12, 99, start));
  const hot = load > 80;
  const loadCol = hot ? COL.red : load > 45 ? COL.amber : COL.cyan;

  // sol panel: işlemci
  panel(c, 36, 46, 430, 344, 18, hexA(loadCol, 0.34));
  text(c, "BİLGİSAYAR — İŞLEMCİ", 58, 72, { size: 11, weight: 700, color: COL.dim });
  const temp = Math.round(lerp(38, 94, clamp((t - 6) / 10)));
  text(c, `Sıcaklık: ${temp}°C`, 444, 72, { size: 10.5, weight: 700, color: temp > 80 ? COL.red : COL.amber, align: "right" });
  const cx = 172, cy = 146, cw = 158, chh = 112;
  c.strokeStyle = hexA(loadCol, 0.6);
  c.lineWidth = 3;
  for (let i = 0; i < 5; i++) {
    const off = 22 + i * 26;
    c.beginPath();
    c.moveTo(cx + off, cy - 12); c.lineTo(cx + off, cy - 28);
    c.moveTo(cx + off, cy + chh + 12); c.lineTo(cx + off, cy + chh + 28);
    c.moveTo(cx - 12, cy + off - 6); c.lineTo(cx - 28, cy + off - 6);
    c.moveTo(cx + cw + 12, cy + off - 6); c.lineTo(cx + cw + 28, cy + off - 6);
    c.stroke();
  }
  glow(c, loadCol, 8 + 20 * start + 5 * Math.sin(t * 6));
  fillRR(c, cx, cy, cw, chh, 14, "rgba(14,24,52,0.95)");
  strokeRR(c, cx, cy, cw, chh, 14, loadCol, 2);
  noGlow(c);
  text(c, "CPU", cx + cw / 2, cy + chh / 2 - 12, { size: 24, weight: 800, color: loadCol, align: "center", mono: true });
  text(c, `%${load}`, cx + cw / 2, cy + chh / 2 + 20, { size: 15, weight: 700, color: "#f2f8ff", align: "center", mono: true });
  text(c, "işlemci yükü", 58, 322, { size: 10, weight: 600, color: COL.dim });
  fillRR(c, 58, 334, 386, 10, 5, "rgba(255,255,255,0.08)");
  glow(c, loadCol, 8);
  fillRR(c, 58, 334, Math.max(10, 386 * (load / 100)), 10, 5, loadCol);
  noGlow(c);
  text(c, t < 4.2 ? "bekliyor: program yeni kuruldu" : hot ? "bilgisayar yavaşladı" : "madencilik başladı", 58, 366, {
    size: 10.5, weight: 700, color: t < 4.2 ? COL.dim : hot ? COL.red : COL.amber,
  });

  // madeni para akışı
  const wx = 488, wy = 46, ww = 436, wh = 344;
  if (t >= 12.6) {
    for (let k = 0; k < 5; k++) {
      const u = frac((t - 12.6) * 0.4 + k / 5);
      const [px, py] = quad([cx + cw + 24, cy + 30], [560, 70], [wx + 62, wy + 106], u);
      c.save();
      c.globalAlpha = Math.sin(u * Math.PI);
      glow(c, COL.amber, 10);
      c.beginPath();
      c.arc(px, py, 6, 0, TAU);
      c.fillStyle = COL.amber;
      c.fill();
      c.restore();
    }
  }

  // sağ panel: saldırgan cüzdanı
  const coins = Math.max(0, Math.floor((t - 8.4) * 1.05));
  const bal = (coins * 0.0042).toFixed(4);
  panel(c, wx, wy, ww, wh, 18, hexA(COL.amber, 0.32));
  text(c, "SALDIRGAN CÜZDANI", wx + 22, wy + 30, { size: 11, weight: 700, color: COL.dim });
  fillRR(c, wx + 22, wy + 52, 268, 108, 14, "rgba(34,26,8,0.85)");
  strokeRR(c, wx + 22, wy + 52, 268, 108, 14, hexA(COL.amber, 0.55), 1.4);
  glow(c, COL.amber, 14);
  c.beginPath();
  c.arc(wx + 62, wy + 106, 20, 0, TAU);
  c.fillStyle = hexA(COL.amber, 0.92);
  c.fill();
  noGlow(c);
  c.strokeStyle = "#fff3d0";
  c.lineWidth = 2;
  c.stroke();
  text(c, "₿", wx + 62, wy + 107, { size: 18, weight: 800, color: "#2a1c04", align: "center" });
  text(c, bal, wx + 96, wy + 96, { size: 23, weight: 800, color: "#fff1cf", mono: true });
  text(c, "kazanılan bakiye", wx + 96, wy + 124, { size: 10, weight: 600, color: COL.dim });
  const st = t < 4.2 ? "sessizce kuruldu" : t < 8.4 ? "madencilik başladı" : t < 12.6 ? "işlemci tam yükte" : "para cüzdana akıyor";
  pill(c, st, wx + 24, wy + 190, t < 4.2 ? COL.dim : t < 8.4 ? COL.amber : COL.red, { size: 10.5, align: "left" });
  const info = [
    ["İşlemci yükü", `%${load}`],
    ["Gönderilen para", `${coins} adet`],
    ["Kullanıcı farkı", t < 12.6 ? "hissetmedi" : "hâlâ fark etmedi"],
  ];
  info.forEach(([k, v], i) => {
    const y = wy + 228 + i * 34;
    text(c, k, wx + 24, y, { size: 10.5, weight: 600, color: COL.dim });
    text(c, v, wx + ww - 24, y, { size: 11, weight: 700, color: i === 2 ? COL.red : "#e6f1ff", align: "right", mono: i !== 2 });
  });
}

/* ============================================================
   13) UZAKTAN ERİŞİM TRUVASI — saldırganın cihazı tam yönetmesi
   ============================================================ */
function simRat(c, t) {
  bg(c);
  const vx = 36, vy = 46, vw = 400, vh = 270;

  // bağlantı hattı
  c.save();
  c.setLineDash([5, 6]);
  c.lineDashOffset = -t * 34;
  c.strokeStyle = hexA(COL.red, t >= 4.2 ? 0.6 : 0.16);
  c.lineWidth = 2;
  c.beginPath();
  c.moveTo(vx + vw, 180);
  c.lineTo(520, 180);
  c.stroke();
  c.restore();
  if (t >= 4.2) {
    for (let k = 0; k < 2; k++) {
      const u = frac(t * 0.8 + k / 2);
      const px = lerp(vx + vw, 520, k === 0 ? u : 1 - u);
      glow(c, k === 0 ? COL.red : COL.cyan, 10);
      c.beginPath();
      c.arc(px, 180, 4.5, 0, TAU);
      c.fillStyle = k === 0 ? COL.red : COL.cyan;
      c.fill();
      noGlow(c);
    }
  }

  // kurban ekranı
  panel(c, vx, vy, vw, vh, 16, hexA(COL.cyan, 0.3));
  fillRR(c, vx + 10, vy + 10, vw - 20, vh - 20, 10, "rgba(6,12,28,0.9)");
  [["Belgeler", 30], ["Resimler", 110], ["Notlar", 190]].forEach(([label, off]) => {
    fillRR(c, vx + off, vy + 34, 36, 36, 8, "rgba(20,40,84,0.9)");
    strokeRR(c, vx + off, vy + 34, 36, 36, 8, "rgba(118,152,255,0.35)", 1);
    text(c, label, vx + off + 18, vy + 86, { size: 8.5, weight: 600, color: COL.dim, align: "center" });
  });
  fillRR(c, vx + 10, vy + vh - 40, vw - 20, 30, 8, "rgba(14,26,58,0.9)");
  text(c, "Başlangıç", vx + 24, vy + vh - 25, { size: 9.5, weight: 700, color: COL.dim });
  text(c, "uzaktan destek oturumu", vx + vw - 24, vy + vh - 25, { size: 9.5, weight: 700, color: t >= 4.2 ? COL.red : COL.dim, align: "right" });

  // kendi kendine hareket eden imleç
  const mx = vx + vw / 2 + Math.cos(t * 1.4) * 96;
  const my = vy + 136 + Math.sin(t * 2.1) * 40;
  c.beginPath();
  c.moveTo(mx, my);
  c.lineTo(mx, my + 17);
  c.lineTo(mx + 4.6, my + 12.6);
  c.lineTo(mx + 10, my + 19);
  c.lineTo(mx + 12.6, my + 17.4);
  c.lineTo(mx + 7.4, my + 11.4);
  c.lineTo(mx + 13, my + 10.4);
  c.closePath();
  glow(c, COL.cyan, 8);
  c.fillStyle = "#ffffff";
  c.fill();
  noGlow(c);

  // saldırgan konsolu
  const ax = 520, ay = 46, aw = 404, ah = 330;
  panel(c, ax, ay, aw, ah, 16, t >= 4.2 ? hexA(COL.red, 0.55) : hexA(COL.cyan, 0.28));
  text(c, "SALDIRGAN KONSOLU", ax + 20, ay + 28, { size: 11, weight: 700, color: COL.dim });
  pill(c, t >= 4.2 ? "BAĞLI" : "bekliyor", ax + aw - 20, ay + 28, t >= 4.2 ? COL.red : COL.dim, { size: 9.5, align: "right" });
  const rows = [
    ["Uzaktan destek kuruldu", 0.4],
    ["Gizli bağlantı açıldı", 4.4],
    ["Ekran canlı izleniyor", 8.4],
    ["belgeler.zip indirildi", 12.4],
    ["Kamera ve klavye açık", 16.6],
  ];
  rows.forEach(([label, rt], i) => {
    const y = ay + 62 + i * 38;
    const on = t >= rt;
    fillRR(c, ax + 18, y, aw - 36, 30, 9, on ? "rgba(52,10,22,0.7)" : "rgba(10,16,36,0.6)");
    strokeRR(c, ax + 18, y, aw - 36, 30, 9, on ? hexA(COL.red, 0.45) : "rgba(118,152,255,0.16)", 1);
    c.beginPath();
    c.arc(ax + 36, y + 15, 4.5, 0, TAU);
    c.fillStyle = on ? COL.red : COL.dim2;
    c.fill();
    text(c, on ? label : "— bekleniyor —", ax + 50, y + 15.5, {
      size: 11, weight: on ? 700 : 600, color: on ? "#ffc2cf" : COL.dim2,
    });
  });
  text(c, t >= 16.6 ? "Cihaz denetimi: SALDIRGANDA" : "Cihaz denetimi: kullanıcıda", ax + aw / 2, ay + ah - 24, {
    size: 10.5, weight: 700, color: t >= 16.6 ? COL.red : COL.dim, align: "center",
  });
}

/* ============================================================
   14) YIĞIN TAŞMASI SOLUCANI — belleği taşırıp kod çalıştırma
   ============================================================ */
function simStackworm(c, t) {
  bg(c);
  const N = 8;
  const total = Math.min(14, Math.floor(seg(t, 0.6, 8.0) * 14));
  const overflow = t >= 8.4;
  const exec = t >= 12.6;

  // hedef bellek
  panel(c, 36, 46, 574, 230, 16, overflow ? hexA(COL.red, 0.5) : hexA(COL.cyan, 0.3));
  text(c, "HEDEF PROGRAM — BELLEK", 58, 72, { size: 11, weight: 700, color: COL.dim });
  text(c, `gelen veri: ${total} bayt`, 58, 104, { size: 10.5, weight: 700, color: overflow ? COL.red : COL.amber, mono: true });
  text(c, "tampon: 8 hücre", 246, 104, { size: 10.5, weight: 600, color: COL.dim2 });
  for (let i = 0; i < total; i++) {
    fillRR(c, 58 + i * 18, 114, 12, 10, 3, i >= N ? hexA(COL.red, 0.85) : hexA(COL.cyan, 0.65));
  }
  for (let i = 0; i < N; i++) {
    const x = 58 + i * 46;
    const filled = total > i;
    fillRR(c, x, 150, 38, 44, 8, filled ? "rgba(16,34,74,0.95)" : "rgba(10,16,36,0.6)");
    strokeRR(c, x, 150, 38, 44, 8, filled ? hexA(COL.cyan, 0.7) : "rgba(118,152,255,0.24)", 1.3);
    if (filled) text(c, "A", x + 19, 172, { size: 14, weight: 800, color: "#dff6ff", align: "center", mono: true });
  }
  // dönüş adresi
  fillRR(c, 438, 150, 150, 44, 8, overflow ? "rgba(70,12,24,0.92)" : "rgba(16,34,74,0.9)");
  strokeRR(c, 438, 150, 150, 44, 8, overflow ? COL.red : "rgba(118,152,255,0.4)", overflow ? 2 : 1.3);
  text(c, "DÖNÜŞ ADRESİ", 513, 138, { size: 9.5, weight: 700, color: overflow ? COL.red : COL.dim, align: "center" });
  text(c, overflow ? "0x4141 ← taşan veri" : "0x7F2A (geçerli)", 513, 172.5, {
    size: 11.5, weight: 700, color: overflow ? "#ffc2cf" : COL.dim, align: "center", mono: true,
  });

  // olay günlüğü
  panel(c, 36, 290, 574, 100, 16, exec ? hexA(COL.red, 0.45) : "rgba(118,152,255,0.24)");
  const logs = [
    ["Bellek taştı: dönüş adresi zararlı veriyle yazıldı.", 8.4, COL.amber],
    ["Taşan veri çalıştı: solucan kodu devreye girdi.", 12.6, COL.red],
    ["Solucan kendini yeni cihazlara kopyalıyor.", 16.8, COL.red],
  ];
  logs.forEach(([s, lt, col], i) => {
    const on = t >= lt;
    const y = 316 + i * 26;
    c.beginPath();
    c.arc(58, y, 4.5, 0, TAU);
    c.fillStyle = on ? col : "rgba(255,255,255,0.14)";
    c.fill();
    text(c, s, 72, y + 0.5, { size: 11, weight: on ? 700 : 600, color: on ? "#ffe0e6" : COL.dim2 });
  });

  // yeni hedefler
  panel(c, 636, 46, 286, 344, 16, hexA(COL.red, 0.3));
  text(c, "YENİ HEDEFLER", 658, 76, { size: 11, weight: 700, color: COL.dim });
  const nodes = [["PC 2", 13.6], ["PC 3", 15.2], ["PC 4", 16.8], ["PC 5", 18.6]];
  nodes.forEach(([name, nt], i) => {
    const y = 112 + i * 62;
    const inf = t >= nt;
    fillRR(c, 658, y, 242, 48, 10, inf ? "rgba(56,10,22,0.85)" : "rgba(10,16,36,0.6)");
    strokeRR(c, 658, y, 242, 48, 10, inf ? hexA(COL.red, 0.65) : "rgba(118,152,255,0.2)", 1.2);
    text(c, name, 676, y + 17, { size: 11.5, weight: 700, color: inf ? "#ffc2cf" : "#dce9ff" });
    text(c, inf ? "bulaştı ✓" : "temiz", 884, y + 17, { size: 10, weight: 700, color: inf ? COL.red : COL.green, align: "right" });
    fillRR(c, 676, y + 32, 206, 6, 3, "rgba(255,255,255,0.08)");
    if (inf) {
      glow(c, COL.red, 6);
      fillRR(c, 676, y + 32, 206, 6, 3, COL.red);
      noGlow(c);
    } else if (t >= nt - 1.2) {
      fillRR(c, 676, y + 32, 206 * clamp((t - (nt - 1.2)) / 1.2), 6, 3, hexA(COL.amber, 0.8));
    }
  });
}
