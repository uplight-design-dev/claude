/* Demand Stack Simulator: a Labs block that shows how Save, Shift and Dispatch reshape a peak day.
   One component, two sizes. In a Labs page it renders as the compact preview (data-mode="preview").
   The standalone page at /demand-stack-simulator/ mounts the same code with data-mode="full".
   It is built from other Labs components: Browser Window (frame), Gooey Nav (day type),
   Spring Check (every on/off switch), Chroma Card (cards) and Border Glow (headline number). */
Object.assign(window.ULComponents, {

'demand-stack-simulator': {
  group: 'Blocks', title: 'Demand Stack Simulator', wide: true, flush: true,
  desc: 'Switch Energy Efficiency, Rates and Demand Management on and off and watch a representative PJM utility peak day change.',
  usage: 'This is the compact preview. Pick a day type, switch each layer on or off, set it to Conservative, Target or Ambitious, and drag across the chart. <b>Open the full simulator</b> for per-program switches, the 2-hour event setting, the valuation basis and the full assumptions. It composes Browser Window, Gooey Nav, Spring Check, Chroma Card and Border Glow, so copy those too. Program values come from the V1 Demand Stack Simulator Data Model. The hourly load shapes are illustrative placeholders for a representative PJM utility, not a real territory.',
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
      <small>Representative PJM utility &middot; 1.8M customers</small>
      <h3>Demand Stack Simulator</h3>
      <p>Save, Shift and Dispatch work together to lower and reshape the peak. Turn each layer on or off to see what it adds.</p>
    </div>
    <nav class="ul-goo" aria-label="Day type">
      <div class="ul-goo-fx" aria-hidden="true"><span class="ul-goo-tail"></span><span class="ul-goo-blob"></span></div>
      <ul>
        <li><button type="button" class="on" data-day="winter">Winter peak</button></li>
        <li><button type="button" data-day="summer">Summer peak</button></li>
        <li><button type="button" data-day="avg">Average day</button></li>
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
        <div class="ul-sim-x"><span>12 AM</span><span>6 AM</span><span>12 PM</span><span>6 PM</span><span>12 AM</span></div>
      </div>
    </div>
    <div class="ul-sim-full">
      <div class="ul-sim-ctl">
        <div><b>Event length</b><div class="ul-sim-seg" data-seg="evLen"><button type="button" data-v="2" class="on">2 hr</button><button type="button" data-v="3">3 hr</button><button type="button" data-v="4">4 hr</button></div>
          <small>Each customer is called once, for this long. Utilities see the most success with 2-hour events. They can be lengthened.</small></div>
        <div><b>Capacity value basis</b><div class="ul-sim-seg" data-seg="basis"><button type="button" data-v="sheet" class="on">Data model</button><button type="button" data-v="pjm">PJM market</button></div>
          <small data-k="basisnote"></small></div>
      </div>
      <h4 class="ul-sim-h">Where the reduction comes from</h4>
      <div class="ul-sim-bars"></div>
    </div>
    </div>
    <div class="ul-sim-layers"></div>
  </div>

  <p class="ul-sim-prev"><a data-cta href="/demand-stack-simulator/" target="_blank" rel="noopener">Open the full simulator &rarr;</a> for per-program switches, event length, valuation basis and every assumption.</p>

  <div class="ul-sim-full">
    <h4 class="ul-sim-h">Tune the model</h4>
    <div class="ul-sim-ass">
      <label>Event override rate <output data-o="override"></output>
        <input type="range" min="0" max="30" step="1" value="15" data-a="override"><small>Share of opt-out customers who override an event. Set to 0% to match the data model sheet.</small></label>
      <label>Default-rate response <output data-o="defResp"></output>
        <input type="range" min="30" max="100" step="5" value="60" data-a="defResp"><small>How much of an opt-in customer's response a default-enrolled customer delivers.</small></label>
      <label>Overlap haircut per extra residential program <output data-o="overlap"></output>
        <input type="range" min="0" max="20" step="1" value="12" data-a="overlap"><small>A customer in two programs is counted once. Capped at 30%.</small></label>
    </div>

    <h4 class="ul-sim-h">Programs and assumptions</h4>
    <div class="ul-sim-tblwrap"><div class="ul-sim-tbl"></div></div>

    <div class="ul-sim-two">
      <div><h4 class="ul-sim-h">Reference points</h4><ul class="ul-sim-refs"></ul></div>
      <div><h4 class="ul-sim-h">Open before V1 sign-off</h4><ul class="ul-sim-open"></ul></div>
    </div>
    <p class="ul-sim-fine">Illustrative representative PJM utility. Hourly load shapes are modeled placeholders until the EIA-930 profile is attached. Dollar values are gross avoided costs from the data model, before program cost. Energy efficiency value is not in the data model yet, so it is left out of the dollar total.</p>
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
.ul-sim-chartcard{padding:18px 18px 12px;border:1px solid var(--border);border-radius:14px;background:var(--bg)}
.ul-sim-legend{display:flex;flex-wrap:wrap;gap:6px 18px;font-size:12.5px;color:var(--muted)}
.ul-sim-legend span{display:inline-flex;align-items:center;gap:7px}
.ul-sim-legend i{width:18px;height:0;border-top:2px solid}
.ul-sim-legend .lb i{border-top:2px dashed var(--muted)}
.ul-sim-legend .ls i{border-image:linear-gradient(90deg,#0047ff,#00e297) 1;border-top-width:3px}
.ul-sim-legend .le i{width:14px;height:10px;border:0;border-radius:3px;background:rgba(0,71,255,.14)}
.ul-sim-chart{position:relative;height:330px;margin-top:14px;touch-action:none;cursor:ew-resize;outline-offset:2px;border-radius:8px}
.ul-sim[data-mode=full] .ul-sim-chart{height:340px}
.ul-sim-plot{position:absolute;left:50px;right:6px;top:34px;bottom:24px}
.ul-sim-plot svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.ul-sim-y span{position:absolute;right:calc(100% + 8px);transform:translateY(-50%);font-size:11px;color:var(--muted);font-variant-numeric:tabular-nums;white-space:nowrap}
.ul-sim-gridg path{fill:none;stroke:var(--border);stroke-width:1;vector-effect:non-scaling-stroke}
.ul-sim-ev{fill:rgba(0,71,255,.08)}
.ul-sim-gap{fill:rgba(0,226,151,.16);stroke:none}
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
.ul-sim-left{display:grid;gap:8px;min-width:0}
.ul-sim-left .ul-sim-full{padding:0 2px}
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
.ul-sim-prog.pending{opacity:.55}.ul-sim-prog.pending input{pointer-events:none}
.ul-sim-prev{margin:0;font-size:13.5px;color:var(--muted)}
.ul-sim-prev a{color:var(--accent);font-weight:500}.ul-sim-prev a:hover{text-decoration:underline}
.ul-sim-full{display:grid;gap:8px}
.ul-sim-h{margin:24px 0 8px;font-size:18px;font-weight:600;letter-spacing:-.02em}
.ul-sim-ctl{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
.ul-sim-ctl b{display:block;margin-bottom:8px;font-size:13px;font-weight:600}
.ul-sim-ctl small,.ul-sim-ass small{display:block;margin-top:6px;font-size:12.5px;line-height:1.45;color:var(--muted)}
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
.ul-sim-tbl{min-width:820px}
.ul-sim-trow{display:grid;grid-template-columns:minmax(190px,1.7fr) 86px 150px 62px 130px 56px minmax(120px,1fr);gap:12px;align-items:center;padding:11px 16px;border-bottom:1px solid var(--border);font-size:13px;color:var(--muted);font-variant-numeric:tabular-nums}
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
    var el = root.querySelector('.ul-sim');
    if (!el) return;
    var full = el.dataset.mode === 'full';
    var q = function (s, r) { return (r || el).querySelector(s); };
    var qa = function (s, r) { return [].slice.call((r || el).querySelectorAll(s)); };
    var num = function (n) { return Math.round(n).toLocaleString('en-US'); };
    var one = function (n) { return (Math.round(n * 10) / 10).toLocaleString('en-US'); };
    var money = function (n) { return '$' + (n >= 100 ? Math.round(n) : one(n)) + 'M'; };

    /* ---- inputs ----
       Programs come from "V1 Demand Stack Simulator Data Model": assets, enrollment (low / medium / high =
       Conservative / Target / Ambitious), kW per asset and $/kW-yr avoided capacity, energy and distribution. */
    var U = { cust: 1.8e6 };
    var A = { kwCust: 2.2, override: .15, defResp: .6, overlap: .12, evLen: 2, basis: 'sheet', rebound: .7 };
    var PJM_CAP = 333.44 * 365 / 1000 * .92;   // 2027/28 BRA price in $/kW-yr x 92% demand resource ELCC
    var RES = ['tstat', 'oem', 'bdr'];         // residential programs that can share a customer
    var LV = ['Conservative', 'Target', 'Ambitious'];
    var DAYS = {
      winter: { peak: 6900, win: [6, 7, 8, 17, 18, 19, 20],
        shape: [.66, .63, .62, .62, .65, .76, .90, .97, .92, .85, .81, .79, .77, .75, .74, .75, .80, .88, .91, .89, .85, .79, .74, .69] },
      summer: { peak: 7500, win: [14, 15, 16, 17, 18, 19],
        shape: [.62, .58, .56, .55, .56, .60, .66, .72, .78, .84, .89, .93, .96, .98, .99, 1, 1, .99, .96, .90, .84, .77, .70, .65] },
      avg: { peak: 5600, win: [17, 18, 19],
        shape: [.60, .57, .55, .54, .55, .59, .67, .75, .77, .76, .75, .75, .76, .77, .78, .80, .84, .90, .92, .88, .82, .75, .68, .63] }
    };
    var NIGHT = [22, 23, 0, 1, 2, 3, 4];
    var LAYERS = [
      { id: 'ee', name: 'Energy Efficiency', verb: 'Save', desc: 'Lowers the foundation of demand.' },
      { id: 'rt', name: 'Rates & Behavior', verb: 'Shift', desc: 'Reshapes when energy is used.' },
      { id: 'dr', name: 'Demand Management', verb: 'Dispatch', desc: 'Holds the remaining peak when the grid needs relief.' }
    ];
    var PROGS = [
      { id: 'hers', layer: 'ee', name: 'Home energy reports', pct: [.01, .015, .02], note: 'Sheet gives 1.5% only. 1.0% and 2.0% are placeholders.' },
      { id: 'tvin', layer: 'rt', name: 'Time-varying rate (opt-in)', red: .05, en: [.05, .10, .25], val: [102, 23, 22], note: '5% peak-period reduction per participant.' },
      { id: 'tvdef', layer: 'rt', name: 'Time-varying rate (default)', red: .05, en: [.75, .80, .85], def: true, val: [102, 23, 22], note: 'Scaled by the default-rate response setting.' },
      { id: 'tstat', layer: 'dr', name: 'Smart thermostat (opt-in)', kw: 1.1, assets: 494000, en: [.05, .15, .30], val: [189, 7, 22], anc: true, note: 'About 27% thermostat penetration.' },
      { id: 'oem', layer: 'dr', name: 'Smart thermostat (OEM opt-out)', kw: .5, assets: 197600, en: [.65, .75, .80], opt: true, val: [189, 7, 22], anc: true, note: 'Opt-out enrollment. Override rate applies.' },
      { id: 'ev', layer: 'dr', name: 'EV managed charging', kw: 0, assets: 60400, en: [.10, .20, .35], val: [189, 25, 25], pending: true, note: 'Data pending (EV MC data tab).' },
      { id: 'batt', layer: 'dr', name: 'Battery DR', kw: 5, assets: 2132, en: [.10, .20, .35], val: [119, 6, 31], anc: true, note: 'Sheet MW does not match its inputs. Reconciling.' },
      { id: 'bdr', layer: 'dr', name: 'Opt-out BDR', kw: .26, assets: 1800000, en: [.25, .35, .45], opt: true, val: [102, 8, 12], note: 'Opt-out enrollment. Override rate applies.' },
      { id: 'ci', layer: 'dr', name: 'Commercial & industrial DR', kw: 3, assets: 210650, en: [.05, .10, .25], val: [189, 23, 18], note: 'Per enrolled site.' }
    ];
    var REFS = [
      ['PJM 2027/28 capacity auction cleared at the $333.44/MW-day cap, about $121.7/kW-yr', 'https://insidelines.pjm.com/pjm-auction-procures-134479-mw-of-generation-resources/'],
      ['PJM 2028/29 auction cleared at the $325/MW-day cap', 'https://insidelines.pjm.com/pjm-capacity-auction-procures-138318-mw-of-generation-resources-as-work-continues-to-address-growing-electricity-demand/'],
      ['PJM demand resource ELCC class rating of 92% for 2027/28', 'https://www.pjm.com/-/media/DotCom/committees-groups/committees/mc/2025/20250723/20250723-item-02---2027-2028-bra-fpr-and-irm---presentation.pdf'],
      ['Brattle for Uplight: a representative Midwest utility grows flexible capacity from 146 to 235 MW, 3% to 5% of system peak', 'https://www.brattle.com/insights-events/publications/new-brattle-report-finds-utilities-can-grow-demand-side-capacity-by-60-with-demand-stack-approach/'],
      ['Opt-out design reached 70 to 80% participation at one Midwestern utility', 'https://www.marketscale.com/industries/energy/uplight-says-opt-out-enrollment-took-one-utilitys-demand-program-to-70-80-participation.md'],
      ['Event opt-out rates: 14.8% measured in California thermostat programs', 'https://www.aceee.org/sites/default/files/proceedings/ssb26/pdfs/219_0959_1434_000419.pdf'],
      ['Default time-varying rates deliver less per customer than opt-in, but reach far more customers', 'https://www.nber.org/system/files/working_papers/w23553/w23553.pdf']
    ];
    var OPEN = [
      'EV managed charging kW and value (Kate, EV MC data tab).',
      'Grid services value, including ancillary services (data coming).',
      'Energy efficiency dollar value and a Conservative / Ambitious spread.',
      'Winter and summer kW per asset. The sheet values are not split by season.',
      'Battery DR row: shown MW does not reproduce from its own inputs.',
      'Overlap rule across programs, and the override and default-response settings.',
      'Capacity value basis: proxy plant ($189/kW-yr) against PJM market (about $112/kW-yr after ELCC).',
      'Replace the illustrative hourly shapes with the EIA-930 PJM profile.'
    ];

    /* ---- state ---- */
    var st = { day: 'winter', lv: { ee: 1, rt: 1, dr: 1 }, lon: { ee: true, rt: true, dr: true }, pon: {}, h: null, moved: false };
    PROGS.forEach(function (p) { st.pon[p.id] = !p.pending; });
    if (full) {
      var qd = (new URLSearchParams(location.search).get('day') || '');
      if (DAYS[qd]) st.day = qd;
    }

    /* ---- model ---- */
    function base(p, lv) {
      if (p.pending) return 0;
      if (p.pct) return U.cust * A.kwCust * p.pct[lv] / 1000;
      if (p.red) return U.cust * p.en[lv] * p.red * A.kwCust * (p.def ? A.defResp : 1) / 1000;
      return p.assets * p.en[lv] * p.kw * (p.opt ? 1 - A.override : 1) / 1000;
    }
    function run() {
      var day = DAYS[st.day], i, h, p;
      var mx = Math.max.apply(null, day.shape);
      var L = day.shape.map(function (s) { return s / mx * day.peak; });
      var Lmax = Math.max.apply(null, L);
      var live = function (x) { return st.lon[x.layer] && st.pon[x.id] && !x.pending; };
      var k = PROGS.filter(function (x) { return RES.indexOf(x.id) > -1 && live(x); }).length;
      var oc = k > 1 ? 1 - Math.min(.3, A.overlap * (k - 1)) : 1;
      var mw = {}, tot = { ee: 0, rt: 0, dr: 0 }, val = { cap: 0, en: 0, dist: 0 };
      PROGS.forEach(function (x) {
        var m = live(x) ? base(x, st.lv[x.layer]) * (RES.indexOf(x.id) > -1 ? oc : 1) : 0;
        mw[x.id] = m; tot[x.layer] += m;
        if (m && x.val) {
          val.cap += m * (A.basis === 'pjm' ? PJM_CAP : x.val[0]) / 1000;
          val.en += m * x.val[1] / 1000; val.dist += m * x.val[2] / 1000;
        }
      });
      /* Save: efficiency follows the shape of the load */
      var R1 = L.map(function (v) { return v - tot.ee * v / Lmax; });
      /* Shift: reduce in the rate's peak hours, push 70% of that energy to the night */
      var w = L.map(function (v, hh) { return day.win.indexOf(hh) > -1 ? v / Lmax : 0; });
      var wmax = Math.max.apply(null, w) || 1, cut = w.map(function (v) { return tot.rt * v / wmax; });
      var shifted = cut.reduce(function (a, b) { return a + b; }, 0) * A.rebound / NIGHT.length;
      var R2 = R1.map(function (v, hh) { return v - cut[hh] + (NIGHT.indexOf(hh) > -1 ? shifted : 0); });
      /* Dispatch: each customer gets one event of evLen hours. The fleet is staggered across the peak, so
         the utility has P MW of power and P x evLen MWh of energy to shave the highest hours. */
      var len = A.evLen, P = tot.dr, E = P * len, used = R2.map(function () { return 0; }), out = R2.slice();
      var take = function (c) { return R2.map(function (v) { return Math.min(P, Math.max(0, v - c)); }); };
      var sum = function (a) { return a.reduce(function (x, y) { return x + y; }, 0); };
      var blocks = [];
      if (P > 0) {
        var c0 = Math.min.apply(null, R2) - P, c1 = Math.max.apply(null, R2), n;
        for (n = 0; n < 40; n++) { var mid = (c0 + c1) / 2; if (sum(take(mid)) > E) c0 = mid; else c1 = mid; }
        used = take(c1); out = R2.map(function (v, hh) { return v - used[hh]; });
        for (h = 0; h < 24; h++) if (used[h] > .5) { if (blocks.length && blocks[blocks.length - 1][1] === h) blocks[blocks.length - 1][1] = h + 1; else blocks.push([h, h + 1]); }
      }
      var mxf = function (a) { return Math.max.apply(null, a); };
      var pL = mxf(L), pA = mxf(out), pE = mxf(R1), pR = mxf(R2);
      return { L: L, out: out, blocks: blocks, len: len, pL: pL, pA: pA, tot: tot, mw: mw, val: val, peakHour: L.indexOf(pL),
        c: { ee: pL - pE, rt: pE - pR, dr: pR - pA }, total: pL - pA, hasDR: tot.dr > 0, k: k, oc: oc };
    }

    /* ---- build the layer cards once (the switches keep their spring state) ---- */
    var check = function (attr, label, on, dis) {
      return '<ul class="ul-sc"><li><label class="ul-sc-row"><input type="checkbox" ' + attr + (on ? ' checked' : '') + (dis ? ' disabled' : '') + '>' +
        '<span class="ul-sc-box"><svg viewBox="0 0 16 16" aria-hidden="true"><path pathLength="1" d="M3.5 8.5l3 3 6-7"/></svg></span>' +
        '<span class="ul-sc-text">' + label + '<i></i></span></label></li></ul>';
    };
    var layersEl = q('.ul-sim-layers');
    layersEl.innerHTML = LAYERS.map(function (l) {
      var progs = full ? '<ul class="ul-sim-progs">' + PROGS.filter(function (p) { return p.layer === l.id; }).map(function (p) {
        return '<li class="ul-sim-prog' + (p.pending ? ' pending' : '') + '">' +
          check('data-prog="' + p.id + '"', p.name, !p.pending, p.pending).replace('<ul class="ul-sc">', '<ul class="ul-sc" style="min-width:0">') +
          '<span class="ul-sim-pmw" data-k="pm-' + p.id + '"></span><span class="ul-sim-pinfo" data-k="pi-' + p.id + '"></span></li>';
      }).join('') + '</ul>' : '';
      return '<article class="ul-card ul-sim-layer" data-layer="' + l.id + '"><div class="ul-sim-lh">' +
        check('data-lon="' + l.id + '"', l.name, true) + '<span class="ul-sim-lmw"><span data-k="lm-' + l.id + '">0</span><i>MW</i></span></div>' +
        '<p class="ul-sim-ld"><b>' + l.verb + '</b>' + l.desc + '</p>' +
        '<div class="ul-sim-seg" data-seg="lv" data-layer="' + l.id + '">' + (full ? LV : ['Low', 'Target', 'High']).map(function (n, i) {
          return '<button type="button" data-v="' + i + '"' + (i === 1 ? ' class="on"' : '') + '>' + n + '</button>';
        }).join('') + '</div>' + (l.id === 'dr' ? '<p class="ul-sim-cap" data-k="drcap"></p>' : '') + progs + '</article>';
    }).join('');

    if (full) {
      q('.ul-sim-bars').innerHTML = LAYERS.map(function (l) {
        return '<div class="ul-sim-bar-row"><span>' + l.verb + ' &middot; ' + l.name + '</span><div class="ul-sim-track"><i data-k="bar-' + l.id + '"></i></div><output data-k="bv-' + l.id + '"></output></div>';
      }).join('');
      var head = '<div class="ul-sim-trow th"><span>Program</span><span>Assets</span><span>Enrollment C / T / A</span><span>kW</span><span>$/kW-yr cap / energy / dist</span><span>Anc.</span><span>Note</span></div>';
      var rows = PROGS.map(function (p) {
        var en = p.en ? p.en.map(function (v, i) { return '<span class="lv" data-lvi="' + i + '">' + Math.round(v * 100) + '%</span>'; }).join(' / ')
          : p.pct.map(function (v, i) { return '<span class="lv" data-lvi="' + i + '">' + (v * 100).toFixed(1) + '%</span>'; }).join(' / ');
        var asset = p.assets ? (p.assets >= 1e6 ? (p.assets / 1e6) + 'M' : num(p.assets)) : 'all customers';
        var kw = p.kw ? p.kw : (p.red ? (p.red * 100) + '% cut' : (p.pct ? 'of load' : 'n/a'));
        var v = p.val ? '$' + p.val[0] + ' / $' + p.val[1] + ' / $' + p.val[2] : 'not in sheet';
        return '<div class="ul-sim-trow"><b>' + p.name + '<small data-k="tm-' + p.id + '"></small></b><span>' + asset + '</span><span>' + en + '</span><span>' + kw + '</span><span>' + v + '</span><span>' + (p.anc ? 'Yes' : '') + '</span><span>' + p.note + '</span></div>';
      }).join('');
      q('.ul-sim-tbl').innerHTML = head + rows;
      q('.ul-sim-refs').innerHTML = REFS.map(function (r) { return '<li><a href="' + r[1] + '" target="_blank" rel="noopener">' + r[0] + '</a></li>'; }).join('');
      q('.ul-sim-open').innerHTML = OPEN.map(function (t) { return '<li>' + t + '</li>'; }).join('');
    }

    /* ---- chart helpers ---- */
    var gridG = q('.ul-sim-gridg'), yEl = q('.ul-sim-y'), chart = q('.ul-sim-chart'), cross = q('.ul-sim-cross'), read = q('.ul-sim-read');
    var pBase = q('.ul-sim-base'), pStack = q('.ul-sim-stack'), pArea = q('.ul-sim-area'), pGap = q('.ul-sim-gap');
    var ev = q('.ul-sim-ev'), evl = q('.ul-sim-evl');
    var X = function (hh) { return (hh + .5) / 24 * 1000; };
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

    function draw(r) {
      lo = Math.floor(Math.min(Math.min.apply(null, r.L), Math.min.apply(null, r.out)) / 1000) * 1000;
      hi = Math.ceil(r.pL / 1000) * 1000; if (hi - lo < 2000) lo = hi - 2000;
      var ticks = [], t, g = '', yl = '';
      for (t = lo; t <= hi; t += 1000) ticks.push(t);
      ticks.forEach(function (v) {
        g += '<path d="M0 ' + Y(v).toFixed(1) + 'H1000"/>';
        yl += '<span style="top:' + (Y(v) / 260 * 100).toFixed(2) + '%">' + num(v) + '</span>';
      });
      gridG.innerHTML = g; yEl.innerHTML = yl;
      var bp = r.L.map(function (v, hh) { return [X(hh), Y(v)]; }), sp = r.out.map(function (v, hh) { return [X(hh), Y(v)]; });
      pBase.setAttribute('d', smooth(bp));
      var sd = smooth(sp);
      pStack.setAttribute('d', sd);
      pArea.setAttribute('d', sd + 'L' + X(23).toFixed(1) + ' 260L' + X(0).toFixed(1) + ' 260Z');
      pGap.setAttribute('d', sd + smooth(bp.slice().reverse(), true) + 'Z');
      if (r.blocks.length) {
        ev.setAttribute('d', r.blocks.map(function (b) { var x0 = b[0] / 24 * 1000, x1 = b[1] / 24 * 1000; return 'M' + x0 + ' 0H' + x1 + 'V260H' + x0 + 'Z'; }).join(''));
        ev.style.display = '';
        var first = r.blocks[0], lastB = r.blocks[r.blocks.length - 1];
        evl.style.left = (first[0] / 24 * 100) + '%';
        evl.textContent = 'Dispatch ' + hourLabel(first[0]) + (r.blocks.length === 1 ? ' to ' + hourLabel(first[1] % 24) : ' and ' + r.blocks.length + ' windows'); evl.style.display = '';
      } else { ev.style.display = 'none'; evl.style.display = 'none'; }
    }
    function hourLabel(hh) { return (hh % 12 || 12) + (hh < 12 ? ' AM' : ' PM'); }
    function place(hh) {
      st.h = Math.max(0, Math.min(23, hh));
      if (!cur) return;
      var b = cur.L[st.h], s = cur.out[st.h], px = (st.h + .5) / 24;
      cross.style.setProperty('--x', (px * 100) + '%');
      cross.style.setProperty('--y', (Y(s) / 260 * 100) + '%');
      read.innerHTML = hourLabel(st.h) + '<span>' + num(b) + '<small>baseline</small></span><span>' + num(s) + '<small>with stack</small></span><span><em>&minus;' + num(b - s) + '</em><small>MW</small></span>';
      chart.setAttribute('aria-valuenow', st.h);
      var plotW = q('.ul-sim-plot').getBoundingClientRect().width, half = read.offsetWidth / 2, x = px * plotW;
      read.style.left = Math.max(half - x - 40, Math.min(plotW - half - x + 4, 0)) + 'px';   // keep the readout inside the card
    }

    /* ---- render ---- */
    function set(k, v) { var n = q('[data-k="' + k + '"]'); if (n) n.innerHTML = v; }
    function render() {
      var r = cur = run();
      draw(r);
      place(st.moved && st.h != null ? st.h : r.peakHour);
      var pct = r.total / r.pL * 100;
      set('red', num(r.total));
      set('redsub', one(pct) + '% of the ' + num(r.pL) + ' MW baseline peak. Brattle reports 3% to 5% for a representative utility.');
      set('after', num(r.pA) + ' <i>MW</i>');
      set('before', 'down from ' + num(r.pL) + ' MW baseline');
      set('dr', one(r.tot.dr) + ' <i>MW</i>');
      set('drsub', r.hasDR ? r.len + '-hr events &middot; ' + num(r.tot.dr * r.len) + ' MWh' : 'Demand Management is off');
      var vt = r.val.cap + r.val.en + r.val.dist;
      set('val', money(vt) + ' <i>/ yr</i>');
      set('valsub', vt ? 'Capacity ' + money(r.val.cap) + ' &middot; energy ' + money(r.val.en) + ' &middot; distribution ' + money(r.val.dist) : 'Switch on a layer to see value');
      set('drcap', r.hasDR ? 'Each customer is called once, for ' + r.len + ' hr, staggered across the peak. ' + (r.c.dr >= r.tot.dr - .5 ? 'All ' + num(r.tot.dr) + ' MW lands on the peak.' : num(r.c.dr) + ' of ' + num(r.tot.dr) + ' MW lands on the peak.') : '');
      LAYERS.forEach(function (l) {
        set('lm-' + l.id, st.lon[l.id] ? '&minus;' + num(r.c[l.id]) : '0');
        var card = q('.ul-sim-layer[data-layer="' + l.id + '"]'); card.classList.toggle('off', !st.lon[l.id]);
      });
      if (full) {
        var mxc = Math.max(1, r.c.ee, r.c.rt, r.c.dr);
        LAYERS.forEach(function (l) {
          q('[data-k="bar-' + l.id + '"]').style.width = (st.lon[l.id] ? r.c[l.id] / mxc * 100 : 0) + '%';
          set('bv-' + l.id, '&minus;' + num(st.lon[l.id] ? r.c[l.id] : 0) + ' MW');
        });
        PROGS.forEach(function (p) {
          var m = r.mw[p.id], lvl = st.lv[p.layer];
          set('pm-' + p.id, p.pending ? 'pending' : (m ? '&minus;' + one(m) + ' MW' : '0 MW'));
          var info = p.pending ? 'Data pending' : p.pct ? (p.pct[lvl] * 100).toFixed(1) + '% load reduction'
            : p.red ? Math.round(p.en[lvl] * 100) + '% enrolled' + (p.def ? ', ' + Math.round(A.defResp * 100) + '% response' : '')
            : Math.round(p.en[lvl] * 100) + '% of ' + (p.assets >= 1e6 ? (p.assets / 1e6) + 'M' : num(p.assets)) + ' &middot; ' + p.kw + ' kW' + (p.opt ? ' &middot; ' + Math.round(A.override * 100) + '% override' : '');
          set('pi-' + p.id, info);
          set('tm-' + p.id, p.pending ? '' : one(m) + ' MW at ' + LV[lvl]);
        });
        qa('.ul-sim-trow .lv').forEach(function (n) {
          var row = n.closest('.ul-sim-trow'), idx = [].indexOf.call(row.parentNode.children, row) - 1, p = PROGS[idx];
          n.classList.toggle('on', p && +n.dataset.lvi === st.lv[p.layer]);
        });
        set('basisnote', A.basis === 'pjm'
          ? 'PJM 2027/28 price ($333.44/MW-day, about $121.7/kW-yr) times the 92% demand resource ELCC: $' + one(PJM_CAP) + '/kW-yr.'
          : 'Proxy-plant capacity values from the data model, $102 to $189/kW-yr.');
        qa('[data-o]').forEach(function (o) { var key = o.dataset.o; o.textContent = Math.round(A[key] * 100) + '%'; });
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
      st.moved = true; place(Math.floor((e.clientX - r.left) / r.width * 24));
    }
    chart.addEventListener('pointerdown', function (e) { drag = true; chart.setPointerCapture(e.pointerId); fromEvent(e); });
    chart.addEventListener('pointermove', function (e) { if (drag || e.pointerType === 'mouse') fromEvent(e); });
    chart.addEventListener('pointerup', function () { drag = false; });
    chart.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { st.moved = true; place(st.h + 1); e.preventDefault(); }
      if (e.key === 'ArrowLeft') { st.moved = true; place(st.h - 1); e.preventDefault(); }
    });
    if (window.ResizeObserver) new ResizeObserver(function () { if (el.isConnected && cur) place(st.h); }).observe(chart);
    render();
  },
  vars: [['DAYS', 'Hourly load shape, peak MW and the rate peak hours for each day type. Illustrative until EIA-930 data is attached.'], ['PROGS', 'Every program: assets, enrollment at Conservative / Target / Ambitious, kW per asset and $/kW-yr values from the data model.'], ['A', 'Model settings: override rate, default-rate response, overlap haircut, event length and capacity value basis.'], ['PJM_CAP', 'PJM market capacity value in $/kW-yr: auction price times demand resource ELCC.'], ['data-mode', 'preview shows the compact block with a link out. full shows every control and assumption.'], ['data-cta', 'Links to the full simulator page. Remove them when you already are on that page.']]
}

});
