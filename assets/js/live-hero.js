// =============================================================
//  Visyn Studio: the live hero on the Boxed Joy Co. case study.
//  Draws the shop and the candy, and lets visitors throw more.
//  Pauses with #motion-toggle, off screen and when it settles;
//  under prefers-reduced-motion it draws one still picture.
// =============================================================
// Round candies that fall, bump and settle. No dependencies.
function stepCandy(list, W, H, dt) {
  const n = 4, h = dt / n;
  for (let s = 0; s < n; s++) {
    for (const b of list) {
      const vx = (b.x - b.px) * .999, vy = (b.y - b.py) * .999;
      b.px = b.x; b.py = b.y;
      b.x += vx; b.y += vy + 1500 * h * h;
    }
    for (let i = 0; i < list.length; i++) {
      const a = list[i];
      for (let j = i + 1; j < list.length; j++) {
        const b = list[j], dx = b.x - a.x, dy = b.y - a.y, r = a.r + b.r, d2 = dx * dx + dy * dy;
        if (d2 >= r * r || (a.free > 0) || (b.free > 0)) continue;
        const d = Math.sqrt(d2) || .01, m = (r - d) / d * .5 * .8;
        a.x -= dx * m; a.y -= dy * m; b.x += dx * m; b.y += dy * m;
        // most of the push moves the past too, so candies don't fling apart
        a.px -= dx * m * .75; a.py -= dy * m * .75; b.px += dx * m * .75; b.py += dy * m * .75;
        // rub off speed where they touch
        a.px += (a.x - a.px) * .012; a.py += (a.y - a.py) * .012;
        b.px += (b.x - b.px) * .012; b.py += (b.y - b.py) * .012;
      }
    }
    for (const b of list) {
      if (b.x < b.r) { b.x = b.r; b.px = b.x; }
      if (b.x > W - b.r) { b.x = W - b.r; b.px = b.x; }
      if (b.y > H - b.r) {
        const vx = b.x - b.px, vy = b.y - b.py;
        b.y = H - b.r; b.py = b.y + (vy * n / dt > 160 ? vy * .28 : 0); b.px = b.x - vx * .97;
        b.a += vx / b.r;
      } else b.a += (b.x - b.px) / b.r * .6;
    }
  }
  let top = 0;
  for (const b of list) { if (b.free > 0) b.free -= dt; b.age += dt; top = Math.max(top, Math.hypot(b.x - b.px, b.y - b.py) / h); }
  return top;
}
{
  const PAL = [['#F0527F','#FF9DB8','#B92C58'],['#FF9A3D','#FFC588','#CF6A12'],['#7CB342','#B5DC82','#4D891F'],['#8A55A6','#C39BDA','#5B2F78'],['#2FA8A0','#8ADAD4','#187770'],['#FCFCFC','#FFFFFF','#D9CFE6']];
  const TAU = Math.PI * 2, hero = document.querySelector('.live-hero'), cv = document.getElementById('candy'), ctx = cv.getContext('2d'),
    phone = document.getElementById('live-phone'), chat = document.getElementById('live-chat'), root = document.documentElement,
    still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const pick = a => a[Math.floor(rnd() * a.length)];

  // --- the shop inside the phone ---
  const dots = (x, y, w, h, r) => { let s = ''; for (let yy = y + h - r; yy > y; yy -= r * 1.6) for (let xx = x + r; xx < x + w - r / 2; xx += r * 1.9) s += `<circle cx="${(xx + rnd() * 2).toFixed(1)}" cy="${(yy + rnd() * 2).toFixed(1)}" r="${r}" fill="${pick(PAL)[Math.floor(rnd() * 2)]}"/>`; return s; };
  document.getElementById('shelves').innerHTML = [84].map(y =>
    [18, 104, 190].map((x, i) => { const f = 34 + ((i * 17 + y) % 26); return `<rect x="${x}" y="${y}" width="72" height="82" rx="12" fill="#C39BDA" opacity=".45"/>${dots(x + 4, y + 80 - f, 64, f, 6.5)}<path d="M${x + 58} ${y + 6}v68" stroke="#271442" stroke-width="16" opacity=".14"/><path d="M${x + 10} ${y + 12}v54" stroke="#FCFCFC" stroke-width="5" stroke-linecap="round" opacity=".7"/><rect x="${x + 6}" y="${y - 12}" width="60" height="15" rx="5" fill="#FFFE9B"/>`; }).join('') +
    `<rect y="${y + 82}" width="280" height="10" fill="#FCFCFC"/><rect y="${y + 92}" width="280" height="7" fill="#271442" opacity=".3"/>`).join('');
  document.getElementById('bagcandy').innerHTML = [[96,322,13],[120,314,15],[146,308,16],[170,314,15],[190,323,12],[108,304,12],[133,294,13],[160,296,13]].map(([x, y, r], i) => { const p = PAL[i % 5]; return `<circle cx="${x}" cy="${y}" r="${r}" fill="${p[0]}"/><circle cx="${x - r * .3}" cy="${y - r * .35}" r="${r * .3}" fill="${p[1]}"/>`; }).join('');

  // --- five kinds of candy, drawn once each ---
  const R = 48, sprites = [];
  const heart = c => { c.beginPath(); c.moveTo(0, 38); c.bezierCurveTo(-26, 20, -44, 4, -40, -16); c.bezierCurveTo(-36, -40, -8, -40, 0, -18); c.bezierCurveTo(8, -40, 36, -40, 40, -16); c.bezierCurveTo(44, 4, 26, 20, 0, 38); c.closePath(); };
  const sugar = (c, col) => { c.fillStyle = col; for (let i = 0; i < 34; i++) { const a = rnd() * TAU, d = Math.sqrt(rnd()) * 42; c.fillRect(Math.cos(a) * d, Math.sin(a) * d, 3.4, 3.4); } };
  const shapes = [
    (c, p) => { c.beginPath(); c.arc(0, 0, 44, 0, TAU); c.fillStyle = '#FCFCFC'; c.fill(); c.save(); c.clip(); c.fillStyle = p[0]; for (let i = 0; i < 6; i++) { c.rotate(TAU / 6); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(26, -4, 46, 22); c.lineTo(28, 42); c.quadraticCurveTo(18, 14, 0, 0); c.fill(); } c.restore(); c.lineWidth = 5; c.strokeStyle = p[2]; c.beginPath(); c.arc(0, 0, 43, 0, TAU); c.stroke(); },
    (c, p) => { c.lineWidth = 27; c.strokeStyle = p[2]; c.beginPath(); c.arc(1, 2, 31, 0, TAU); c.stroke(); c.lineWidth = 23; c.strokeStyle = p[0]; c.beginPath(); c.arc(0, 0, 31, 0, TAU); c.stroke(); c.lineWidth = 7; c.lineCap = 'round'; c.strokeStyle = p[1]; c.beginPath(); c.arc(0, 0, 33, 3.3, 4.7); c.stroke(); },
    (c, p) => { heart(c); c.fillStyle = p[0]; c.fill(); c.save(); c.clip(); c.fillStyle = p[2]; c.globalAlpha = .45; c.beginPath(); c.arc(34, 34, 40, 0, TAU); c.fill(); c.globalAlpha = 1; sugar(c, p[1]); c.restore(); },
    (c, p) => { c.fillStyle = p[1]; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(s * 22, 0); c.lineTo(s * 48, -24); c.lineTo(s * 42, 0); c.lineTo(s * 48, 24); c.closePath(); c.fill(); } c.beginPath(); c.ellipse(0, 0, 32, 29, 0, 0, TAU); c.fillStyle = p[0]; c.fill(); c.save(); c.clip(); c.fillStyle = '#FCFCFC'; for (const x of [-20, 2, 24]) { c.save(); c.translate(x, 0); c.rotate(.35); c.fillRect(-5, -40, 9, 80); c.restore(); } c.restore(); c.lineWidth = 4; c.strokeStyle = p[2]; c.beginPath(); c.ellipse(0, 0, 32, 29, 0, 0, TAU); c.stroke(); },
    (c, p) => { c.beginPath(); c.moveTo(-40, 32); c.quadraticCurveTo(-42, -40, 0, -42); c.quadraticCurveTo(42, -40, 40, 32); c.quadraticCurveTo(0, 46, -40, 32); c.closePath(); c.fillStyle = p[0]; c.fill(); c.save(); c.clip(); c.fillStyle = p[2]; c.globalAlpha = .4; c.fillRect(16, -50, 40, 100); c.globalAlpha = 1; sugar(c, p[1]); c.restore(); }
  ];
  shapes.forEach((f, s) => PAL.slice(0, 5).forEach(p => { const k = document.createElement('canvas'); k.width = k.height = R * 2; const c = k.getContext('2d'); c.translate(R, R); f(c, p); sprites.push(k); }));

  // --- pouring, piling, drawing ---
  let W = 0, H = 0, cap = 0, list = [], raf = 0, last = 0, pour = 0, quiet = 0, seen = true;
  const paused = () => still || root.classList.contains('motion-paused');
  const make = (x, y, vx, vy, free) => ({ x, y, px: x - vx / 240, py: y - vy / 240, r: 15 + rnd() * 10, a: rnd() * TAU, s: Math.floor(rnd() * sprites.length), free, age: free ? 0 : 1 });
  function draw() {
    const d = Math.min(devicePixelRatio || 1, 2); ctx.setTransform(d, 0, 0, d, 0, 0); ctx.clearRect(0, 0, W, H);
    for (const b of list) { const z = b.r * 1.1 * Math.min(1, .25 + b.age * 3); ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.a); ctx.drawImage(sprites[b.s], -z, -z, z * 2, z * 2); ctx.restore(); }
  }
  function throwCandy(n) {
    const h = hero.getBoundingClientRect(), p = phone.getBoundingClientRect(), x = p.left - h.left + p.width / 2, y = p.top - h.top + p.height * .5;
    for (let i = 0; i < n; i++) list.push(make(x + (rnd() - .5) * 60, y, (rnd() - .62) * 900, -380 - rnd() * 420, .45));
    if (list.length > cap * 1.2) list.splice(0, list.length - Math.floor(cap * 1.2));
    quiet = 0; run();
  }
  function frame(t) {
    raf = 0; if (paused() || !seen) return;
    const dt = Math.min(.024, (t - last) / 1000 || .016); last = t;
    pour += dt; if (list.length < cap && pour > .42) { pour = 0; throwCandy(1); }
    quiet = stepCandy(list, W, H, 1 / 60) < 40 && list.length >= cap ? quiet + 1 : 0;
    draw(); if (quiet < 40) run();
  }
  const run = () => { if (!raf && !paused() && seen) raf = requestAnimationFrame(frame); };
  function size() {
    const w = hero.clientWidth, h = hero.clientHeight; if (w === W && h === H) return;
    const first = W !== w, d = Math.min(devicePixelRatio || 1, 2); W = w; H = h; cv.width = W * d; cv.height = H * d;
    cap = Math.round(W * .064);
    if (first) { seed = 7; list = []; const n = Math.round(cap * (still ? 1 : .72)); for (let i = 0; i < n; i++) list.push(make(26 + (i * 57.3) % (W - 52), H - 30 - Math.floor(i / Math.floor(W / 57.3)) * 56, 0, 0, 0)); for (let i = 0; i < 260; i++) stepCandy(list, W, H, 1 / 60); }
    quiet = 0; draw(); run();
  }
  const heroSize = new ResizeObserver(size); heroSize.observe(hero);
  const heroSeen = new IntersectionObserver(e => { seen = e[0].isIntersecting; last = performance.now(); run(); }); heroSeen.observe(hero);
  new MutationObserver(run).observe(root, { attributes: true, attributeFilter: ['class'] });

  // --- chat ---
  const LINES = ['how do I order?', 'sour mix please!', 'how do I order?', 'one of everything', 'what’s in the 2 lb mix?'];
  let li = 0; const say = (text, order) => { const s = document.createElement('span'); s.textContent = text; if (order) s.className = 'order'; chat.append(s); while (chat.children.length > 2) chat.firstChild.remove(); };
  say(LINES[0]); say('New order!', true); li = 1;
  setInterval(() => { if (!paused() && seen && !document.hidden) { li % 3 === 0 ? say('New order!', true) : say(LINES[li % LINES.length]); li++; } }, 2300);
  phone.addEventListener('click', () => { if (still) return; if (root.classList.contains('motion-paused')) document.getElementById('motion-toggle').click(); throwCandy(9); say('New order!', true); });
}

// ── Gap cards: play each scene once as it scrolls into view ──
(function () {
  const cards = document.querySelectorAll(".gap-card");
  if (!cards.length || !document.documentElement.classList.contains("motion-ok")) return;
  const io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-in");
      io.unobserve(entry.target);
    });
  }, { threshold: 0.45 });
  cards.forEach(function (card) { io.observe(card); });
})();
