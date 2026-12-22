/* Virüs Lab — canvas simülasyonları (8/8)
   Gizli Reklam Yazılımı ve yeni simülasyonların kayıt tablosu
   Tüm çizimler yalnızca görseldir; zamana (t) bağlı saf fonksiyonlardır. */

/* ============================================================
   18) GİZLİ REKLAM YAZILIMI — sayfaya gizli reklam katmanı ekleme
   ============================================================ */
function simStealthad(c, t) {
  bg(c);
  const reveal = t >= 4.2;
  const adCount = t < 4.2 ? 0 : Math.min(4, 1 + Math.floor(seg(t, 4.2, 16.2) * 3.99));
  const clicks = Math.round(seg(t, 8.4, 20.4) * 24);
  const shows = Math.round(seg(t, 4.2, 20.4) * 128);
  const earn = (seg(t, 8.4, 21) * 3.6).toFixed(2);

  // tarayıcı penceresi
  const bx = 36, by = 46, bw = 520, bh = 330;
  panel(c, bx, by, bw, bh, 16, hexA(COL.cyan, 0.3));
  fillRR(c, bx + 1, by + 1, bw - 2, 38, 15, "rgba(18,32,68,0.92)");
  [COL.red, COL.amber, COL.green].forEach((col, i) => {
    c.beginPath();
    c.arc(bx + 22 + i * 16, by + 20, 4.5, 0, TAU);
    c.fillStyle = col;
    c.fill();
  });
  fillRR(c, bx + 80, by + 9, 260, 22, 11, "rgba(6,12,28,0.85)");
  text(c, "haber-ornek.com", bx + 94, by + 20.5, { size: 10.5, color: COL.dim, weight: 600, mono: true });

  // sayfa içeriği
  fillRR(c, bx + 28, by + 62, 280, 16, 5, "rgba(180,205,255,0.35)");
  for (let i = 0; i < 5; i++) {
    fillRR(c, bx + 28, by + 102 + i * 26, 300 + (i % 2) * 60, 9, 4, "rgba(140,165,215,0.18)");
  }

  // gizli reklam katmanı
  const ads = [[386, 74, 140, 68], [28, 244, 150, 56], [190, 244, 150, 56], [352, 244, 150, 56]];
  ads.forEach(([ax, ay, aw, ah], i) => {
    if (i >= adCount) return;
    const a = 0.4 + 0.5 * Math.abs(Math.sin(t * 2 + i));
    fillRR(c, bx + ax, by + ay, aw, ah, 8, "rgba(54,28,10,0.62)");
    strokeRR(c, bx + ax, by + ay, aw, ah, 8, hexA(COL.amber, a), 1.4);
    text(c, "REKLAM", bx + ax + aw / 2, by + ay + ah / 2, { size: 11, weight: 800, color: hexA(COL.amber, 0.92), align: "center" });
    if (clicks > 0) {
      const u = frac(t * 0.7 + i * 0.25);
      c.beginPath();
      c.arc(bx + ax + aw / 2, by + ay + ah / 2, 8 + u * 34, 0, TAU);
      c.strokeStyle = hexA(COL.pink, (1 - u) * 0.55);
      c.lineWidth = 2;
      c.stroke();
    }
  });

  if (reveal) {
    c.save();
    c.setLineDash([6, 6]);
    c.lineDashOffset = -t * 14;
    strokeRR(c, bx + 18, by + 54, bw - 36, bh - 92, 10, hexA(COL.red, 0.45), 1.3);
    c.restore();
    text(c, "GİZLİ KATMAN — reklamlar sayfaya sonradan eklendi", bx + 28, by + bh - 24, {
      size: 9.5, weight: 700, color: "#ff9db0",
    });
  } else {
    text(c, "sayfa normal görünüyor", bx + 28, by + bh - 24, { size: 9.5, weight: 600, color: COL.dim2 });
  }

  // sağ panel: gizli süreç
  const sx = 580, sy = 46, sw = 344, sh = 330;
  panel(c, sx, sy, sw, sh, 16, hexA(COL.red, reveal ? 0.55 : 0.3));
  text(c, "GİZLİ SÜREÇ", sx + 20, sy + 28, { size: 11, weight: 700, color: COL.dim });
  pill(c, t < 4.2 ? "uykuda" : "ARKADA ÇALIŞIYOR", sx + sw - 18, sy + 28, t < 4.2 ? COL.dim : COL.red, { size: 9.5, align: "right" });
  const rows = [
    ["Gösterilen reklam", String(shows)],
    ["Gizli tıklama", String(clicks)],
    ["Gezinme verisi", `${Math.round(clicks * 3.2)} kayıt`],
    ["Saldırgan kazancı", "$" + earn],
  ];
  rows.forEach(([k, v], i) => {
    const y = sy + 70 + i * 40;
    fillRR(c, sx + 18, y, sw - 36, 32, 9, "rgba(10,16,36,0.6)");
    strokeRR(c, sx + 18, y, sw - 36, 32, 9, "rgba(118,152,255,0.16)", 1);
    text(c, k, sx + 32, y + 16.5, { size: 10.5, weight: 600, color: COL.dim });
    text(c, v, sx + sw - 32, y + 16.5, { size: 11.5, weight: 700, color: i === 3 ? COL.amber : "#e6f1ff", align: "right", mono: true });
  });
  text(c, t < 4.2 ? "programla birlikte kuruldu" : t < 8.4 ? "sayfalara reklam ekliyor" : t < 12.6 ? "tıklamaları yönlendiriyor" : "sessizce kazanmaya devam ediyor", sx + sw / 2, sy + sh - 22, {
    size: 10.5, weight: 700, color: t < 4.2 ? COL.dim : COL.amber, align: "center",
  });
}

/* ============================================================
   Yeni simülasyonları kayıt tablosuna ekle
   ============================================================ */
Object.assign(SIMS, {
  formjack: simFormjack,
  miner: simMiner,
  rat: simRat,
  stackworm: simStackworm,
  usbworm: simUsb,
  logicbomb: simLogicbomb,
  phishkit: simPhish,
  stealthad: simStealthad,
});
