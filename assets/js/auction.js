// =============================================================
//  Visyn Studio: the make-believe live auction on the Boxed Joy
//  Co. case study. Bids are invented. The ring light is the clock,
//  and a late bid adds a few seconds. It runs only on screen and
//  stops with #motion-toggle. With motion off, nothing ticks: a
//  bid simply wins, and the button moves on to the next mix.
// =============================================================
(function () {
  const box = document.getElementById("auction");
  if (!box) return;
  const $ = {};
  box.querySelectorAll("[data-bid]").forEach(function (el) { $[el.dataset.bid] = el; });
  const root = document.documentElement;
  const LOTS = [["Sour mix, half pound", "#F0527F", "SOUR"], ["Gummy mix, half pound", "#2FA8A0", "GUMMY"], ["Chocolate mix, half pound", "#CF6A12", "CHOC"]];
  const FANS = ["sourfan", "candydad", "mixqueen", "gummygal", "sweet_tooth"];
  const LENGTH = 15, LATE = 5, REST = 4.2;
  const label = box.querySelector(".bid-label");
  let lot = -1, price, leader, left, nextBid, sold, rest, extensions, seen = false, before = 0;

  const still = function () { return !root.classList.contains("motion-ok") || root.classList.contains("motion-paused"); };
  const pick = function (a) { return a[Math.floor(Math.random() * a.length)]; };
  const wait = function () { return 1.1 + Math.random() * 2.1; };
  function flash(cls, ms) {
    box.classList.remove(cls); void box.offsetWidth; box.classList.add(cls);
    setTimeout(function () { box.classList.remove(cls); }, ms);
  }
  function clock() {
    const s = Math.max(0, Math.ceil(left));
    const text = "0:" + (s < 10 ? "0" : "") + s;
    if ($.time.textContent !== text) $.time.textContent = text;
    box.style.setProperty("--left", Math.max(0, Math.min(100, left / LENGTH * 100)).toFixed(1));
    box.classList.toggle("is-last", !sold && left <= LATE);
  }
  function button() {
    const off = sold && !still();
    $.button.textContent = sold ? (still() ? "Next mix" : "Next mix coming up") : leader === "You" ? "You’re winning" : "Bid $" + (price + 1);
    $.button.setAttribute("aria-disabled", String(off || (!sold && leader === "You")));
  }
  function open() {
    lot = (lot + 1) % LOTS.length;
    price = 4 + Math.floor(Math.random() * 3); leader = ""; left = LENGTH; sold = false; extensions = 0; nextBid = 0.9;
    box.classList.remove("is-sold");
    box.style.setProperty("--bag", LOTS[lot][1]);
    $.lot.textContent = LOTS[lot][0]; label.textContent = LOTS[lot][2]; label.style.fontSize = LOTS[lot][2].length > 4 ? "17px" : LOTS[lot][2] === "CHOC" ? "20px" : "";
    $.price.textContent = "$" + price; $.who.textContent = "Starting bid"; $.chat.textContent = "";
    clock(); button();
  }
  function bid(name, amount) {
    price = amount; leader = name;
    $.price.textContent = "$" + price;
    $.price.classList.remove("is-up"); void $.price.offsetWidth; $.price.classList.add("is-up");
    $.who.textContent = name === "You" ? "You’re winning" : name + " is winning";
    const line = document.createElement("span");
    line.textContent = name + " bid $" + price;
    if (name === "You") line.className = "me";
    $.chat.appendChild(line);
    while ($.chat.children.length > 3) $.chat.removeChild($.chat.firstChild);
    if (left < LATE && extensions < 3 && !still()) { left = LATE; extensions++; flash("is-extended", 1300); }
    button();
  }
  function close() {
    sold = true; rest = REST; left = still() ? left : 0;
    const you = leader === "You";
    $.soldword.textContent = you ? "You won!" : "Sold!";
    $.soldto.textContent = you ? "for $" + price + ". Shame it’s only pretend." : "to " + leader + " for $" + price;
    box.classList.add("is-sold");
    if (you) $.status.textContent = "You won the " + LOTS[lot][0].toLowerCase() + " for $" + price + ". It’s only pretend.";
    clock(); button();
  }
  $.button.addEventListener("click", function () {
    if ($.button.getAttribute("aria-disabled") === "true") return;
    if (sold) { open(); return; }
    bid("You", price + 1);
    nextBid = wait() + 0.6;
    if (still()) { close(); return; }
    $.status.textContent = "You bid $" + price + ".";
  });
  function tick(now) {
    const dt = Math.min(0.5, (now - before) / 1000);
    before = now;
    if (!seen || document.hidden || still()) return;
    if (sold) { rest -= dt; if (rest <= 0) open(); return; }
    left -= dt; nextBid -= dt;
    if (left <= 0 && leader) { close(); return; }
    if (nextBid <= 0 || left <= 0) {
      nextBid = wait();
      // Rivals tire as the price climbs, so a visitor can win.
      if (!leader || Math.random() < (price > 13 ? 0.25 : 0.8)) {
        const was = leader;
        bid(pick(FANS.filter(function (f) { return f !== leader; })), price + (Math.random() < 0.3 ? 2 : 1));
        if (was === "You") $.status.textContent = leader + " outbid you at $" + price + ".";
      }
    }
    clock();
  }
  new MutationObserver(function () { if (price) button(); }).observe(root, { attributes: true, attributeFilter: ["class"] });
  if ("IntersectionObserver" in window) new IntersectionObserver(function (e) { seen = e[e.length - 1].isIntersecting; }, { threshold: 0.25 }).observe(box);
  open();
  if (still()) { bid("sourfan", 9); bid("candydad", 11); left = 9; clock(); }
  before = performance.now();
  setInterval(function () { tick(performance.now()); }, 100);
})();
