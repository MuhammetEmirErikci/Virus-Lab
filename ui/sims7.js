/* Virüs Lab — canvas simülasyonları (7/8)
   Mantık Bombası, Kimlik Avı Kiti, Gizli Reklam Yazılımı ve SIMS kayıtları
   Tüm çizimler yalnızca görseldir; zamana (t) bağlı saf fonksiyonlardır. */

/* ============================================================
   16) MANTIK BOMBASI — koşul gerçekleşince uyanan gizli komut
   ============================================================ */
function simLogicbomb(c, t) {
  bg(c);
  const armed = t >= 8.4;
  const boom = t >= 12.6;
  const days = Math.round(lerp(214, 0, ease(seg(t, 0.4, 12.6))));

  // kod paneli
  panel(c, 36, 46, 440, 344, 16, boom ? hexA(COL.red, 0.6) : hexA(COL.cyan, 0.3));
  text(c, "ZARARSIZ GÖRÜNEN KOD", 58, 72, { size: 11, weight: 700, color: COL.dim });
  const lines = [
    "hazirla()",
    "sayac = 0",
    "yazdir(\"Merhaba\")",
    "kaydet()",
    "if (tarih == 01.01) {",
    "  gizliGorev()",
    "}",
    "temizle()",
  ];
  lines.forEach((ln, i) => {
    const y = 106 + i * 30;
    const hidden = i >= 4 && i <= 6;
    const on = hidden && armed;
    const col = on ? (boom ? COL.red : COL.amber) : COL.dim2;
    text(c, String(i + 1).padStart(2, "0"), 58, y, { size: 10, weight: 600, color: COL.dim2, mono: true });
    if (hidden && !armed) {
      text(c, "// ...", 90, y, { size: 12, weight: 600, color: COL.dim2, mono: true });
    } else {
      if (on) {
        fillRR(c, 84, y - 11, 350, 22, 6, boom ? "rgba(70,12,24,0.7)" : "rgba(60,40,8,0.6)");
      }
      text(c, ln, 90, y, { size: 12.5, weight: 700, color: on ? (boom ? "#ffc2cf" : "#ffe3b8") : COL.dim, mono: true });
    }
  });
  text(c, armed ? "⚠ gizli satırlar uyandı" : "her şey normal görünüyor", 58, 364, {
    size: 10.5, weight: 700, color: armed ? (boom ? COL.red : COL.amber) : COL.green,
  });

  // tetikleyici paneli
  const px = 500, py = 46, pw = 420, ph = 344;
  panel(c, px, py, pw, ph, 16, boom ? hexA(COL.red, 0.85) : hexA(COL.amber, 0.32));
  text(c, "TETİKLEYİCİ", px + 22, py + 26, { size: 11, weight: 700, color: COL.dim });
  text(c, "KALAN GÜN", px + 22, py + 62, { size: 10.5, weight: 700, color: COL.dim2 });
  text(c, String(days).padStart(3, "0"), px + 22, py + 106, { size: 40, weight: 800, color: boom ? COL.red : COL.amber, mono: true });
  fillRR(c, px + 22, py + 144, pw - 44, 54, 12, "rgba(8,13,28,0.85)");
  strokeRR(c, px + 22, py + 144, pw - 44, 54, 12, armed ? hexA(COL.red, 0.7) : "rgba(118,152,255,0.25)", 1.3);
  text(c, "KOŞUL: tarih == 01.01", px + 38, py + 163, { size: 11, weight: 700, color: "#e6f0ff", mono: true });
  text(c, boom ? "DOĞRU → gizli görev çalıştı" : armed ? "yaklaşıyor…" : "henüz değil — sessizce bekliyor", px + 38, py + 183, {
    size: 10.5, weight: 700, color: boom ? COL.red : armed ? COL.amber : COL.dim2,
  });

  if (boom) {
    const base = frac((t - 12.6) * 0.7);
    for (let k = 0; k < 3; k++) {
      const u = frac(base + k / 3);
      c.beginPath();
      c.arc(px + pw / 2, py + 264, 14 + u * 78, 0, TAU);
      c.strokeStyle = hexA(COL.red, (1 - u) * 0.8);
      c.lineWidth = 3;
      c.stroke();
    }
    pill(c, "MANTIK BOMBASI PATLADI", px + pw / 2, py + 264, COL.red, { size: 10.5 });
    const f = Math.floor(t * 12);
    for (let k = 0; k < 2; k++) {
      c.fillStyle = "rgba(255,77,109,0.08)";
      c.fillRect(0, hash(f * 1.7 + k * 4.3) * SH, SW, 3);
    }
  } else {
    c.beginPath();
    c.arc(px + pw / 2, py + 264, 30, 0, TAU);
    c.fillStyle = "rgba(10,16,36,0.8)";
    c.fill();
    c.strokeStyle = hexA(armed ? COL.amber : COL.cyan, 0.7);
    c.lineWidth = 2;
    c.stroke();
    c.beginPath();
    c.moveTo(px + pw / 2, py + 264);
    c.lineTo(px + pw / 2 + Math.cos(t * 0.9) * 18, py + 264 + Math.sin(t * 0.9) * 18);
    c.moveTo(px + pw / 2, py + 264);
    c.lineTo(px + pw / 2 - 9, py + 264 - 6);
    c.stroke();
    text(c, armed ? "tetikleyici uyandı" : "sessiz bekliyor", px + pw / 2, py + 316, {
      size: 10.5, weight: 700, color: armed ? COL.amber : COL.dim, align: "center",
    });
  }
}

/* ============================================================
   17) KİMLİK AVI KİTİ — sahte giriş sayfasıyla şifre yakalama
   ============================================================ */
function simPhish(c, t) {
  bg(c);
  const bx = 36, by = 46, bw = 500, bh = 330;
  const mail = "kullanici@ornek.com";
  const mailShown = mail.slice(0, Math.round(clamp((t - 8.6) / 1.6) * mail.length));
  const passShown = t >= 10.4 ? "••••••••".slice(0, Math.round(clamp((t - 10.4) / 1.8) * 8)) : "";
  const sent = t >= 12.6;
  const got = t >= 13.4;

  // sahte giriş sayfası
  panel(c, bx, by, bw, bh, 16, hexA(COL.amber, 0.35));
  fillRR(c, bx + 1, by + 1, bw - 2, 38, 15, "rgba(34,26,12,0.92)");
  fillRR(c, bx + 80, by + 9, 280, 22, 11, "rgba(6,12,28,0.85)");
  text(c, "giris-ornek-hesap.com", bx + 94, by + 20.5, { size: 10.5, color: COL.dim, weight: 600, mono: true });
  text(c, "güvenli görünüyor", bx + bw - 18, by + 20.5, { size: 10, weight: 700, color: COL.green, align: "right" });

  c.beginPath();
  c.arc(bx + bw / 2, by + 86, 22, 0, TAU);
  c.fillStyle = hexA(COL.cyan, 0.16);
  c.fill();
  c.strokeStyle = hexA(COL.cyan, 0.7);
  c.lineWidth = 2;
  c.stroke();
  text(c, "H", bx + bw / 2, by + 87, { size: 20, weight: 800, color: "#dff6ff", align: "center" });
  text(c, "Hesabına giriş yap", bx + bw / 2, by + 128, { size: 15, weight: 800, align: "center" });

  const fx = bx + 70, fw = bw - 140;
  const fields = [
    ["E-posta", mailShown, by + 152, t >= 8.4 && t < 10.4],
    ["Şifre", passShown, by + 212, t >= 10.4 && t < 12.4],
  ];
  fields.forEach(([label, val, y, focus]) => {
    text(c, label, fx + 2, y - 9, { size: 10, weight: 700, color: COL.dim });
    fillRR(c, fx, y, fw, 40, 10, "rgba(6,12,28,0.85)");
    strokeRR(c, fx, y, fw, 40, 10, focus ? hexA(COL.cyan, 0.8) : "rgba(118,152,255,0.28)", focus ? 1.8 : 1.2);
    if (val) text(c, val, fx + 14, y + 20.5, { size: 13, weight: 700, mono: true, color: "#f2f8ff" });
  });

  const press = t >= 12.4 ? clamp(1 - (t - 12.4) / 0.5) * 0.06 : 0;
  c.save();
  c.translate(bx + bw / 2, by + 266);
  c.scale(1 - press, 1 - press);
  fillRR(c, -fw / 2, -20, fw, 40, 10, sent ? hexA(COL.cyan, 0.45) : hexA(COL.cyan, 0.85));
  text(c, sent ? "Gönderildi ✓" : "Giriş Yap", 0, 1, { size: 13, weight: 800, color: "#031019", align: "center" });
  c.restore();

  // sahte site rozeti
  pill(c, "SAHTE SİTE", bx + 18, by + bh - 22, COL.red, { size: 9.5, align: "left" });

  // bağlantı
  c.save();
  c.setLineDash([5, 7]);
  c.lineDashOffset = -t * 30;
  c.strokeStyle = hexA(COL.red, sent ? 0.65 : 0.22);
  c.lineWidth = 2;
  c.beginPath();
  c.moveTo(bx + bw, 250);
  c.quadraticCurveTo(552, 250, 568, 220);
  c.stroke();
  c.restore();
  if (sent && !got) {
    const u = clamp((t - 12.6) / 0.8);
    const [px, py] = quad([bx + bw, 250], [552, 250], [568, 220], u);
    glow(c, COL.red, 12);
    c.beginPath();
    c.arc(px, py, 5.5, 0, TAU);
    c.fillStyle = "#ff8fa3";
    c.fill();
    noGlow(c);
  }

  // saldırgan panosu
  const sx = 568, sy = 46, sw = 356, sh = 330;
  panel(c, sx, sy, sw, sh, 16, got ? hexA(COL.red, 0.85) : hexA(COL.red, 0.32));
  text(c, "SALDIRGAN PANOSU", sx + 20, sy + 28, { size: 11, weight: 700, color: COL.dim });
  text(c, got ? "1 kayıt" : "0 kayıt", sx + sw - 20, sy + 28, { size: 10.5, weight: 700, color: got ? COL.red : COL.dim, align: "right", mono: true });
  if (got) {
    fillRR(c, sx + 18, sy + 56, sw - 36, 112, 12, "rgba(56,10,22,0.85)");
    strokeRR(c, sx + 18, sy + 56, sw - 36, 112, 12, hexA(COL.red, 0.7), 1.3);
    text(c, "E-posta", sx + 34, sy + 80, { size: 9.5, weight: 700, color: COL.dim });
    text(c, mail, sx + 34, sy + 100, { size: 12.5, weight: 700, color: "#ffc2cf", mono: true });
    text(c, "Şifre", sx + 34, sy + 126, { size: 9.5, weight: 700, color: COL.dim });
    text(c, "••••••••  (kaydedildi)", sx + 34, sy + 146, { size: 12.5, weight: 700, color: "#ffc2cf", mono: true });
  } else {
    c.save();
    c.setLineDash([6, 6]);
    fillRR(c, sx + 18, sy + 56, sw - 36, 112, 12, "rgba(10,16,36,0.55)");
    strokeRR(c, sx + 18, sy + 56, sw - 36, 112, 12, "rgba(118,152,255,0.22)", 1.3);
    c.restore();
    text(c, "form gönderilince buraya düşer", sx + sw / 2, sy + 112, { size: 10.5, weight: 600, color: COL.dim2, align: "center" });
  }
  const steps2 = [
    ["Sahte sayfa yayında", 0.4],
    ["Bağlantı gönderildi", 4.4],
    ["Kullanıcı yazıyor…", 8.4],
    ["Şifre yakalandı", 13.4],
  ];
  steps2.forEach(([s, lt], i) => {
    const on = t >= lt;
    const y = sy + 196 + i * 28;
    c.beginPath();
    c.arc(sx + 30, y, 4, 0, TAU);
    c.fillStyle = on ? COL.red : "rgba(255,255,255,0.14)";
    c.fill();
    text(c, s, sx + 44, y + 0.5, { size: 10.5, weight: on ? 700 : 600, color: on ? "#ffe0e6" : COL.dim2 });
  });
  if (got) pill(c, "HESAP BİLGİLERİ ÇALINDI", sx + sw / 2, sy + sh - 20, COL.red, { size: 10 });
}
