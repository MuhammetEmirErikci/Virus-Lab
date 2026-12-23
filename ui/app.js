/* ============================================================
   Virüs Lab — arayüz mantığı
   Muhammet Emir Erikci tarafından üretilen zararsız simülasyon.

   Kartlar, ekran geçişleri, adım metinleri ve Başlat / Durdur
   denetimi burada yönetilir. Simülasyonlar yalnızca görsel çizimdir.
   ============================================================ */

(function () {
  "use strict";

  const $ = (id) => document.getElementById(id);

  const state = {
    activeId: null,
    t: 0,
    playing: false,
    ended: false,
    step: -1,
    last: 0,
  };

  let dpr = 1;
  let ctx = null;

  const el = {
    intro: $("introView"),
    enterBtn: $("enterBtn"),
    home: $("homeView"),
    sim: $("simView"),
    cards: $("cards"),
    backBtn: $("backBtn"),
    simIcon: $("simIcon"),
    simName: $("simName"),
    simDesc: $("simDesc"),
    stage: $("stage"),
    canvas: $("canvas"),
    stateTag: $("stateTag"),
    stateText: $("stateText"),
    startBtn: $("startBtn"),
    stopBtn: $("stopBtn"),
    progressFill: $("progressFill"),
    stepCounter: $("stepCounter"),
    timeLabel: $("timeLabel"),
    nowText: $("nowText"),
    dots: $("dots"),
  };

  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  const getVirus = (id) => VIRUSES.find((v) => v.id === id);

  function iconSvg(v) {
    return `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[v.id] || ""}</svg>`;
  }

  /* ------------------------------------------------------------
     Kartları oluştur (sırayla belirme animasyonu CSS ile)
     ------------------------------------------------------------ */
  function buildCards() {
    el.cards.innerHTML = "";
    VIRUSES.forEach((v, i) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "card";
      card.dataset.id = v.id;
      card.style.setProperty("--i", i);
      card.style.setProperty("--accent", v.accent);
      card.setAttribute("aria-label", v.name + " — simülasyonu aç");
      card.innerHTML = `
        <span class="card-glow" aria-hidden="true"></span>
        <span class="card-icon">${iconSvg(v)}</span>
        <span class="card-name">${v.name}</span>
        <span class="card-desc">${v.desc}</span>
      `;
      card.addEventListener("click", () => openSim(v.id));
      el.cards.appendChild(card);
    });
  }

  /* ------------------------------------------------------------
     Açılış ekranı: Giriş düğmesine basınca kartlar açılır
     ------------------------------------------------------------ */
  let introOpen = true;

  function enterApp() {
    if (!introOpen) return;
    introOpen = false;
    const done = () => {
      el.intro.hidden = true;
      el.intro.classList.remove("out");
      el.home.hidden = false;
      el.home.classList.remove("view-in");
      void el.home.offsetWidth;
      el.home.classList.add("view-in");
      // Kartların sırayla belirmesi için iki kare bekle
      el.cards.classList.remove("show");
      requestAnimationFrame(() => {
        requestAnimationFrame(() => el.cards.classList.add("show"));
      });
      window.scrollTo(0, 0);
    };
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      done();
      return;
    }
    el.intro.classList.add("out");
    setTimeout(done, 420);
  }

  /* ------------------------------------------------------------
     Yardımcılar
     ------------------------------------------------------------ */
  function duration() {
    const v = getVirus(state.activeId);
    return v ? v.steps.length * STEP_SECONDS : 0;
  }

  function stepAt(t) {
    const v = getVirus(state.activeId);
    if (!v) return 0;
    return Math.min(v.steps.length - 1, Math.floor(t / STEP_SECONDS));
  }

  function setButtons() {
    el.startBtn.disabled = state.playing;
    el.stopBtn.disabled = !state.playing;
  }

  function setStateTag() {
    el.stateTag.classList.toggle("paused", !state.playing && !state.ended);
    el.stateTag.classList.toggle("done", !!state.ended);
    el.stateText.textContent = state.playing ? "CANLI ANİMASYON" : state.ended ? "TAMAMLANDI" : "DURDURULDU";
  }

  function updateStepUI(idx, force) {
    if (!force && idx === state.step) return;
    state.step = idx;
    const v = getVirus(state.activeId);
    if (!v) return;
    const total = v.steps.length;

    el.nowText.classList.remove("swap");
    void el.nowText.offsetWidth;
    el.nowText.textContent = v.steps[idx];
    el.nowText.classList.add("swap");

    Array.from(el.dots.children).forEach((d, i) => {
      d.classList.toggle("done", i < idx);
      d.classList.toggle("active", i === idx);
    });
    el.stepCounter.textContent = `Adım ${idx + 1} / ${total}`;
  }

  function updateProgress() {
    const dur = duration();
    const u = dur > 0 ? clamp01(state.t / dur) : 0;
    el.progressFill.style.width = (u * 100).toFixed(2) + "%";
    el.timeLabel.textContent = state.t.toFixed(1) + " sn";
  }

  /* ------------------------------------------------------------
     Tuval boyutu ve çizim
     ------------------------------------------------------------ */
  function resizeCanvas() {
    if (!ctx || el.sim.hidden) return;
    const r = el.canvas.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.round(r.width * dpr);
    const h = Math.round(r.height * dpr);
    if (el.canvas.width !== w || el.canvas.height !== h) {
      el.canvas.width = w;
      el.canvas.height = h;
    }
  }

  function draw() {
    if (!ctx || !state.activeId) return;
    const cw = el.canvas.width / dpr;
    const ch = el.canvas.height / dpr;
    if (cw < 2 || ch < 2) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.shadowBlur = 0;
    ctx.shadowColor = "transparent";
    ctx.fillStyle = "#060a16";
    ctx.fillRect(0, 0, cw, ch);

    const scale = Math.min(cw / SW, ch / SH);
    const ox = (cw - SW * scale) / 2;
    const oy = (ch - SH * scale) / 2;
    ctx.setTransform(dpr * scale, 0, 0, dpr * scale, dpr * ox, dpr * oy);
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, SW, SH);
    ctx.clip();
    const fn = SIMS[state.activeId];
    if (fn) fn(ctx, state.t, state.ended);
    ctx.restore();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
  }

  /* ------------------------------------------------------------
     Simülasyon ekranına gir / çık
     ------------------------------------------------------------ */
  function openSim(id) {
    const v = getVirus(id);
    if (!v) return;

    state.activeId = id;
    state.t = 0;
    state.step = -1;
    state.ended = false;
    state.playing = true;
    state.last = performance.now();

    el.sim.style.setProperty("--accent", v.accent);
    el.simIcon.innerHTML = iconSvg(v);
    el.simName.textContent = v.name;
    el.simDesc.textContent = v.desc;

    el.dots.innerHTML = v.steps.map((_, i) => `<span class="dot" data-i="${i}"></span>`).join("");

    el.home.hidden = true;
    el.sim.hidden = false;
    el.sim.classList.remove("view-in");
    void el.sim.offsetWidth;
    el.sim.classList.add("view-in");

    updateStepUI(0, true);
    updateProgress();
    setButtons();
    setStateTag();

    // düzen oturduktan sonra tuvali boyutlandır
    requestAnimationFrame(() => {
      resizeCanvas();
      draw();
    });
    window.scrollTo(0, 0);
  }

  function goHome() {
    if (!state.activeId) return;
    state.activeId = null;
    state.playing = false;
    state.ended = false;
    state.step = -1;
    el.sim.hidden = true;
    el.sim.classList.remove("view-in");
    el.home.hidden = false;
    el.home.classList.remove("view-in");
    void el.home.offsetWidth;
    el.home.classList.add("view-in");
    window.scrollTo(0, 0);
  }

  function start() {
    if (!state.activeId || state.playing) return;
    if (state.ended || state.t >= duration()) {
      // baştan başlat
      state.t = 0;
      state.ended = false;
      updateStepUI(0, true);
    }
    // kaldığı yerden devam et
    state.playing = true;
    state.last = performance.now();
    setButtons();
    setStateTag();
    updateProgress();
  }

  function stop() {
    if (!state.playing) return;
    state.playing = false;
    state.ended = false;
    setButtons();
    setStateTag();
    draw();
  }

  /* ------------------------------------------------------------
     Ana döngü
     ------------------------------------------------------------ */
  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min(0.1, Math.max(0, (now - state.last) / 1000));
    state.last = now;
    if (!state.activeId) return;

    if (state.playing) {
      state.t += dt;
      const dur = duration();
      if (state.t >= dur) {
        state.t = dur;
        state.playing = false;
        state.ended = true;
        setButtons();
        setStateTag();
      }
      const idx = stepAt(state.t);
      if (idx !== state.step) updateStepUI(idx);
      updateProgress();
    }
    draw();
  }

  /* ------------------------------------------------------------
     Olaylar
     ------------------------------------------------------------ */
  el.startBtn.addEventListener("click", start);
  el.stopBtn.addEventListener("click", stop);
  el.backBtn.addEventListener("click", goHome);
  el.enterBtn.addEventListener("click", enterApp);

  window.addEventListener("keydown", (e) => {
    if (introOpen && (e.key === "Enter" || e.key === " " || e.key === "Spacebar")) {
      e.preventDefault();
      enterApp();
      return;
    }
    if (e.key === "Escape" && state.activeId) goHome();
  });

  if (typeof ResizeObserver !== "undefined") {
    const ro = new ResizeObserver(() => {
      if (!state.activeId) return;
      resizeCanvas();
      draw();
    });
    ro.observe(el.stage);
  }
  window.addEventListener("resize", () => {
    if (!state.activeId) return;
    resizeCanvas();
    draw();
  });

  /* ------------------------------------------------------------
     Başlat
     ------------------------------------------------------------ */
  ctx = el.canvas.getContext("2d");
  buildCards();
  requestAnimationFrame(frame);

  // Test / hata ayıklama için küçük erişim noktası (arayüzde görünmez)
  window.VL = {
    state,
    enter: enterApp,
    open: openSim,
    home: goHome,
    jump(t) {
      if (!state.activeId) return;
      state.t = Math.max(0, Math.min(duration(), t));
      state.playing = false;
      state.ended = state.t >= duration();
      state.last = performance.now();
      updateStepUI(stepAt(state.t), true);
      updateProgress();
      setButtons();
      setStateTag();
      draw();
    },
  };
})();
