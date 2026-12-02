/* Uplight Dot Com page behaviour: responsive mockup frame and the admin screenshot tour. */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };

  /* ---- live mockup: the iframe is laid out at a real device width, then scaled to fit ---- */
  var wrap = $('#mock');
  if (wrap) {
    var view = $('.mock-view', wrap), frame = $('iframe', view), btns = $$('.mock-dev button', wrap);
    var widths = { desktop: 1440, tablet: 820, phone: 390 }, mode = 'desktop';
    var layout = function () {
      var cw = view.clientWidth; if (!cw) return;
      var w = widths[mode], s = Math.min(1, cw / w), h = view.clientHeight;
      frame.style.width = w + 'px'; frame.style.height = Math.round(h / s) + 'px';
      frame.style.transform = 'scale(' + s + ')'; frame.style.left = Math.max(0, Math.round((cw - w * s) / 2)) + 'px';
    };
    var setMode = function (m) {
      mode = m; btns.forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.mode === m ? 'true' : 'false'); });
      $('#mock-w').textContent = widths[m] + ' px'; layout();
    };
    btns.forEach(function (b) { b.addEventListener('click', function () { setMode(b.dataset.mode); }); });
    if (window.ResizeObserver) new ResizeObserver(layout).observe(view); else window.addEventListener('resize', layout);
    /* on a narrow screen a scaled-down desktop view is unreadable, so start on the phone size */
    var started = false;
    var first = function () { if (started || !view.clientWidth) return; started = true; if (view.clientWidth < 600) setMode('phone'); };
    if (window.ResizeObserver) new ResizeObserver(first).observe(view);
    first(); layout();
  }

  /* ---- admin tour ---- */
  var tour = $('#tour');
  if (tour) {
    var tabs = $$('.tour-tabs button', tour), figs = $$('figure', tour);
    tabs.forEach(function (b, i) {
      b.addEventListener('click', function () {
        tabs.forEach(function (x, k) { x.setAttribute('aria-pressed', k === i ? 'true' : 'false'); });
        figs.forEach(function (f, k) { f.hidden = k !== i; });
      });
    });
  }
})();
