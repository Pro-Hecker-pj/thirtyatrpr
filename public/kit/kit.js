/* The THIRTY@RPR starter kit. Load it with <script src="../kit/kit.js"></script>, then call Kit.start({ ... }).
   Please don't change this file for your feature: everybody's draft uses it. The guide is STARTER_KIT.md.

   Two places to save, and your code is the same for both:
     Practice   (where every draft starts) only this browser, with four made-up students. No sign-in, no internet needed.
     Together   the shared test area. Institute sign-in, everybody who opens your draft sees the same items.
   The test area is for trying things out. It is not the real app and it can be emptied at any time. */
var Kit = (function(){
'use strict';
var MAX = 60000, PEOPLE = [['2026TST0001', 'Asha Test'], ['2026TST0002', 'Kabir Test'], ['2026TST0003', 'Meera Test'], ['2026TST0004', 'Rohan Test']];
var FB = 'https://www.gstatic.com/firebasejs/12.19.0/firebase-', CONFIG = { projectId: 'thirtyatrpr', appId: '1:179913818545:web:5b9ac08846032badbafd90', apiKey: atob('QUl6YVN5QWhCVHNmdVV6X0htc1FJMGl5blVQRVhhbGdTbEJ0c1p3'), authDomain: 'thirtyatrpr.firebaseapp.com', messagingSenderId: '179913818545' };
var o = null, items = [], me = null, api = null, stop = null, together = false, busy = false, note = '';
var canTogether = /^(thirtyatrpr\.web\.app|localhost)$/.test(location.hostname);

/* ---- small helpers for your page ---- */
// Always wrap what people typed in Kit.esc( ) before putting it in HTML, or they could break the page for everyone.
function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function ago(t){ var m = Math.round((Date.now() - t) / 6e4), h = Math.round(m / 60), d = Math.round(h / 24); return m < 1 ? 'just now' : m < 60 ? m + ' min ago' : h < 24 ? h + (h === 1 ? ' hour ago' : ' hours ago') : d === 1 ? 'yesterday' : d + ' days ago'; }
function day(iso){ var p = /^(\d{4})-(\d\d)-(\d\d)$/.exec(iso); return p ? new Date(+p[1], p[2] - 1, +p[3]).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' }) : ''; }
function rupees(n){ return '\u20b9' + Number(n || 0).toLocaleString('en-IN'); }
function say(text){ var e = document.getElementById('kitSay'); if(!e) return; e.textContent = text; e.classList.add('on'); clearTimeout(say.t); say.t = setTimeout(function(){ e.classList.remove('on'); }, 3500); }
// A photo from <input type="file" accept="image/*">, made small enough to save as part of an item. Gives you text to store.
function photo(file){
  return new Promise(function(ok, no){
    if(!file || !/^image\//.test(file.type)) return no(Error('Choose a photo.'));
    var url = URL.createObjectURL(file), im = new Image();
    im.onerror = function(){ URL.revokeObjectURL(url); no(Error('This photo can\'t be opened. Try a JPG or PNG.')); };
    im.onload = function(){
      URL.revokeObjectURL(url); var c = document.createElement('canvas'), size = 640, q = .75, out = '';
      do { var k = Math.min(1, size / Math.max(im.width, im.height)); c.width = Math.max(1, Math.round(im.width * k)); c.height = Math.max(1, Math.round(im.height * k)); var x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height); out = c.toDataURL('image/jpeg', q); size *= .8; q = Math.max(.5, q - .05); } while(out.length > 45000 && size > 60);
      ok(out);
    };
    im.src = url;
  });
}
// The <img> for a saved photo, or nothing. It only accepts pictures this kit made.
function img(p, alt){ return /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(p || '') ? '<img class="photo" src="' + p + '" alt="' + esc(alt || '') + '">' : ''; }
// A link that writes to whoever added the item, so nobody has to show a phone number.
function mail(item, subject){ return '<a class="btn" href="mailto:' + encodeURIComponent(item.by.toLowerCase()) + '@iitrpr.ac.in?subject=' + encodeURIComponent(subject || o.title) + '">Email ' + esc(item.byName.split(' ')[0]) + '</a>'; }

/* ---- saving ---- */
function key(){ return 'kit_' + o.app; }
function read(){ try { return JSON.parse(localStorage.getItem(key())); } catch(e){ return null; } }
function keep(list){ try { localStorage.setItem(key(), JSON.stringify(list)); } catch(e){ throw Error('This browser is out of space. Remove an item with a photo first.'); } items = list; }
function pack(d){
  var c = {}; Object.keys(d).forEach(function(k){ if(['id', 'by', 'byName', 'at', 'mine'].indexOf(k) < 0 && d[k] !== undefined) c[k] = d[k]; });
  var t = JSON.stringify(c); if(t.length > MAX) throw Error('That is too much to save in one item. Shorten the text or use one photo.'); return t;
}
function unpack(id, d){
  var c; try { c = JSON.parse(d.json); } catch(e){} if(!/^[\w-]+$/.test(id) || !c || typeof c !== 'object' || Array.isArray(c)) return null;
  return Object.assign(c, { id: id, by: String(d.by), byName: String(d.byName), at: d.at && d.at.toMillis ? d.at.toMillis() : Date.now(), mine: !!me && d.by === me.entry });
}
function find(id){ return items.filter(function(x){ return x.id === id; })[0]; }
function who(){ if(!me) throw Error('Sign in first.'); return me; }
function own(id){ var x = find(id); if(!x) throw Error('That item is gone.'); if(x.by !== who().entry) throw Error('Only the person who added this can change it.'); return x; }
function plain(e){ return Error(e && e.code === 'permission-denied' ? 'The test area didn\'t allow that.' : e && e.code ? 'Couldn\'t save. Check your connection and try again.' : e.message); }
function run(f){ return Promise.resolve().then(f).then(function(r){ if(!together) paint(); return r; }, function(e){ console.warn(e); throw plain(e); }); }
function ref(id){ var c = api.F.collection(api.db, 'drafts', o.app, 'items'); return id ? api.F.doc(c, id) : c; }
function add(d){ return run(function(){
  who(); var t = pack(d);
  if(together) return api.F.addDoc(ref(), { json: t, by: me.entry, byName: me.name, at: api.F.serverTimestamp() }).then(function(r){ return r.id; });
  var id = 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); keep([Object.assign(JSON.parse(t), { id: id, by: me.entry, byName: me.name, at: Date.now() })].concat(items)); return id;
}); }
function edit(id, changes){ return run(function(){
  var x = own(id), t = pack(Object.assign({}, x, changes));
  if(together) return api.F.updateDoc(ref(id), { json: t });
  keep(items.map(function(y){ return y.id === id ? Object.assign(JSON.parse(t), { id: id, by: y.by, byName: y.byName, at: y.at }) : y; }));
}); }
function remove(id){ return run(function(){ own(id); if(together) return api.F.deleteDoc(ref(id)); keep(items.filter(function(x){ return x.id !== id; })); }); }

/* ---- who you are, and which place is in use ---- */
function firebase(){
  return api ? Promise.resolve(api) : Promise.all(['app', 'auth', 'firestore'].map(function(n){ return import(FB + n + '.js'); })).then(function(m){ var app = m[0].initializeApp(CONFIG); return api = { A: m[1], F: m[2], auth: m[1].getAuth(app), db: m[2].getFirestore(app) }; });
}
function listen(){
  if(stop) stop(); stop = null; items = []; paint(); if(!me) return;
  stop = api.F.onSnapshot(api.F.query(ref(), api.F.orderBy('at', 'desc'), api.F.limit(100)), function(s){ note = ''; items = s.docs.map(function(d){ return unpack(d.id, d.data({ serverTimestamps: 'estimate' })); }).filter(Boolean); paint(); }, function(e){ console.warn(e); note = 'Couldn\'t load the shared items. Reload to try again.'; paint(); });
}
function goTogether(){
  busy = true; note = ''; bar();
  return firebase().then(function(){
    together = true; busy = false; me = null; items = []; paint();
    if(goTogether.off) return; goTogether.off = api.A.onAuthStateChanged(api.auth, function(u){
      if(!together) return; var m = u && /^([^@]+)@iitrpr\.ac\.in$/i.exec(u.email || '');
      if(!m){ me = null; if(u) note = 'Use your IIT Ropar account.'; return listen(); }
      u.getIdTokenResult().then(function(t){ if(!together) return; note = ''; me = { entry: m[1].toUpperCase(), name: t.claims.name || m[1].toUpperCase() }; listen(); });
    });
  }).catch(function(e){ console.warn(e); together = busy = false; note = 'Couldn\'t reach the test area. Check your connection.'; practice(); });
}
function signIn(){ var p = new api.A.GoogleAuthProvider(); p.setCustomParameters({ hd: 'iitrpr.ac.in', prompt: 'select_account' }); return api.A.signInWithPopup(api.auth, p).catch(function(e){ if(!/closed|cancelled/.test(e.code)) say('Sign-in didn\'t work. Allow pop-ups and try again.'); }); }
function practice(){
  together = false; if(stop) stop(); stop = null; if(goTogether.off){ goTogether.off(); goTogether.off = null; }
  var n = 0; try { n = +sessionStorage.getItem('kit_me') || 0; } catch(e){} be(n);
}
function be(n){
  var p = PEOPLE[n] || PEOPLE[0]; me = { entry: p[0], name: p[1] }; try { sessionStorage.setItem('kit_me', n); } catch(e){}
  items = read() || (o.samples || []).map(function(s, i){ var q = PEOPLE[(i + 1) % 4]; return Object.assign({}, s, { id: 's' + i, by: q[0], byName: q[1], at: Date.now() - (i + 1) * 54e5 }); }); paint();
}
function fresh(){ if(!confirm('Put the practice items back to how they started?')) return; try { localStorage.removeItem(key()); } catch(e){} practice(); }

/* ---- the strip at the top ---- */
function bar(){
  var b = document.getElementById('kitBar'); if(!b) return;
  b.innerHTML = '<div class="kit-row">' + (together
    ? '<p><b>Together.</b> ' + (me ? 'You are ' + esc(me.name) + '. Everyone testing this draft sees these items.' : 'Sign in with your IIT Ropar account to see the shared items.') + '</p>' + (me ? '<button class="link" data-kit="out">Sign out</button>' : '<button class="btn" data-kit="in">Sign in</button>') + '<button class="link" data-kit="practice">Back to practice</button>'
    : '<p><b>Practice.</b> Saved only in this browser.</p><label>Be <select class="input" data-kit="be">' + PEOPLE.map(function(p, i){ return '<option value="' + i + '"' + (me && me.entry === p[0] ? ' selected' : '') + '>' + p[1] + '</option>'; }).join('') + '</select></label><button class="link" data-kit="fresh">Start over</button>' + (canTogether ? '<button class="btn" data-kit="together"' + (busy ? ' disabled' : '') + '>' + (busy ? 'Connecting\u2026' : 'Test together') + '</button>' : '')) + '</div>' + (note ? '<p class="err" role="alert">' + esc(note) + '</p>' : '');
}
function paint(){ bar(); items.forEach(function(x){ x.mine = !!me && x.by === me.entry; }); o.draw(items.slice(), me); }
function start(options){
  o = options; if(!/^[a-z]{3,20}$/.test(o.app || '')) throw Error('Kit.start: app must be 3 to 20 small letters, like "marketplace".'); if(typeof o.draw !== 'function') throw Error('Kit.start: draw must be a function.');
  o.title = o.title || o.app; document.title = o.title + ' (draft)';
  var s = document.createElement('div'); s.id = 'kitSay'; s.setAttribute('role', 'status'); document.body.appendChild(s);
  var b = document.getElementById('kitBar');
  b.addEventListener('click', function(e){ var t = e.target.closest('button[data-kit]'), k = t && t.getAttribute('data-kit'); if(k === 'together') goTogether(); else if(k === 'in') signIn(); else if(k === 'out') api.A.signOut(api.auth); else if(k === 'practice'){ note = ''; practice(); } else if(k === 'fresh') fresh(); });
  b.addEventListener('change', function(e){ if(e.target.getAttribute('data-kit') === 'be') be(+e.target.value); });
  practice();
}
return { start: start, add: add, edit: edit, remove: remove, esc: esc, ago: ago, day: day, rupees: rupees, say: say, photo: photo, img: img, mail: mail };
})();
// The same light or dark look as the home page, and the browser is told about it: its bar takes the page's colour, and a forced dark mode keeps off.
(function(){
  var w = 'sun', h = new Date().getHours(); try { w = JSON.parse(localStorage.getItem('thirtyatrpr_look')) || w; } catch(e){}
  if(w === 'sun') w = h < 6 || h > 17 ? 'dark' : 'light'; document.documentElement.setAttribute('data-look', w);
  [['color-scheme', 'dark'], ['theme-color', w === 'dark' ? '#12112e' : '#b8e0f7']].forEach(function(m){ var t = document.querySelector('meta[name="' + m[0] + '"]') || document.head.appendChild(Object.assign(document.createElement('meta'), { name: m[0] })); t.content = m[1]; });
})();
