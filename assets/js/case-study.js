// =============================================================
//  Visyn Studio: the problem scenes and the candy year on the
//  Boxed Joy Co. case study. Everything shows its "after" state
//  until this runs, so the page is complete without it.
//  Each piece starts on "before" and plays itself once if the
//  visitor doesn't touch it. With reduced motion, or paused by
//  #motion-toggle, nothing plays by itself.
// =============================================================
(function () {
  const root = document.documentElement;
  root.classList.remove("js-off");
  const plays = function () {
    return root.classList.contains("motion-ok") && !root.classList.contains("motion-paused");
  };
  // Run fn after ms on screen; scrolling past starts the wait again.
  function afterSeen(el, threshold, ms, fn) {
    let timer = 0;
    const io = new IntersectionObserver(function (entries) {
      clearTimeout(timer);
      if (!entries[entries.length - 1].isIntersecting) return;
      timer = setTimeout(function () { io.disconnect(); fn(); }, plays() ? ms : 0);
    }, { threshold: threshold });
    io.observe(el);
  }

  // ── Before / After switches ───────────────────────────────
  document.querySelectorAll(".fix-scene").forEach(function (scene) {
    const buttons = scene.querySelectorAll("[data-set]");
    let touched = false;
    function set(state) {
      scene.dataset.state = state;
      buttons.forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.set === state)); });
    }
    buttons.forEach(function (b) {
      b.addEventListener("click", function () { touched = true; set(b.dataset.set); });
    });
    // The picture is a big target too: press it to flip.
    scene.querySelector(".fix-art").addEventListener("click", function () {
      touched = true;
      set(scene.dataset.state === "after" ? "before" : "after");
    });
    if (!plays()) return;
    set("before");
    afterSeen(scene, 0.5, 2400, function () { if (!touched) set("after"); });
  });

  // ── The candy year ────────────────────────────────────────
  const range = document.getElementById("year-range");
  if (!range) return;
  const cols = Array.prototype.slice.call(document.querySelectorAll(".year-col"));
  const now = document.getElementById("year-now");
  const FULL = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November"];
  let held = false;
  let last = -1;
  function draw() {
    const v = Number(range.value);
    cols.forEach(function (c, i) { c.classList.toggle("is-empty", i + 1 > v + 0.35); });
    const i = Math.min(10, Math.max(0, Math.round(v) - 1));
    if (i === last) return;
    last = i;
    const value = cols[i].querySelector("b").textContent.replace("x", "");
    range.setAttribute("aria-valuetext", FULL[i] + ": " + value + " times the January to June average");
    now.innerHTML = FULL[i] + ": <strong>" + value + " times</strong> her January–June average";
  }
  range.addEventListener("input", function () { held = true; draw(); });
  ["pointerdown", "keydown"].forEach(function (t) { range.addEventListener(t, function () { held = true; }); });
  range.addEventListener("change", function () { range.value = Math.round(Number(range.value)); draw(); });
  // Arrow keys move a whole month at a time.
  range.addEventListener("keydown", function (e) {
    const by = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
    if (!by) return;
    e.preventDefault();
    range.value = Math.round(Number(range.value)) + by;
    draw();
  });
  if (!plays()) { draw(); return; }
  range.value = 6;
  draw();
  afterSeen(document.querySelector(".year-plot"), 0.6, 2400, function () {
    if (held) return;
    if (!plays()) { range.value = 11; draw(); return; }
    const t0 = performance.now();
    requestAnimationFrame(function step(t) {
      if (held) return;
      const k = Math.min(1, Math.max(0, (t - t0) / 3000));
      range.value = 6 + 5 * k;
      draw();
      if (k < 1) requestAnimationFrame(step);
    });
  });
})();
