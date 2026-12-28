// The Android app (android/) draws its own screens and shows this page's campus behind them. This is all the two say to each other:
// the page sends what is on (ThirtyApp.state) and pictures of buildings (ThirtyApp.picture); the app calls PHONE's functions. In a browser it does nothing.
var PHONE = (function(){
  var A = window.ThirtyApp, root = document.documentElement; if(!A) return { on: false, push: function(){}, picture: function(){}, free: function(){ return null; } };
  root.classList.add('in-app');
  var gap = { t: 90, b: 420 }, last = '', wait = 0, probe = document.createElement('i'), hexes = {}, NATIVE_SCREENS = ['timetable'];
  function hex(c){
    var k = root.getAttribute('data-look') + c; if(hexes[k]) return hexes[k];
    if(!probe.parentNode){ probe.hidden = true; document.body.appendChild(probe); } probe.style.color = ''; probe.style.color = c;
    var m = (getComputedStyle(probe).color.match(/[\d.]+/g) || [138, 144, 168]).map(Number); return (hexes[k] = '#' + m.slice(0, 3).map(function(v){ return ('0' + Math.round(v).toString(16)).slice(-2); }).join(''));
  }
  function lines(p){ var c = p.cloneNode(true); c.querySelectorAll('br').forEach(function(b){ b.replaceWith('\n'); }); return c.textContent; }
  function buttons(){ return Array.prototype.slice.call($('nowText').querySelectorAll('.btn, a')); }
  function row(it, t, today){
    var st = !today ? '' : it.eMin <= t ? 'past' : it.sMin <= t ? 'on' : '', at = viewOf(it.venue), k = noteKey(it, view.iso), el = document.createElement('i'); el.innerHTML = it.venue ? ven(it.venue) : '';
    return { k: k, s: it.sMin, e: it.eMin, title: String(it.title).replace(/^[A-Z]{2,3}\d{3} \u2014 /, ''), who: whoTeaches(it), where: el.textContent, desc: roomDesc(it.venue), moved: it.venueMovedFrom || '', c: hex(it.color), st: st, note: notes().c[k] || '', link: meetOf(it), pic: at ? viewKey(at, st === 'on' ? Math.floor(t / 15) * 15 : (it.sMin + it.eMin) / 2).k : '' };
  }
  function state(){
    var t = nowT(), today = view.iso === E.todayISO() || !!(D.debug && view.t != null), l = timed(view.iso), h = $('nowText').querySelector('h2'), off = (E.isoToDate(view.iso).getDay() + 6) % 7, wx = $('wx').cloneNode(true), wind = wx.querySelector('span'), w = [], x = me && !l.length && nextDayWith(), ctx = E.dayContext(view.iso), sent = GAME.on() ? 'game' : $('hostels').open || $('calPop').open ? 'web' : openId ? NATIVE_SCREENS.indexOf(openId) !== -1 && me ? openId : 'web' : 'home';
    if(wind) wind.remove();
    for(var i = 0; i < 7; i++){ var iso = E.addDaysISO(view.iso, i - off); w.push({ iso: iso, n: +iso.slice(8), today: iso === E.todayISO(), c: timed(iso).slice(0, 8).map(function(q){ return hex(q.color); }) }); }
    return { screen: sent, ready: !!map3, me: me ? me.entry : '', hello: $('hello').textContent, t: t, from: FROM, to: TO, clock: T(t), iso: view.iso, today: E.todayISO(), day: longDay(view.iso), dayName: $('dayName').textContent, live: isLive(), up: lit ? !!lit.up : true, dark: root.getAttribute('data-look') === 'dark', sky: lit ? lit.sky : [], wx: $('wx').hidden ? '' : wx.textContent.trim(), wind: wind ? wind.textContent : '',
      title: h ? h.textContent : '', lines: Array.prototype.map.call($('nowText').querySelectorAll('p:not(:has(a))'), lines), acts: buttons().map(function(b){ return b.textContent; }),
      items: l.map(function(i){ return row(i, t, today); }), week: w, wait: me && needsLive(view.iso) ? (live === 'fail' ? 'Can\'t check for live changes right now, so the timetable stays hidden. Check your connection.' : 'Checking for live changes\u2026') : '', saved: live === 'saved' ? savedLine() : '',
      rest: me && !l.length ? viewKey(restView().id, restView().t).k : '', note: ctx.note ? ctx.note.replace(/ \u2014 no class.*$/, '') : '', empty: !TT ? NO_TT : x ? 'Next is ' + x.items[0].title + ', ' + longDay(x.iso) + ' at ' + T(x.items[0].sMin) + '.' : '', next: x ? x.iso : '', free: TT || !D.dates ? [] : (D.dates.map(function(d){ return { iso: d.from, till: d.to || '', text: d.text, exam: !!d.exam, in: daysTo(d.from) }; })),
      tiles: APPS.filter(function(a){ return !a.off; }).map(function(a){ return { id: a.id, name: a.name, c: a.c, badge: a.badge && (me || !a.me) ? a.badge() : '' }; }), names: namesOn, room: $('roomBtn').hidden ? '' : $('roomBtn').textContent };
  }
  function push(){ if(!started || wait) return; wait = setTimeout(function(){ wait = 0; root.classList.toggle('own-screen', openId === 'timetable' && !!me); var s, o; try { o = state(); s = JSON.stringify(o); } catch(e){ return console.warn('app state', e); } if(s !== last){ last = s; A.state(s); if(openId === 'timetable' && o.items.some(function(i){ return i.st !== 'past' && i.pic && !(i.pic in seen); })) renderApp(); } }, 30); }
  addEventListener('DOMContentLoaded', function(){ ['game', 'hostels', 'calPop', 'roomBtn', 'wx'].forEach(function(id){ new MutationObserver(push).observe($(id), { attributes: true, attributeFilter: ['hidden', 'open'], childList: true }); }); });
  window.PHONE = {
    open: function(id){ location.hash = id; }, home: function(){ location.hash = ''; },
    back: function(){ if(GAME.on()) $('gameExit').click(); else if($('calPop').open) $('calPop').close(); else if($('hostels').open) $('hostels').dispatchEvent(new Event('cancel', { cancelable: true })); else if(openId) location.hash = trail[trail.length - 1] || ''; else if(indoors) $('roomBtn').click(); },
    day: function(iso){ toDay(iso); }, now: function(){ view = { iso: E.todayISO(), t: null }; renderAll(); }, time: function(m){ view.t = m; moveTime(); }, timed: renderTiles,
    act: function(i){ var b = buttons()[i]; if(b) b.click(); }, note: function(k, v){ saveNote('c', k, v); renderAll(); }, login: function(v){ return login(v); }, sky: function(){ $('wx').click(); },
    hold: function(on){ if(map3) map3.freeze(on); },
    game: function(){ GAME.start(); }, names: function(){ $('namesBtn').click(); }, room: function(){ $('roomBtn').click(); },
    free: function(t, b){ gap = { t: t, b: b }; if(started && map3 && !openId) reframe(400); }, again: function(){ last = ''; push(); }
  };
  return { on: true, push: push, picture: function(k, url){ A.picture(k, url); }, free: function(){ var w = innerWidth, h = innerHeight, t = gap.t, b = Math.max(t + 60, gap.b); return { x: 0, y: 1 - (t + b) / h, w: w, h: b - t }; } };
})();
