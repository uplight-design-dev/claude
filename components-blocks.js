/* Page blocks: larger sections you can drop into a page. */
Object.assign(window.ULComponents, {

'hero-57': {
  group: 'Blocks', title: 'Hero 57', wide: true, flush: true,
  desc: 'A centered hero over a full-width energy chart with a draggable time crosshair.',
  usage: 'Drag across the chart, or focus it and use the arrow keys, to move through the day. The readout above the crosshair updates for that moment. The numbers are sample data generated in the script.',
  html: `<section class="ul-hero">
  <div class="ul-hero-copy">
    <h3>Energy you can see, ready to act on.</h3>
    <p>Watch generation, usage and storage move through the day, then decide what happens next.</p>
    <div class="ul-hero-cta">
      <button type="button" class="ul-hero-btn">Get started</button>
      <button type="button" class="ul-hero-link">See how it works &rarr;</button>
    </div>
  </div>
  <div class="ul-hero-chart" tabindex="0" role="slider" aria-label="Time of day"
    aria-valuemin="0" aria-valuemax="1439" aria-valuenow="800">
    <div class="ul-hero-cross">
      <div class="ul-hero-readout"></div><i class="ul-hero-dot"></i>
    </div>
    <svg viewBox="0 0 1000 240" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="ul-h-fill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stop-color="#0047ff" stop-opacity=".28"/><stop offset="1" stop-color="#0047ff" stop-opacity="0"/>
        </linearGradient>
        <linearGradient id="ul-h-line" x1="0" x2="1"><stop offset="0" stop-color="#0047ff"/><stop offset="1" stop-color="#00e297"/></linearGradient>
      </defs>
      <path class="ul-h-grid" d="M0 60H1000M0 120H1000M0 180H1000"/>
      <path class="ul-h-use"/><path class="ul-h-area"/><path class="ul-h-gen"/>
    </svg>
    <div class="ul-hero-axis"><span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>24:00</span></div>
  </div>
  <p class="ul-hero-note">Sample data</p>
</section>`,
  css: `.ul-hero{padding:56px 24px 20px;text-align:center;background:var(--bg)}
.ul-hero-copy{max-width:560px;margin:0 auto}
.ul-hero h3{margin:0;font-size:clamp(30px,5.4vw,48px);line-height:1.04;font-weight:700;letter-spacing:-.035em;color:var(--text)}
.ul-hero-copy p{margin:16px auto 0;max-width:440px;font-size:16px;line-height:1.55}
.ul-hero-cta{display:flex;justify-content:center;align-items:center;gap:20px;margin-top:26px}
.ul-hero-btn,.ul-hero-link{font:inherit;font-size:14px;font-weight:500;cursor:pointer;border:0}
.ul-hero-btn{height:42px;padding:0 22px;border-radius:999px;background:var(--text);color:var(--bg);
  transition:transform .12s cubic-bezier(.23,1,.32,1)}
.ul-hero-btn:active{transform:scale(.96)}
.ul-hero-link{background:none;color:var(--text)}.ul-hero-link:hover{color:#0047ff}
.ul-hero-chart{position:relative;margin:52px -24px 0;height:290px;touch-action:none;cursor:ew-resize;outline-offset:-3px}
.ul-hero-chart svg{position:absolute;left:0;right:0;top:60px;width:100%;height:190px;overflow:visible}
.ul-h-grid{fill:none;stroke:var(--border);stroke-width:1;vector-effect:non-scaling-stroke}
.ul-h-gen{fill:none;stroke:url(#ul-h-line);stroke-width:3;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.ul-h-area{fill:url(#ul-h-fill);stroke:none}
.ul-h-use{fill:none;stroke:var(--borderStrong);stroke-width:2;stroke-dasharray:5 5;vector-effect:non-scaling-stroke}
.ul-hero-axis{position:absolute;left:24px;right:24px;bottom:0;display:flex;justify-content:space-between;
  font-size:11px;color:var(--muted);font-variant-numeric:tabular-nums}
.ul-hero-cross{position:absolute;top:0;bottom:24px;left:var(--x,55%);width:0;z-index:2;
  border-left:1px solid var(--borderStrong);pointer-events:none}
.ul-hero-dot{position:absolute;left:-6px;top:var(--y,50%);width:12px;height:12px;border-radius:99px;
  background:#0047ff;border:2px solid var(--bg);box-shadow:0 0 0 3px rgba(0,71,255,.25)}
.ul-hero-readout{position:absolute;top:0;left:0;transform:translateX(-50%);display:flex;gap:14px;
  padding:8px 14px;border-radius:12px;white-space:nowrap;background:var(--bg);
  border:1px solid var(--border);box-shadow:0 8px 24px rgba(10,10,30,.08);
  font-size:13px;font-weight:500;color:var(--text);font-variant-numeric:tabular-nums}
.ul-hero-readout small{font-weight:400;color:var(--muted);margin-left:3px}
.ul-hero-note{margin:10px 0 0;font-size:12px;color:var(--muted)}`,
  init: function hero57(root) {
    var chart = root.querySelector('.ul-hero-chart'), cross = chart.querySelector('.ul-hero-cross');
    var read = chart.querySelector('.ul-hero-readout'), svg = chart.querySelector('svg');
    var STEPS = 96, cap = 10, gen = [], use = [], bat = [], b = 72, i;
    for (i = 0; i <= STEPS; i++) {
      var h = i / 4;
      gen[i] = h > 6 && h < 19 ? 5.2 * Math.pow(Math.sin(Math.PI * (h - 6) / 13), 1.5) : 0;
      use[i] = 0.7 + 0.8 * Math.exp(-Math.pow((h - 7.5) / 1.3, 2)) + 1.3 * Math.exp(-Math.pow((h - 19) / 1.8, 2)) + 0.15 * Math.sin(h / 3.8);
      b = Math.min(100, Math.max(6, b + ((gen[i] - use[i]) * 0.25 / cap) * 100)); bat[i] = b;
    }
    var X = function (k) { return (k / STEPS * 1000).toFixed(1); }, Y = function (v) { return (230 - v / 6 * 200).toFixed(1); };
    var line = gen.map(function (v, k) { return (k ? 'L' : 'M') + X(k) + ' ' + Y(v); }).join('');
    svg.querySelector('.ul-h-gen').setAttribute('d', line);
    svg.querySelector('.ul-h-area').setAttribute('d', line + 'L1000 240L0 240Z');
    svg.querySelector('.ul-h-use').setAttribute('d', use.map(function (v, k) { return (k ? 'L' : 'M') + X(k) + ' ' + Y(v); }).join(''));
    var minute = 800;
    function set(m) {
      minute = Math.max(0, Math.min(1439, m));
      var f = minute / 1439 * STEPS, a = Math.floor(f), t = f - a, c = Math.min(a + 1, STEPS);
      var g = gen[a] + (gen[c] - gen[a]) * t, u = use[a] + (use[c] - use[a]) * t, p = bat[a] + (bat[c] - bat[a]) * t;
      var hh = Math.floor(minute / 60), mm = Math.floor(minute % 60);
      cross.style.setProperty('--x', (minute / 1439 * 100) + '%');
      cross.style.setProperty('--y', (60 + (230 - g / 6 * 200) * 190 / 240 - 6) + 'px');
      read.innerHTML = (hh < 10 ? '0' : '') + hh + ':' + (mm < 10 ? '0' : '') + mm +
        '<span>' + g.toFixed(1) + '<small>kW solar</small></span><span>' + u.toFixed(1) + '<small>kW home</small></span><span>' + Math.round(p) + '%<small>battery</small></span>';
      chart.setAttribute('aria-valuenow', Math.round(minute));
      var r = chart.getBoundingClientRect(), w = read.offsetWidth / 2, px = minute / 1439 * r.width;
      read.style.left = Math.max(w - px, Math.min(r.width - w - px, 0)) + 'px';   // keep the readout inside the chart
    }
    function fromEvent(e) { var r = chart.getBoundingClientRect(); set((e.clientX - r.left) / r.width * 1439); }
    var drag = false;
    chart.addEventListener('pointerdown', function (e) { drag = true; chart.setPointerCapture(e.pointerId); fromEvent(e); });
    chart.addEventListener('pointermove', function (e) { if (drag) fromEvent(e); });
    chart.addEventListener('pointerup', function () { drag = false; });
    chart.addEventListener('keydown', function (e) {
      var s = e.shiftKey ? 60 : 15;
      if (e.key === 'ArrowRight') { set(minute + s); e.preventDefault(); }
      if (e.key === 'ArrowLeft') { set(minute - s); e.preventDefault(); }
    });
    set(800);
  },
  vars: [['gen / use', 'Sample curves for generation and usage'], ['cap = 10', 'Battery size in kWh'], ['h3 and p', 'Headline and supporting text'], ['.ul-hero-btn / link', 'The two calls to action']]
},

'features-19': {
  group: 'Blocks', title: 'Features 19', wide: true, flush: true,
  desc: 'A sticky panel whose card changes as steps scroll past.',
  usage: 'Scroll inside the block. The steps move on the left while the panel stays pinned and swaps its card for the step in view. Add a step and a matching card with the same index.',
  html: `<section class="ul-feat">
  <div class="ul-feat-scroll">
    <header class="ul-feat-head">
      <h3>One brand, from brief to launch.</h3>
      <p>Every request stays linked to the work, so everyone sees where it stands.</p>
    </header>
    <div class="ul-feat-body">
      <div class="ul-feat-steps">
        <article class="ul-feat-step on" data-i="0"><h4>Start from the brand</h4>
          <p>Colors, type and logo rules are loaded before anything is made.</p></article>
        <article class="ul-feat-step" data-i="1"><h4>Build with Claude</h4>
          <p>Describe what you need and Claude drafts it using those rules.</p></article>
        <article class="ul-feat-step" data-i="2"><h4>Review and ship</h4>
          <p>Check the result against the brand, then publish with confidence.</p></article>
      </div>
      <div class="ul-feat-panel"><div class="ul-feat-frame">
        <div class="ul-feat-card on" data-i="0"><b>Brand loaded</b>
          <div class="ul-feat-chips"><i style="background:#00e297"></i><i style="background:#0047ff"></i><i style="background:#000f9f"></i><i style="background:#000"></i></div>
          <span>Palette and MarkOT ready</span></div>
        <div class="ul-feat-card" data-i="1"><b>Draft in progress</b>
          <div class="ul-feat-bar"><i></i></div><span>Landing page, version 1</span></div>
        <div class="ul-feat-card" data-i="2"><b>Ready to ship</b>
          <ul><li>Colors match</li><li>Type is MarkOT</li><li>Logo has clear space</li></ul></div>
      </div></div>
    </div>
  </div>
</section>`,
  css: `.ul-feat{background:var(--bg)}
.ul-feat-scroll{height:520px;overflow-y:auto;padding:0 28px;scroll-behavior:smooth}
.ul-feat-head{padding:36px 0 8px;max-width:520px;text-align:left}
.ul-feat-head h3{margin:0;font-size:clamp(24px,4vw,34px);line-height:1.1;font-weight:700;letter-spacing:-.03em;color:var(--text)}
.ul-feat-head p{margin:12px 0 0;font-size:15px}
.ul-feat-body{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:32px;align-items:start}
.ul-feat-step{min-height:360px;padding-top:56px;text-align:left;opacity:.4;transition:opacity .4s}
.ul-feat-step.on{opacity:1}
.ul-feat-step h4{margin:0 0 8px;font-size:20px;font-weight:600;letter-spacing:-.02em;color:var(--text)}
.ul-feat-step p{margin:0;max-width:300px;font-size:15px}
.ul-feat-panel{position:sticky;top:20px;padding:20px 0}
.ul-feat-frame{position:relative;height:360px;border-radius:18px;overflow:hidden;
  background:linear-gradient(145deg,#000f9f,#0047ff 55%,#00e297)}
.ul-feat-card{position:absolute;left:24px;right:24px;bottom:24px;display:flex;flex-direction:column;gap:12px;
  padding:18px;border-radius:16px;background:rgba(255,255,255,.94);color:#0d0d12;text-align:left;
  opacity:0;transform:translateY(16px);transition:opacity .4s,transform .5s cubic-bezier(.23,1,.32,1);pointer-events:none}
.ul-feat-card.on{opacity:1;transform:none}
.ul-feat-card b{font-size:15px;font-weight:600}.ul-feat-card span{font-size:13px;color:#5f5f6b}
.ul-feat-chips{display:flex;gap:8px}.ul-feat-chips i{width:34px;height:34px;border-radius:10px;border:1px solid rgba(0,0,0,.1)}
.ul-feat-bar{height:8px;border-radius:99px;background:#e6e6ea;overflow:hidden}
.ul-feat-bar i{display:block;width:62%;height:100%;border-radius:99px;background:linear-gradient(90deg,#0047ff,#00e297)}
.ul-feat-card ul{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:6px;font-size:13px;color:#2b2b35}
.ul-feat-card li::before{content:"";display:inline-block;width:8px;height:8px;margin-right:9px;border-radius:99px;background:#00e297}
@media(max-width:640px){.ul-feat-body{grid-template-columns:1fr}.ul-feat-panel{order:-1;top:0;z-index:2;background:var(--bg)}
  .ul-feat-frame{height:220px}.ul-feat-step{min-height:240px;padding-top:24px}}`,
  init: function features19(root) {
    var scroller = root.querySelector('.ul-feat-scroll');
    var steps = [].slice.call(root.querySelectorAll('.ul-feat-step'));
    var cards = [].slice.call(root.querySelectorAll('.ul-feat-card'));
    function show(i) {
      steps.forEach(function (s, k) { s.classList.toggle('on', k === i); });
      cards.forEach(function (c, k) { c.classList.toggle('on', k === i); });
    }
    function update() {
      var mid = scroller.getBoundingClientRect().top + scroller.clientHeight * 0.5, best = 0, bd = 1e9;
      steps.forEach(function (s, k) {
        var r = s.getBoundingClientRect(), d = Math.abs(r.top + 90 - mid);
        if (d < bd) { bd = d; best = k; }
      });
      show(best);
    }
    scroller.addEventListener('scroll', update, { passive: true });
    steps.forEach(function (s, k) { s.addEventListener('click', function () { scroller.scrollTo({ top: s.offsetTop - 120, behavior: 'smooth' }); }); });
    update();
  },
  vars: [['data-i', 'Index linking a step to its card'], ['.ul-feat-scroll height', 'Height of the scrolling area'], ['.ul-feat-frame', 'The pinned panel background'], ['min-height: 360px', 'Space each step occupies while scrolling']]
},

'ucc-register': {
  group: 'Blocks', title: 'UCC Register Now', wide: true,
  desc: 'A UCC early-registration block: frosted-glass blur-in, a glowing gradient button, a badge that follows the mouse, and a lava-lamp background.',
  usage: 'Scroll it into view to see the glass blur-in, or click the reload icon in the address bar. Use the expand icon to see it at full size. Hover the Register Now button for the white state and stronger glow, and move the mouse across the block to tilt the badge. It is built at 1440 px wide and scales down fluidly, so it is a desktop block. Set the link on the button, and remove the demo click handler in the script.',
  html: `<div class="ul-browser ul-reg-frame">
  <div class="ul-browser-bar"><i></i><i></i><i></i><button type="button" class="ul-reg-bbtn ul-reg-refresh" aria-label="Reload preview" title="Reload"><svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13.2 8A5.2 5.2 0 1 1 11.6 4.3"/><path d="M13.4 2.2v3.2h-3.2"/></svg></button><span>ucc.uplight.com</span><button type="button" class="ul-reg-bbtn" data-fullview aria-label="View full size" title="View full size"><svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.5 2.5h4v4M6.5 13.5h-4v-4M13.5 2.5 9 7M2.5 13.5 7 9"/></svg></button></div>
  <div class="ul-browser-body">
<section class="ul-reg">
  <div class="ul-reg-stage">

    <div class="ul-reg-lava" aria-hidden="true">
      <div class="ul-reg-lavag"><span class="ul-reg-blob" style="--w:760;--h:700;--x:880;--y:-120;--c:rgba(0,71,255,.42);--d:24s;--d2:40s;--dx:-140;--dy:120"></span>
        <span class="ul-reg-blob" style="--w:520;--h:560;--x:1040;--y:420;--c:rgba(0,15,159,.85);--d:30s;--d2:34s;--dx:-120;--dy:-90;--delay:-8s"></span>
        <span class="ul-reg-blob" style="--w:300;--h:300;--x:760;--y:140;--c:rgba(255,255,255,.07);--d:21s;--d2:29s;--dx:150;--dy:110;--delay:-5s"></span>
      </div>
      <div class="ul-reg-lavag"><span class="ul-reg-blob" style="--w:700;--h:640;--x:-180;--y:420;--c:rgba(0,15,159,.9);--d:28s;--d2:44s;--dx:160;--dy:-110;--delay:-12s"></span>
        <span class="ul-reg-blob" style="--w:460;--h:480;--x:140;--y:620;--c:rgba(0,71,255,.30);--d:26s;--d2:36s;--dx:130;--dy:90;--delay:-3s"></span>
        <span class="ul-reg-blob" style="--w:260;--h:260;--x:420;--y:760;--c:rgba(255,255,255,.05);--d:19s;--d2:31s;--dx:-110;--dy:-100;--delay:-15s"></span>
      </div>
    </div>

    <div class="ul-reg-veil" aria-hidden="true"></div>

    <p class="ul-reg-eyebrow">Something new this year...</p>

    <div class="ul-reg-headline" role="heading" aria-level="3">
      <span class="ul-reg-line ul-reg-line1">Be the first</span>
      <span class="ul-reg-line ul-reg-line2">Get the bling</span>
    </div>

    <div class="ul-reg-copy">
      <p class="ul-reg-ctitle">Early registration</p>
      <p class="ul-reg-cbody">A little extra shine for the early birds.<br>Be one of the first 10 people to register for UCC and we’ll have a limited-edition iridescent pin waiting for you at check-in.</p>
    </div>

    <div class="ul-reg-cta">
      <span class="ul-reg-bloom" aria-hidden="true"></span>
      <span class="ul-reg-glow" aria-hidden="true"></span>
      <a class="ul-reg-btn" href="#register"><span class="ul-reg-label">Register Now</span></a>
    </div>

    <div class="ul-reg-badge" aria-hidden="true">
      <div class="ul-reg-float"><div class="ul-reg-tilt">
        <img class="ul-reg-img" src="/assets/ucc-register-badge.webp" alt="" width="366" height="490"><span class="ul-reg-glare"></span>
      </div></div>
    </div>

  </div>
</section>
  </div>
</div>`,
  css: `/* Browser Window frame (same as the Browser Window component), body made edge to edge */
.ul-reg-frame .ul-browser-body{display:block;min-height:0;padding:0;background:none}
.ul-reg-frame .ul-reg{border-radius:0}
.ul-reg-bbtn{display:grid;place-items:center;flex:none;width:26px;height:26px;border:0;border-radius:7px;background:none;color:var(--muted);cursor:pointer;
  transition:background .15s,color .15s,transform .12s cubic-bezier(.23,1,.32,1)}
.ul-reg-bbtn:hover{background:var(--border);color:var(--text)}.ul-reg-bbtn:active{transform:scale(.92)}
.ul-reg-bbtn svg{transition:transform .6s cubic-bezier(.23,1,.32,1)}
.ul-reg-refresh.spin svg{transform:rotate(360deg)}
.ul-reg-refresh{margin-left:6px}
.fv .ul-reg-frame{border:0;border-radius:0}.fv .ul-reg-frame .ul-browser-bar{display:none}

@property --ul-ang{syntax:"<angle>";inherits:false;initial-value:0deg;}

.ul-reg{
  container-type:inline-size;
  position:relative;
  width:100%;
  aspect-ratio:1440/977;
  border-radius:20px;
  overflow:hidden;
  background:#000;
  font-family:"MarkOT",system-ui,sans-serif;
  text-align:left;
  color:#fff;
  isolation:isolate;
}
.ul-reg-stage{
  --ul-u:calc(100cqw / 1440);            
  position:absolute;inset:0;
}
.ul-reg *{box-sizing:border-box;margin:0}
.ul-reg p{color:inherit}


.ul-reg-lava{position:absolute;inset:0;z-index:0;overflow:hidden;opacity:var(--lava-opacity,.42)}
.ul-reg-lavag{position:absolute;inset:0;filter:blur(calc(100*var(--ul-u)))}
.ul-reg-blob{
  position:absolute;
  width:calc(var(--w)*var(--ul-u));height:calc(var(--h)*var(--ul-u));
  left:calc(var(--x)*var(--ul-u));top:calc(var(--y)*var(--ul-u));
  background:var(--c);
  mix-blend-mode:screen;
  border-radius:30% 30% 30% 30% / 30% 30% 30% 30%;   
  animation:
    ulRegMorph var(--d,26s) ease-in-out infinite alternate,
    ulRegDrift var(--d2,38s) ease-in-out infinite alternate;
  animation-delay:var(--delay,0s);
  will-change:transform,border-radius;
}
@keyframes ulRegMorph{
  0%  {border-radius:30% 30% 30% 30% / 30% 30% 30% 30%}
  25% {border-radius:62% 38% 55% 45% / 48% 62% 38% 52%}
  50% {border-radius:45% 55% 38% 62% / 60% 40% 60% 40%}
  75% {border-radius:34% 66% 62% 38% / 38% 56% 44% 62%}
  100%{border-radius:50% 50% 50% 50% / 50% 50% 50% 50%}
}
@keyframes ulRegDrift{
  0%  {transform:translate3d(0,0,0) rotate(0deg) scale(1)}
  33% {transform:translate3d(calc(var(--dx)*var(--ul-u)),calc(var(--dy)*-0.6*var(--ul-u)),0) rotate(60deg) scale(1.12)}
  66% {transform:translate3d(calc(var(--dx)*-0.5*var(--ul-u)),calc(var(--dy)*var(--ul-u)),0) rotate(130deg) scale(.92)}
  100%{transform:translate3d(calc(var(--dx)*0.4*var(--ul-u)),calc(var(--dy)*-1*var(--ul-u)),0) rotate(200deg) scale(1.08)}
}


.ul-reg-veil{
  position:absolute;inset:0;z-index:1;pointer-events:none;
  -webkit-backdrop-filter:blur(calc(38*var(--ul-u))) saturate(1.5);
  backdrop-filter:blur(calc(38*var(--ul-u))) saturate(1.5);
  background:
    linear-gradient(115deg,rgba(255,255,255,.16),rgba(255,255,255,.03) 45%,rgba(0,71,255,.10));
  border-radius:inherit;
}
.ul-reg-veil::after{ 
  content:"";position:absolute;inset:-20% auto -20% -40%;width:35%;
  background:linear-gradient(100deg,transparent,rgba(255,255,255,.22),transparent);
  transform:skewX(-14deg);filter:blur(calc(10*var(--ul-u)));opacity:0;
}


.ul-reg-eyebrow,.ul-reg-headline,.ul-reg-copy,.ul-reg-cta,.ul-reg-badge{position:absolute;z-index:2}

.ul-reg-eyebrow{
  left:calc(540*var(--ul-u));top:calc(158*var(--ul-u));
  font-weight:500;font-size:calc(14*var(--ul-u));line-height:1.3;
  letter-spacing:calc(5.6*var(--ul-u));text-transform:uppercase;white-space:nowrap;
}

.ul-reg-headline{
  left:0;top:calc(242*var(--ul-u));
  font-weight:700;text-transform:uppercase;
  font-size:calc(var(--hl-size,109.5)*var(--ul-u));
  line-height:calc(104*var(--ul-u));
  letter-spacing:var(--hl-track,0);
  white-space:nowrap;
}
.ul-reg-line{display:block;will-change:transform,filter,opacity}
.ul-reg-line1{margin-left:calc(220*var(--ul-u))}
.ul-reg-line2{margin-left:calc(367*var(--ul-u))}

.ul-reg-copy{left:calc(367*var(--ul-u));top:calc(507*var(--ul-u));width:calc(392*var(--ul-u))}
.ul-reg-ctitle{font-weight:700;font-size:calc(18*var(--ul-u));line-height:1.4}
.ul-reg-cbody{margin-top:calc(14*var(--ul-u));font-weight:450;font-size:calc(16*var(--ul-u));line-height:1.4}


.ul-reg-cta{left:calc(366*var(--ul-u));top:calc(665*var(--ul-u));width:calc(175.33*var(--ul-u));height:calc(57.76*var(--ul-u))}
.ul-reg-btn{
  position:relative;display:flex;align-items:center;justify-content:center;
  width:100%;height:100%;border-radius:99px;
  background:#000;color:#fff;text-decoration:none;
  font-weight:500;font-size:calc(18*var(--ul-u));line-height:calc(23*var(--ul-u));
  box-shadow:inset 0 0 0 1px rgba(255,255,255,.14);
  transition:background-color .4s ease,color .4s ease,box-shadow .4s ease,transform .4s cubic-bezier(.2,.7,.2,1);
  z-index:2;
}
.ul-reg-label{position:relative}
.ul-reg-glow,.ul-reg-bloom{
  position:absolute;border-radius:99px;pointer-events:none;z-index:1;
  background:conic-gradient(from var(--ul-ang),
    #0047ff 0%,#7c38ff 14%,#f828ff 26%,#7c85cb 40%,#00e297 54%,#0071e5 78%,#0047ff 100%);
  animation:ulRegSpin 7s linear infinite;
  transition:inset .5s cubic-bezier(.2,.7,.2,1),filter .5s ease,opacity .5s ease,transform .5s ease;
}
.ul-reg-glow{inset:calc(1*var(--ul-u)) calc(4*var(--ul-u)) calc(-2*var(--ul-u));filter:blur(calc(11.5*var(--ul-u)));opacity:.95}
.ul-reg-bloom{inset:calc(-6*var(--ul-u));filter:blur(calc(34*var(--ul-u)));opacity:.0;z-index:0}
@keyframes ulRegSpin{to{--ul-ang:360deg}}

.ul-reg-btn:hover,.ul-reg-btn:focus-visible{background:#fff;color:#0047ff;box-shadow:inset 0 0 0 1px rgba(255,255,255,.9);transform:translateY(calc(-1*var(--ul-u)))}
.ul-reg-cta:hover .ul-reg-glow,.ul-reg-cta:focus-within .ul-reg-glow{inset:calc(-7*var(--ul-u));filter:blur(calc(20*var(--ul-u)));opacity:1;animation-duration:3.2s}
.ul-reg-cta:hover .ul-reg-bloom,.ul-reg-cta:focus-within .ul-reg-bloom{opacity:.65;inset:calc(-18*var(--ul-u))}
.ul-reg-btn:focus-visible{outline:2px solid #fff;outline-offset:4px}


.ul-reg-badge{left:calc(731*var(--ul-u));top:calc(381*var(--ul-u));width:calc(366*var(--ul-u));height:calc(490*var(--ul-u));perspective:calc(1000*var(--ul-u))}
.ul-reg-float{width:100%;height:100%;animation:ulRegFloat 9s ease-in-out infinite alternate}
.ul-reg-tilt{
  width:100%;height:100%;transform-style:preserve-3d;
  transform-origin:50% 50%;   /* turns around the middle of the badge */
  transform:translate3d(var(--tx,0),var(--ty,0),0) rotateZ(var(--rz,0deg)) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));
  will-change:transform;
}
.ul-reg-glare{position:absolute;inset:0;pointer-events:none;mix-blend-mode:normal;opacity:var(--so,.5);
  background:
    radial-gradient(circle at var(--gx,50%) var(--gy,30%),rgba(255,255,255,.8),rgba(255,255,255,0) 46%),
    linear-gradient(112deg,transparent calc(var(--sx,50%) - 20%),rgba(120,200,255,.5) calc(var(--sx,50%) - 8%),rgba(255,255,255,1) var(--sx,50%),rgba(255,160,235,.5) calc(var(--sx,50%) + 8%),transparent calc(var(--sx,50%) + 20%));
  -webkit-mask:url(/assets/ucc-register-badge.webp) center/100% 100% no-repeat;mask:url(/assets/ucc-register-badge.webp) center/100% 100% no-repeat}
.ul-reg-img{display:block;width:100%;height:100%;object-fit:cover;pointer-events:none;
  filter:drop-shadow(0 calc(26*var(--ul-u)) calc(34*var(--ul-u)) rgba(0,0,0,.55))}
@keyframes ulRegFloat{from{transform:translateY(calc(-4*var(--ul-u))) rotate(-.4deg)}to{transform:translateY(calc(6*var(--ul-u))) rotate(.5deg)}}


.ul-reg.is-armed .ul-reg-eyebrow,
.ul-reg.is-armed .ul-reg-line,
.ul-reg.is-armed .ul-reg-copy,
.ul-reg.is-armed .ul-reg-cta,
.ul-reg.is-armed .ul-reg-badge{opacity:0;filter:blur(calc(22*var(--ul-u)));transform:translateY(calc(26*var(--ul-u))) scale(.985)}
.ul-reg.is-armed .ul-reg-badge{transform:translateY(calc(40*var(--ul-u))) scale(.92)}

.ul-reg.is-armed .ul-reg-veil{opacity:1}
.ul-reg.is-in .ul-reg-veil{animation:ulRegVeilOut 1.9s cubic-bezier(.4,0,.2,1) forwards}
.ul-reg.is-in .ul-reg-veil::after{animation:ulRegSheen 1.8s .1s cubic-bezier(.4,0,.2,1) forwards}
@keyframes ulRegVeilOut{
  0%{opacity:1;-webkit-backdrop-filter:blur(calc(38*var(--ul-u))) saturate(1.5);backdrop-filter:blur(calc(38*var(--ul-u))) saturate(1.5)}
  100%{opacity:0;-webkit-backdrop-filter:blur(0) saturate(1);backdrop-filter:blur(0) saturate(1);visibility:hidden}
}
@keyframes ulRegSheen{0%{left:-40%;opacity:0}20%{opacity:1}100%{left:120%;opacity:0}}

.ul-reg.is-in .ul-reg-eyebrow,
.ul-reg.is-in .ul-reg-line,
.ul-reg.is-in .ul-reg-copy,
.ul-reg.is-in .ul-reg-cta,
.ul-reg.is-in .ul-reg-badge{
  animation:ulRegGlassIn 1.25s cubic-bezier(.2,.7,.2,1) both;
  animation-delay:var(--in,0s);
}
.ul-reg.is-in .ul-reg-eyebrow{--in:.15s}
.ul-reg.is-in .ul-reg-line1{--in:.3s}
.ul-reg.is-in .ul-reg-line2{--in:.45s}
.ul-reg.is-in .ul-reg-badge{--in:.55s;animation-name:ulRegGlassInBadge;animation-duration:1.6s}
.ul-reg.is-in .ul-reg-copy{--in:.7s}
.ul-reg.is-in .ul-reg-cta{--in:.9s}
@keyframes ulRegGlassIn{
  from{opacity:0;filter:blur(calc(22*var(--ul-u)));transform:translateY(calc(26*var(--ul-u))) scale(.985)}
  60%{opacity:1}
  to{opacity:1;filter:blur(0);transform:none}
}
@keyframes ulRegGlassInBadge{
  from{opacity:0;filter:blur(calc(28*var(--ul-u)));transform:translateY(calc(40*var(--ul-u))) scale(.92)}
  60%{opacity:1}
  to{opacity:1;filter:blur(0);transform:none}
}

@media (prefers-reduced-motion:reduce){
  .ul-reg-blob,.ul-reg-float,.ul-reg-glow,.ul-reg-bloom{animation:none}
  .ul-reg.is-armed .ul-reg-eyebrow,.ul-reg.is-armed .ul-reg-line,.ul-reg.is-armed .ul-reg-copy,
  .ul-reg.is-armed .ul-reg-cta,.ul-reg.is-armed .ul-reg-badge{opacity:1;filter:none;transform:none}
  .ul-reg.is-in *{animation-duration:.01s!important;animation-delay:0s!important}
  .ul-reg-veil{display:none}
}`,
  init: function uccRegister(root) {
    var sec = root.querySelector('.ul-reg'), badge = root.querySelector('.ul-reg-badge'), tilt = root.querySelector('.ul-reg-tilt');
    var stage = root.querySelector('.ul-reg-stage'), img = root.querySelector('.ul-reg-img'), refresh = root.querySelector('.ul-reg-refresh');
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var visible = false, seen = false, raf = 0, last = 0, runId = 0;

    /* Hold everything hidden behind the frosted veil until fonts and the badge image are ready, then play. */
    sec.classList.add('is-armed');
    function ready() {
      var f = ['400 16px MarkOT', '500 16px MarkOT', '700 16px MarkOT'].map(function (x) { return document.fonts.load(x); });
      var i = img.decode ? img.decode().catch(function () {}) : Promise.resolve();
      return Promise.all(f.concat([i, document.fonts.ready])).catch(function () {});
    }
    function play() {
      var id = ++runId;
      ready().then(function () {
        requestAnimationFrame(function () { requestAnimationFrame(function () {
          if (id === runId && sec.isConnected) sec.classList.add('is-in');
        }); });
      });
    }
    var io = new IntersectionObserver(function (entries) {
      if (!sec.isConnected) { io.disconnect(); return; }
      entries.forEach(function (e) {
        visible = e.isIntersecting;
        if (visible && !seen) { seen = true; play(); }
      });
    }, { threshold: 0.25 });
    io.observe(sec);

    /* Reload icon in the address bar: play the entrance again. */
    if (refresh) refresh.addEventListener('click', function () {
      refresh.classList.remove('spin'); void refresh.offsetWidth; refresh.classList.add('spin');
      runId++; sec.classList.remove('is-in'); void sec.offsetWidth; play();
    });
    var demo = root.querySelector('.ul-reg-bbtn[data-fullview]');
    if (demo) demo.addEventListener('click', function (e) { e.preventDefault(); });
    root.querySelector('.ul-reg-btn').addEventListener('click', function (e) { e.preventDefault(); });  // demo only: remove in production

    /* Badge: a spring that turns around its middle to face the pointer. */
    var P = { rx: 0, ry: 0, rz: 0, tx: 0, ty: 0 }, V = { rx: 0, ry: 0, rz: 0, tx: 0, ty: 0 }, T = { rx: 0, ry: 0, rz: 0, tx: 0, ty: 0 };
    var K = 46, C = 6.5;                       // stiffness and damping: lower damping = more swing
    var px = 0, py = 0;
    function step(now) {
      raf = 0;
      if (!sec.isConnected || !visible) return;
      var dt = Math.min(0.034, (now - last) / 1000 || 0.016); last = now;
      var u = stage.getBoundingClientRect().width / 1440, busy = false;
      for (var k in P) {
        V[k] += (K * (T[k] - P[k]) - C * V[k]) * dt;
        P[k] += V[k] * dt;
        if (Math.abs(V[k]) > 0.02 || Math.abs(T[k] - P[k]) > 0.02) busy = true;
      }
      tilt.style.setProperty('--rx', P.rx.toFixed(2) + 'deg');
      tilt.style.setProperty('--ry', P.ry.toFixed(2) + 'deg');
      tilt.style.setProperty('--rz', P.rz.toFixed(2) + 'deg');
      tilt.style.setProperty('--tx', (P.tx * u).toFixed(1) + 'px');
      tilt.style.setProperty('--ty', (P.ty * u).toFixed(1) + 'px');
      tilt.style.setProperty('--gx', (50 + P.ry * 2.2) + '%');
      tilt.style.setProperty('--gy', (30 - P.rx * 2.6) + '%');
      tilt.style.setProperty('--sx', (50 + P.ry * 1.7 - P.rx * 0.8 + P.rz * 1.0).toFixed(1) + '%');            // shine band sweeps across as it turns
      tilt.style.setProperty('--so', Math.min(1, 0.4 + (Math.abs(V.ry) + Math.abs(V.rx) + Math.abs(V.rz)) * 0.012 + (Math.abs(P.ry) + Math.abs(P.rx)) * 0.015).toFixed(2));
      if (busy) raf = requestAnimationFrame(step);
    }
    function kick() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(step); } }
    if (reduce) return;
    sec.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;
      var r = sec.getBoundingClientRect(), b = badge.getBoundingClientRect();
      var nx = Math.max(-1, Math.min(1, (e.clientX - (b.left + b.width / 2)) / (r.width * 0.5)));    // pointer relative to the badge
      var ny = Math.max(-1, Math.min(1, (e.clientY - (b.top + b.height / 2)) / (r.height * 0.5)));
      T.ry = nx * 26; T.rx = -ny * 18; T.rz = nx * 4; T.tx = nx * 14; T.ty = ny * 6;                // degrees and design px
      V.rz += Math.max(-40, Math.min(40, (e.clientX - px) * 0.9)) * (px ? 1 : 0);                   // swing from pointer speed
      V.ry += Math.max(-30, Math.min(30, (e.clientX - px) * 0.5)) * (px ? 1 : 0);
      V.rx += Math.max(-30, Math.min(30, (e.clientY - py) * -0.5)) * (px ? 1 : 0);
      px = e.clientX; py = e.clientY;
      kick();
    });
    sec.addEventListener('pointerleave', function () { T.rx = T.ry = T.rz = T.tx = T.ty = 0; px = py = 0; kick(); });
  },
  vars: [['--lava-opacity', 'Strength of the lava-lamp background (default .42)'], ['--hl-size', 'Headline size at 1440 px wide (default 109.5)'], ['.ul-reg-blob', 'Each blurred blob: size, position, colour and speed are set in its style'], ['EASE', 'How slowly the badge follows the mouse (lower is slower)'], ['.ul-reg-glow', 'The gradient glow behind the button'], ['.ul-reg-img', 'The badge image, assets/ucc-register-badge.webp']]
},

});
