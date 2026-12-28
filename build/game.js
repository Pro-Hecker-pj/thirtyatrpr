/* ---- the game: the campus at its real size, on foot ---- */
// Play fills the screen, sideways on a phone. The engine (WORLD.play) does the walking and the camera; this is the controls and what shows on top.
var GAME = (function(){
  var on = false, P = null, turned = false, keys = {}, stick = null, look = null, plan = null, here = '', hereOff = 0, hintOff = 0, full = false, touch = false, W = 0, H = 0, aim = null;
  function el(id){ return document.getElementById(id); }
  function fit(){   // a phone held upright (or one that won't turn by itself) gets the picture turned for it
    if(!on) return; var w = innerWidth, h = innerHeight; turned = touch && h > w; W = turned ? h : w; H = turned ? w : h;
    var s = document.documentElement.style; s.setProperty('--gw', W + 'px'); s.setProperty('--gh', H + 'px'); document.body.classList.toggle('turned', turned); map3.size(W, H);
  }
  function at(e){ return turned ? { x: e.clientY, y: innerWidth - e.clientX } : { x: e.clientX, y: e.clientY }; }
  function push(){   // keys and stick together say where to go
    var x = (keys.KeyD || keys.ArrowRight ? 1 : 0) - (keys.KeyA || keys.ArrowLeft ? 1 : 0), y = (keys.KeyW || keys.ArrowUp ? 1 : 0) - (keys.KeyS || keys.ArrowDown ? 1 : 0), n = Math.hypot(x, y) || 1;
    P.mx = x / n; P.my = y / n; P.run = !!(keys.ShiftLeft || keys.ShiftRight); P.jump = !!keys.Space || !!keys.tap;
    if(stick){ P.mx = stick.x; P.my = -stick.y; P.run = Math.hypot(stick.x, stick.y) > .92; }
  }
  function start(){
    if(on || !map3) return; if(indoors) leaveRoom();
    touch = matchMedia('(pointer:coarse)').matches; keys = {}; stick = look = null; here = ''; aim = places[spot] || null;
    var h = places[hostel()] || places.mess1, p = map3.me.on ? [map3.me.x, map3.me.z] : aim ? [aim[3], aim[4]] : [h[3], h[4]], from = aim || h;
    P = map3.play(p[0], p[1], map3.me.on ? map3.cam.yaw : Math.atan2(p[0] - from[1], p[1] - from[2])); if(!P) return;
    on = true; document.body.classList.add('playing'); el('game').hidden = false; el('game').classList.toggle('touch', touch); el('gameView').setAttribute('aria-pressed', 'false');
    var root = document.documentElement, ask = root.requestFullscreen || root.webkitRequestFullscreen; full = false;
    if(ask) try { Promise.resolve(ask.call(root, { navigationUI: 'hide' })).then(function(){ if(!on) return leave(); full = !!(document.fullscreenElement || document.webkitFullscreenElement); if(touch && screen.orientation && screen.orientation.lock) return screen.orientation.lock('landscape'); }).catch(function(){}); } catch(e){}
    if(!touch) grab(); plan = plan || map3.plan();
    var t = el('gameHint'); t.textContent = touch ? 'Left thumb walks, push it far to run. Right thumb looks around.' : 'W A S D to walk, Shift to run, Space to jump, V changes the view, Esc leaves'; t.classList.add('show'); clearTimeout(hintOff); hintOff = setTimeout(function(){ t.classList.remove('show'); }, 7000);
    fit(); el('game').focus({ preventScroll: true });
  }
  function grab(){ var g = el('game'); if(g.requestPointerLock) try { var r = g.requestPointerLock(); if(r && r.catch) r.catch(function(){}); } catch(e){} }
  function leave(){ if(document.fullscreenElement) document.exitFullscreen().catch(function(){}); else if(document.webkitFullscreenElement) document.webkitExitFullscreen(); }
  function stop(){
    if(!on) return; on = false; clearTimeout(hintOff); clearTimeout(hereOff); if(document.pointerLockElement) document.exitPointerLock();
    try { if(screen.orientation && screen.orientation.unlock) screen.orientation.unlock(); } catch(e){} leave();
    document.body.classList.remove('playing', 'turned'); turned = false; el('game').hidden = true; map3.play(null); P = null; map3.size(innerWidth, innerHeight); roomUi(); showNames(); goTo(); reframe(0); el('playBtn').focus({ preventScroll: true });
  }
  function chart(){   // the little map turns with you; ahead is always up
    var c = el('gameMap'), r = Math.min(window.devicePixelRatio || 1, 2), n = c.clientWidth, g = c.getContext('2d'), k = n / 62 * r; if(!n) return; if(c.width !== Math.round(n * r)) c.width = c.height = Math.round(n * r); var m = c.width / 2;
    g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#8fae5e'; g.fillRect(0, 0, c.width, c.height); g.translate(m, m); g.rotate(P.yaw); g.scale(k, k); g.translate(-P.x, -P.z); g.imageSmoothingEnabled = false; g.drawImage(plan, 0, 0);
    var dot = function(x, y, s, a, b){ g.fillStyle = a; g.fillRect(x - s, y - s, s * 2, s * 2); g.fillStyle = b; s *= .6; g.fillRect(x - s, y - s, s * 2, s * 2); };
    if(aim){ var dx = aim[3] - P.x, dz = aim[4] - P.z, co = Math.cos(P.yaw), si = Math.sin(P.yaw), x = (dx * co - dz * si) * k, y = (dx * si + dz * co) * k, f = Math.min(1, (m - 6 * r) / Math.max(Math.abs(x), Math.abs(y), 1)); g.setTransform(1, 0, 0, 1, m, m); dot(x * f, y * f, 5 * r, '#1c1b3a', '#ffd21f'); }
    g.setTransform(1, 0, 0, 1, m, m); g.rotate(P.yaw - P.a + Math.PI); g.beginPath(); g.moveTo(0, -8 * r); g.lineTo(6 * r, 6 * r); g.lineTo(0, 3 * r); g.lineTo(-6 * r, 6 * r); g.closePath(); g.lineJoin = 'round'; g.lineWidth = 4 * r; g.strokeStyle = '#1c1b3a'; g.stroke(); g.fillStyle = '#e8362f'; g.fill();
  }
  function frame(){   // after every picture
    if(!on) return; chart();
    var best = '', bd = 7; Object.keys(places).forEach(function(k){ var p = places[k], d = Math.min(Math.hypot(p[3] - P.x, p[4] - P.z), Math.hypot(p[1] - P.x, p[2] - P.z) + 2); if(d < bd){ bd = d; best = p[0]; } });
    if(best && best !== here){ here = best; var t = el('gameName'); t.textContent = best; t.classList.add('show'); clearTimeout(hereOff); hereOff = setTimeout(function(){ t.classList.remove('show'); }, 3500); }
    var g = el('gameGoal'), far = aim ? Math.hypot(aim[3] - P.x, aim[4] - P.z) : 0, q = aim && far > 3 && map3.project(aim[3], 1.6, aim[4]); g.style.visibility = q && q.x > 0 && q.x < W && q.y > 0 && q.y < H ? '' : 'hidden';
    if(q){ setHtml(g, esc(aim[6] || aim[0]) + '<span>' + Math.round(far * 3.07 / 10) * 10 + ' m</span>'); g.style.transform = 'translate(' + q.x.toFixed(1) + 'px,' + q.y.toFixed(1) + 'px) translate(-50%,-100%)'; }
  }
  function view(){ P.first = !P.first; el('gameView').setAttribute('aria-pressed', P.first); }
  function turn(dx, dy, k){ P.yaw -= dx * k; P.pitch = Math.max(-1.1, Math.min(1.2, P.pitch + dy * k)); }
  function knob(){ var s = el('gameStick'), i = s.firstElementChild; if(!stick){ s.classList.remove('held'); s.style.transform = i.style.transform = ''; return; } s.classList.add('held'); s.style.transform = 'translate(' + stick.dx + 'px,' + stick.dy + 'px)'; i.style.transform = 'translate(' + stick.x * 44 + 'px,' + stick.y * 44 + 'px)'; }
  document.addEventListener('DOMContentLoaded', function(){
    var g = el('game'), R = 52;
    el('playBtn').addEventListener('click', start); el('gameExit').addEventListener('click', stop); el('gameView').addEventListener('click', view);
    var jump = el('gameJump'), up = function(){ keys.tap = false; if(on) push(); };
    jump.addEventListener('pointerdown', function(e){ e.stopPropagation(); keys.tap = true; push(); }); jump.addEventListener('pointerup', up); jump.addEventListener('pointercancel', up); jump.addEventListener('pointerleave', up);
    g.addEventListener('pointerdown', function(e){
      if(e.target.closest('button')) return; var p = at(e);
      if(e.pointerType === 'mouse'){ if(!document.pointerLockElement) grab(); look = { id: e.pointerId, x: p.x, y: p.y }; }
      else {
        if(e.isPrimary){ stick = look = null; }   // the first finger down: anything still held was lost by the phone
        if(p.x < W * .42 && !stick){ var b = el('gameStick'), bx = b.offsetLeft + b.offsetWidth / 2, by = b.offsetTop + b.offsetHeight / 2; stick = { id: e.pointerId, ox: p.x, oy: p.y, dx: p.x - bx, dy: p.y - by, x: 0, y: 0 }; knob(); push(); }
        else if(!look) look = { id: e.pointerId, x: p.x, y: p.y };
      }
      try { g.setPointerCapture(e.pointerId); } catch(x){}
    });
    g.addEventListener('pointermove', function(e){
      if(!on) return; if(document.pointerLockElement) return turn(e.movementX, e.movementY, .0024);
      var p = at(e);
      if(stick && stick.id === e.pointerId){ var x = (p.x - stick.ox) / R, y = (p.y - stick.oy) / R, n = Math.max(1, Math.hypot(x, y)); stick.x = x / n; stick.y = y / n; knob(); push(); }
      else if(look && look.id === e.pointerId){ turn(p.x - look.x, p.y - look.y, e.pointerType === 'mouse' ? .004 : .0062); look.x = p.x; look.y = p.y; }
    });
    var end = function(e){ if(stick && stick.id === e.pointerId){ stick = null; knob(); if(on) push(); } if(look && look.id === e.pointerId) look = null; };
    g.addEventListener('pointerup', end); g.addEventListener('pointercancel', end); g.addEventListener('contextmenu', function(e){ e.preventDefault(); });
    g.addEventListener('touchmove', function(e){ e.preventDefault(); }, { passive: false });
    g.addEventListener('wheel', function(e){ e.preventDefault(); if(on) P.dist = Math.max(.6, Math.min(4, P.dist * Math.exp(Math.max(-60, Math.min(60, e.deltaY)) * .003))); }, { passive: false });
    addEventListener('keydown', function(e){
      if(!on || e.metaKey || e.altKey) return; if(e.code === 'Escape'){ e.preventDefault(); return stop(); }
      if(e.code === 'KeyV' && !e.repeat) view(); if(e.code === 'Space' && e.target.closest('button')) e.target.blur();
      if(/^(Key[WASDV]|Arrow|Space|Shift)/.test(e.code)){ e.preventDefault(); keys[e.code] = true; push(); }
    });
    addEventListener('keyup', function(e){ if(!on) return; delete keys[e.code]; push(); });
    addEventListener('blur', function(){ keys = {}; stick = look = null; knob(); if(on) push(); });
    ['fullscreenchange', 'webkitfullscreenchange'].forEach(function(n){ document.addEventListener(n, function(){ if(on && full && !document.fullscreenElement && !document.webkitFullscreenElement) stop(); fit(); }); });
    addEventListener('resize', fit); addEventListener('hashchange', stop);
  });
  return { on: function(){ return on; }, frame: frame, fit: fit, stop: stop, aim: function(p){ aim = p || null; } };
})();
