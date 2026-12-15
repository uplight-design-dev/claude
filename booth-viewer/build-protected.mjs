// Builds the password-protected booth-viewer/index.html.
//   BOOTH_PASSWORD='your password' node build-protected.mjs path/to/source.html > index.html
// The source page is encrypted (AES-256-GCM, key from PBKDF2-SHA256, 600,000 rounds) and only the
// ciphertext is committed. The password is never stored in the repo. Keep source.html OUT of the repo.
import { readFileSync } from 'node:fs';
import { webcrypto as crypto } from 'node:crypto';

const pw = process.env.BOOTH_PASSWORD;
const src = process.argv[2];
if (!pw || pw.length < 12 || !src) { console.error('Usage: BOOTH_PASSWORD=<12+ chars> node build-protected.mjs source.html > index.html'); process.exit(1); }

const ITER = 600000;
const salt = crypto.getRandomValues(new Uint8Array(16));
const iv = crypto.getRandomValues(new Uint8Array(12));
const enc = new TextEncoder();
const base = await crypto.subtle.importKey('raw', enc.encode(pw), 'PBKDF2', false, ['deriveKey']);
const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: ITER, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, enc.encode(readFileSync(src, 'utf8'))));
const b64 = (u) => Buffer.from(u).toString('base64');
const payload = JSON.stringify({ v: 1, iter: ITER, salt: b64(salt), iv: b64(iv), ct: b64(ct) });

process.stdout.write(`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Booth Viewer · Uplight Labs</title>
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#0b0b0c">
<style>
@font-face{font-family:'MarkOT';src:url(/assets/fonts/MarkOT-Book.otf) format('opentype');font-weight:400;font-display:swap}
@font-face{font-family:'MarkOT';src:url(/assets/fonts/MarkOT-Medium.otf) format('opentype');font-weight:500;font-display:swap}
@font-face{font-family:'MarkOT';src:url(/assets/fonts/MarkOT-Bold.otf) format('opentype');font-weight:700;font-display:swap}
:root{--bg:#fff;--text:#0d0d12;--muted:#5f5f6b;--border:#e6e6ea;--ctl:#f4f4f5;--accent:#0047ff}
:root[data-theme=dark]{--bg:#0e0c13;--text:#f4f3f7;--muted:#a5a2b3;--border:#26232f;--ctl:rgba(255,255,255,.06);--accent:#7ba0ff}
*{box-sizing:border-box}html,body{height:100%}
body{margin:0;background:var(--bg);color:var(--text);font-family:'MarkOT',system-ui,-apple-system,'Segoe UI',sans-serif;-webkit-font-smoothing:antialiased;display:flex;align-items:center;justify-content:center;padding:24px}
.card{width:100%;max-width:380px}
.logo{display:flex;align-items:baseline;gap:6px;font-size:26px;letter-spacing:-.03em;line-height:1;margin-bottom:28px}
.logo b{font-weight:700}.logo span{background:linear-gradient(90deg,#0047ff,#00e297);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent}
h1{font-size:22px;letter-spacing:-.4px;margin:0 0 6px;font-weight:700}
p{margin:0 0 20px;font-size:14px;line-height:1.5;color:var(--muted)}
form{display:flex;gap:8px}
input{flex:1;min-width:0;height:44px;padding:0 14px;border-radius:12px;border:1px solid var(--border);background:var(--ctl);color:var(--text);font:inherit;font-size:15px}
input:focus{outline:2px solid var(--accent);outline-offset:1px}
button{height:44px;padding:0 20px;border-radius:999px;border:0;background:var(--text);color:var(--bg);font:inherit;font-size:14px;font-weight:500;cursor:pointer;transition:transform .12s,opacity .15s}
button:active{transform:scale(.97)}button[disabled]{opacity:.5;cursor:wait}
.err{min-height:20px;margin:12px 2px 0;font-size:13px;color:#d92d20}
</style>
</head>
<body>
<main class="card">
  <div class="logo"><b>uplight</b><span>labs</span></div>
  <h1>Booth Viewer</h1>
  <p>DTECH 2027 · Octopus Energy + Uplight · 30′ × 30′. Enter the team password to continue.</p>
  <form id="f"><input id="pw" type="password" autocomplete="current-password" placeholder="Password" aria-label="Password" autofocus required><button id="go" type="submit">Unlock</button></form>
  <div class="err" id="err" role="alert"></div>
</main>
<script type="application/json" id="blob">${payload}</script>
<script>
(function(){
  try{var t=localStorage.getItem('labs-theme');if(t)document.documentElement.dataset.theme=t}catch(e){}
  var P=JSON.parse(document.getElementById('blob').textContent),f=document.getElementById('f'),pw=document.getElementById('pw'),go=document.getElementById('go'),err=document.getElementById('err');
  function u8(b){return Uint8Array.from(atob(b),function(c){return c.charCodeAt(0)})}
  async function open(pass){
    var enc=new TextEncoder(),base=await crypto.subtle.importKey('raw',enc.encode(pass),'PBKDF2',false,['deriveKey']);
    var key=await crypto.subtle.deriveKey({name:'PBKDF2',salt:u8(P.salt),iterations:P.iter,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['decrypt']);
    var pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:u8(P.iv)},key,u8(P.ct));
    return new TextDecoder().decode(pt);
  }
  function show(html){document.open();document.write(html);document.close()}
  async function attempt(pass,silent){
    if(!window.crypto||!crypto.subtle){err.textContent='This page needs a secure (https) connection.';return}
    go.disabled=true;err.textContent='';
    try{var html=await open(pass);try{sessionStorage.setItem('booth-pw',pass)}catch(e){}show(html)}
    catch(e){go.disabled=false;try{sessionStorage.removeItem('booth-pw')}catch(_){}if(!silent){err.textContent='That password did not work.';pw.select()}}
  }
  f.addEventListener('submit',function(e){e.preventDefault();attempt(pw.value,false)});
  try{var saved=sessionStorage.getItem('booth-pw');if(saved)attempt(saved,true)}catch(e){}
})();
</script>
</body>
</html>
`);
