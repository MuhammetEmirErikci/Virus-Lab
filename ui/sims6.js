/* Virüs Lab — canvas simülasyonları (6/8)
   USB Yayılmacı, Mantık Bombası
   Tüm çizimler yalnızca görseldir; zamana (t) bağlı saf fonksiyonlardır. */

/* ============================================================
   15) USB YAYILMACI — bellekler arasında otomatik kopyalanma
   ============================================================ */
function usbGlyph(c, x, y, infected, pulse) {
  const col = infected ? COL.red : COL.cyan;
  fillRR(c, x - 13, y - 34, 26, 14, 4, hexA(col, 0.8));
  if (pulse) glow(c, col, 16);
  fillRR(c, x - 36, y - 20, 72, 40, 9, infected ? "rgba(58,10,22,0.94)" : "rgba(12,24,54,0.94)");
  strokeRR(c, x - 36, y - 20, 72, 40, 9, hexA(col, 0.9), 1.7);
  noGlow(c);
  text(c, "USB", x, y + 1, { size: 11, weight: 800, color: infected ? "#ffc2cf" : "#dff6ff", align: "center" });
}

function simUsb(c, t) {
  bg(c);
  const pts = [[150, 104], [150, 306], [810, 104], [810, 306], [480, 362]];
  const tSet = [10.4, 12.8, 15.4, 18.2];
  const pcT = 6.0;
  const pcInf = t >= pcT;
  const nodeT = (j) => (j === 0 ? 0.6 : tSet[j - 1]);

  // bağlantı çizgileri
  pts.forEach(([ux, uy], j) => {
    const inf = t >= nodeT(j) && (j === 0 || pcInf);
    c.save();
    c.setLineDash([5, 7]);
    c.strokeStyle = inf ? "rgba(255,100,135,0.45)" : "rgba(110,150,255,0.2)";
    c.lineWidth = 1.6;
    c.beginPath();
    c.moveTo(480, 200);
    c.lineTo(ux, uy);
    c.stroke();
    c.restore();
  });

  // kopyalama paketleri
  pts.forEach(([ux, uy], j) => {
    const tt = j === 0 ? pcT : tSet[j - 1];
    const t0 = tt - 1.6;
    if (t >= t0 && t < tt) {
      const u = ease((t - t0) / 1.6);
      const from = j === 0 ? [ux, uy] : [480, 200];
      const to = j === 0 ? [480, 200] : [ux, uy];
      const [px, py] = quad(from, [(from[0] + to[0]) / 2, Math.min(from[1], to[1]) - 30], to, u);
      glow(c, COL.red, 12);
      c.beginPath();
      c.arc(px, py, 6, 0, TAU);
      c.fillStyle = COL.red;
      c.fill();
      noGlow(c);
    }
  });

  // bilgisayar
  glow(c, pcInf ? COL.red : COL.cyan, pcInf ? 14 : 8);
  fillRR(c, 380, 138, 200, 126, 16, pcInf ? "rgba(46,10,22,0.92)" : "rgba(12,24,54,0.92)");
  strokeRR(c, 380, 138, 200, 126, 16, hexA(pcInf ? COL.red : COL.cyan, 0.8), 1.8);
  noGlow(c);
  strokeRR(c, 414, 160, 132, 68, 8, hexA(pcInf ? COL.red : COL.cyan, 0.65), 1.5);
  text(c, "BİLGİSAYAR", 480, 196, { size: 12, weight: 800, color: "#f2f8ff", align: "center" });
  text(c, pcInf ? "otomatik.exe yazıldı ✓" : "temiz", 480, 240, { size: 10, weight: 700, color: pcInf ? COL.red : COL.green, align: "center" });

  // USB bellekler
  pts.forEach(([ux, uy], j) => {
    const inf = t >= nodeT(j);
    const fresh = inf && t - nodeT(j) < 0.9;
    usbGlyph(c, ux, uy, inf, fresh);
    text(c, `USB ${j + 1}`, ux, uy + 34, { size: 10.5, weight: 700, color: inf ? "#ffb3c1" : COL.dim, align: "center", mono: true });
    text(c, inf ? "bulaştı" : "temiz", ux, uy + 48, { size: 9.5, weight: 700, color: inf ? COL.red : COL.green, align: "center" });
  });

  // üst bilgi
  const infCount = pts.filter((_, j) => t >= nodeT(j)).length;
  pill(c, t >= 18.2 ? "TÜM BELLEKLER BULAŞTI" : t >= pcT ? "USB'LERE YAZILIYOR…" : "BELLEK TAKILDI", 480, 26, t >= 18.2 ? COL.red : t >= pcT ? COL.amber : COL.dim, { size: 10.5 });
  text(c, `bulaşan bellek: ${infCount} / 5`, 940, 30, { size: 10.5, weight: 700, color: infCount === 5 ? COL.red : COL.dim, align: "right", mono: true });
}
