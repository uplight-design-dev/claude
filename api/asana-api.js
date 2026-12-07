/* A narrow pass-through to the Asana API. The person's own token goes along, so Asana's
   permissions decide what they can see. Only the calls the registry needs are allowed. */
var PROJECT = '1219747459327216';
var READ = [
  /^\/users\/me$/,
  new RegExp('^/projects/' + PROJECT + '/(sections|tasks)$'),
  /^\/tasks\/\d+$/,
  /^\/tasks\/\d+\/stories$/
];
var WRITE = [/^\/tasks$/, /^\/sections\/\d+\/addTask$/];
module.exports = async function (req, res) {
  res.setHeader('Cache-Control', 'no-store');
  var auth = req.headers.authorization || '';
  if (!/^Bearer\s+\S+$/.test(auth)) return res.status(401).json({ errors: [{ message: 'Not signed in' }] });
  var target;
  try { target = new URL(String(req.query.path || ''), 'https://app.asana.com/api/1.0'); } catch (e) { return res.status(400).json({ errors: [{ message: 'bad path' }] }); }
  var p = target.pathname.replace(/^\/api\/1\.0/, '');
  if (target.origin !== 'https://app.asana.com' || !String(req.query.path).startsWith('/')) return res.status(400).json({ errors: [{ message: 'bad path' }] });
  var rules = req.method === 'GET' ? READ : req.method === 'POST' ? WRITE : [];
  if (!rules.some(function (r) { return r.test(p); })) return res.status(403).json({ errors: [{ message: 'That call is not allowed here' }] });
  var init = { method: req.method, headers: { Authorization: auth, Accept: 'application/json' } };
  if (req.method === 'POST') { init.headers['Content-Type'] = 'application/json'; init.body = JSON.stringify(req.body || {}); }
  try {
    var r = await fetch('https://app.asana.com/api/1.0' + p + target.search, init);
    res.status(r.status).setHeader('Content-Type', 'application/json').send(await r.text());
  } catch (e) { res.status(502).json({ errors: [{ message: 'could not reach Asana' }] }); }
};
