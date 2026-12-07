/* Exchanges an Asana authorization code (or refresh token) for an access token.
   The client secret lives only in Vercel environment variables. */
module.exports = async function (req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  var id = process.env.ASANA_CLIENT_ID, secret = process.env.ASANA_CLIENT_SECRET;
  if (!id || !secret) return res.status(503).json({ error: 'Asana sign-in is not set up' });
  var b = req.body || {}, form = new URLSearchParams({ client_id: id, client_secret: secret });
  if (b.refresh_token) { form.set('grant_type', 'refresh_token'); form.set('refresh_token', String(b.refresh_token)); }
  else if (b.code && b.redirect_uri) {
    var u; try { u = new URL(String(b.redirect_uri)); } catch (e) { return res.status(400).json({ error: 'bad redirect_uri' }); }
    if (u.pathname !== '/asana-callback.html') return res.status(400).json({ error: 'bad redirect_uri' });
    form.set('grant_type', 'authorization_code'); form.set('code', String(b.code)); form.set('redirect_uri', u.href);
  } else return res.status(400).json({ error: 'code or refresh_token required' });
  try {
    var r = await fetch('https://app.asana.com/-/oauth_token', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: form });
    var j = await r.json();
    if (!r.ok) return res.status(r.status).json({ error: j.error_description || j.error || 'token request failed' });
    res.status(200).json({ access_token: j.access_token, refresh_token: j.refresh_token || b.refresh_token, expires_in: j.expires_in, name: j.data && j.data.name });
  } catch (e) { res.status(502).json({ error: 'could not reach Asana' }); }
};
