/* Demand Stack Simulator: a Labs block that shows how Save, Shift and Dispatch reshape a utility's load.
   One component, two sizes. In a Labs page it renders as the compact preview (data-mode="preview").
   The standalone page at /demand-stack-simulator/ mounts the same code with data-mode="full".
   Inputs come from the V1 Demand Stack Simulator Data Model workbook: the 2025 hourly load is in
   /demand-stack-simulator/data.js, the program assumptions are in PROGS below.
   It is built from other Labs components: Browser Window (frame), Gooey Nav (day type),
   Spring Check (every on/off switch), Chroma Card (cards) and Border Glow (headline number). */
Object.assign(window.ULComponents, {

'demand-stack-simulator': {
  group: 'Blocks', title: 'Demand Stack Simulator', wide: true, flush: true,
  desc: 'Switch Energy Efficiency, Rates and Demand Management on and off and watch a representative PJM utility reshape its peak.',
  usage: 'This is the compact preview. Pick a peak day, an average day or the annual load duration curve, switch each layer on or off, set it to Low, Target or High, and drag across the chart. <b>Open the full simulator</b> for per-program switches, the event length, the grid services value basis, EV managed charging and every assumption. It composes Browser Window, Gooey Nav, Spring Check, Chroma Card and Border Glow, so copy those too, plus <code>/demand-stack-simulator/data.js</code> (the 2025 hourly load). Program values come from the V1 Demand Stack Simulator Data Model.',
  html: `<section class="ul-sim" data-mode="preview">
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
  <filter id="ul-goo"><feGaussianBlur in="SourceGraphic" stdDeviation="8" result="b"/>
  <feColorMatrix in="b" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -8" result="g"/>
  <feBlend in="SourceGraphic" in2="g"/></filter>
  <linearGradient id="ul-sim-line" x1="0" x2="1"><stop offset="0" stop-color="#0047ff"/><stop offset="1" stop-color="#00e297"/></linearGradient>
  <linearGradient id="ul-sim-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#0047ff" stop-opacity=".2"/><stop offset="1" stop-color="#0047ff" stop-opacity="0"/></linearGradient>
</defs></svg>
<div class="ul-browser-bar ul-sim-bar"><i></i><i></i><i></i><span>uplight.com/demand-stack-simulator</span>
  <a class="ctl sm" data-cta href="/demand-stack-simulator/" target="_blank" rel="noopener">Open the full simulator &#8599;</a></div>
<div class="ul-sim-body">
  <header class="ul-sim-top">
    <div class="ul-sim-title">
      <small>Representative PJM utility &middot; 2.8M customers</small>
      <h3>Demand Stack Simulator</h3>
      <p>Save, Shift and Dispatch work together to lower and reshape the peak. Turn each layer on or off to see what it adds.</p>
    </div>
    <nav class="ul-goo" aria-label="Day type">
      <div class="ul-goo-fx" aria-hidden="true"><span class="ul-goo-tail"></span><span class="ul-goo-blob"></span></div>
      <ul>
        <li><button type="button" class="on" data-day="winter">Winter peak</button></li>
        <li><button type="button" data-day="summer">Summer peak</button></li>
        <li><button type="button" data-day="avg">Average</button></li>
        <li><button type="button" data-day="annual">Annual</button></li>
      </ul>
    </nav>
  </header>

  <div class="ul-sim-kpis">
    <div class="ul-bg-card ul-sim-hero"><span class="ul-bg-edge" aria-hidden="true"></span>
      <small>Peak reduction</small><strong><span data-k="red">0</span> <i>MW</i></strong><p data-k="redsub"></p></div>
    <div class="ul-card"><small>Peak demand</small><strong data-k="after"></strong><p data-k="before"></p></div>
    <div class="ul-card ul-sim-xprev"><small>Dispatchable capacity</small><strong data-k="dr"></strong><p data-k="drsub"></p></div>
    <div class="ul-card"><small>Avoided-cost value</small><strong data-k="val"></strong><p data-k="valsub"></p></div>
  </div>

  <div class="ul-sim-main">
    <div class="ul-sim-left">
    <div class="ul-sim-chartcard">
      <div class="ul-sim-legend">
        <span class="lb"><i></i>Baseline load (2025)</span>
        <span class="ls"><i></i>With Demand Stack</span>
        <span class="le"><i></i>Dispatch window</span>
        <span class="lc" data-k="chartnote"></span>
      </div>
      <div class="ul-sim-chart" tabindex="0" role="slider" aria-label="Hour of day" aria-valuemin="0" aria-valuemax="23" aria-valuenow="7">
        <div class="ul-sim-plot">
          <div class="ul-sim-y"></div>
          <svg viewBox="0 0 1000 260" preserveAspectRatio="none" aria-hidden="true">
            <path class="ul-sim-ev"/>
            <g class="ul-sim-gridg"></g>
            <path class="ul-sim-gap"/><path class="ul-sim-area"/><path class="ul-sim-base"/><path class="ul-sim-stack"/>
          </svg>
          <span class="ul-sim-evl"></span>
          <div class="ul-sim-cross"><div class="ul-sim-read"></div><i class="ul-sim-dot"></i></div>
        </div>
        <div class="ul-sim-x"></div>
      </div>
    </div>
    <div class="ul-sim-full">
      <div class="ul-sim-ctl">
        <div><b>Event length</b><div class="ul-sim-seg" data-seg="evLen"><button type="button" data-v="2" class="on">2 hr</button><button type="button" data-v="3">3 hr</button><button type="button" data-v="4">4 hr</button></div>
          <small>Each customer is called once, for this long. Utilities see the most success with 2-hour events. They can be lengthened, and per-device capacity drops as events get longer.</small></div>
        <div><b>Grid services value basis</b><div class="ul-sim-seg" data-seg="basis"><button type="button" data-v="team" class="on">Simplified assumptions</button><button type="button" data-v="gs">Grid services calc</button></div>
          <small data-k="basisnote"></small></div>
      </div>
      <div class="ul-sim-evcard" hidden>
        <h4 class="ul-sim-h">EV managed charging</h4>
        <div class="ul-sim-evplot"><svg viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true"><g class="ev-grid"></g><path class="ev-b"/><path class="ev-m"/></svg>
          <div class="ul-sim-evy"></div></div>
        <div class="ul-sim-x ul-sim-evx"><span>12 AM</span><span>6 AM</span><span>12 PM</span><span>6 PM</span><span>12 AM</span></div>
        <p class="ul-sim-evnote" data-k="evnote"></p>
      </div>
      <h4 class="ul-sim-h">Where the reduction comes from</h4>
      <div class="ul-sim-bars"></div>
    </div>
    </div>
    <div class="ul-sim-layers"></div>
  </div>

  <p class="ul-sim-prev"><a data-cta href="/demand-stack-simulator/" target="_blank" rel="noopener">Open the full simulator &rarr;</a> for per-program switches, event length, grid services value and every assumption.</p>

  <div class="ul-sim-full">
    <h4 class="ul-sim-h">Tune the model</h4>
    <p class="ul-sim-fine" style="margin:0 0 12px">These start at the workbook's values. Move them to test the realism adjustments the research suggests.</p>
    <div class="ul-sim-ass">
      <label>Opt-out thermostat event override <output data-o="override"></output>
        <input type="range" min="0" max="30" step="1" value="0" data-a="override"><small>Share of OEM opt-out customers who override an event. Published measurements run from about 15% to above 20%. Opt-out BDR already nets participation in its enrollment (67% enrolled x 53% per event).</small></label>
      <label>Default-rate response <output data-o="defResp"></output>
        <input type="range" min="30" max="100" step="5" value="100" data-a="defResp"><small>How much of a 5% reduction a default-enrolled customer delivers. Research shows default customers respond less than opt-in customers.</small></label>
      <label>Overlap haircut per extra residential program <output data-o="overlap"></output>
        <input type="range" min="0" max="20" step="1" value="0" data-a="overlap"><small>A customer in two programs is counted once. Capped at 30%.</small></label>
    </div>

    <h4 class="ul-sim-h">Programs and assumptions</h4>
    <div class="ul-sim-tblwrap"><div class="ul-sim-tbl"></div></div>

    <div class="ul-sim-two">
      <div><h4 class="ul-sim-h">Sources</h4><ul class="ul-sim-refs"></ul></div>
      <div><h4 class="ul-sim-h">Open before V1 sign-off</h4><ul class="ul-sim-open"></ul></div>
    </div>
    <p class="ul-sim-fine">Representative PJM utility: 2025 EIA-930 hourly demand and the customer counts in the data model. Dollar values are gross avoided costs from the workbook, before program cost. Energy efficiency has no dollar value in the workbook yet, so it is left out of the dollar total.</p>
  </div>
</div>
</section>`,
  css: `.ul-sim{display:block;color:var(--text);background:var(--bg);text-align:left;font-size:14px;line-height:1.5}
.ul-sim *{box-sizing:border-box}
.ul-sim[data-mode=preview]{border:1px solid var(--border);border-radius:12px;overflow:hidden}
.ul-sim[data-mode=full] .ul-sim-bar,.ul-sim[data-mode=preview] .ul-sim-full,.ul-sim[data-mode=full] .ul-sim-prev{display:none}
.ul-sim-bar .ctl{margin-left:auto;text-decoration:none;flex:none}
.ul-sim-bar span{max-width:340px}
.ul-sim-body{display:grid;grid-template-columns:minmax(0,1fr);gap:20px;padding:24px;min-width:0}
.ul-sim-top>*,.ul-sim-main>*,.ul-sim-kpis>*{min-width:0}
.ul-sim[data-mode=full] .ul-sim-body{padding:0;gap:24px}
.ul-sim-top{display:flex;align-items:flex-end;justify-content:space-between;gap:16px 24px;flex-wrap:wrap}
.ul-sim-title{max-width:560px}
.ul-sim-title small{display:block;font-size:12px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.ul-sim-title h3{margin:6px 0 0;font-size:30px;line-height:1.05;font-weight:700;letter-spacing:-.03em}
.ul-sim[data-mode=full] .ul-sim-title h3{font-size:clamp(34px,5vw,52px)}
.ul-sim-title p{margin:10px 0 0;font-size:15px;line-height:1.55;color:var(--muted)}
.ul-sim .ul-goo{margin:0}
.ul-sim-kpis{display:grid;grid-template-columns:1.3fr repeat(3,minmax(0,1fr));gap:12px}
.ul-sim[data-mode=preview] .ul-sim-kpis{grid-template-columns:1.2fr repeat(2,minmax(0,1fr))}
.ul-sim[data-mode=preview] .ul-sim-xprev{display:none}
.ul-sim .ul-card{padding:18px;border-radius:14px}
.ul-sim .ul-card>small,.ul-sim .ul-bg-card>small{position:relative;display:block;font-size:12px;font-weight:500;letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}
.ul-sim .ul-card>strong{position:relative;display:block;margin:8px 0 4px;font-size:28px;line-height:1.05;font-weight:700;letter-spacing:-.03em;font-variant-numeric:tabular-nums}
.ul-sim .ul-card>strong i{font-size:15px;font-style:normal;font-weight:500;color:var(--muted);letter-spacing:0}
.ul-sim .ul-card>p{font-size:13px;line-height:1.45;color:var(--muted)}
.ul-sim .ul-bg-card.ul-sim-hero{max-width:none;margin:0;padding:18px;border-radius:14px}
.ul-sim .ul-bg-card>small{color:#00e297}
.ul-sim .ul-bg-card>strong{position:relative;display:block;margin:8px 0 4px;font-size:40px;line-height:1;font-weight:700;letter-spacing:-.035em;font-variant-numeric:tabular-nums}
.ul-sim .ul-bg-card>strong i{font-size:16px;font-style:normal;font-weight:500;color:rgba(255,255,255,.65);letter-spacing:0}
.ul-sim .ul-bg-card>p{position:relative;font-size:13px;line-height:1.45;color:rgba(255,255,255,.7)}
.ul-sim-main{display:grid;grid-template-columns:minmax(0,1.55fr) minmax(0,1fr);gap:16px;align-items:start}
.ul-sim-left{display:grid;gap:8px;min-width:0}
.ul-sim-left .ul-sim-full{padding:0 2px}
.ul-sim-chartcard{padding:18px 18px 12px;border:1px solid var(--border);border-radius:14px;background:var(--bg)}
.ul-sim-legend{display:flex;flex-wrap:wrap;gap:6px 18px;font-size:12.5px;color:var(--muted)}
.ul-sim-legend span{display:inline-flex;align-items:center;gap:7px}
.ul-sim-legend i{width:18px;height:0;border-top:2px solid}
.ul-sim-legend .lb i{border-top:2px dashed var(--muted)}
.ul-sim-legend .ls i{border-image:linear-gradient(90deg,#0047ff,#00e297) 1;border-top-width:3px}
.ul-sim-legend .le i{width:14px;height:10px;border:0;border-radius:3px;background:rgba(0,71,255,.14)}
.ul-sim-legend .lc{flex-basis:100%;font-size:12px}
.ul-sim-legend .lc:empty{display:none}
.ul-sim-chart{position:relative;height:330px;margin-top:14px;touch-action:none;cursor:ew-resize;outline-offset:2px;border-radius:8px}
.ul-sim[data-mode=full] .ul-sim-chart{height:340px}
.ul-sim-plot{position:absolute;left:50px;right:6px;top:34px;bottom:24px}
.ul-sim-plot svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.ul-sim-y span{position:absolute;right:calc(100% + 8px);transform:translateY(-50%);font-size:11px;color:var(--muted);font-variant-numeric:tabular-nums;white-space:nowrap}
.ul-sim-gridg path{fill:none;stroke:var(--border);stroke-width:1;vector-effect:non-scaling-stroke}
.ul-sim-ev{fill:rgba(0,71,255,.08)}
.ul-sim-gap{fill:rgba(0,226,151,.22);stroke:none}
.ul-sim-area{fill:url(#ul-sim-fill);stroke:none}
.ul-sim-base{fill:none;stroke:var(--muted);stroke-width:2;stroke-dasharray:5 5;vector-effect:non-scaling-stroke}
.ul-sim-stack{fill:none;stroke:url(#ul-sim-line);stroke-width:3;stroke-linejoin:round;stroke-linecap:round;vector-effect:non-scaling-stroke}
.ul-sim-evl{position:absolute;top:-18px;font-size:11px;font-weight:500;color:var(--accent);white-space:nowrap;pointer-events:none}
.ul-sim-x{position:absolute;left:50px;right:6px;bottom:0;display:flex;justify-content:space-between;font-size:11px;color:var(--muted)}
.ul-sim-cross{position:absolute;top:0;bottom:0;left:var(--x,30%);width:0;border-left:1px solid var(--borderStrong);pointer-events:none}
.ul-sim-dot{position:absolute;left:-6px;top:var(--y,50%);width:12px;height:12px;margin-top:-6px;border-radius:99px;background:#0047ff;border:2px solid var(--bg);box-shadow:0 0 0 3px rgba(0,71,255,.25)}
.ul-sim-read{position:absolute;top:-34px;left:0;transform:translateX(-50%);display:flex;gap:12px;padding:6px 12px;border-radius:12px;white-space:nowrap;background:var(--bg);border:1px solid var(--border);box-shadow:0 8px 24px rgba(10,10,30,.08);font-size:12.5px;font-weight:500;font-variant-numeric:tabular-nums;z-index:2}
.ul-sim-read small{font-weight:400;color:var(--muted);margin-left:3px}
.ul-sim-read em{font-style:normal;color:#00a86f}
.ul-sim-layers{display:grid;gap:12px}
.ul-sim-layer.ul-card{padding:16px 18px}
.ul-sim-lh{display:flex;align-items:center;justify-content:space-between;gap:10px}
.ul-sim-lmw{position:relative;font-size:18px;font-weight:700;letter-spacing:-.02em;font-variant-numeric:tabular-nums;white-space:nowrap}
.ul-sim-lmw i{font-size:12px;font-style:normal;font-weight:500;color:var(--muted);margin-left:2px}
.ul-sim-ld{position:relative;margin:2px 0 10px 34px;font-size:13px;line-height:1.45;color:var(--muted)}
.ul-sim-ld b{font-weight:700;letter-spacing:.06em;text-transform:uppercase;font-size:11px;background:linear-gradient(90deg,#0047ff,#00e297);-webkit-background-clip:text;background-clip:text;color:transparent;margin-right:6px}
.ul-sim-cap{position:relative;margin:10px 0 0;font-size:12.5px;line-height:1.45;color:var(--muted)}
.ul-sim-cap:empty{display:none}
.ul-sim-seg{position:relative;display:flex;gap:2px;padding:2px;border-radius:10px;background:var(--ctl)}
.ul-sim-seg button{flex:1;height:28px;padding:0 8px;border-radius:8px;font-size:12.5px;font-weight:500;color:var(--muted);text-align:center;transition:background .15s,color .15s}
.ul-sim-seg button:hover{color:var(--text)}
.ul-sim-seg button.on{background:var(--bg);color:var(--text);box-shadow:0 1px 2px rgba(10,10,20,.14)}
.ul-sim-layer.off .ul-sim-seg,.ul-sim-layer.off .ul-sim-progs,.ul-sim-layer.off .ul-sim-ld{opacity:.4;pointer-events:none}
.ul-sim .ul-sc{width:auto;margin:0}
.ul-sim .ul-sc-row{padding:4px 0;gap:12px;font-size:15px;font-weight:600}
.ul-sim .ul-sc-text{opacity:1}
.ul-sim .ul-sc-text i{display:none}
.ul-sim-progs{position:relative;margin:12px 0 0;padding:8px 0 0;list-style:none;border-top:1px solid var(--border)}
.ul-sim-prog{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;column-gap:10px;padding:3px 0}
.ul-sim-prog .ul-sc-row{font-size:13.5px;font-weight:500}
.ul-sim-pmw{font-size:13px;font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap}
.ul-sim-pinfo{grid-column:1/-1;margin:-2px 0 4px 34px;font-size:12px;color:var(--muted)}
.ul-sim-prev{margin:0;font-size:13.5px;color:var(--muted)}
.ul-sim-prev a{color:var(--accent);font-weight:500}.ul-sim-prev a:hover{text-decoration:underline}
.ul-sim-full{display:grid;gap:8px}
.ul-sim-h{margin:24px 0 8px;font-size:18px;font-weight:600;letter-spacing:-.02em}
.ul-sim-ctl{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
.ul-sim-ctl b{display:block;margin-bottom:8px;font-size:13px;font-weight:600}
.ul-sim-ctl small,.ul-sim-ass small{display:block;margin-top:6px;font-size:12.5px;line-height:1.45;color:var(--muted)}
.ul-sim-evcard[hidden]{display:none}
.ul-sim-evplot{position:relative;height:150px;margin-left:50px;margin-right:6px}
.ul-sim-evplot svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.ul-sim-evplot .ev-grid path{fill:none;stroke:var(--border);stroke-width:1;vector-effect:non-scaling-stroke}
.ul-sim-evplot .ev-b{fill:none;stroke:var(--muted);stroke-width:2;stroke-dasharray:5 5;vector-effect:non-scaling-stroke}
.ul-sim-evplot .ev-m{fill:none;stroke:url(#ul-sim-line);stroke-width:3;vector-effect:non-scaling-stroke;stroke-linecap:round}
.ul-sim-evy span{position:absolute;right:calc(100% + 8px);transform:translateY(-50%);font-size:11px;color:var(--muted);font-variant-numeric:tabular-nums}
.ul-sim-evx{position:static;margin:6px 6px 0 50px}
.ul-sim-evnote{margin:8px 0 0;font-size:12.5px;line-height:1.5;color:var(--muted)}
.ul-sim-bars{display:grid;gap:10px}
.ul-sim-bar-row{display:grid;grid-template-columns:150px minmax(0,1fr) 90px;align-items:center;gap:12px;font-size:13.5px}
.ul-sim-bar-row .ul-sim-track{height:10px;border-radius:99px;background:var(--ctl);overflow:hidden}
.ul-sim-bar-row .ul-sim-track i{display:block;height:100%;width:0;border-radius:inherit;background:linear-gradient(90deg,#0047ff,#00e297);transition:width .45s var(--ease)}
.ul-sim-bar-row output{text-align:right;font-weight:600;font-variant-numeric:tabular-nums}
.ul-sim-ass{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
.ul-sim-ass label{display:block;font-size:13px;font-weight:600}
.ul-sim-ass output{float:right;color:var(--accent);font-variant-numeric:tabular-nums}
.ul-sim-ass input[type=range]{display:block;width:100%;margin:10px 0 0;accent-color:#0047ff}
.ul-sim-tblwrap{overflow-x:auto;border:1px solid var(--border);border-radius:12px}
.ul-sim-tbl{min-width:860px}
.ul-sim-trow{display:grid;grid-template-columns:minmax(190px,1.6fr) 86px 150px 70px 140px 50px minmax(130px,1.1fr);gap:12px;align-items:center;padding:11px 16px;border-bottom:1px solid var(--border);font-size:13px;color:var(--muted);font-variant-numeric:tabular-nums}
.ul-sim-trow:last-child{border-bottom:0}
.ul-sim-trow.th{background:var(--surface);font-size:11.5px;font-weight:500;letter-spacing:.04em;text-transform:uppercase}
.ul-sim-trow b{font-size:13.5px;font-weight:500;color:var(--text)}
.ul-sim-trow b small{display:block;font-size:11.5px;font-weight:400;color:var(--muted)}
.ul-sim-trow .lv.on{color:var(--text);font-weight:700}
.ul-sim-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px}
.ul-sim-refs,.ul-sim-open{margin:0;padding:0 0 0 18px;font-size:13.5px;line-height:1.55;color:var(--muted)}
.ul-sim-refs li,.ul-sim-open li{margin-bottom:8px}
.ul-sim-refs a{color:var(--accent)}.ul-sim-refs a:hover{text-decoration:underline}
.ul-sim-fine{margin:8px 0 0;font-size:12.5px;line-height:1.55;color:var(--muted)}
@media(max-width:980px){.ul-sim-main{grid-template-columns:1fr}.ul-sim-kpis,.ul-sim[data-mode=preview] .ul-sim-kpis{grid-template-columns:repeat(2,minmax(0,1fr))}.ul-sim[data-mode=preview] .ul-sim-hero{grid-column:1/-1}}
@media(max-width:640px){.ul-sim .ul-goo button{padding:8px 8px;font-size:12.5px;white-space:nowrap}.ul-sim[data-mode=preview] .ul-sim-body{padding:16px}.ul-sim-ctl,.ul-sim-ass,.ul-sim-two{grid-template-columns:1fr}.ul-sim-bar-row{grid-template-columns:96px minmax(0,1fr) 72px}.ul-sim-title h3{font-size:26px}.ul-sim-chart{height:230px}.ul-sim .ul-bg-card>strong{font-size:32px}.ul-sim .ul-card>strong{font-size:24px}.ul-sim-read{gap:8px;padding:5px 8px;font-size:11.5px}.ul-sim-bar span{display:none}}
@media(prefers-reduced-motion:reduce){.ul-sim-bar-row .ul-sim-track i{transition:none}}`,
  init: function demandStackSimulator(root) {
    var C = window.ULComponents || {};
    var D = window.ULSimData;
    var el = root.querySelector('.ul-sim');
    if (!el) return;
    if (!D) { el.innerHTML = '<p style="padding:24px">The simulator data did not load (demand-stack-simulator/data.js).</p>'; return; }
    var full = el.dataset.mode === 'full';
    var q = function (s, r) { return (r || el).querySelector(s); };
    var qa = function (s, r) { return [].slice.call((r || el).querySelectorAll(s)); };
    var num = function (n) { return Math.round(n).toLocaleString('en-US'); };
    var one = function (n) { return (Math.round(n * 10) / 10).toLocaleString('en-US'); };
    var money = function (n) { return '$' + (n >= 100 ? Math.round(n) : one(n)) + 'M'; };
    var sum = function (a) { return a.reduce(function (x, y) { return x + y; }, 0); };
    var maxOf = function (a) { var m = -Infinity, i; for (i = 0; i < a.length; i++) if (a[i] > m) m = a[i]; return m; };
    var minOf = function (a) { var m = Infinity, i; for (i = 0; i < a.length; i++) if (a[i] < m) m = a[i]; return m; };
    var signed = function (n) { return n >= .5 ? '&minus;' + num(n) : (n <= -.5 ? '+' + num(-n) : '0'); };

    /* ---- inputs ----
       Programs come from the workbook's "Simplified Assumptions" tab: estimated assets, enrollment (Low / Medium / High),
       kW per asset and $/kW-yr for avoided capacity, energy and distribution. "gs" is the Grid Services Calc table. */
    var A = { kwCust: 2.2, override: 0, defResp: 1, overlap: 0, evLen: 2, basis: 'team', rebound: .7 };
    var EVENT_DAYS = 15;                         // annual view: events run on the 15 highest-peak days (placeholder)
    var PEAK = D.peak;
    var RES = ['tstat', 'oem', 'bdr'];           // residential programs that can share a customer
    var LV = ['Low', 'Target', 'High'];
    /* DER Penetration tab: capacity per unit at 2-hour and 4-hour events. 3 hours is the midpoint. */
    var DUR = { tstat: [.8, .5], wh: [.3, .15], batt: [5, 2.5], ev: [.3, .15] };
    var durF = function (k) { var c = DUR[k]; return k ? (c[0] + (c[1] - c[0]) * (A.evLen - 2) / 2) / c[0] : 1; };
    var WIN = { winter: [6, 7, 8, 17, 18, 19, 20], summer: [14, 15, 16, 17, 18, 19], avg: [17, 18, 19] };
    var NIGHT = [22, 23, 0, 1, 2, 3, 4];
    var DAYS = { winter: D.winter, summer: D.summer, avg: D.avg };
    var MONTHS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    var LAYERS = [
      { id: 'ee', name: 'Energy Efficiency', verb: 'Save', desc: 'Lowers the foundation of demand.' },
      { id: 'rt', name: 'Rates & Behavior', verb: 'Shift', desc: 'Reshapes when energy is used.' },
      { id: 'dr', name: 'Demand Management', verb: 'Dispatch', desc: 'Holds the remaining peak when the grid needs relief.' }
    ];
    var PROGS = [
      { id: 'hers', layer: 'ee', name: 'Home energy reports', pct: [.01, .015, .02], assets: 1.8e6, note: 'Workbook gives 1.5% only. 1.0% and 2.0% are placeholders.' },
      { id: 'tvin', layer: 'rt', name: 'Time-varying rate (opt-in)', red: .05, assets: 1.8e6, en: [.05, .10, .25], val: [102, 23, 22], gs: [48, 30, 5], note: '5% reduction per participant.' },
      { id: 'tvdef', layer: 'rt', name: 'Time-varying rate (default)', red: .05, assets: 1.8e6, en: [.75, .80, .85], def: true, val: [102, 23, 22], gs: [48, 30, 5], note: '5% reduction. Scaled by the default-rate response setting.' },
      { id: 'tstat', layer: 'dr', name: 'Smart thermostat (opt-in)', kw: 1.1, assets: 494000, en: [.05, .15, .30], val: [189, 7, 22], gs: [60, 6, 5], anc: true, der: 'tstat', note: 'Single-family, small and large multifamily thermostats. DER tab 2-hr capacity is 0.8 kW.' },
      { id: 'oem', layer: 'dr', name: 'Smart thermostat (OEM opt-out)', kw: .5, assets: 197600, en: [.65, .75, .80], opt: true, val: [189, 7, 22], gs: [60, 6, 5], anc: true, der: 'tstat', note: '40% of thermostats, enrolled by the OEM.' },
      { id: 'ev', layer: 'dr', name: 'EV managed charging', assets: 60400, en: [.10, .20, .35], val: [189, 25, 25], gs: [72, 18, 10], ev: true, note: 'Shifts charging overnight using the EV MC data tab. Illustrative curves.' },
      { id: 'wh', layer: 'dr', name: 'Water heater DR', kw: .3, assets: 11080, en: [.05, .10, .25], val: [117, 6, 10], gs: [60, 27, 5], anc: true, der: 'wh', note: 'Residential electric water heaters.' },
      { id: 'batt', layer: 'dr', name: 'Battery DR', kw: 5, assets: 2132, en: [.10, .20, .35], grow: 1.17, val: [119, 6, 31], gs: [84, 35, 15], anc: true, der: 'batt', note: 'Grows 17% a year for 1, 2 and 3 years at Low, Target and High. This territory has low battery adoption.' },
      { id: 'bdr', layer: 'dr', name: 'Opt-out BDR', kw: .26, assets: 1.8e6, en: [.25, .35, .45], val: [102, 8, 12], gs: [24, 3, 0], note: 'Enrollment already nets event participation (67% enrolled x 53% per event).' },
      { id: 'ci', layer: 'dr', name: 'Commercial & industrial DR', kw: 3, assets: 210650, en: [.05, .10, .25], val: [189, 23, 18], note: 'Per enrolled site.' }
    ];
    var EVP = PROGS[5];
    var REFS = [
      ['EIA-930 hourly demand and EIA 2020 residential energy survey (equipment mix)', 'https://www.eia.gov/consumption/residential/data/2020/'],
      ['PJM 2026/27 capacity auction: $329.17/MW-day baseline in the Grid Services Calc', 'https://www.pjm.com/-/media/DotCom/markets-ops/rpm/rpm-auction-info/2026-2027/2026-2027-bra-report.pdf'],
      ['PJM 2027/28 capacity auction cleared at the $333.44/MW-day cap', 'https://insidelines.pjm.com/pjm-auction-procures-134479-mw-of-generation-resources/'],
      ['California’s Virtual Power Potential (GridLab)', 'https://gridlab.org/wp-content/uploads/2024/04/Californias-Virtual-Power-Potential-Vol-I-Summary-Report.pdf'],
      ['New York’s Value of Distributed Energy Resources proceeding', 'https://jointutilitiesofny.org/distributed-generation/VDER'],
      ['Xcel Colorado aggregator virtual power plant tariff', 'https://co.my.xcelenergy.com/s/business/cost-savings/aggregator-virtual-power-plant'],
      ['Brattle for Uplight: a representative Midwest utility grows flexible capacity from 146 to 235 MW, 3% to 5% of system peak', 'https://www.brattle.com/insights-events/publications/new-brattle-report-finds-utilities-can-grow-demand-side-capacity-by-60-with-demand-stack-approach/'],
      ['Opt-out design reached 70 to 80% participation at one Midwestern utility', 'https://www.marketscale.com/industries/energy/uplight-says-opt-out-enrollment-took-one-utilitys-demand-program-to-70-80-participation.md'],
      ['Thermostat event opt-out rates: 14.8% measured in California', 'https://www.aceee.org/sites/default/files/proceedings/ssb26/pdfs/219_0959_1434_000419.pdf']
    ];
    var OPEN = [
      'Two sets of grid services values exist: Simplified Assumptions ($102 to $189/kW-yr capacity) and the Grid Services Calc table ($24 to $84). Pick one for V1.',
      'The Grid Services Calc still needs zone-specific distribution deferral rates, PJM ELCC for 2-hour against 4-hour events, DOM energy spreads and program friction costs.',
      'Thermostat kW per asset: 1.1 on Simplified Assumptions, 0.8 at 2 hours and 0.5 at 4 hours on DER Penetration. This model treats the Simplified value as the 2-hour value.',
      'EV managed charging uses illustrative curves (Optiwatt, 139 EVs, July 2026) on 60,400 EVSE. Confirm the EV count and the value per kW.',
      'Battery DR grows 17% a year for 1, 2 and 3 years. The cell comment says 1, 2 and 5 years.',
      'kW per customer behind the 5% rate reduction and 1.5% efficiency cut is modeled at 2.2 kW. It is not in the workbook.',
      'Energy efficiency dollar value and a Low / High spread for home energy reports.',
      'Annual view runs events on the 15 highest-peak days. Confirm the number of event days.',
      'Overlap rule across programs, plus the override and default-response settings.'
    ];

    /* ---- state ---- */
    var st = { day: 'winter', lv: { ee: 1, rt: 1, dr: 1 }, lon: { ee: true, rt: true, dr: true }, pon: {}, h: null, moved: false };
    PROGS.forEach(function (p) { st.pon[p.id] = true; });
    if (full) {
      var qd = (new URLSearchParams(location.search).get('day') || '');
      if (qd === 'winter' || qd === 'summer' || qd === 'avg' || qd === 'annual') st.day = qd;
    }

    /* ---- model ---- */
    function base(p, lv) {
      if (p.ev) return 0;
      if (p.pct) return p.assets * A.kwCust * p.pct[lv] / 1000;
      if (p.red) return p.assets * p.en[lv] * p.red * A.kwCust * (p.def ? A.defResp : 1) / 1000;
      return p.assets * p.en[lv] * p.kw * (p.grow ? Math.pow(p.grow, lv + 1) : 1) * durF(p.der) * (p.opt ? 1 - A.override : 1) / 1000;
    }
    /* Save, Shift, then EV charging, for one 24-hour day */
    function shape(L, win, ctx) {
      var R1 = L.map(function (v) { return v - ctx.ee * v / PEAK; });
      var cut = L.map(function (v, hh) { return win.indexOf(hh) > -1 ? ctx.rt * v / PEAK : 0; });
      var reb = A.rebound * sum(cut) / NIGHT.length;
      var R2 = R1.map(function (v, hh) { return v - cut[hh] + (NIGHT.indexOf(hh) > -1 ? reb : 0); });
      return { R1: R1, R2: R2, R3: R2.map(function (v, hh) { return v + ctx.evd[hh]; }) };
    }
    /* Dispatch: each customer gets one event of evLen hours. The fleet is staggered across the peak, so the
       utility has P MW of power and P x evLen MWh of energy to shave the highest hours of the day. */
    function dispatch(R3, P) {
      var E = P * A.evLen, out = R3.slice(), used = R3.map(function () { return 0; }), blocks = [], hh, n;
      var take = function (c) { return R3.map(function (v) { return Math.min(P, Math.max(0, v - c)); }); };
      if (P > 0) {
        var c0 = minOf(R3) - P, c1 = maxOf(R3);
        for (n = 0; n < 40; n++) { var mid = (c0 + c1) / 2; if (sum(take(mid)) > E) c0 = mid; else c1 = mid; }
        used = take(c1); out = R3.map(function (v, k) { return v - used[k]; });
        for (hh = 0; hh < 24; hh++) if (used[hh] > .5) { if (blocks.length && blocks[blocks.length - 1][1] === hh) blocks[blocks.length - 1][1] = hh + 1; else blocks.push([hh, hh + 1]); }
      }
      return { out: out, blocks: blocks };
    }
    function run() {
      var live = function (x) { return st.lon[x.layer] && st.pon[x.id]; };
      var k = PROGS.filter(function (x) { return RES.indexOf(x.id) > -1 && live(x); }).length;
      var oc = k > 1 ? 1 - Math.min(.3, A.overlap * (k - 1)) : 1;
      var mw = {}, tot = { ee: 0, rt: 0, dr: 0 }, evd = [], hh, i, d;
      PROGS.forEach(function (x) {
        var m = live(x) ? base(x, st.lv[x.layer]) * (RES.indexOf(x.id) > -1 ? oc : 1) : 0;
        mw[x.id] = m; if (!x.ev) tot[x.layer] += m;
      });
      var evOn = live(EVP), evEnrolled = EVP.assets * EVP.en[st.lv.dr];
      for (hh = 0; hh < 24; hh++) evd.push(evOn ? (D.ev.managed[hh] - D.ev.baseline[hh]) * evEnrolled / 1000 : 0);
      var ctx = { ee: tot.ee, rt: tot.rt, evd: evd }, P = tot.dr;
      var r = { blocks: [], mw: mw, tot: tot, evd: evd, evEnrolled: evEnrolled, oc: oc, events: 0 };
      var L, s, ds, pE, pR;
      if (st.day !== 'annual') {
        L = DAYS[st.day].mw; s = shape(L, WIN[st.day], ctx);
        ds = st.day === 'avg' ? { out: s.R3, blocks: [] } : dispatch(s.R3, P);
        r.base = L; r.stack = ds.out; r.blocks = ds.blocks; r.n = 24;
        r.pL = maxOf(L); pE = maxOf(s.R1); pR = maxOf(s.R2); r.pA = maxOf(ds.out);
        r.events = st.day === 'avg' ? 0 : 1; r.peakHour = L.indexOf(r.pL);
      } else {
        var N = 8760, R1 = [], R2 = [], R3 = [], out, dayMax = [], m, winY;
        var dm = []; MONTHS.forEach(function (n, mi) { for (i = 0; i < n; i++) dm.push(mi + 1); });
        for (d = 0; d < 365; d++) {
          L = D.year.slice(d * 24, d * 24 + 24); m = dm[d];
          winY = (m === 12 || m <= 3) ? WIN.winter : (m >= 6 && m <= 9 ? WIN.summer : WIN.avg);
          s = shape(L, winY, ctx);
          for (hh = 0; hh < 24; hh++) { R1.push(s.R1[hh]); R2.push(s.R2[hh]); R3.push(s.R3[hh]); }
          dayMax.push(maxOf(s.R3));
        }
        var order = dayMax.map(function (v, di) { return [v, di]; }).sort(function (a, b) { return b[0] - a[0]; }).slice(0, EVENT_DAYS).map(function (z) { return z[1]; });
        out = R3.slice();
        if (P > 0) order.forEach(function (di) { var o = dispatch(R3.slice(di * 24, di * 24 + 24), P).out; for (hh = 0; hh < 24; hh++) out[di * 24 + hh] = o[hh]; });
        r.pL = maxOf(D.year); pE = maxOf(R1); pR = maxOf(R2); r.pA = maxOf(out);
        var sampled = function (a) { var z = a.slice().sort(function (x, y) { return y - x; }); return Array.apply(null, Array(100)).map(function (_, kk) { return z[Math.round(kk / 99 * (N - 1))]; }); };
        r.base = sampled(D.year); r.stack = sampled(out); r.n = 100; r.events = P > 0 ? EVENT_DAYS : 0;
        r.peakHour = 0;
      }
      r.c = { ee: r.pL - pE, rt: pE - pR, dr: pR - r.pA }; r.total = r.pL - r.pA;
      /* value: MW x $/kW-yr. EV managed charging is valued on its drop at the baseline peak hour of the chosen day */
      var ph = st.day === 'annual' ? 18 : r.peakHour;
      mw.ev = evOn ? Math.max(0, -evd[ph]) : 0;
      var val = { cap: 0, en: 0, dist: 0 };
      PROGS.forEach(function (x) {
        var m2 = mw[x.id], v = A.basis === 'gs' && x.gs ? x.gs : x.val;
        if (m2 && v) { val.cap += m2 * v[0] / 1000; val.en += m2 * v[1] / 1000; val.dist += m2 * v[2] / 1000; }
      });
      r.val = val;
      return r;
    }

    /* ---- build the layer cards once (the switches keep their spring state) ---- */
    var check = function (attr, label, on) {
      return '<ul class="ul-sc"><li><label class="ul-sc-row"><input type="checkbox" ' + attr + (on ? ' checked' : '') + '>' +
        '<span class="ul-sc-box"><svg viewBox="0 0 16 16" aria-hidden="true"><path pathLength="1" d="M3.5 8.5l3 3 6-7"/></svg></span>' +
        '<span class="ul-sc-text">' + label + '<i></i></span></label></li></ul>';
    };
    var layersEl = q('.ul-sim-layers');
    layersEl.innerHTML = LAYERS.map(function (l) {
      var progs = full ? '<ul class="ul-sim-progs">' + PROGS.filter(function (p) { return p.layer === l.id; }).map(function (p) {
        return '<li class="ul-sim-prog">' + check('data-prog="' + p.id + '"', p.name, true) +
          '<span class="ul-sim-pmw" data-k="pm-' + p.id + '"></span><span class="ul-sim-pinfo" data-k="pi-' + p.id + '"></span></li>';
      }).join('') + '</ul>' : '';
      return '<article class="ul-card ul-sim-layer" data-layer="' + l.id + '"><div class="ul-sim-lh">' +
        check('data-lon="' + l.id + '"', l.name, true) + '<span class="ul-sim-lmw"><span data-k="lm-' + l.id + '">0</span><i>MW</i></span></div>' +
        '<p class="ul-sim-ld"><b>' + l.verb + '</b>' + l.desc + '</p>' +
        '<div class="ul-sim-seg" data-seg="lv" data-layer="' + l.id + '">' + LV.map(function (n, i) {
          return '<button type="button" data-v="' + i + '"' + (i === 1 ? ' class="on"' : '') + '>' + n + '</button>';
        }).join('') + '</div>' + (l.id === 'dr' ? '<p class="ul-sim-cap" data-k="drcap"></p>' : '') + progs + '</article>';
    }).join('');

    if (full) {
      q('.ul-sim-bars').innerHTML = LAYERS.map(function (l) {
        return '<div class="ul-sim-bar-row"><span>' + l.verb + ' &middot; ' + l.name + '</span><div class="ul-sim-track"><i data-k="bar-' + l.id + '"></i></div><output data-k="bv-' + l.id + '"></output></div>';
      }).join('');
      var head = '<div class="ul-sim-trow th"><span>Program</span><span>Assets</span><span>Enrollment L / T / H</span><span>kW</span><span>$/kW-yr cap / energy / dist</span><span>Anc.</span><span>Note</span></div>';
      var rows = PROGS.map(function (p) {
        var en = p.en ? p.en.map(function (v, i) { return '<span class="lv" data-lvi="' + i + '">' + Math.round(v * 100) + '%</span>'; }).join(' / ')
          : p.pct.map(function (v, i) { return '<span class="lv" data-lvi="' + i + '">' + (v * 100).toFixed(1) + '%</span>'; }).join(' / ');
        var asset = p.assets >= 1e6 ? (p.assets / 1e6) + 'M' : num(p.assets);
        var kw = p.ev ? 'by hour' : (p.kw ? p.kw : (p.red ? (p.red * 100) + '% cut' : 'of load'));
        return '<div class="ul-sim-trow" data-p="' + p.id + '"><b>' + p.name + '<small data-k="tm-' + p.id + '"></small></b><span>' + asset + '</span><span>' + en + '</span><span>' + kw + '</span><span data-k="tv-' + p.id + '"></span><span>' + (p.anc ? 'Yes' : '') + '</span><span>' + p.note + '</span></div>';
      }).join('');
      q('.ul-sim-tbl').innerHTML = head + rows;
      q('.ul-sim-refs').innerHTML = REFS.map(function (r) { return '<li><a href="' + r[1] + '" target="_blank" rel="noopener">' + r[0] + '</a></li>'; }).join('');
      q('.ul-sim-open').innerHTML = OPEN.map(function (t) { return '<li>' + t + '</li>'; }).join('');
    }

    /* ---- chart helpers ---- */
    var gridG = q('.ul-sim-gridg'), yEl = q('.ul-sim-y'), chart = q('.ul-sim-chart'), cross = q('.ul-sim-cross'), read = q('.ul-sim-read');
    var pBase = q('.ul-sim-base'), pStack = q('.ul-sim-stack'), pArea = q('.ul-sim-area'), pGap = q('.ul-sim-gap');
    var ev = q('.ul-sim-ev'), evl = q('.ul-sim-evl'), xEl = q('.ul-sim-x', chart);
    function smooth(pts, cont) {
      var d = (cont ? 'L' : 'M') + pts[0][0].toFixed(1) + ' ' + pts[0][1].toFixed(1), i;
      for (i = 0; i < pts.length - 1; i++) {
        var p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
        d += 'C' + (p1[0] + (p2[0] - p0[0]) / 6).toFixed(1) + ' ' + (p1[1] + (p2[1] - p0[1]) / 6).toFixed(1) + ' ' +
          (p2[0] - (p3[0] - p1[0]) / 6).toFixed(1) + ' ' + (p2[1] - (p3[1] - p1[1]) / 6).toFixed(1) + ' ' + p2[0].toFixed(1) + ' ' + p2[1].toFixed(1);
      }
      return d;
    }
    var cur = null, lo = 0, hi = 1;
    var Y = function (v) { return 12 + (1 - (v - lo) / (hi - lo)) * 236; };
    function hourLabel(hh) { return (hh % 12 || 12) + (hh < 12 ? ' AM' : ' PM'); }

    function draw(r) {
      var X = function (i) { return (i + .5) / r.n * 1000; };
      lo = Math.floor(Math.min(minOf(r.base), minOf(r.stack)) / 2000) * 2000;
      hi = Math.ceil(r.pL / 1000) * 1000; if (hi - lo < 4000) lo = hi - 4000;
      var step = (hi - lo) > 9000 ? 2000 : 1000, t, g = '', yl = '';
      for (t = lo; t <= hi; t += step) {
        g += '<path d="M0 ' + Y(t).toFixed(1) + 'H1000"/>';
        yl += '<span style="top:' + (Y(t) / 260 * 100).toFixed(2) + '%">' + num(t) + '</span>';
      }
      gridG.innerHTML = g; yEl.innerHTML = yl;
      var bp = r.base.map(function (v, i) { return [X(i), Y(v)]; }), sp = r.stack.map(function (v, i) { return [X(i), Y(v)]; });
      pBase.setAttribute('d', smooth(bp));
      var sd = smooth(sp);
      pStack.setAttribute('d', sd);
      pArea.setAttribute('d', sd + 'L' + X(r.n - 1).toFixed(1) + ' 260L' + X(0).toFixed(1) + ' 260Z');
      pGap.setAttribute('d', sd + smooth(bp.slice().reverse(), true) + 'Z');
      xEl.innerHTML = st.day === 'annual' ? '<span>0%</span><span>25%</span><span>50%</span><span>75%</span><span>100%</span>'
        : '<span>12 AM</span><span>6 AM</span><span>12 PM</span><span>6 PM</span><span>12 AM</span>';
      if (r.blocks.length && st.day !== 'annual') {
        ev.setAttribute('d', r.blocks.map(function (b) { var x0 = b[0] / 24 * 1000, x1 = b[1] / 24 * 1000; return 'M' + x0 + ' 0H' + x1 + 'V260H' + x0 + 'Z'; }).join(''));
        ev.style.display = '';
        var first = r.blocks[0];
        evl.style.left = (first[0] / 24 * 100) + '%';
        evl.textContent = 'Dispatch ' + hourLabel(first[0]) + (r.blocks.length === 1 ? ' to ' + hourLabel(first[1] % 24) : ' and ' + r.blocks.length + ' windows'); evl.style.display = '';
      } else { ev.style.display = 'none'; evl.style.display = 'none'; }
    }
    function place(i) {
      if (!cur) return;
      st.h = Math.max(0, Math.min(cur.n - 1, i));
      var b = cur.base[st.h], s = cur.stack[st.h], px = (st.h + .5) / cur.n;
      cross.style.setProperty('--x', (px * 100) + '%');
      cross.style.setProperty('--y', (Y(s) / 260 * 100) + '%');
      var when = st.day === 'annual' ? 'Top ' + Math.max(1, Math.round(st.h / 99 * 100)) + '% of hours' : hourLabel(st.h);
      read.innerHTML = when + '<span>' + num(b) + '<small>baseline</small></span><span>' + num(s) + '<small>with stack</small></span><span><em>&minus;' + num(b - s) + '</em><small>MW</small></span>';
      chart.setAttribute('aria-valuemax', cur.n - 1); chart.setAttribute('aria-valuenow', st.h);
      var plotW = q('.ul-sim-plot').getBoundingClientRect().width, half = read.offsetWidth / 2, x = px * plotW;
      read.style.left = Math.max(half - x - 40, Math.min(plotW - half - x + 4, 0)) + 'px';   // keep the readout inside the card
    }
    function drawEV(r) {
      var card = q('.ul-sim-evcard'); if (!card) return;
      var on = st.lon.dr && st.pon.ev; card.hidden = !on; if (!on) return;
      var n = r.evEnrolled, b = D.ev.baseline.map(function (v) { return v * n / 1000; }), m = D.ev.managed.map(function (v) { return v * n / 1000; });
      var top = Math.ceil(maxOf(b) / 5) * 5 || 5, X = function (i) { return (i + .5) / 24 * 1000; }, Yv = function (v) { return 8 + (1 - v / top) * 184; };
      var path = function (a) { return smooth(a.map(function (v, i) { return [X(i), Yv(v)]; })); };
      q('.ev-b', card).setAttribute('d', path(b)); q('.ev-m', card).setAttribute('d', path(m));
      var g = '', yl = '', t; for (t = 0; t <= top + .01; t += top / 4) { g += '<path d="M0 ' + Yv(t).toFixed(1) + 'H1000"/>'; yl += '<span style="top:' + (Yv(t) / 200 * 100) + '%">' + one(t) + '</span>'; }
      q('.ev-grid', card).innerHTML = g; q('.ul-sim-evy', card).innerHTML = yl;
      set('evnote', num(n) + ' enrolled EVs (' + Math.round(EVP.en[st.lv.dr] * 100) + '% of ' + num(EVP.assets) + '). Dashed: baseline charging. Solid: time-of-use rate plus peak smoothing, which moves evening load overnight. Values in MW. ' + (D.ev.note || 'Illustrative curves.'));
    }

    /* ---- render ---- */
    function set(k, v) { var n = q('[data-k="' + k + '"]'); if (n) n.innerHTML = v; }
    function render() {
      var r = cur = run();
      draw(r);
      place(st.moved && st.h != null ? Math.min(st.h, r.n - 1) : (st.day === 'annual' ? 0 : r.peakHour));
      var pct = r.total / r.pL * 100, annual = st.day === 'annual';
      set('red', num(r.total));
      set('redsub', one(pct) + '% of the ' + num(r.pL) + ' MW ' + (annual ? 'annual' : 'baseline') + ' peak.');
      set('after', num(r.pA) + ' <i>MW</i>');
      set('before', 'down from ' + num(r.pL) + ' MW baseline');
      set('dr', one(r.tot.dr) + ' <i>MW</i>');
      set('drsub', !st.lon.dr ? 'Demand Management is off' : st.day === 'avg' ? 'No event on an average day'
        : annual ? A.evLen + '-hr events on ' + EVENT_DAYS + ' peak days' : A.evLen + '-hr events &middot; ' + num(r.tot.dr * A.evLen) + ' MWh');
      var vt = r.val.cap + r.val.en + r.val.dist;
      set('val', money(vt) + ' <i>/ yr</i>');
      set('valsub', vt ? 'Capacity ' + money(r.val.cap) + ' &middot; energy ' + money(r.val.en) + ' &middot; distribution ' + money(r.val.dist) : 'Switch on a layer to see value');
      set('chartnote', annual ? 'Annual load duration: all 8,760 hours, highest first.' : DAYS[st.day].label);
      set('drcap', !st.lon.dr ? '' : st.day === 'avg' ? 'Events are called on peak days. Pick a peak day or Annual to see dispatch.'
        : annual ? 'Each customer is called once per event day, for ' + A.evLen + ' hr, on the ' + EVENT_DAYS + ' highest-peak days.'
        : 'Each customer is called once, for ' + A.evLen + ' hr, staggered across the peak. ' + (r.c.dr >= r.tot.dr - .5 ? 'All ' + num(r.tot.dr) + ' MW lands on the peak.' : num(Math.max(0, r.c.dr)) + ' of ' + num(r.tot.dr) + ' MW lands on the peak.'));
      LAYERS.forEach(function (l) {
        set('lm-' + l.id, st.lon[l.id] ? signed(r.c[l.id]) : '0');
        q('.ul-sim-layer[data-layer="' + l.id + '"]').classList.toggle('off', !st.lon[l.id]);
      });
      if (full) {
        var mxc = Math.max(1, r.c.ee, r.c.rt, r.c.dr);
        LAYERS.forEach(function (l) {
          q('[data-k="bar-' + l.id + '"]').style.width = (st.lon[l.id] ? Math.max(0, r.c[l.id]) / mxc * 100 : 0) + '%';
          set('bv-' + l.id, signed(st.lon[l.id] ? r.c[l.id] : 0) + ' MW');
        });
        PROGS.forEach(function (p) {
          var m = r.mw[p.id], lvl = st.lv[p.layer], bm = p.en ? Math.round(p.en[lvl] * 100) + '% of ' + (p.assets >= 1e6 ? (p.assets / 1e6) + 'M' : num(p.assets)) : (p.pct[lvl] * 100).toFixed(1) + '% load reduction';
          set('pm-' + p.id, p.ev ? (m ? '&minus;' + one(m) : '0') + ' MW' : (m ? '&minus;' + one(m) + ' MW' : '0 MW'));
          set('pi-' + p.id, p.ev ? bm + ' &middot; shifts charging overnight' : p.red ? bm + ' enrolled' + (p.def ? ', ' + Math.round(A.defResp * 100) + '% response' : '')
            : p.pct ? bm : bm + ' &middot; ' + one(p.kw * (p.grow ? Math.pow(p.grow, lvl + 1) : 1) * durF(p.der)) + ' kW' + (p.opt ? ' &middot; ' + Math.round(A.override * 100) + '% override' : ''));
          set('tm-' + p.id, m ? one(m) + ' MW at ' + LV[lvl] : '');
          var v = A.basis === 'gs' && p.gs ? p.gs : p.val;
          set('tv-' + p.id, v ? '$' + v[0] + ' / $' + v[1] + ' / $' + v[2] : 'not in workbook');
          qa('.ul-sim-trow[data-p="' + p.id + '"] .lv').forEach(function (n) { n.classList.toggle('on', +n.dataset.lvi === lvl); });
        });
        set('basisnote', A.basis === 'gs'
          ? 'Grid Services Calc: $24 to $84/kW-yr capacity, built from the PJM 2026/27 price of $329.17/MW-day and derated by device. C&I keeps the simplified value.'
          : 'Simplified Assumptions tab: capacity $102 to $189/kW-yr, energy $6 to $25 and distribution $10 to $31.');
        qa('[data-o]').forEach(function (o) { o.textContent = Math.round(A[o.dataset.o] * 100) + '%'; });
        drawEV(r);
      }
      qa('[data-cta]').forEach(function (a) { a.href = '/demand-stack-simulator/?day=' + st.day; });
    }

    /* ---- wiring ---- */
    qa('.ul-goo button').forEach(function (b) { b.classList.toggle('on', b.dataset.day === st.day); });
    ['gooey-nav', 'spring-check', 'chroma-card', 'border-glow'].forEach(function (k) { if (C[k] && C[k].init) C[k].init(el); });
    qa('.ul-goo button').forEach(function (b) {
      b.addEventListener('click', function () { st.day = b.dataset.day; st.moved = false; render(); });
    });
    qa('[data-lon]').forEach(function (i) { i.addEventListener('change', function () { st.lon[i.dataset.lon] = i.checked; render(); }); });
    qa('[data-prog]').forEach(function (i) { i.addEventListener('change', function () { st.pon[i.dataset.prog] = i.checked; render(); }); });
    el.addEventListener('click', function (e) {
      var b = e.target.closest('.ul-sim-seg button'); if (!b) return;
      var seg = b.parentNode, key = seg.dataset.seg;
      qa('button', seg).forEach(function (x) { x.classList.toggle('on', x === b); });
      if (key === 'lv') st.lv[seg.dataset.layer] = +b.dataset.v;
      if (key === 'evLen') A.evLen = +b.dataset.v;
      if (key === 'basis') A.basis = b.dataset.v;
      render();
    });
    qa('[data-a]').forEach(function (i) {
      i.addEventListener('input', function () { A[i.dataset.a] = +i.value / 100; render(); });
    });
    var drag = false;
    function fromEvent(e) {
      var r = q('.ul-sim-plot').getBoundingClientRect();
      st.moved = true; place(Math.floor((e.clientX - r.left) / r.width * cur.n));
    }
    chart.addEventListener('pointerdown', function (e) { drag = true; chart.setPointerCapture(e.pointerId); fromEvent(e); });
    chart.addEventListener('pointermove', function (e) { if (drag || e.pointerType === 'mouse') fromEvent(e); });
    chart.addEventListener('pointerup', function () { drag = false; });
    chart.addEventListener('keydown', function (e) {
      var s = st.day === 'annual' ? 5 : 1;
      if (e.key === 'ArrowRight') { st.moved = true; place(st.h + s); e.preventDefault(); }
      if (e.key === 'ArrowLeft') { st.moved = true; place(st.h - s); e.preventDefault(); }
    });
    if (window.ResizeObserver) new ResizeObserver(function () { if (el.isConnected && cur) place(st.h); }).observe(chart);
    render();
  },
  vars: [['window.ULSimData', 'The 2025 hourly load (peak days, average day and all 8,760 hours) and the EV managed charging curves, from data.js.'], ['PROGS', 'Every program: assets, enrollment at Low / Target / High, kW per asset and $/kW-yr values from the workbook. gs is the Grid Services Calc set.'], ['A', 'Model settings: kW per customer, override rate, default-rate response, overlap haircut, event length and value basis.'], ['DUR', 'Capacity per unit at 2-hour and 4-hour events from the DER Penetration tab.'], ['EVENT_DAYS', 'Number of event days in the annual view.'], ['data-mode', 'preview shows the compact block with a link out. full shows every control and assumption.'], ['data-cta', 'Links to the full simulator page. Remove them when you already are on that page.']]
}

});
