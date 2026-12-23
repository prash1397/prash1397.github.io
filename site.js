{
  // Estimates from the 2020 master's project. SHARE[i][j] is the percentage of
  // company i's volatility forecast error that comes from company j.
  // The first 11 companies are technology, the other 10 clean energy.
  const NAMES = ["Oracle", "Microsoft", "Intel", "Cisco", "Adobe", "Qualcomm", "Microchip", "Synopsys", "Ansys", "Western Digital", "Juniper", "Veeco", "First Solar", "Universal Display", "Woodward", "MYR Group", "Quanta Services", "ESCO Tech", "SunPower", "Ormat", "Canadian Solar"];
  const SHARE = [
    [25.7, 5.4, 7.4, 11.4, 5.9, 1.3, 5.8, 3.9, 3.4, 3.3, 3.4, 0.6, 0.8, 1.4, 4.7, 0.4, 6.5, 2.8, 0.6, 2.9, 2.5],
    [7.5, 29.6, 8.1, 11.2, 6.3, 2.4, 6.4, 6.3, 2.5, 3.4, 1.8, 0.5, 0.9, 0.8, 3.0, 0.2, 3.3, 1.7, 1.0, 1.3, 1.8],
    [8.4, 7.4, 28.4, 13.4, 4.7, 2.2, 8.1, 3.9, 2.3, 3.3, 2.1, 0.4, 0.8, 0.6, 3.2, 0.1, 4.5, 1.7, 1.1, 1.2, 2.4],
    [10.0, 7.7, 10.5, 23.0, 5.6, 1.7, 7.4, 5.0, 2.5, 3.1, 3.3, 0.6, 0.9, 0.9, 3.7, 0.2, 5.4, 2.2, 1.5, 1.5, 3.3],
    [8.0, 7.7, 6.7, 9.5, 35.6, 1.3, 5.8, 4.1, 2.7, 3.2, 2.0, 0.4, 0.6, 0.8, 2.4, 0.3, 4.2, 1.7, 0.6, 1.0, 1.5],
    [3.2, 4.5, 4.7, 5.0, 2.2, 57.8, 4.3, 2.8, 3.0, 2.0, 0.8, 0.4, 0.5, 0.6, 1.6, 1.1, 2.4, 0.8, 0.8, 1.0, 0.8],
    [7.3, 5.8, 8.9, 10.5, 4.7, 2.4, 31.3, 3.9, 2.5, 4.2, 2.0, 0.9, 0.6, 0.7, 3.1, 0.3, 4.7, 1.7, 1.1, 1.5, 2.0],
    [6.5, 8.5, 5.8, 9.2, 4.7, 2.0, 5.6, 38.6, 2.8, 2.8, 1.4, 0.4, 0.4, 0.7, 2.2, 0.2, 3.4, 1.4, 1.1, 1.1, 1.3],
    [6.0, 3.3, 3.9, 5.5, 3.6, 1.1, 3.6, 3.1, 43.2, 2.0, 2.7, 0.7, 0.8, 1.4, 2.9, 0.7, 6.8, 1.9, 0.8, 4.9, 0.9],
    [6.2, 4.3, 5.5, 6.7, 3.9, 1.5, 6.1, 2.8, 1.7, 44.9, 2.8, 0.7, 0.5, 0.5, 2.5, 0.3, 4.3, 1.3, 0.9, 0.8, 1.6],
    [6.5, 2.4, 3.6, 7.3, 2.8, 0.6, 3.1, 1.5, 1.7, 2.9, 48.3, 0.6, 1.4, 1.0, 5.1, 0.2, 4.1, 1.6, 0.5, 2.4, 2.4],
    [2.4, 1.6, 1.7, 2.8, 1.3, 0.6, 2.6, 1.0, 1.0, 1.9, 1.0, 73.7, 0.2, 0.8, 2.0, 0.6, 2.4, 0.8, 0.5, 0.7, 0.5],
    [2.5, 2.0, 2.0, 3.2, 1.2, 0.5, 1.5, 0.7, 1.3, 0.9, 2.7, 0.2, 62.9, 0.4, 1.1, 0.1, 1.9, 0.3, 6.9, 2.1, 5.9],
    [3.9, 1.9, 1.9, 3.7, 2.0, 1.2, 1.9, 1.8, 3.2, 1.1, 1.7, 0.7, 0.5, 59.3, 3.1, 1.2, 2.8, 1.6, 0.7, 4.4, 1.2],
    [7.6, 3.3, 4.7, 7.2, 2.9, 1.3, 4.2, 2.2, 2.8, 2.4, 3.9, 0.6, 0.6, 1.9, 40.4, 0.7, 4.3, 2.9, 0.6, 3.2, 2.2],
    [2.0, 0.9, 1.0, 1.6, 1.3, 1.6, 1.4, 0.8, 2.0, 1.0, 0.8, 0.6, 0.4, 2.3, 2.2, 70.3, 5.4, 1.3, 0.3, 2.4, 0.6],
    [7.8, 2.8, 4.8, 7.5, 3.9, 1.1, 4.8, 3.0, 4.5, 2.9, 2.6, 1.1, 0.9, 1.5, 3.4, 2.1, 36.8, 2.3, 1.0, 2.3, 2.8],
    [5.5, 2.3, 3.1, 4.9, 2.6, 0.8, 2.9, 1.8, 2.2, 1.7, 1.8, 0.6, 0.3, 1.4, 3.4, 0.5, 3.8, 55.1, 0.4, 3.7, 1.1],
    [1.4, 2.3, 2.5, 4.4, 1.2, 0.8, 2.3, 1.7, 1.2, 1.4, 0.7, 0.3, 7.1, 0.6, 1.0, 0.1, 1.9, 0.3, 62.2, 0.6, 6.2],
    [5.1, 1.8, 2.4, 3.8, 1.7, 0.8, 2.0, 1.4, 6.0, 1.2, 3.2, 0.9, 1.1, 0.9, 2.9, 0.2, 3.7, 2.1, 1.1, 55.5, 2.3],
    [4.6, 2.5, 4.1, 7.4, 2.0, 0.7, 3.2, 1.6, 1.0, 1.7, 2.3, 0.2, 4.7, 1.2, 2.6, 0.2, 4.1, 1.2, 5.3, 2.4, 47.1]
  ];
  const SENT = [112.3, 78.2, 93.4, 136.1, 64.6, 25.6, 82.9, 53.4, 50.2, 46.3, 42.9, 11.4, 24.3, 20.2, 56.1, 9.7, 79.7, 31.4, 26.7, 41.3, 43.3];      // total sent to others
  const RECEIVED = [74.3, 70.4, 71.6, 77.0, 64.4, 42.2, 68.7, 61.4, 56.8, 55.1, 51.7, 26.3, 37.1, 40.7, 59.6, 29.7, 63.2, 44.9, 37.8, 44.5, 52.9];  // total received from others
  const TECH = 11, N = NAMES.length;
  const $ = id => document.getElementById(id);

  const order = [...NAMES.keys()].sort((a, b) => (a >= TECH) - (b >= TECH) || SENT[b] - SENT[a]);

  // Motion and colour controls
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = calm.matches;
  const moving = () => !paused;
  const repaint = [], onScroll = [], loops = [];
  const motion = $('motion'), flip = $('flip'), root = document.documentElement;
  const say = () => { motion.textContent = paused ? 'Play' : 'Pause'; motion.setAttribute('aria-label', paused ? 'Play motion' : 'Pause motion'); flip.setAttribute('aria-pressed', 'flip' in root.dataset); };
  motion.removeAttribute('aria-pressed');
  motion.addEventListener('click', () => { paused = !paused; say(); wake(); onScroll.forEach(f => f()); });
  flip.addEventListener('click', () => {
    if ('flip' in root.dataset) delete root.dataset.flip; else root.dataset.flip = '';
    try { localStorage.flip = 'flip' in root.dataset ? '1' : '0'; } catch (e) {}
    say(); repaint.forEach(f => f());
  });
  say();
  // One shared clock drives every canvas that is on screen; it stops when paused.
  let ticking = 0, clock = 0, last = 0;
  const tick = now => {
    ticking = 0;
    clock += Math.min(50, now - last) / 1000; last = now;
    let any = false;
    for (const l of loops) if (l.seen) { l.draw(clock); any = true; }
    if (any && moving() && !document.hidden) ticking = requestAnimationFrame(tick);
  };
  const wake = () => { if (!ticking) { last = performance.now(); ticking = requestAnimationFrame(tick); } };
  document.addEventListener('visibilitychange', () => document.hidden || wake());
  const animate = (el, draw) => {
    const l = { draw, seen: false }; loops.push(l);
    const seen = new IntersectionObserver(([e]) => { l.seen = e.isIntersecting; if (l.seen) wake(); }); seen.observe(el);
    repaint.push(() => draw(clock));
  };
  const canvas = (el, sized) => {
    const g = el.getContext('2d'), v = { g, w: 0, h: 0 };
    const size = new ResizeObserver(() => {
      const d = Math.min(2, devicePixelRatio || 1); v.w = el.clientWidth; v.h = el.clientHeight;
      el.width = v.w * d; el.height = v.h * d; g.setTransform(d, 0, 0, d, 0, 0); sized(v);
    }); size.observe(el);
    return v;
  };
  let scrolled = 0;
  addEventListener('scroll', () => { scrolled ||= requestAnimationFrame(() => { scrolled = 0; onScroll.forEach(f => f()); }); }, { passive: true });

  // The name fills the width of the screen
  const h1 = document.querySelector('h1'), fits = [...h1.querySelectorAll('.fit')];
  const fitName = () => {
    const s = getComputedStyle(h1), room = h1.clientWidth - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight), narrow = innerWidth <= 640;
    fits.forEach(f => f.style.fontSize = '100px');
    const w = fits.map(f => f.getBoundingClientRect().width);
    if (narrow) fits.forEach((f, i) => f.style.fontSize = Math.min(100 * room / w[0], 100 * room / w[i]) * .995 + 'px');
    else { const px = Math.min(100 * room * .93 / (w[0] + w[1]), innerHeight * .42); h1.style.fontSize = px + 'px'; fits.forEach(f => f.style.fontSize = ''); }
  };
  fitName(); addEventListener('resize', fitName); document.fonts?.ready.then(fitName);

  // The line field: four bands of lines over five years after a rate change.
  // Direction and timing follow published research (linked in the intro);
  // the heights are drawn for clarity and are not to a common scale.
  {
    const el = $('lines'), head = $('ticker').firstElementChild, up = $('raise'), down = $('cut');
    const PER = 21, YEARS = 5, LEAD = .35, RUN = 6.5, HOLD = 5;
    const BANDS = [
      { name: 'Interest rates', at: .12, shape: t => .5 ** (t / 1.4), sign: 1, up: '+1 point', down: '\u22121 point' },
      { name: 'Equity markets', at: .2, shape: t => .35 + .65 * Math.exp(-t / 1.6), sign: -1, rough: 1, up: 'about \u22124% if a surprise', down: 'about +4% if a surprise' },
      { name: 'GDP growth', at: 1.5, shape: t => (t / 1.5 * Math.exp(1 - t / 1.5)) ** 1.6, sign: -1, up: 'GDP 0.4% lower at 18 months', down: 'GDP higher at 18 months' },
      { name: 'Credit risk', at: 4, shape: t => (t / 4 * Math.exp(1 - t / 4)) ** 2.4, sign: 1, up: 'Loan losses +0.1 point in 3 to 5 years', down: 'Loan losses ease in 3 to 5 years' },
    ];
    let dir = 1, start = 0, px = -999, py = -999;
    const smooth = p => { p = Math.max(0, Math.min(1, p)); return p * p * (3 - 2 * p); };
    const chip = (g, text, x, y, ink, bg, w) => {
      const tw = g.measureText(text).width + 16; x = Math.max(4, Math.min(w - tw - 6, x));
      g.fillStyle = ink; g.fillRect(x, y - 12, tw, 24); g.fillStyle = bg; g.fillText(text, x + 8, y + 1);
    };
    const draw = t => {
      const { g, w, h } = v; if (!w) return;
      const s = getComputedStyle(el.parentElement), ink = s.color, bg = s.backgroundColor;
      const wide = w > 700, gut = wide ? 190 : 0, span = w - gut, foot = 30, top = h * .035, bh = (h - foot - top) / 4, gap = bh / PER;
      const xOf = y => gut + (y + LEAD) / (YEARS + LEAD) * span;
      if (moving() && t - start > RUN + HOLD + 1) start = t;
      const age = t - start, play = moving() ? xOf(-LEAD) + age / RUN * (span + 160) : w * 2, fade = moving() ? 1 - smooth((age - RUN - HOLD) / 1) : 1;
      g.clearRect(0, 0, w, h); g.strokeStyle = ink; g.lineJoin = 'round';
      const step = Math.max(3, span / 320);
      BANDS.forEach((b, k) => {
        for (let j = 0; j < PER; j++) {
          const y0 = top + k * bh + (j + .5) * gap, r = k * PER + j, near = Math.exp(-(((j - 10) / 6.5) ** 2)), main = j === 10;
          g.beginPath(); g.lineWidth = main ? 2.2 : .9;
          for (let x = gut; x <= w + step; x += step) {
            const yr = (x - gut) / span * (YEARS + LEAD) - LEAD, u = x / w * 6.283, q = r * .06;
            let y = y0 + gap * (1.5 * Math.sin(u * 1.1 + q * 2 + t * .25) + 1.1 * Math.sin(u * 2.3 - q * 3 - t * .19)) * (gut ? 1 - Math.exp(-(((x - gut) / 170) ** 2)) : 1);
            if (yr > 0) {
              const shown = smooth((play - x) / 110) * fade, rise = smooth(yr / .1), m = b.shape(yr) * rise;
              y -= dir * b.sign * m * shown * near * bh * .4;
              if (b.rough) y += m * shown * near * gap * 1.5 * (Math.sin(x * .11 + r * .3) + Math.sin(x * .053 - r * .2) + .7 * Math.sin(x * .23 + r));
            }
            const lead = x - play; // the front of the wave shivers as it passes
            if (lead > -130 && lead < 30) y += Math.exp(-((lead + 40) ** 2) / 1500) * near * gap * 3.2 * Math.sin(lead * .16 + j * .4);
            const dx = x - px, dy = y0 - py, d = dx * dx + dy * dy;
            if (d < 40000) y += dy / (Math.sqrt(d) + 12) * 30 * Math.exp(-d / 7000);
            x === gut ? g.moveTo(x, y) : g.lineTo(x, y);
          }
          g.stroke();
        }
      });
      g.textBaseline = 'middle'; g.font = `500 ${wide ? 14 : 12}px "Geist Mono",monospace`;
      BANDS.forEach((b, k) => {
        const mid = top + (k + .5) * bh, x = xOf(b.at), on = play > x + 40 && fade > .5;
        if (wide) {
          if (on) { g.fillStyle = ink; g.fillRect(0, mid - 15, gut - 14, 30); }
          g.fillStyle = on ? bg : ink; g.fillText(b.name, 24, mid + 1);
        } else chip(g, b.name, 10, top + k * bh + 14, ink, bg, w);
        if (on) {
          const text = dir > 0 ? b.up : b.down, to = dir * b.sign;
          if (!wide) chip(g, text, 10, top + k * bh + 39, ink, bg, w); // phones: under the band's name
          else {
            // after a cut, rates and equities move towards each other, so the rate label stays on the band's centre
            const y = k === 0 && dir < 0 ? mid : mid - to * bh * .4 * b.shape(b.at) - to * 20;
            chip(g, text, x + 16, Math.max(16, Math.min(h - foot - 14, y)), ink, bg, w);
          }
        }
      });
      g.fillStyle = ink; g.fillRect(gut, h - foot, span, 1.5);
      for (let y = 0; y <= YEARS; y++) {
        const x = xOf(y); g.fillRect(x, h - foot, 1.5, 7);
        const text = y === 0 ? 'Today' : wide ? `${y} year${y > 1 ? 's' : ''}` : `${y}y`, tw = g.measureText(text).width;
        g.fillText(text, Math.min(w - tw - 8, x + 7), h - foot / 2 + 2);
      }
    };
    const set = d => {
      dir = d; start = clock;
      up.setAttribute('aria-pressed', d > 0); down.setAttribute('aria-pressed', d < 0);
      head.textContent = d > 0 ? 'What tends to follow a rate rise' : 'What tends to follow a rate cut';
      el.setAttribute('aria-label', `Moving lines over five years after a one point rate ${d > 0 ? 'rise' : 'cut'}. ` + BANDS.map(b => `${b.name}: ${d > 0 ? b.up : b.down}`).join('. ') + '.');
      draw(clock);
    };
    const v = canvas(el, () => draw(clock));
    const move = e => { const b = el.getBoundingClientRect(); px = e.clientX - b.left; py = e.clientY - b.top; if (!moving()) draw(clock); };
    el.addEventListener('pointermove', move); el.addEventListener('pointerdown', move);
    for (const e of ['pointerleave', 'pointerup', 'pointercancel']) el.addEventListener(e, ev => { if (e === 'pointerleave' || ev.pointerType !== 'mouse') { px = py = -999; if (!moving()) draw(clock); } });
    up.addEventListener('click', () => set(1)); down.addEventListener('click', () => set(-1));
    set(1); animate(el, draw); motion.addEventListener('click', () => { start = clock; draw(clock); });
    document.fonts?.ready.then(() => draw(clock));
  }

  {
  // The city: senders run along one street, receivers along the other,
  // sorted so that the biggest senders stand together. Drag to turn it.
  const cv = $('city'), g = cv.getContext('2d'), tip = $('tip'), pick = $('from'), read = $('read');
  const HOME = Math.PI / 4, TILT = .5, UP = .72, IN = .12;
  const cells = [];
  order.forEach((from, x) => order.forEach((to, y) => from !== to && cells.push({ from, to, x, y, v: SHARE[to][from] })));
  let yaw = HOME, grow = 1, lit, W = 0, H = 0, S = 1, paint = {};

  const colours = () => { const s = getComputedStyle($('research')); paint = { ink: s.color, bg: s.backgroundColor, tone: s.color.match(/\d+/g).map(Number), base: s.backgroundColor.match(/\d+/g).map(Number) }; };
  const project = (x, y, h) => {
    const a = x - N / 2, b = y - N / 2, c = Math.cos(yaw), s = Math.sin(yaw);
    return [W / 2 + (a * c - b * s) * S, H / 2 + S * 5.3 + (a * s + b * c) * S * TILT - h * S];
  };
  const trace = p => { g.beginPath(); p.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); };
  // technology towers are solid, clean energy towers are drawn in outline
  const fill = (p, solid, l, on) => {
    trace(p);
    g.globalAlpha = 1;
    g.fillStyle = solid && on ? `rgb(${paint.tone.map((v, i) => v * l + paint.base[i] * (1 - l) | 0)})` : paint.bg; g.fill();
    g.globalAlpha = on ? 1 : .22;
    g.strokeStyle = solid && on ? paint.bg : paint.ink; g.lineWidth = solid && on ? .6 : .9; g.stroke();
    g.globalAlpha = 1;
  };
  const faces = t => {
    const a = t.x + IN, b = t.x + 1 - IN, c = t.y + IN, d = t.y + 1 - IN, h = t.v * UP * grow;
    const f = [], s = Math.sin(yaw), k = Math.cos(yaw);
    const side = (x1, y1, x2, y2, nx) => f.push({ p: [project(x1, y1, 0), project(x2, y2, 0), project(x2, y2, h), project(x1, y1, h)], l: .6 - .28 * nx });
    s > 0 ? side(b, c, b, d, k) : side(a, c, a, d, -k);
    k > 0 ? side(a, d, b, d, -s) : side(a, c, b, c, s);
    f.push({ p: [project(a, c, h), project(b, c, h), project(b, d, h), project(a, d, h)], l: 1 });
    return f;
  };
  const draw = () => {
    if (!W) return;
    g.clearRect(0, 0, W, H);
    const s = Math.sin(yaw), k = Math.cos(yaw);
    cells.sort((p, q) => (p.x * s + p.y * k) - (q.x * s + q.y * k));
    for (const t of cells) {
      const on = pick.value === '' || +pick.value === t.from, solid = t.from < TECH;
      t.f = faces(t);
      for (const { p, l } of t.f) fill(p, solid, l, on);
    }
    if (lit) {
      g.strokeStyle = paint.ink; g.lineWidth = 2; g.lineJoin = 'round';
      for (const { p } of lit.f) { trace(p); g.stroke(); }
      const top = lit.f[2].p, x = (top[0][0] + top[2][0]) / 2, y = Math.min(...top.map(q => q[1]));
      const half = tip.offsetWidth / 2 + 4;
      tip.style.transform = `translate(${Math.max(half, Math.min(W - half, x))}px,${y - 10}px) translate(-50%,-100%)`;
    }
  };
  let queued = 0;
  const redraw = () => { queued ||= requestAnimationFrame(() => { queued = 0; draw(); }); };
  const light = t => {
    if (lit === t) return;
    lit = t;
    tip.textContent = `${NAMES[t.from]} to ${NAMES[t.to]}, ${t.v.toFixed(1)}%`;
    read.textContent = `${NAMES[t.from]} accounts for ${t.v.toFixed(1)}% of the uncertainty in ${NAMES[t.to]}'s volatility.`;
    redraw();
  };
  const shown = () => cells.filter(t => pick.value === '' || t.from === +pick.value);
  const follow = () => { light(shown().reduce((p, t) => t.v > p.v ? t : p)); redraw(); };
  const find = ev => {
    const r = cv.getBoundingClientRect(), x = ev.clientX - r.left, y = ev.clientY - r.top;
    const inside = p => p.reduce((o, [x1, y1], i) => { const [x2, y2] = p[(i + 1) % p.length]; return (y1 > y) !== (y2 > y) && x < (x2 - x1) * (y - y1) / (y2 - y1) + x1 ? !o : o; }, false);
    return shown().reverse().find(t => t.f?.some(f => inside(f.p)));
  };
  let grab = null, turned = 0;
  cv.addEventListener('pointerdown', e => { grab = { x: e.clientX, turned }; cv.setPointerCapture(e.pointerId); const t = find(e); if (t) light(t); redraw(); });
  cv.addEventListener('pointermove', e => {
    if (grab) { turned = grab.turned - (e.clientX - grab.x) / W * 3; turn(); }
    else { const t = find(e); if (t) light(t); }
  });
  for (const e of ['pointerup', 'pointercancel']) cv.addEventListener(e, () => grab = null);
  pick.insertAdjacentHTML('beforeend', order.map(i => `<option value="${i}">${NAMES[i]}</option>`).join(''));
  pick.addEventListener('change', follow);

  const fit = () => {
    const d = Math.min(2, devicePixelRatio || 1);
    W = cv.clientWidth; H = cv.clientHeight; S = Math.min(W / 30.6, H / 28.5);
    cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); draw();
  };
  colours(); follow();
  const sized = new ResizeObserver(fit); sized.observe(cv);
  // scrolling through the section turns the city; dragging adds to it
  const turn = () => {
    const b = $('research').getBoundingClientRect(), p = Math.max(0, Math.min(1, (innerHeight - b.top) / (b.height + innerHeight)));
    yaw = HOME + turned + (moving() ? (p - .3) * 2.4 : 0); redraw();
  };
  repaint.push(() => { colours(); redraw(); });
  onScroll.push(turn); turn();

  }

  // Net senders and receivers
  const net = NAMES.map((n, i) => ({ n, i, v: +(SENT[i] - RECEIVED[i]).toFixed(1) })).sort((a, b) => b.v - a.v);
  const zero = 38, unit = .8;
  $('net').innerHTML = net.map(({ n, i, v }) => {
    const w = Math.abs(v) * unit, up = v >= 0;
    return `<div class="r" title="${n} sends ${SENT[i]} and receives ${RECEIVED[i]}"><span>${n}</span><i style="--z:${zero}%">` +
      `<b class="${i < TECH ? '' : 'cl'}" style="width:${w}%;${up ? 'left' : 'right'}:${up ? zero : 100 - zero}%"></b>` +
      `<em style="${up ? 'left' : 'right'}:calc(${(up ? zero : 100 - zero) + w}% + 6px)">${up ? '+' : '\u2212'}${Math.abs(v).toFixed(1)}</em></i></div>`;
  }).join('');

  $('tab').innerHTML = '<table><thead><tr><th scope="col">Company</th>' + NAMES.map(n => `<th scope="col">${n}</th>`).join('') + '</tr></thead><tbody>' +
    SHARE.map((r, i) => `<tr><th scope="row">${NAMES[i]}</th>` + r.map((v, j) => `<td${i === j ? ' class="s"' : ''}>${v.toFixed(1)}</td>`).join('') + '</tr>').join('') + '</tbody></table>';

  // Interests: rows of words slide against each other as the page scrolls
  const rowsEl = document.querySelector('.rows'), kin = document.querySelector('.kin');
  rowsEl.querySelectorAll('p').forEach(p => { const w = p.textContent; p.innerHTML = `<span>${w}</span>`.repeat(w.length > 5 ? 6 : 9); });
  const slide = () => {
    const b = kin.getBoundingClientRect(); if (b.top > innerHeight || b.bottom < 0) return;
    [...rowsEl.children].forEach((p, i) => { const run = (moving() ? innerHeight - b.top : 900) * [.42, .3, .5, .36][i]; p.style.transform = `translateX(${i % 2 ? -run : run - innerWidth * 1.15}px)`; });
  };
  onScroll.push(slide); addEventListener('resize', slide); slide();

  // Contact: rings spread from the button and bend away from the pointer
  {
    const el = $('rings'), box = el.parentElement; let mx = -999, my = -999;
    const draw = t => {
      const { g, w, h } = v; if (!w) return;
      g.clearRect(0, 0, w, h); g.strokeStyle = getComputedStyle(box).color; g.lineWidth = 1.5;
      const far = Math.hypot(w, h) / 2, gap = Math.max(20, w / 52), base = t * 16 % gap;
      for (let r = 60 + base; r < far; r += gap) {
        g.beginPath(); const n = Math.max(48, r / 4 | 0);
        for (let i = 0; i <= n; i++) {
          const a = i / n * 6.2832, k = r + Math.sin(a * 5 + t * .7 + r * .012) * r * .022 + Math.sin(a * 3 - t * .5) * r * .02;
          let x = w / 2 + Math.cos(a) * k, y = h / 2 + Math.sin(a) * k; const dx = x - mx, dy = y - my, d = Math.hypot(dx, dy) || 1, f = 70 * Math.exp(-d * d / 16000);
          x += dx / d * f; y += dy / d * f; i ? g.lineTo(x, y) : g.moveTo(x, y);
        }
        g.stroke();
      }
    };
    const v = canvas(el, () => draw(clock));
    box.addEventListener('pointermove', e => { const b = el.getBoundingClientRect(); mx = e.clientX - b.left; my = e.clientY - b.top; if (!moving()) draw(clock); });
    box.addEventListener('pointerleave', () => { mx = my = -999; if (!moving()) draw(clock); });
    animate(el, draw);
  }
}
