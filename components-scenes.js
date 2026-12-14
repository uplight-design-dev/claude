/* Interface components and backgrounds. Every entry is the source shown on its docs page. */
(function () {
var EDGE = 'content-box,linear-gradient(#000 0 0)';
Object.assign(window.ULComponents, {

'border-glow': {
  group: 'Interface', title: 'Border Glow',
  desc: 'A card whose border lights up on the side the pointer approaches, before it even touches.',
  usage: 'The glow is a radial gradient centered on the pointer and masked down to the border ring, so only the edge lights. Its strength follows how close the pointer is, which makes the card feel like it notices you coming.',
  html: `<div class="ul-bg-card">
  <span class="ul-bg-edge" aria-hidden="true"></span>
  <small>Uplight Labs</small>
  <strong>Glow that follows you</strong>
  <p>Bring the pointer near the card. The edge answers before you reach it.</p>
</div>`,
  css: `.ul-bg-card{--x:50%;--y:50%;--o:0;position:relative;max-width:360px;margin:0 auto;padding:28px;
  border-radius:18px;background:#0b0c16;border:1px solid rgba(255,255,255,.08);color:#fff;overflow:hidden}
.ul-bg-card::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;opacity:calc(var(--o)*.9);
  background:radial-gradient(260px circle at var(--x) var(--y),rgba(0,71,255,.22),transparent 70%)}
.ul-bg-edge{position:absolute;inset:0;border-radius:inherit;padding:1.5px;pointer-events:none;opacity:var(--o);
  background:radial-gradient(180px circle at var(--x) var(--y),#00e297,#0047ff 45%,transparent 75%);
  -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);
  -webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0)}
.ul-bg-card small{display:block;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#00e297}
.ul-bg-card strong{display:block;margin:10px 0 6px;font-size:22px;letter-spacing:-.02em}
.ul-bg-card p{margin:0;color:rgba(255,255,255,.65);font-size:15px;line-height:1.55}`,
  init: function borderGlow(root) {
    var card = root.querySelector('.ul-bg-card'), REACH = 160;
    function move(e) {
      if (!card.isConnected) { document.removeEventListener('pointermove', move); return; }
      var r = card.getBoundingClientRect();
      var dx = Math.max(r.left - e.clientX, 0, e.clientX - r.right), dy = Math.max(r.top - e.clientY, 0, e.clientY - r.bottom);
      var near = Math.max(0, 1 - Math.hypot(dx, dy) / REACH);
      card.style.setProperty('--x', (e.clientX - r.left) + 'px');
      card.style.setProperty('--y', (e.clientY - r.top) + 'px');
      card.style.setProperty('--o', near.toFixed(3));
    }
    document.addEventListener('pointermove', move);
  },
  vars: [['REACH', 'How far from the card, in pixels, the glow starts to appear.'], ['.ul-bg-edge', 'The masked ring. Change padding to thicken the border.'], ['radial-gradient', 'Glow colors and size.'], ['::after', 'The soft light inside the card.']]
},

'magic-bento': {
  group: 'Interface', title: 'Magic Bento', wide: true,
  desc: 'A bento grid where each tile glows near the pointer, tilts toward it, throws sparks and ripples on click.',
  usage: 'Move across the grid. Edge glow, a soft inner spotlight and a small tilt all follow the pointer, and hovering a tile releases drifting sparks. Click for a ripple. The tile copy is placeholder.',
  html: `<div class="ul-mb">
  <article class="ul-mb-card big"><small>Brand</small><strong>One source of truth</strong><p>Colors, type and logo rules in one place.</p></article>
  <article class="ul-mb-card"><small>Skills</small><strong>Reusable</strong><p>Prompts that stay on brand.</p></article>
  <article class="ul-mb-card"><small>Speed</small><strong>Minutes</strong><p>From brief to first draft.</p></article>
  <article class="ul-mb-card w2"><small>Templates</small><strong>Start from something good</strong><p>Decks, emails and pages ready to adapt.</p></article>
  <article class="ul-mb-card w2"><small>Review</small><strong>Built-in checks</strong><p>Catch off-brand work before it ships.</p></article>
  <article class="ul-mb-card w2"><small>Library</small><strong>Everything findable</strong><p>Search across all of it.</p></article>
</div>`,
  css: `.ul-mb{display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:150px;gap:12px;perspective:900px}
.ul-mb-card{--mx:50%;--my:50%;--o:0;position:relative;overflow:hidden;display:flex;flex-direction:column;
  justify-content:flex-end;padding:18px;border-radius:16px;background:#0b0c16;color:#fff;
  border:1px solid rgba(255,255,255,.07);transition:transform .25s cubic-bezier(.23,1,.32,1);will-change:transform}
.ul-mb-card.big{grid-column:span 2;grid-row:span 2}.ul-mb-card.w2{grid-column:span 2}
.ul-mb-card::before{content:"";position:absolute;inset:0;border-radius:inherit;padding:1.5px;pointer-events:none;opacity:var(--o);
  background:radial-gradient(200px circle at var(--mx) var(--my),#00e297,#0047ff 50%,transparent 80%);
  -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;
  mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0)}
.ul-mb-card::after{content:"";position:absolute;inset:0;pointer-events:none;opacity:var(--o);
  background:radial-gradient(240px circle at var(--mx) var(--my),rgba(0,71,255,.2),transparent 70%)}
.ul-mb-card small{font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:#00e297}
.ul-mb-card strong{margin:6px 0 4px;font-size:18px;letter-spacing:-.02em;position:relative;z-index:1}
.ul-mb-card.big strong{font-size:26px}
.ul-mb-card p{margin:0;font-size:13.5px;line-height:1.5;color:rgba(255,255,255,.62);position:relative;z-index:1}
.ul-mb-spark{position:absolute;width:5px;height:5px;border-radius:50%;background:#00e297;pointer-events:none;box-shadow:0 0 8px #00e297}
.ul-mb-ripple{position:absolute;border-radius:50%;pointer-events:none;background:radial-gradient(circle,rgba(0,226,151,.35),transparent 70%)}
@media (max-width:700px){.ul-mb{grid-template-columns:repeat(2,1fr)}.ul-mb-card.big,.ul-mb-card.w2{grid-column:span 2}.ul-mb-card.big{grid-row:span 1}}`,
  init: function magicBento(root) {
    var grid = root.querySelector('.ul-mb'), cards = Array.prototype.slice.call(grid.children), TILT = 5, REACH = 220;
    var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    function move(e) {
      if (!grid.isConnected) { document.removeEventListener('pointermove', move); return; }
      cards.forEach(function (c) {
        var r = c.getBoundingClientRect();
        var dx = Math.max(r.left - e.clientX, 0, e.clientX - r.right), dy = Math.max(r.top - e.clientY, 0, e.clientY - r.bottom);
        c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px');
        c.style.setProperty('--o', Math.max(0, 1 - Math.hypot(dx, dy) / REACH).toFixed(3));
      });
    }
    document.addEventListener('pointermove', move);
    cards.forEach(function (c) {
      var timer = 0;
      function spark() {
        if (!c.isConnected) return;
        var s = document.createElement('i'); s.className = 'ul-mb-spark';
        s.style.left = Math.random() * 100 + '%'; s.style.top = 60 + Math.random() * 40 + '%'; c.appendChild(s);
        s.animate([{ transform: 'translateY(0)', opacity: 0 }, { opacity: 1, offset: .2 },
          { transform: 'translateY(-' + (40 + Math.random() * 50) + 'px)', opacity: 0 }],
          { duration: 1100 + Math.random() * 600, easing: 'ease-out' }).onfinish = function () { s.remove(); };
      }
      c.addEventListener('pointerenter', function () { if (still) return; spark(); timer = setInterval(spark, 260); });
      c.addEventListener('pointerleave', function () { clearInterval(timer); c.style.transform = ''; });
      c.addEventListener('pointermove', function (e) {
        if (still) return; var r = c.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
        c.style.transform = 'rotateX(' + (-py * TILT).toFixed(2) + 'deg) rotateY(' + (px * TILT).toFixed(2) + 'deg)';
      });
      c.addEventListener('click', function (e) {
        var r = c.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2, rp = document.createElement('i');
        rp.className = 'ul-mb-ripple'; rp.style.cssText = 'width:' + d + 'px;height:' + d + 'px;left:' + (e.clientX - r.left - d / 2) + 'px;top:' + (e.clientY - r.top - d / 2) + 'px';
        c.appendChild(rp);
        rp.animate([{ transform: 'scale(0)', opacity: 1 }, { transform: 'scale(1)', opacity: 0 }], { duration: 650, easing: 'ease-out' }).onfinish = function () { rp.remove(); };
      });
    });
  },
  vars: [['TILT', 'Maximum tilt in degrees.'], ['REACH', 'How far outside a tile the glow begins.'], ['spark interval 260', 'Milliseconds between sparks while hovered.'], ['grid-column / grid-row', 'The size of each tile. Change spans to reshape the grid.']]
},

'gooey-nav': {
  group: 'Interface', title: 'Gooey Nav',
  desc: 'A pill navigation whose highlight stretches like liquid between items and splashes particles when it lands.',
  usage: 'Two blobs travel to the chosen item at different speeds, and an SVG filter fuses them so the highlight stretches mid-move. On arrival a few particles burst out and are pulled back into the blob by the same filter.',
  html: `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
  <filter id="ul-goo"><feGaussianBlur in="SourceGraphic" stdDeviation="8" result="b"/>
  <feColorMatrix in="b" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -8" result="g"/>
  <feBlend in="SourceGraphic" in2="g"/></filter></defs></svg>
<nav class="ul-goo" aria-label="Example">
  <div class="ul-goo-fx" aria-hidden="true"><span class="ul-goo-tail"></span><span class="ul-goo-blob"></span></div>
  <ul>
    <li><button type="button" class="on">Docs</button></li>
    <li><button type="button">Brand</button></li>
    <li><button type="button">Skills</button></li>
    <li><button type="button">Library</button></li>
    <li><button type="button">Labs</button></li>
  </ul>
</nav>`,
  css: `.ul-goo{position:relative;width:max-content;max-width:100%;margin:0 auto;padding:6px;border-radius:999px;background:#0b0c16}
.ul-goo-fx{position:absolute;inset:0;filter:url(#ul-goo);pointer-events:none}
.ul-goo-blob,.ul-goo-tail,.ul-goo-p{position:absolute;background:#00e297;border-radius:999px}
.ul-goo-blob{transition:left .38s cubic-bezier(.3,1.3,.5,1),width .38s cubic-bezier(.3,1.3,.5,1)}
.ul-goo-tail{transition:left .6s cubic-bezier(.3,1,.5,1),width .6s cubic-bezier(.3,1,.5,1)}
.ul-goo ul{position:relative;display:flex;gap:2px;margin:0;padding:0;list-style:none}
.ul-goo button{display:flex;align-items:center;justify-content:center;font:inherit;font-size:15px;line-height:1.2;font-weight:600;padding:9px 18px;border:0;border-radius:999px;background:none;white-space:nowrap;
  color:rgba(255,255,255,.75);cursor:pointer;transition:color .25s}
.ul-goo button:hover{color:#fff}.ul-goo button.on{color:#05060f}
.ul-goo button:focus-visible{outline:2px solid #7ba0ff;outline-offset:2px}
@media (max-width:480px){.ul-goo button{padding:8px 11px;font-size:14px}}`,
  init: function gooeyNav(root) {
    var nav = root.querySelector('.ul-goo'), fx = nav.querySelector('.ul-goo-fx'),
        blob = fx.querySelector('.ul-goo-blob'), tail = fx.querySelector('.ul-goo-tail');
    var btns = Array.prototype.slice.call(nav.querySelectorAll('button')), PARTICLES = 9;
    function place(b, burst) {
      var nr = nav.getBoundingClientRect(), br = b.getBoundingClientRect();   // measure against the nav so its padding is counted
      var l = br.left - nr.left - nav.clientLeft, t = br.top - nr.top - nav.clientTop, w = br.width, h = br.height;
      [blob, tail].forEach(function (el) { el.style.top = t + 'px'; el.style.height = h + 'px'; el.style.left = l + 'px'; el.style.width = w + 'px'; });
      if (burst) for (var i = 0; i < PARTICLES; i++) particle(l + w / 2, t + h / 2);
    }
    function particle(x, y) {
      var p = document.createElement('span'), s = 5 + Math.random() * 7, a = Math.random() * Math.PI * 2, d = 26 + Math.random() * 30;
      p.className = 'ul-goo-p'; p.style.cssText = 'left:' + (x - s / 2) + 'px;top:' + (y - s / 2) + 'px;width:' + s + 'px;height:' + s + 'px';
      fx.appendChild(p);
      p.animate([{ transform: 'translate(0,0) scale(1)' },
        { transform: 'translate(' + Math.cos(a) * d + 'px,' + Math.sin(a) * d * .8 + 'px) scale(.2)' }],
        { duration: 520 + Math.random() * 260, easing: 'cubic-bezier(.2,.7,.3,1)' }).onfinish = function () { p.remove(); };
    }
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        if (b.classList.contains('on')) return;
        btns.forEach(function (o) { o.classList.toggle('on', o === b); });
        place(b, true);
      });
    });
    place(btns[0], false);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { place(nav.querySelector('.on'), false); });
    if (window.ResizeObserver) new ResizeObserver(function () { place(nav.querySelector('.on'), false); }).observe(nav);
  },
  vars: [['PARTICLES', 'Number of particles in each burst.'], ['stdDeviation', 'Blur in the filter. Higher values are gooier.'], ['19 -8', 'The alpha contrast in the filter matrix. This sets how sharply the blur snaps back to a solid shape.'], ['.38s / .6s', 'The two blob speeds. A larger gap stretches more.'], ['background', 'Blob color.']]
},

'stepper': {
  group: 'Interface', title: 'Stepper',
  desc: 'A multi-step flow with a progress rail, sliding panels and a height that adapts to each step.',
  usage: 'Continue moves forward, Back moves back, and the rail fills as you go. Panels slide sideways, inactive ones are removed from the tab order, and the container animates to the height of the current step.',
  html: `<div class="ul-step">
  <ol class="ul-step-rail" aria-label="Progress">
    <li class="on"><b>1</b><span>Project</span></li>
    <li><b>2</b><span>Palette</span></li>
    <li><b>3</b><span>Skills</span></li>
    <li><b>4</b><span>Review</span></li>
  </ol>
  <div class="ul-step-view"><div class="ul-step-track">
    <section><h4>Name your project</h4>
      <label>Project name<input type="text" value="Spring campaign" autocomplete="off"></label></section>
    <section><h4>Pick a palette</h4>
      <div class="ul-step-opts" role="radiogroup" aria-label="Palette">
        <button type="button" role="radio" aria-checked="true" data-v="Primary"><i style="background:linear-gradient(90deg,#0047ff,#00e297)"></i>Primary</button>
        <button type="button" role="radio" aria-checked="false" data-v="Deep"><i style="background:linear-gradient(90deg,#000f9f,#0047ff)"></i>Deep</button>
        <button type="button" role="radio" aria-checked="false" data-v="Mono"><i style="background:linear-gradient(90deg,#0d0d12,#8a8a96)"></i>Mono</button>
      </div></section>
    <section><h4>Add skills</h4>
      <label class="ck"><input type="checkbox" checked> Brand check</label>
      <label class="ck"><input type="checkbox"> Tone of voice</label>
      <label class="ck"><input type="checkbox"> Slide builder</label></section>
    <section><h4>Review</h4><p class="ul-step-sum"></p></section>
  </div></div>
  <div class="ul-step-foot"><button type="button" class="ctl sm ul-step-back">Back</button>
    <button type="button" class="ctl sm ul-step-next">Continue</button></div>
</div>`,
  css: `.ul-step{max-width:440px;margin:0 auto;padding:22px;border:1px solid var(--border,#e6e6ea);border-radius:16px;
  background:var(--bg,#fff);color:var(--text,#0d0d12)}
.ul-step-rail{display:flex;margin:0 0 22px;padding:0;list-style:none}
.ul-step-rail li{position:relative;flex:1;display:flex;flex-direction:column;align-items:center;gap:6px;
  font-size:12px;color:var(--muted,#5f5f6b)}
.ul-step-rail li::before{content:"";position:absolute;top:13px;right:50%;width:100%;height:2px;background:var(--border,#e6e6ea);z-index:0}
.ul-step-rail li::after{content:"";position:absolute;top:13px;right:50%;width:100%;height:2px;background:#0047ff;z-index:0;
  transform:scaleX(0);transform-origin:right;transition:transform .4s cubic-bezier(.23,1,.32,1)}
.ul-step-rail li:first-child::before,.ul-step-rail li:first-child::after{display:none}
.ul-step-rail li.on::after,.ul-step-rail li.done::after{transform:scaleX(1)}
.ul-step-rail b{position:relative;z-index:1;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;
  font-size:13px;background:var(--bg,#fff);border:2px solid var(--border,#e6e6ea);transition:all .3s}
.ul-step-rail li.on b{border-color:#0047ff;color:#0047ff}
.ul-step-rail li.done b{background:#0047ff;border-color:#0047ff;color:#fff}
.ul-step-rail li.on span{color:var(--text,#0d0d12)}
.ul-step-view{overflow:hidden;transition:height .4s cubic-bezier(.23,1,.32,1)}
.ul-step-track{display:flex;align-items:flex-start;transition:transform .45s cubic-bezier(.23,1,.32,1)}
.ul-step-track section{flex:0 0 100%;padding:2px 3px 4px;min-width:0}
.ul-step h4{margin:0 0 12px;font-size:17px;letter-spacing:-.01em}
.ul-step label{display:block;font-size:13px;color:var(--muted,#5f5f6b)}
.ul-step input[type=text]{display:block;width:100%;margin-top:6px;height:38px;padding:0 12px;font:inherit;font-size:15px;
  color:inherit;background:transparent;border:1px solid var(--border,#e6e6ea);border-radius:10px;box-sizing:border-box}
.ul-step input[type=text]:focus{outline:2px solid #0047ff;outline-offset:1px}
.ul-step .ck{display:flex;align-items:center;gap:10px;padding:8px 0;font-size:15px;color:inherit}
.ul-step-opts{display:grid;gap:8px}
.ul-step-opts button{display:flex;align-items:center;gap:10px;height:42px;padding:0 12px;font:inherit;font-size:14px;
  color:inherit;background:none;border:1px solid var(--border,#e6e6ea);border-radius:10px;cursor:pointer;transition:border-color .2s}
.ul-step-opts button i{width:36px;height:16px;border-radius:5px}
.ul-step-opts button[aria-checked=true]{border-color:#0047ff;box-shadow:0 0 0 1px #0047ff inset}
.ul-step-sum{margin:0;font-size:15px;line-height:1.7;color:var(--muted,#5f5f6b)}
.ul-step-sum b{color:var(--text,#0d0d12)}
.ul-step-foot{display:flex;justify-content:space-between;margin-top:18px}
.ul-step-back[disabled]{opacity:.35;pointer-events:none}`,
  init: function stepper(root) {
    var el = root.querySelector('.ul-step'), rail = el.querySelectorAll('.ul-step-rail li'),
        view = el.querySelector('.ul-step-view'), track = el.querySelector('.ul-step-track'),
        panels = track.children, back = el.querySelector('.ul-step-back'), next = el.querySelector('.ul-step-next'),
        sum = el.querySelector('.ul-step-sum'), opts = el.querySelectorAll('.ul-step-opts button');
    var i = 0, last = panels.length - 1, finished = false;
    function summary() {
      var name = el.querySelector('input[type=text]').value || 'Untitled';
      var pal = el.querySelector('[aria-checked=true]').dataset.v;
      var sk = Array.prototype.map.call(el.querySelectorAll('.ck'), function (l) { return l.querySelector('input').checked ? l.textContent.trim() : ''; }).filter(Boolean);
      sum.innerHTML = '<b>' + name.replace(/</g, '&lt;') + '</b><br>Palette: ' + pal + '<br>Skills: ' + (sk.join(', ') || 'none');
    }
    function go(n) {
      i = Math.max(0, Math.min(last, n)); finished = false; if (i === last) summary();
      track.style.transform = 'translateX(' + (-i * 100) + '%)';
      Array.prototype.forEach.call(panels, function (p, k) { p.inert = k !== i; p.setAttribute('aria-hidden', k !== i); });
      Array.prototype.forEach.call(rail, function (li, k) {
        li.classList.toggle('on', k === i); li.classList.toggle('done', k < i);
        li.firstChild.textContent = k < i ? '✓' : String(k + 1); li.toggleAttribute('aria-current', k === i);
      });
      view.style.height = panels[i].offsetHeight + 'px';
      back.disabled = i === 0; next.textContent = i === last ? 'Finish' : 'Continue';
    }
    next.addEventListener('click', function () {
      if (i < last) go(i + 1);
      else if (!finished) { finished = true; next.textContent = 'Start over'; Array.prototype.forEach.call(rail, function (li) { li.classList.add('done'); li.firstChild.textContent = '✓'; }); }
      else go(0);
    });
    back.addEventListener('click', function () { go(i - 1); });
    opts.forEach(function (o) {
      o.addEventListener('click', function () { opts.forEach(function (x) { x.setAttribute('aria-checked', String(x === o)); }); });
    });
    go(0);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { view.style.height = panels[i].offsetHeight + 'px'; });
  },
  vars: [['section', 'One per step. Add a section and a matching rail item to extend the flow.'], ['summary()', 'Builds the final review from the answers.'], ['translateX', 'Slides the track. Swap for a fade by changing the transition.'], ['#0047ff', 'The progress color.']]
},

'grid-scan': {
  group: 'Backgrounds', title: 'Grid Scan', wide: true,
  desc: 'A three-dimensional grid room swept by a scanning light, with a viewpoint that follows the pointer.',
  usage: 'The room is drawn with a simple perspective projection on a 2D canvas. A band of light travels down its length and brightens the grid lines it crosses. Move the pointer to shift the vanishing point and look around.',
  html: `<div class="ul-scan"><canvas aria-hidden="true"></canvas></div>`,
  css: `.ul-scan{position:relative;width:100%;height:340px;border-radius:12px;overflow:hidden;background:#05060f}
.ul-scan canvas{position:absolute;inset:0;width:100%;height:100%;display:block}`,
  init: function gridScan(root) {
    var box = root.querySelector('.ul-scan'), cv = box.querySelector('canvas'), ctx = cv.getContext('2d');
    var FAR = 16, STEP = 0.7, LINES = 4, SCAN_SECONDS = 4, W = 0, H = 0, f = 0, dpr = 1;
    var tx = 0, ty = 0, cx = 0, cy = 0;
    var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    function size() { dpr = Math.min(window.devicePixelRatio || 1, 2); W = box.clientWidth; H = box.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); f = Math.max(W * .55, H * .9); }
    size(); if (window.ResizeObserver) new ResizeObserver(size).observe(box);
    box.addEventListener('pointermove', function (e) { var r = box.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - .5) * 2; ty = ((e.clientY - r.top) / r.height - .5) * 2; });
    box.addEventListener('pointerleave', function () { tx = ty = 0; });
    function P(X, Y, z) { return [cx + X * f / z, cy + Y * f / z]; }
    function rect(z) { var a = P(-1, -1, z), b = P(1, 1, z); return [a[0], a[1], b[0], b[1]]; }
    function frame(now) {
      if (!cv.isConnected) return;
      var t = now / 1000; if (still) t = 1;
      cx += (W / 2 + tx * W * .09 - cx) * .08 || 0; cy += (H / 2 + ty * H * .09 - cy) * .08 || 0;
      if (!cx) { cx = W / 2; cy = H / 2; }
      ctx.clearRect(0, 0, W, H);
      var scan = 1 + ((t / SCAN_SECONDS) % 1) * (FAR - 1), drift = (t * .35) % STEP, k, z;
      ctx.lineWidth = 1;
      for (var s = 0; s <= LINES; s++) {
        var u = -1 + 2 * s / LINES, ends = [[u, -1], [u, 1], [-1, u], [1, u]];
        ends.forEach(function (e) {
          var a = P(e[0], e[1], .8), b = P(e[0], e[1], FAR), g = ctx.createLinearGradient(a[0], a[1], b[0], b[1]);
          g.addColorStop(0, 'rgba(123,160,255,.5)'); g.addColorStop(1, 'rgba(123,160,255,.04)');
          ctx.strokeStyle = g; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
        });
      }
      for (k = 0; (z = 1 + k * STEP - drift) < FAR; k++) {
        if (z < .8) continue;
        var r = rect(z), glow = Math.exp(-Math.pow(z - scan, 2) / .9), base = Math.min(.5, .9 / z);
        ctx.strokeStyle = glow > .05 ? 'rgba(0,226,151,' + Math.min(1, base + glow) + ')' : 'rgba(123,160,255,' + base + ')';
        ctx.lineWidth = 1 + glow * 1.6; ctx.strokeRect(r[0], r[1], r[2] - r[0], r[3] - r[1]);
      }
      var o = rect(scan), i2 = rect(scan + .9);
      ctx.beginPath(); ctx.rect(o[0], o[1], o[2] - o[0], o[3] - o[1]); ctx.rect(i2[0], i2[1], i2[2] - i2[0], i2[3] - i2[1]);
      ctx.fillStyle = 'rgba(0,226,151,.10)'; ctx.fill('evenodd');
      var c = P(0, 0, FAR), rg = ctx.createRadialGradient(c[0], c[1], 0, c[0], c[1], H * .6);
      rg.addColorStop(0, 'rgba(0,71,255,.28)'); rg.addColorStop(1, 'rgba(0,71,255,0)'); ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  },
  vars: [['FAR', 'How deep the room runs.'], ['STEP', 'Spacing between the rings of grid.'], ['LINES', 'Subdivisions along each wall.'], ['SCAN_SECONDS', 'Time for the light to travel the room.'], ['f', 'Focal length. Larger values flatten the perspective.']]
},

'grid-distortion': {
  group: 'Backgrounds', title: 'Grid Distortion', wide: true,
  desc: 'An image on a grid of cells that bend and stretch around the pointer, then relax back.',
  usage: 'A WebGL shader samples the picture through a small displacement grid. Pointer movement pushes nearby cells; every frame they ease back toward zero. The artwork is drawn in code and can be replaced with any image. It falls back to a still picture without WebGL.',
  html: `<div class="ul-gdist"></div>`,
  css: `.ul-gdist{position:relative;width:100%;height:340px;border-radius:12px;overflow:hidden;background:#000f9f;touch-action:pan-y}
.ul-gdist canvas{position:absolute;inset:0;width:100%;height:100%;display:block}`,
  init: function gridDistortion(root) {
    var box = root.querySelector('.ul-gdist'), G = 32, RADIUS = .14, FORCE = 1.4, RELAX = .94, STRENGTH = .09;
    // 1. Artwork. Replace this block with an Image if you have one.
    var art = document.createElement('canvas'); art.width = 1024; art.height = 640; var a = art.getContext('2d');
    var g = a.createLinearGradient(0, 0, 1024, 640); g.addColorStop(0, '#000f9f'); g.addColorStop(1, '#0047ff'); a.fillStyle = g; a.fillRect(0, 0, 1024, 640);
    var rg = a.createRadialGradient(780, 120, 0, 780, 120, 520); rg.addColorStop(0, 'rgba(0,226,151,.85)'); rg.addColorStop(1, 'rgba(0,226,151,0)');
    a.fillStyle = rg; a.fillRect(0, 0, 1024, 640);
    a.strokeStyle = 'rgba(255,255,255,.22)'; a.lineWidth = 2;
    for (var x = 0; x <= 1024; x += 64) { a.beginPath(); a.moveTo(x, 0); a.lineTo(x, 640); a.stroke(); }
    for (var y = 0; y <= 640; y += 64) { a.beginPath(); a.moveTo(0, y); a.lineTo(1024, y); a.stroke(); }
    a.fillStyle = '#fff'; a.textAlign = 'center'; a.textBaseline = 'middle';
    a.font = '700 190px ' + (getComputedStyle(document.body).fontFamily || 'sans-serif'); a.fillText('uplight', 512, 300);
    a.font = '500 54px ' + (getComputedStyle(document.body).fontFamily || 'sans-serif'); a.fillStyle = 'rgba(255,255,255,.8)'; a.fillText('labs', 512, 430);
    var cv = document.createElement('canvas'); box.appendChild(cv);
    var gl = cv.getContext('webgl'); if (!gl) { cv.remove(); art.style.cssText = 'width:100%;height:100%;object-fit:cover'; box.appendChild(art); return; }
    function sh(t, s) { var o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; }
    var pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}'));
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, 'precision mediump float;varying vec2 v;uniform sampler2D uTex,uData;uniform vec2 uCover;uniform float uS;' +
      'void main(){vec2 uv=(v-.5)*uCover+.5;vec2 o=(texture2D(uData,v).rg-.5)*2.*uS;' +
      'gl_FragColor=vec4(texture2D(uTex,uv-o).r,texture2D(uTex,uv-o*1.25).g,texture2D(uTex,uv-o*1.5).b,1.);}'));
    gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { cv.remove(); box.appendChild(art); art.style.cssText = 'width:100%;height:100%;object-fit:cover'; return; }
    gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    function tex(unit) { var t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); return t; }
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); tex(0); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, art);
    tex(1); gl.uniform1i(gl.getUniformLocation(pr, 'uTex'), 0); gl.uniform1i(gl.getUniformLocation(pr, 'uData'), 1);
    gl.uniform1f(gl.getUniformLocation(pr, 'uS'), STRENGTH);
    var uCover = gl.getUniformLocation(pr, 'uCover'), dx = new Float32Array(G * G), dy = new Float32Array(G * G), bytes = new Uint8Array(G * G * 4);
    var dpr = Math.min(window.devicePixelRatio || 1, 2), W = 1, H = 1, mx = -1, my = -1, lastMove = -1e9;
    function size() { W = box.clientWidth; H = box.clientHeight; cv.width = W * dpr; cv.height = H * dpr; gl.viewport(0, 0, cv.width, cv.height);
      var ar = W / H, tr = 1024 / 640; gl.uniform2f(uCover, ar > tr ? 1 : ar / tr, ar > tr ? tr / ar : 1); }
    size(); if (window.ResizeObserver) new ResizeObserver(size).observe(box);
    function push(u, v, vx, vy) {
      var asp = W / H;
      for (var r = 0; r < G; r++) for (var c = 0; c < G; c++) {
        var d = Math.hypot(((c + .5) / G - u) * asp, (r + .5) / G - v);
        if (d < RADIUS) { var k = Math.pow(1 - d / RADIUS, 2) * FORCE, i = r * G + c;
          dx[i] = Math.max(-1, Math.min(1, dx[i] + vx * k)); dy[i] = Math.max(-1, Math.min(1, dy[i] + vy * k)); }
      }
    }
    function move(x, y) { var u = x / W, v = 1 - y / H;
      if (mx >= 0) push(u, v, (u - mx) * 14, (v - my) * 14); mx = u; my = v; lastMove = performance.now(); }
    box.addEventListener('pointermove', function (e) { var r = box.getBoundingClientRect(); move(e.clientX - r.left, e.clientY - r.top); });
    box.addEventListener('pointerleave', function () { mx = -1; });
    var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    function frame(now) {
      if (!cv.isConnected) return;
      if (!still && now - lastMove > 2500) { var t = now / 1000; move(W * (.5 + .35 * Math.sin(t * .8)), H * (.5 + .3 * Math.sin(t * 1.3))); lastMove = now - 2400; }
      for (var i = 0; i < G * G; i++) { dx[i] *= RELAX; dy[i] *= RELAX; bytes[i * 4] = 128 + dx[i] * 127; bytes[i * 4 + 1] = 128 + dy[i] * 127; bytes[i * 4 + 2] = 128; bytes[i * 4 + 3] = 255; }
      gl.activeTexture(gl.TEXTURE1); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, G, G, 0, gl.RGBA, gl.UNSIGNED_BYTE, bytes);
      gl.drawArrays(gl.TRIANGLES, 0, 3); requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  },
  vars: [['G', 'Grid resolution. Higher values bend more smoothly and cost more.'], ['RADIUS', 'How far the pointer pushes, as a fraction of the height.'], ['FORCE', 'How hard it pushes.'], ['RELAX', 'How quickly cells settle. Closer to 1 is slower.'], ['STRENGTH', 'Maximum shift of the picture, with a small color split at the edges.']]
},

'hyperspeed': {
  group: 'Backgrounds', title: 'Hyperspeed', wide: true,
  desc: 'A night highway of streaking lights that races forward, and surges when you press and hold.',
  usage: 'Lights are placed on the road in 3D and projected to the screen, then drawn as streaks whose length follows speed. Press and hold to accelerate; release to cruise. Oncoming lights are blue, receding ones green, and roadside lamps pass overhead.',
  html: `<div class="ul-hyper"><canvas aria-hidden="true"></canvas><span class="ul-hyper-hint">Press and hold to accelerate</span></div>`,
  css: `.ul-hyper{position:relative;width:100%;height:340px;border-radius:12px;overflow:hidden;background:#05060f;touch-action:pan-y;user-select:none;cursor:pointer}
.ul-hyper canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.ul-hyper-hint{position:absolute;left:14px;bottom:12px;font-size:12px;color:rgba(255,255,255,.55);pointer-events:none}`,
  init: function hyperspeed(root) {
    var box = root.querySelector('.ul-hyper'), cv = box.querySelector('canvas'), ctx = cv.getContext('2d');
    var CRUISE = 14, BOOST = 52, FAR = 70, CAM = .45, W = 0, H = 0, f = 0, hy = 0, dpr = 1, speed = CRUISE, goal = CRUISE;
    var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    function size() { dpr = Math.min(window.devicePixelRatio || 1, 2); W = box.clientWidth; H = box.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); f = Math.min(H * .95, W * .6); hy = H * .42; ctx.fillStyle = '#05060f'; ctx.fillRect(0, 0, W, H); }
    size(); if (window.ResizeObserver) new ResizeObserver(size).observe(box);
    box.addEventListener('pointerdown', function () { goal = BOOST; });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (n) { box.addEventListener(n, function () { goal = CRUISE; }); });
    var cars = [], i;
    for (i = 0; i < 46; i++) { var oncoming = i % 2 === 0;
      cars.push({ x: (oncoming ? -1 : 1) * (.22 + Math.random() * .6), z: 2 + Math.pow(Math.random(), 2) * FAR, v: oncoming ? 1.5 : .45, h: .22 + Math.random() * .18, c: oncoming ? '123,160,255' : '0,226,151' }); }
    var lamps = [], ground = 0; for (i = 0; i < 14; i++) lamps.push(i * 6);
    function glow(x1, y1, x2, y2, w, col, al) {
      ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(' + col + ',' + (al * .22) + ')'; ctx.lineWidth = w * 3.2;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      ctx.strokeStyle = 'rgba(' + col + ',' + al + ')'; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    }
    var last = 0;
    function frame(now) {
      if (!cv.isConnected) return;
      var dt = Math.min((now - last) / 1000 || .016, .05); last = now; if (still) dt = 0;
      speed += (goal - speed) * Math.min(1, dt * 3); ground = (ground + speed * dt) % 6;
      ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = 'rgba(5,6,15,' + (.32 - Math.min(.16, (speed - CRUISE) / 300)) + ')'; ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'lighter';
      var hg = ctx.createRadialGradient(W / 2, hy, 0, W / 2, hy, W * .5); hg.addColorStop(0, 'rgba(0,71,255,.16)'); hg.addColorStop(1, 'rgba(0,71,255,0)');
      ctx.fillStyle = hg; ctx.fillRect(0, 0, W, H);
      var k, z, s = speed / CRUISE;
      for (k = 0; k < 16; k++) {
        z = (k * 6 - ground + 96) % 96 + 1.5;
        var y1 = hy + CAM * f / z, y2 = hy + CAM * f / (z + 2.4);
        glow(W / 2, y1, W / 2, y2, Math.max(.6, .018 * f / z), '255,255,255', Math.min(.6, 6 / z));
      }
      [-1.08, 1.08].forEach(function (X) { glow(W / 2 + X * f / 1.5, hy + CAM * f / 1.5, W / 2 + X * f / 60, hy + CAM * f / 60, 1.2, '123,160,255', .35); });
      for (k = 0; k < lamps.length; k++) {
        z = (lamps[k] * 1 - ground + 84) % 84 + 1.5;
        [-1.5, 1.5].forEach(function (X) { var sx = W / 2 + X * f / z, sy = hy - (1.6 - CAM) * f / z, r = Math.min(4.5, Math.max(.8, .08 * f / z));
          ctx.fillStyle = 'rgba(0,226,151,' + Math.min(.9, 9 / z) + ')'; ctx.beginPath(); ctx.arc(sx, sy, r, 0, 6.3); ctx.fill(); });
      }
      cars.forEach(function (c) {
        c.z -= speed * c.v * dt; if (c.z < 1.2) { c.z = FAR * (.5 + Math.random() * .5); c.x = Math.sign(c.x) * (.22 + Math.random() * .6); }
        var z1 = c.z, z2 = c.z + .6 + s * s * 1.1, y1 = hy + (CAM - c.h) * f / z1, y2 = hy + (CAM - c.h) * f / z2;
        var w = Math.min(5, Math.max(.8, .028 * f / z1)); glow(W / 2 + c.x * f / z1, y1, W / 2 + c.x * f / z2, y2, w, c.c, Math.min(1, 14 / z1 + .25));
      });
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  },
  vars: [['CRUISE', 'Resting speed in units per second.'], ['BOOST', 'Speed while pressed.'], ['CAM', 'Camera height. Lower puts the viewer closer to the road.'], ['cars', 'Number and lane spread of the light streaks.'], ['rgba(5,6,15,.32)', 'Trail fade. Lower values leave longer streaks.']]
}

});
})();
