/* AI Registry: a snapshot of the Asana board, plus an in-page Asana sign-in for live data. */
(function () {
  var root = document.getElementById('registry-board');
  if (!root || !window.ULRegistry) return;
  var R = window.ULRegistry, PROJ = R.projectGid;
  var sections = R.sections, live = false, note = '', cfg = null, pending = null;
  var esc = function (s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };
  var COLORS = ['#0047ff', '#00a86f', '#7a4dff', '#d9622b', '#0f8fa8'];
  function store(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); if (v === null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, v); } catch (e) {} return null; }
  function auth() { try { return JSON.parse(store('reg-auth') || 'null'); } catch (e) { return null; } }
  function initials(n) { return n.split(/\s+/).map(function (w) { return w[0]; }).slice(0, 2).join('').toUpperCase(); }
  function avatar(n, i) { return '<span class="reg-av" title="' + esc(n) + '" style="background:' + COLORS[(n.length + i) % COLORS.length] + '">' + esc(initials(n)) + '</span>'; }
  var ICON = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 7.5l1.3 2.7 3 .4-2.2 2.1.5 3-2.6-1.4-2.6 1.4.5-3-2.2-2.1 3-.4z"/></svg>';
  var CARET = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
  var CHECK = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  var open = {};

  /* ---------- board ---------- */
  function render() {
    var a = auth();
    root.innerHTML =
      '<div class="reg-head"><span class="reg-ico">' + ICON + '</span><h3>' + esc(R.name) + '</h3>' +
      '<span class="reg-status">' + (live ? '<i class="reg-dot"></i>Live from Asana' : 'Snapshot, ' + esc(R.asOf)) + '</span></div>' +
      '<div class="reg-bar"><button type="button" class="ctl reg-add">+ Add task</button><span class="reg-note">' + esc(note) + '</span>' +
      (a ? '<span class="reg-who">' + esc(a.name || 'Connected') + '</span><button type="button" class="ctl sm reg-out">Disconnect</button>'
         : '<button type="button" class="ctl sm reg-conn">Connect Asana</button>') + '</div>' +
      '<div class="reg-table" role="table" aria-label="' + esc(R.name) + '">' +
      '<div class="reg-row reg-th" role="row"><span>Name</span><span class="c2">Created by</span><span class="c3">Collaborators</span><span class="c4">AI Tool Used</span></div>' +
      sections.map(function (s) {
        var closed = open[s.gid] === false;
        return '<div class="reg-sec' + (closed ? ' closed' : '') + '" data-sec="' + s.gid + '">' +
          '<button type="button" class="reg-sh" aria-expanded="' + !closed + '">' + CARET + '<b>' + esc(s.name) + '</b><span>' + s.tasks.length + '</span></button>' +
          '<div class="reg-body">' + s.tasks.map(function (t) {
            return '<div class="reg-row reg-task' + (t.done ? ' done' : '') + '" role="row" tabindex="0" data-gid="' + t.gid + '">' +
              '<span class="reg-name"><i class="reg-chk">' + CHECK + '</i><span>' + esc(t.name) + '</span>' + (t.comments ? '<em>' + t.comments + '</em>' : '') + '</span>' +
              '<span class="c2">' + esc(t.createdBy || '') + '</span>' +
              '<span class="c3">' + (t.people || []).map(avatar).join('') + '</span>' +
              '<span class="c4">' + esc(t.tool || '') + '</span></div>';
          }).join('') + '<button type="button" class="reg-addrow" data-sec="' + s.gid + '">Add task</button></div></div>';
      }).join('') + '</div>';
  }
  root.addEventListener('click', function (e) {
    var sh = e.target.closest('.reg-sh');
    if (sh) { var g = sh.parentNode.dataset.sec; open[g] = open[g] === false; render(); return; }
    var t = e.target.closest('.reg-task');
    if (t) return need(function () { showTask(t.dataset.gid); });
    var ad = e.target.closest('.reg-addrow');
    if (ad) return need(function () { showAdd(ad.dataset.sec); });
    if (e.target.closest('.reg-add')) return need(function () { showAdd(sections[0].gid); });
    if (e.target.closest('.reg-conn')) return need(null);
    if (e.target.closest('.reg-out')) { store('reg-auth', null); live = false; note = ''; sections = R.sections; render(); }
  });
  root.addEventListener('keydown', function (e) {
    var t = e.target.closest('.reg-task');
    if (t && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); t.click(); }
  });

  /* ---------- modal ---------- */
  var modal = document.createElement('div'); modal.className = 'reg-modal'; modal.hidden = true;
  modal.innerHTML = '<div class="reg-card" role="dialog" aria-modal="true" aria-live="polite"></div>';
  document.body.appendChild(modal);
  var card = modal.firstChild, lastFocus = null, closing = 0;
  function show(html, kind) {
    clearTimeout(closing);
    var fresh = modal.hidden;
    if (fresh) lastFocus = document.activeElement;
    card.className = 'reg-card' + (kind ? ' ' + kind : '') + (modal.classList.contains('in') ? ' in' : '');
    card.innerHTML = '<button type="button" class="reg-x" aria-label="Close">&times;</button>' + html;
    modal.hidden = false;
    if (fresh) { void modal.offsetWidth; requestAnimationFrame(function () { modal.classList.add('in'); card.classList.add('in'); }); }
    else { card.classList.add('in'); card.classList.remove('swap'); void card.offsetWidth; card.classList.add('swap'); }
    var f = card.querySelector('input,textarea,button.go'); if (f) setTimeout(function () { f.focus({ preventScroll: true }); }, 60);
  }
  function hide() {
    if (modal.hidden) return;
    modal.classList.remove('in'); card.classList.remove('in');
    closing = setTimeout(function () { modal.hidden = true; if (lastFocus && lastFocus.focus) lastFocus.focus(); }, 220);
  }
  modal.addEventListener('click', function (e) { if (e.target === modal || e.target.closest('.reg-x') || e.target.closest('.reg-later')) hide(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !modal.hidden) hide(); });
  card.addEventListener('pointermove', function (e) {
    var r = card.getBoundingClientRect();
    card.style.setProperty('--x', (e.clientX - r.left) + 'px'); card.style.setProperty('--y', (e.clientY - r.top) + 'px');
  });
  var SPARK = '<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true"><path d="M12 2.5c.5 4.6 2.9 7 7.5 7.5-4.6.5-7 2.9-7.5 7.5-.5-4.6-2.9-7-7.5-7.5 4.6-.5 7-2.9 7.5-7.5z"/><circle cx="19" cy="19" r="2.1"/></svg>';
  var BOARD = '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="7" r="1.6"/><path d="M11 7h8"/><circle cx="6" cy="12" r="1.6"/><path d="M11 12h8"/><circle cx="6" cy="17" r="1.6"/><path d="M11 17h5"/></svg>';
  var TICK = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  var LOCK = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>';
  var ARROW = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  /* Drop the official Asana icon at /assets/asana-icon.svg and it replaces the generic board tile. */
  var asanaImg = '';
  (function () { var im = new Image(); im.onload = function () { asanaImg = '<img src="/assets/asana-icon.svg" alt="" width="30" height="30">'; }; im.src = '/assets/asana-icon.svg'; })();
  function illustration() {
    return '<div class="reg-ill" aria-hidden="true"><span class="reg-tile t1">' + SPARK + '</span>' +
      '<span class="reg-link"><i></i><i></i><i></i><b>' + TICK + '</b></span>' +
      '<span class="reg-tile t2">' + (asanaImg || BOARD) + '</span></div>';
  }

  /* ---------- sign in ---------- */
  function getCfg() {
    if (cfg) return Promise.resolve(cfg);
    return fetch('/api/asana-config').then(function (r) { return r.ok ? r.json() : { clientId: '' }; }).catch(function () { return { clientId: '' }; })
      .then(function (c) { if (c.clientId) cfg = c; return c; });
  }
  function need(action) {
    if (auth() && live) { if (action) action(); return; }
    pending = action; showConnect();
  }
  function showConnect(msg) {
    getCfg().then(function (c) {
      if (!c.clientId) {
        show(illustration() + '<h4>Asana is not connected yet</h4><p>Once an admin adds the Labs app to Asana, you will be able to connect here, open tasks and add ideas without leaving this page.</p>' +
          '<div class="reg-act"><a class="ctl reg-ghost" href="https://app.asana.com/1/' + R.workspaceGid + '/project/' + PROJ + '" target="_blank" rel="noopener">Open the board in Asana</a></div>', 'is-off');
        return;
      }
      show(illustration() + '<h4>Connect your Asana</h4><p>' + (msg ? esc(msg) : 'Sign in with Asana in a small window to open tasks and add ideas. You stay right here on Labs.') + '</p>' +
        '<div class="reg-act col"><button type="button" class="ctl go reg-go">Connect Asana' + ARROW + '</button><button type="button" class="reg-later">Not now</button></div>' +
        '<p class="reg-fine">' + LOCK + 'Labs never sees your password. You only see what your Asana account can access, and this board is private.</p>', msg ? 'is-warn' : 'is-idle');
    });
  }
  function showWaiting() {
    show(illustration() + '<h4>Waiting for Asana</h4><p>Finish signing in in the other window. This will update by itself.</p>' +
      '<div class="reg-act col"><button type="button" class="reg-later">Cancel</button></div>', 'is-wait');
  }
  function showDone(name, then) {
    show(illustration() + '<h4>You are connected</h4><p>' + (name ? 'Signed in as ' + esc(name) + '.' : 'Signed in to Asana.') + '</p>', 'is-ok');
    setTimeout(then, 1100);
  }
  card.addEventListener('click', function (e) { if (e.target.closest('.reg-go')) connect(); });
  function rand() { var a = new Uint8Array(16); crypto.getRandomValues(a); return Array.prototype.map.call(a, function (b) { return b.toString(16).padStart(2, '0'); }).join(''); }
  function connect() {
    getCfg().then(function (c) {
      var state = rand(), redirect = location.origin + '/asana-callback.html';
      var url = 'https://app.asana.com/-/oauth_authorize?' + new URLSearchParams({ client_id: c.clientId, redirect_uri: redirect, response_type: 'code', state: state });
      var w = window.open(url, 'asana-connect', 'width=520,height=720');
      if (!w) return showConnect('Your browser blocked the sign-in window. Allow pop-ups for this site and try again.');
      showWaiting();
      function onMsg(ev) {
        if (ev.origin !== location.origin || !ev.data || ev.data.type !== 'asana-oauth') return;
        window.removeEventListener('message', onMsg);
        if (ev.data.state !== state || !ev.data.code) return showConnect('Asana sign-in was cancelled or did not complete.');
        fetch('/api/asana-token', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ code: ev.data.code, redirect_uri: redirect }) })
          .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j.error || 'failed'); return j; }); })
          .then(function (j) { saveToken(j); return load(); })
          .then(function (ok) { if (!ok) return; var p = pending; pending = null; showDone((auth() || {}).name, function () { if (p) p(); else hide(); }); })
          .catch(function () { showConnect('Could not finish connecting. Please try again.'); });
      }
      window.addEventListener('message', onMsg);
    });
  }
  function saveToken(j) {
    var a = auth() || {};
    store('reg-auth', JSON.stringify({ token: j.access_token, refresh: j.refresh_token || a.refresh, exp: Date.now() + (j.expires_in || 3600) * 1000 - 60000, name: j.name || a.name }));
  }
  function token() {
    var a = auth(); if (!a) return Promise.reject(new Error('signed out'));
    if (Date.now() < a.exp || !a.refresh) return Promise.resolve(a.token);
    return fetch('/api/asana-token', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ refresh_token: a.refresh }) })
      .then(function (r) { if (!r.ok) throw new Error('refresh failed'); return r.json(); }).then(function (j) { saveToken(j); return j.access_token; });
  }
  function api(path, method, body) {
    return token().then(function (t) {
      return fetch('/api/asana-api?path=' + encodeURIComponent(path), { method: method || 'GET', headers: { Authorization: 'Bearer ' + t, 'Content-Type': 'application/json' }, body: body ? JSON.stringify(body) : undefined });
    }).then(function (r) { return r.json().then(function (j) { if (!r.ok) { var e = new Error((j.errors && j.errors[0] && j.errors[0].message) || 'Request failed'); e.status = r.status; throw e; } return j.data; }); });
  }

  /* ---------- live data ---------- */
  function load() {
    var f = 'name,completed,created_by.name,followers.name,num_subtasks,memberships.section.gid,memberships.project.gid,custom_fields.name,custom_fields.display_value';
    return Promise.all([api('/projects/' + PROJ + '/sections?opt_fields=name'), api('/projects/' + PROJ + '/tasks?limit=100&opt_fields=' + f), api('/users/me?opt_fields=name')])
      .then(function (r) {
        var by = {}; r[0].forEach(function (s) { by[s.gid] = { gid: s.gid, name: s.name, tasks: [] }; });
        r[1].forEach(function (t) {
          var m = (t.memberships || []).filter(function (x) { return x.project && x.project.gid === PROJ; })[0], s = m && by[m.section.gid]; if (!s) return;
          var tool = (t.custom_fields || []).filter(function (c) { return c.name === 'AI Tool Used'; })[0];
          s.tasks.push({ gid: t.gid, name: t.name, done: t.completed, createdBy: t.created_by ? t.created_by.name : '', people: (t.followers || []).map(function (p) { return p.name; }), tool: tool && tool.display_value || '' });
        });
        sections = r[0].map(function (s) { return by[s.gid]; });
        var a = auth(); a.name = r[2].name; store('reg-auth', JSON.stringify(a));
        live = true; note = ''; render(); return true;
      }).catch(function (e) {
        live = false; sections = R.sections; render();
        if (e.status === 403 || e.status === 404) showConnect('Connected, but this Asana account is not a member of the board. Ask the board owner to add you, then try again.');
        else if (e.status === 401) { store('reg-auth', null); render(); showConnect('Your Asana session ended. Please connect again.'); }
        else showConnect('Could not load the board from Asana. Please try again.');
        return false;
      });
  }

  /* ---------- task detail and add ---------- */
  function link(gid) { return 'https://app.asana.com/1/' + R.workspaceGid + '/project/' + PROJ + '/task/' + gid; }
  function showTask(gid) {
    show('<h4>Loading…</h4>', 'is-plain');
    api('/tasks/' + gid + '?opt_fields=name,notes,completed,created_by.name,followers.name,memberships.section.name,memberships.project.gid,custom_fields.name,custom_fields.display_value')
      .then(function (t) {
        var m = (t.memberships || []).filter(function (x) { return x.project && x.project.gid === PROJ; })[0];
        var cf = (t.custom_fields || []).filter(function (c) { return c.display_value; });
        show('<h4>' + esc(t.name) + '</h4><dl class="reg-dl"><dt>Section</dt><dd>' + esc(m ? m.section.name : '') + '</dd><dt>Status</dt><dd>' + (t.completed ? 'Completed' : 'Open') + '</dd>' +
          '<dt>Created by</dt><dd>' + esc(t.created_by ? t.created_by.name : '') + '</dd><dt>Collaborators</dt><dd>' + esc((t.followers || []).map(function (p) { return p.name; }).join(', ') || 'None') + '</dd>' +
          cf.map(function (c) { return '<dt>' + esc(c.name) + '</dt><dd>' + esc(c.display_value) + '</dd>'; }).join('') + '</dl>' +
          (t.notes ? '<p class="reg-notes">' + esc(t.notes) + '</p>' : '') +
          '<div class="reg-act" style="justify-content:flex-start"><a class="ctl" href="' + link(gid) + '" target="_blank" rel="noopener">Open in Asana</a></div>', 'is-plain');
      }).catch(function () { show('<h4>Could not open this task</h4><p>You may not have access to it in Asana.</p>', 'is-plain'); });
  }
  function showAdd(secGid) {
    show('<h4>Add task</h4><form class="reg-form"><label>Name<input name="name" required maxlength="200" autocomplete="off" placeholder="What is the idea or project?"></label>' +
      '<label>Details<textarea name="notes" rows="4" placeholder="What are you trying to do, and which AI tool might help?"></textarea></label>' +
      '<label>Section<select name="sec">' + sections.map(function (s) { return '<option value="' + s.gid + '"' + (s.gid === secGid ? ' selected' : '') + '>' + esc(s.name) + '</option>'; }).join('') + '</select></label>' +
      '<p class="reg-small reg-err" hidden></p><div class="reg-act" style="justify-content:flex-start"><button type="submit" class="ctl go">Create task</button></div></form>', 'is-plain');
    var form = card.querySelector('form');
    form.addEventListener('submit', function (e) {
      e.preventDefault(); var d = new FormData(form), btn = form.querySelector('button'), err = form.querySelector('.reg-err'); btn.disabled = true; btn.textContent = 'Creating…';
      api('/tasks', 'POST', { data: { name: d.get('name'), notes: d.get('notes'), projects: [PROJ] } })
        .then(function (t) { return api('/sections/' + d.get('sec') + '/addTask', 'POST', { data: { task: t.gid } }); })
        .then(load).then(function (ok) { if (ok) { note = 'Task added in Asana.'; render(); hide(); } })
        .catch(function (x) { err.hidden = false; err.textContent = 'Could not create the task: ' + x.message; btn.disabled = false; btn.textContent = 'Create task'; });
    });
  }

  render();
  if (auth()) load();
})();
