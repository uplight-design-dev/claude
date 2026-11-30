/* Micro interactions, text and animation, and interface components. Every entry is the source shown on its docs page. */
(function () {
var LAT = [0, 1, 2, 3].map(function (r) {
  return [0, 1, 2, 3].map(function (c) { return '<i style="--r:' + r + ';--c:' + c + '"></i>'; }).join('');
}).join('');
var LOGOS = [
  ['Northwind', '<circle cx="11" cy="11" r="9" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="11" cy="11" r="3.4" fill="currentColor"/>'],
  ['Aurora', '<path d="M2 18 11 3l9 15z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>'],
  ['Meridian', '<rect x="2.5" y="2.5" width="17" height="17" rx="4" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M2.5 11h17" stroke="currentColor" stroke-width="2.4"/>'],
  ['Beacon', '<path d="M11 2v18M2 11h18" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>'],
  ['Cascade', '<path d="M3 5h10M3 11h16M3 17h7" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>'],
  ['Summit', '<path d="M2 18 8 8l4 6 3-4 5 8z" fill="currentColor"/>'],
  ['Helio', '<circle cx="11" cy="11" r="4.6" fill="currentColor"/><path d="M11 1.5v3M11 17.5v3M1.5 11h3M17.5 11h3" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>']
];
var LOOP = LOGOS.map(function (l) {
  return '<li><svg viewBox="0 0 22 22" width="22" height="22" aria-hidden="true">' + l[1] + '</svg><span>' + l[0] + '</span></li>';
}).join('');

Object.assign(window.ULComponents, {

'lattice-loader': {
  group: 'Micro Interactions', title: 'Lattice Loader',
  desc: 'A 4 by 4 lattice of squares that ripples diagonally while loading, then pops green when done.',
  usage: 'Pure CSS while it loads. Each square waits a delay based on its row and column, so the wave travels corner to corner. Toggle the <code>done</code> class when the work finishes to play the settle.',
  html: '<div class="ul-lat-wrap"><div class="ul-lat" role="status" aria-label="Loading">' + LAT + '</div>\n<button class="ctl sm ul-lat-btn" type="button">Finish</button></div>',
  css: `.ul-lat-wrap{display:flex;flex-direction:column;align-items:center;gap:28px}
.ul-lat{display:grid;grid-template-columns:repeat(4,14px);gap:6px}
.ul-lat i{width:14px;height:14px;border-radius:4px;background:#0047ff;
  animation:ul-lat 1.5s cubic-bezier(.45,0,.2,1) infinite;
  animation-delay:calc((var(--r) + var(--c)) * 95ms)}
@keyframes ul-lat{
  0%,65%,100%{transform:scale(.5);opacity:.35;background:#0047ff}
  30%{transform:scale(1);opacity:1;background:#00e297}}
.ul-lat.done i{animation:ul-lat-pop .55s cubic-bezier(.34,1.56,.64,1) both;
  animation-delay:calc((var(--r) + var(--c)) * 55ms)}
@keyframes ul-lat-pop{from{transform:scale(.4);opacity:.4;background:#0047ff}
  to{transform:scale(1);opacity:1;background:#00e297}}
@media (prefers-reduced-motion:reduce){.ul-lat i{animation-duration:3s}}`,
  init: function latticeLoader(root) {
    var lat = root.querySelector('.ul-lat'), btn = root.querySelector('.ul-lat-btn');
    btn.addEventListener('click', function () {
      var done = lat.classList.toggle('done');
      lat.setAttribute('aria-label', done ? 'Done' : 'Loading');
      btn.textContent = done ? 'Restart' : 'Finish';
    });
  },
  vars: [['animation-delay', 'Row plus column times 95ms sets the wave speed and direction.'], ['grid-template-columns', 'Change the count of columns and add matching squares to resize the lattice.'], ['background', 'Blue while idle, green at the crest of the wave.'], ['.done', 'Add this class to play the one-time settle.']]
},

'slide-commit': {
  group: 'Micro Interactions', title: 'Slide to Commit',
  desc: 'A slide-to-confirm control that guards a consequential action behind a deliberate drag.',
  usage: 'Drag the handle to the end to commit. Let go early and it springs back. Keyboard users press <code>Enter</code> or the right arrow key. After a commit it resets by itself so you can try again.',
  html: `<div class="ul-slide" data-state="idle">
  <span class="ul-slide-fill"></span>
  <span class="ul-slide-label">Slide to publish</span>
  <button class="ul-slide-thumb" type="button" aria-label="Slide to publish">
    <svg class="arr" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
    <svg class="chk" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>
  </button>
</div>`,
  css: `.ul-slide{position:relative;width:100%;max-width:320px;height:52px;margin:0 auto;border-radius:26px;
  background:#0d1233;overflow:hidden;touch-action:none;user-select:none;--x:0px}
.ul-slide-fill{position:absolute;left:0;top:0;bottom:0;width:calc(var(--x) + 48px);
  background:linear-gradient(90deg,#0047ff,#00e297);border-radius:26px}
.ul-slide-label{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;
  padding-left:36px;font-size:14px;font-weight:600;letter-spacing:.01em;color:transparent;
  background:linear-gradient(100deg,rgba(255,255,255,.4) 35%,#fff 50%,rgba(255,255,255,.4) 65%) 0 0/250% 100%;
  -webkit-background-clip:text;background-clip:text;animation:ul-slide-shine 2.6s linear infinite}
@keyframes ul-slide-shine{from{background-position:120% 0}to{background-position:-120% 0}}
.ul-slide-thumb{position:absolute;left:4px;top:4px;width:44px;height:44px;border:0;border-radius:50%;
  background:#fff;color:#0047ff;display:grid;place-items:center;cursor:grab;
  transform:translateX(var(--x));transition:transform .4s cubic-bezier(.34,1.4,.64,1);outline-offset:3px}
.ul-slide-fill{transition:width .4s cubic-bezier(.34,1.4,.64,1)}
.ul-slide.drag .ul-slide-thumb,.ul-slide.drag .ul-slide-fill{transition:none;cursor:grabbing}
.ul-slide-thumb svg{grid-area:1/1;transition:opacity .2s,transform .3s}
.ul-slide-thumb .chk{opacity:0;transform:scale(.5)}
.ul-slide[data-state=done] .arr{opacity:0;transform:scale(.5)}
.ul-slide[data-state=done] .chk{opacity:1;transform:none;color:#00a86f}
.ul-slide[data-state=done] .ul-slide-label{animation:none;background:none;color:#fff;
  -webkit-text-fill-color:#fff;padding-left:0;padding-right:36px}`,
  init: function slideCommit(root) {
    var track = root.querySelector('.ul-slide'), thumb = root.querySelector('.ul-slide-thumb'),
        label = root.querySelector('.ul-slide-label');
    var x = 0, startX = 0, startPos = 0, down = false, busy = false, timer = 0;
    function max() { return track.clientWidth - 52; }
    function set(v) { x = Math.max(0, Math.min(max(), v)); track.style.setProperty('--x', x + 'px'); }
    function commit() {
      if (busy) return; busy = true; set(max());
      track.dataset.state = 'done'; label.textContent = 'Published';
      thumb.setAttribute('aria-label', 'Published');
      timer = setTimeout(function () {
        if (!track.isConnected) return;
        track.dataset.state = 'idle'; label.textContent = 'Slide to publish';
        thumb.setAttribute('aria-label', 'Slide to publish'); set(0); busy = false;
      }, 1800);
    }
    thumb.addEventListener('pointerdown', function (e) {
      if (busy) return; down = true; startX = e.clientX; startPos = x;
      track.classList.add('drag'); thumb.setPointerCapture(e.pointerId);
    });
    thumb.addEventListener('pointermove', function (e) { if (down) set(startPos + e.clientX - startX); });
    function end() {
      if (!down) return; down = false; track.classList.remove('drag');
      if (x >= max() * 0.92) commit(); else set(0);
    }
    thumb.addEventListener('pointerup', end);
    thumb.addEventListener('pointercancel', end);
    thumb.addEventListener('keydown', function (e) {
      if (busy) return;
      if (e.key === 'Enter') { e.preventDefault(); commit(); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); set(x + max() * 0.25); if (x >= max() * 0.92) commit(); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); set(x - max() * 0.25); }
    });
  },
  vars: [['0.92', 'How far along the track counts as a commit. Raise it to demand a fuller drag.'], ['.ul-slide-fill', 'The gradient that trails the handle.'], ['setTimeout 1800', 'How long the Published state stays before resetting.'], ['commit()', 'Call your real action here, such as a publish request.']]
},

'split-flap-text': {
  group: 'Text Animations', title: 'Split Flap Text',
  desc: 'Characters that flip through the alphabet like an airport departures board before landing on a word.',
  usage: 'Each tile flips through letters in order until it reaches its target, so words that share letters settle at different moments. It cycles through the <code>WORDS</code> list on its own; Replay starts again from a blank board.',
  replay: true,
  html: `<div class="ul-flap" role="img" aria-label="Uplight Labs"></div>`,
  css: `.ul-flap{--w:min(36px,9vw);display:flex;gap:calc(var(--w)*.1);justify-content:center}
.ul-tile{position:relative;width:var(--w);height:calc(var(--w)*1.45);perspective:320px;
  font-weight:700;font-size:calc(var(--w)*1.05);color:#fff}
.ul-tile i{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;
  font-style:normal;line-height:1;background:#151b52;box-shadow:0 0 0 1px rgba(255,255,255,.07);border-radius:calc(var(--w)*.14);
  backface-visibility:hidden;-webkit-backface-visibility:hidden}
.ul-tile .a,.ul-tile .fa{clip-path:inset(0 0 50% 0)}
.ul-tile .b,.ul-tile .fb{clip-path:inset(50% 0 0 0)}
.ul-tile::after{content:"";position:absolute;left:0;right:0;top:calc(50% - 1px);height:2px;background:#05060f;z-index:3}`,
  init: function splitFlapText(root) {
    var WORDS = ['UPLIGHT', 'LABS', 'MARKETING', 'CLAUDE', 'BRAND'];
    var SET = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    var N = 9, board = root.querySelector('.ul-flap'), tiles = [], word = 0;
    for (var i = 0; i < N; i++) {
      var t = document.createElement('span'); t.className = 'ul-tile';
      t.innerHTML = '<i class="a"> </i><i class="b"> </i><i class="fa"> </i><i class="fb"> </i>';
      t.cur = 0; board.appendChild(t); tiles.push(t);
    }
    function paint(t, k) {
      var ch = SET[k] === ' ' ? ' ' : SET[k];
      t.children[0].textContent = t.children[1].textContent = t.children[2].textContent = t.children[3].textContent = ch;
    }
    function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
    function flipOnce(t, next) {
      var a = t.children[0], b = t.children[1], fa = t.children[2], fb = t.children[3];
      var ch = SET[next] === ' ' ? ' ' : SET[next];
      a.textContent = ch; fb.textContent = ch; fb.style.transform = 'rotateX(90deg)';
      return fa.animate([{ transform: 'rotateX(0)' }, { transform: 'rotateX(-90deg)' }],
        { duration: 55, easing: 'ease-in', fill: 'forwards' }).finished.then(function () {
        return fb.animate([{ transform: 'rotateX(90deg)' }, { transform: 'rotateX(0)' }],
          { duration: 55, easing: 'ease-out', fill: 'forwards' }).finished;
      }).then(function () {
        b.textContent = ch; fa.textContent = ch; fa.getAnimations().forEach(function (x) { x.cancel(); });
        fb.getAnimations().forEach(function (x) { x.cancel(); }); fb.style.transform = ''; t.cur = next;
      });
    }
    function settle(t, target, delay) {
      return wait(delay).then(function () {
        var dist = (target - t.cur + SET.length) % SET.length;
        if (dist > 12) { t.cur = (target - 12 + SET.length) % SET.length; paint(t, t.cur); }
        var chain = Promise.resolve();
        while (t.cur !== target) {
          (function () { var nxt = (t.cur + 1) % SET.length; chain = chain.then(function () {
            if (!board.isConnected) return; return flipOnce(t, nxt); }); t.cur = nxt; })();
        }
        return chain;
      });
    }
    function show(w) {
      var offset = Math.floor((N - w.length) / 2), text = new Array(offset).fill(' ').concat(w.split(''));
      while (text.length < N) text.push(' ');
      board.setAttribute('aria-label', w);
      return Promise.all(tiles.map(function (t, k) {
        return settle(t, Math.max(0, SET.indexOf(text[k])), k * 70);
      }));
    }
    (function loop() {
      if (!board.isConnected) return;
      show(WORDS[word++ % WORDS.length]).then(function () { return wait(2400); }).then(loop);
    })();
  },
  vars: [['WORDS', 'The list of words the board cycles through. Up to nine characters each.'], ['SET', 'The characters a tile can show, in flip order.'], ['--w', 'Tile width. Everything else scales from it.'], ['duration: 55', 'Milliseconds for each half flip.'], ['k * 70', 'Stagger between tiles, left to right.']]
},

'cursor-grid': {
  group: 'Animations', title: 'Cursor Grid', wide: true,
  desc: 'A field of squares that swell and light up around the pointer and fade as it moves away.',
  usage: 'Move across the field to wake it up. Each square keeps its own glow value that decays every frame, which leaves a soft trail. With no pointer it follows a slow ghost path so it is never static.',
  html: `<div class="ul-cgrid"><canvas aria-hidden="true"></canvas></div>`,
  css: `.ul-cgrid{position:relative;width:100%;height:320px;border-radius:12px;overflow:hidden;background:#05060f}
.ul-cgrid canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:pan-y}`,
  init: function cursorGrid(root) {
    var box = root.querySelector('.ul-cgrid'), cv = box.querySelector('canvas'), ctx = cv.getContext('2d');
    var CELL = 22, RADIUS = 110, DECAY = 0.93, W = 0, H = 0, cols = 0, rows = 0, v = null, dpr = 1;
    var px = -999, py = -999, lx = null, ly = null, lastMove = -1e9;
    var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    function size() {
      dpr = Math.min(window.devicePixelRatio || 1, 2); W = box.clientWidth; H = box.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(W / CELL); rows = Math.ceil(H / CELL); v = new Float32Array(cols * rows);
    }
    function touch(x, y) {
      var c0 = Math.max(0, Math.floor((x - RADIUS) / CELL)), c1 = Math.min(cols - 1, Math.floor((x + RADIUS) / CELL));
      var r0 = Math.max(0, Math.floor((y - RADIUS) / CELL)), r1 = Math.min(rows - 1, Math.floor((y + RADIUS) / CELL));
      for (var r = r0; r <= r1; r++) for (var c = c0; c <= c1; c++) {
        var d = Math.hypot((c + .5) * CELL - x, (r + .5) * CELL - y);
        if (d < RADIUS) { var k = 1 - d / RADIUS; k = k * k; if (k > v[r * cols + c]) v[r * cols + c] = k; }
      }
    }
    function move(x, y) {
      if (lx !== null) {
        var n = Math.ceil(Math.hypot(x - lx, y - ly) / (CELL * .5));
        for (var i = 1; i <= n; i++) touch(lx + (x - lx) * i / n, ly + (y - ly) * i / n);
      } else touch(x, y);
      lx = x; ly = y; lastMove = performance.now();
    }
    box.addEventListener('pointermove', function (e) { var r = cv.getBoundingClientRect(); move(e.clientX - r.left, e.clientY - r.top); });
    box.addEventListener('pointerleave', function () { lx = ly = null; });
    size(); if (window.ResizeObserver) new ResizeObserver(size).observe(box);
    function frame(now) {
      if (!cv.isConnected) return;
      if (!still && now - lastMove > 1800) {
        var t = now / 1000; move(W * (.5 + .38 * Math.sin(t * .7)), H * (.5 + .34 * Math.sin(t * 1.1 + 1))); lastMove = now - 1700;
      }
      ctx.clearRect(0, 0, W, H);
      for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++) {
        var i = r * cols + c, a = v[i]; v[i] = a * DECAY;
        var s = 3 + a * 15, x = (c + .5) * CELL, y = (r + .5) * CELL, m = c / cols;
        ctx.fillStyle = a < .02 ? 'rgba(130,150,255,.18)'
          : 'rgb(' + Math.round(0 + 0 * m) + ',' + Math.round(71 + (226 - 71) * Math.min(1, a * 1.3)) + ',' + Math.round(255 - (255 - 151) * Math.min(1, a * 1.3)) + ')';
        ctx.globalAlpha = a < .02 ? 1 : .35 + .65 * Math.min(1, a * 1.5);
        ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x - s / 2, y - s / 2, s, s, Math.min(4, s / 2)) : ctx.rect(x - s / 2, y - s / 2, s, s); ctx.fill();
      }
      ctx.globalAlpha = 1; requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  },
  vars: [['CELL', 'Spacing between squares in pixels.'], ['RADIUS', 'How far the pointer reaches.'], ['DECAY', 'How slowly the glow fades. Closer to 1 leaves a longer trail.'], ['fillStyle', 'Blue at rest, green at full glow.']]
},

'logo-loop': {
  group: 'Animations', title: 'Logo Loop', wide: true,
  desc: 'An endless strip of logos that slows to a crawl on hover, with soft faded edges.',
  usage: 'The list is repeated until it fills the strip twice, then slid along and wrapped without a seam. Hover to slow it; the Reverse button flips direction. The logos here are invented placeholders. Swap in the real files from the brand library.',
  html: `<div class="ul-loop"><ul class="ul-loop-track">${LOOP}</ul></div>
<div class="ul-loop-ctl"><button class="ctl sm ul-loop-dir" type="button">Reverse</button></div>`,
  css: `.ul-loop{position:relative;overflow:hidden;color:var(--text,#0d0d12);
  -webkit-mask-image:linear-gradient(90deg,transparent,#000 14%,#000 86%,transparent);
  mask-image:linear-gradient(90deg,transparent,#000 14%,#000 86%,transparent)}
.ul-loop-track{display:flex;gap:56px;margin:0;padding:18px 0;list-style:none;width:max-content;will-change:transform}
.ul-loop-track li{display:flex;align-items:center;gap:10px;font-size:19px;font-weight:600;
  letter-spacing:-.01em;opacity:.55;transition:opacity .25s,transform .25s;white-space:nowrap}
.ul-loop-track li:hover{opacity:1;transform:scale(1.06);color:#0047ff}
.ul-loop-ctl{display:flex;justify-content:center;margin-top:18px}`,
  init: function logoLoop(root) {
    var wrap = root.querySelector('.ul-loop'), track = root.querySelector('.ul-loop-track'),
        btn = root.querySelector('.ul-loop-dir');
    var SPEED = 60, SLOW = 0.18, dir = 1, cur = 1, target = 1, off = 0, set = 0, last = 0;
    var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var items = Array.prototype.slice.call(track.children);
    function build() {
      while (track.children.length > items.length) track.removeChild(track.lastChild);
      set = track.scrollWidth + parseFloat(getComputedStyle(track).columnGap || 0);
      var copies = Math.max(1, Math.ceil(wrap.clientWidth / set) + 1);
      for (var c = 0; c < copies; c++) items.forEach(function (li) {
        var k = li.cloneNode(true); k.setAttribute('aria-hidden', 'true'); track.appendChild(k);
      });
    }
    build(); if (window.ResizeObserver) new ResizeObserver(build).observe(wrap);
    wrap.addEventListener('pointerenter', function () { target = SLOW; });
    wrap.addEventListener('pointerleave', function () { target = 1; });
    btn.addEventListener('click', function () { dir = -dir; });
    function frame(now) {
      if (!wrap.isConnected) return;
      var dt = Math.min((now - last) / 1000 || 0.016, 0.05); last = now;
      cur += (target - cur) * Math.min(1, dt * 6);
      if (!still && set) { off = (off - dir * SPEED * cur * dt) % set; if (off > 0) off -= set; }
      track.style.transform = 'translate3d(' + off + 'px,0,0)'; requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  },
  vars: [['SPEED', 'Pixels per second at full speed.'], ['SLOW', 'Fraction of full speed while hovered. Use 0 to pause.'], ['gap', 'Space between logos.'], ['mask-image', 'The faded edges. Remove it for a hard crop.'], ['li color', 'Logos use currentColor, so they follow the theme.']]
}

});
})();
