// The Android app (android/) draws its own screens and shows this page's campus behind them. This is all the two say to each other:
// the page sends what is on (ThirtyApp.state) and pictures of buildings (ThirtyApp.picture); the app calls PHONE's functions. In a browser it does nothing.
var PHONE = (function(){
  var A = window.ThirtyApp, root = document.documentElement; if(!A) return { on: false, push: function(){}, picture: function(){}, free: function(){ return null; } };
  root.classList.add('in-app');
  var gap = { t: 90, b: 420 }, last = '', wait = 0, probe = document.createElement('i'), hexes = {}, CAN = (A.screens ? A.screens() : 'timetable').split(',');   // an older app draws fewer screens itself
  if(can('ask')) root.classList.add('own-ask');
  function can(id){ return CAN.indexOf(id) >= 0; }
  function own(id){ return can(id) && (!!me || !BY_ID[id].me); }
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
    var t = nowT(), today = view.iso === E.todayISO() || !!(D.debug && view.t != null), l = timed(view.iso), h = $('nowText').querySelector('h2'), off = (E.isoToDate(view.iso).getDay() + 6) % 7, wx = $('wx').cloneNode(true), wind = wx.querySelector('span'), w = [], x = me && !l.length && nextDayWith(), ctx = E.dayContext(view.iso), sent = GAME.on() ? 'game' : $('calPop').open || ($('hostels').open && !can('ask')) ? 'web' : openId ? (own(openId) ? openId : 'web') : 'home';
    if(wind) wind.remove();
    for(var i = 0; i < 7; i++){ var iso = E.addDaysISO(view.iso, i - off); w.push({ iso: iso, n: +iso.slice(8), today: iso === E.todayISO(), c: timed(iso).slice(0, 8).map(function(q){ return hex(q.color); }) }); }
    return { screen: sent, ready: !!map3, me: me ? me.entry : '', hello: $('hello').textContent, t: t, from: FROM, to: TO, clock: T(t), iso: view.iso, today: E.todayISO(), day: longDay(view.iso), dayName: $('dayName').textContent, live: isLive(), up: lit ? !!lit.up : true, dark: root.getAttribute('data-look') === 'dark', sky: lit ? lit.sky : [], wx: $('wx').hidden ? '' : wx.textContent.trim(), wind: wind ? wind.textContent : '',
      title: h ? h.textContent : '', lines: Array.prototype.map.call($('nowText').querySelectorAll('p:not(:has(a))'), lines), acts: buttons().map(function(b){ return b.textContent; }),
      items: l.map(function(i){ return row(i, t, today); }), week: w, wait: me && needsLive(view.iso) ? (live === 'fail' ? 'Can\'t check for live changes right now, so the timetable stays hidden. Check your connection.' : 'Checking for live changes\u2026') : '', saved: live === 'saved' ? savedLine() : '',
      rest: me && !l.length ? viewKey(restView().id, restView().t).k : '', note: ctx.note ? ctx.note.replace(/ \u2014 no class.*$/, '') : '', empty: !TT ? NO_TT : x ? 'Next is ' + x.items[0].title + ', ' + longDay(x.iso) + ' at ' + T(x.items[0].sMin) + '.' : '', next: x ? x.iso : '', free: TT || !D.dates ? [] : D.dates.map(leaf), pane: openId && PANES[openId] && own(openId) ? { id: openId, d: PANES[openId]() } : null, ask: asking(),
      tiles: APPS.filter(function(a){ return !a.off; }).map(function(a){ return { id: a.id, name: a.name, c: a.c, badge: a.badge && (me || !a.me) ? a.badge() : '' }; }), names: namesOn, room: $('roomBtn').hidden ? '' : $('roomBtn').textContent };
  }
  // Pictures of buildings the screens ask for, two at a time and never in the way of something moving.
  var need = {}, shooting = 0;
  function pic(id, t, iso){ if(!map3 || (!places[id] && !VIEWS[id])) return ''; var v = viewKey(id, t, iso); if(!(v.k in seen)) need[v.k] = { k: v.k, id: id, t: t, iso: iso, sky: v.sky }; return v.k; }
  function shoot(){ if(shooting || !Object.keys(need).length) return; shooting = setTimeout(function(){ shooting = 0; var l = Object.keys(need).slice(0, 2).map(function(k){ return need[k]; }); l.forEach(function(n){ delete need[n.k]; }); if(!openId) return void (need = {}); shootViews(l, map3.graphics.state() === 'on'); shoot(); }, 420); }
  function place(v){ if(!v) return ''; var el = document.createElement('i'); el.innerHTML = ven(v); return el.textContent; }
  function wait_(){ return live === 'fail' ? 'Can\'t check for live changes right now. Check your connection.' : 'Checking for live changes\u2026'; }
  var KIND = {}; [['Hostels', 'satluj beas chenab brahma raavi chint'], ['Eat', 'mess1 mess2 kerala juice cafe burger maggi amul bake duc chai backyard'], ['Study', 'lhc sab saba sabb sabc lib cse ee me chem crf work tink aud'], ['Play', 'football cricket courts badm scourt hcourt fcourt hockey pav sac kids']].forEach(function(g){ g[1].split(' ').forEach(function(k){ KIND[k] = g[0]; }); });
  // What each of the app's own screens needs, worked out by the same functions that draw the page's.
  var PANES = {
    mess: function(){
      var m = menuFor(view.iso), wd = E.weekdayNameOf(view.iso), last = D.mess.menus[D.mess.menus.length - 1], t = nowT(), today = view.iso === E.todayISO() || view.t != null, w = E.mealWindows(view.iso), id = map3 ? mess() : '', next = false;
      return { iso: view.iso, name: id && places[id] ? places[id][6] : '', text: m ? (m.assumed && m.note ? lines(Object.assign(document.createElement('p'), { innerHTML: m.note })) : '') : 'There is no menu for this day yet, so these are only the timings. ' + (last && view.iso > last.validTo ? 'The last menu ran until ' + longDay(last.validTo).replace(/^\w+,? /, '') + '. If you have the new one, send it in the group.' : 'If you have the new menu, send it in the group.'),
        meals: w.map(function(x){ var st = !today ? '' : t >= x.e ? 'past' : t >= x.s ? 'on' : next ? '' : (next = true, 'next'); return { name: x.label[0].toUpperCase() + x.label.slice(1), s: x.s, e: x.e, st: st, food: m ? m[x.label][wd] || [] : [], pic: id ? pic(id, st === 'on' ? Math.floor(t / 15) * 15 : Math.round((x.s + x.e) / 2)) : '' }; }), shown: !!me && S.messItemsOn() };
    },
    exams: function(){
      var today = E.todayISO(), one = function(x){ var at = viewOf(x.it.venue); return { iso: x.iso, title: x.it.title, s: x.it.sMin == null ? -1 : x.it.sMin, e: x.it.eMin == null ? -1 : x.it.eMin, where: place(x.it.venue), note: /^Venue TBC/.test(x.it.venue || '') && x.iso >= today ? NO_HALL : '', c: hex(x.it.color || '#ea3f2e'), in: daysTo(x.iso), pic: x.iso >= today && at ? pic(at, x.it.sMin == null ? 720 : x.it.sMin, x.iso) : '' }; }, all = exams();
      return { up: all.filter(function(x){ return x.iso >= today; }).map(one), past: all.filter(function(x){ return x.iso < today; }).reverse().map(one), dates: (D.dates || []).filter(function(d){ return d.exam; }).map(leaf) };
    },
    attendance: function(){
      if(!TT) return { text: NO_TT + ' Classes start on ' + longDay(D.calendar.classesStart) + ', and you can mark them here once it is.' };
      if(live !== 'ok') return { text: wait_() };
      var all = sessions(), m = marks(), today = E.todayISO(), by = {}, days = []; all.forEach(function(s){ (by[s.iso] = by[s.iso] || []).push(s); });
      if(!att.iso){ var past = Object.keys(by).filter(function(d){ return d <= today; }); att.iso = past[past.length - 1] || all[0].iso; att.month = att.iso.slice(0, 7); }
      for(var d = att.month + '-01'; d.slice(0, 7) === att.month; d = E.addDaysISO(d, 1)) days.push((by[d] || []).map(function(s){ return m[s.key] || '-'; }).join(''));
      var l = attendance(all, m, today, E.nowMinutes()), colour = {}; all.forEach(function(s){ colour[s.code] = colour[s.code] || hex((E.studentDay(me, s.iso).items.filter(function(i){ return i.sMin === s.s; })[0] || {}).color || '#8a90a8'); });
      return { month: att.month, first: D.calendar.classesStart.slice(0, 7), last: D.calendar.classesEnd.slice(0, 7), days: days, iso: att.iso, today: today, long: longDay(att.iso), undo: !!undo, unmarked: l.reduce(function(n, c){ return n + c.unmarked; }, 0),
        day: (by[att.iso] || []).map(function(s){ return { k: s.key, title: s.title, s: s.s, where: place(s.venue), v: m[s.key] || '', c: colour[s.code] }; }),
        courses: l.map(function(c){ var ok = c.canMiss >= 0; return { name: E.courseName(c.code) || c.code, c: colour[c.code], a: c.a, m: c.m, un: c.unmarked, ahead: c.ahead, total: c.total, ok: ok, say: !c.ahead ? (ok ? (c.unmarked ? 'Fine if you attended the rest' : 'Above 75%') : 'Below 75%') : ok ? (c.canMiss ? 'Can miss ' + Math.min(c.canMiss, c.ahead + c.unmarked) + ' more' : 'Can\'t miss any more') : '75% is out of reach' }; }) };
    },
    squads: function(){
      var all = S.loadGroups(), g = squad(), o = { list: all.map(function(x){ return { id: x.id, name: x.name, n: x.members.length }; }), cur: g ? g.id : '', iso: view.iso, t: nowT(), text: '', members: [], notes: [], free: [], day: [] }; if(!g) return o;
      var names = S.groupShortNames(g.members), skip = !TT || needsLive(view.iso), tl = skip ? null : S.groupTimeline(g.members, view.iso), who = function(l){ return l.length === g.members.length && l.length > 1 ? 'Everyone' : l.map(function(e){ return names[e]; }).join(', '); };
      o.text = !TT ? NO_TT + ' The squad\'s day shows here once it is.' : skip ? wait_() : ''; o.members = g.members.map(function(e){ return { e: e, name: names[e], busy: [] }; });
      if(tl){ o.notes = tl.notes; o.free = tl.together; tl.timeline.forEach(function(x){ x.rows.forEach(function(r){ r.who.forEach(function(e){ o.members[g.members.indexOf(e)].busy.push({ s: x.sMin, e: r.eMin, c: hex(r.color || '#8a90a8'), title: r.title, where: place(r.venue) }); }); }); });
        o.day = tl.timeline.map(function(x){ return { s: x.sMin, rows: x.rows.map(function(r){ return { title: r.title, who: who(r.who), where: place(r.venue), e: r.eMin, c: hex(r.color || '#8a90a8') }; }), free: x.free.length && x.free.length < g.members.length ? who(x.free) : '' }; }).concat(tl.untimed.map(function(r){ return { s: -1, rows: [{ title: r.title, who: who(r.who), where: r.t || place(r.venue), e: -1, c: '#8a90a8' }], free: '' }; })); }
      return o;
    },
    map: function(){
      if(!map3) return { all: [], from: '', to: '', far: '', say: '' }; if(!walk.a) walk.a = hostel() || '';
      var m = walkFar(), a = walkEnd(walk.a), b = walkEnd(walk.b);
      return { all: Object.keys(places).map(function(k){ return { id: k, name: places[k][0], also: places[k][6] || '', kind: KIND[k] || 'Around campus' }; }).sort(function(x, y){ return x.name < y.name ? -1 : 1; }), from: a ? a[0] : '', to: b ? b[0] : '', a: walk.a, b: walk.b,
        far: !a || !b ? '' : walk.a === walk.b ? 'You\'re starting there' : m == null ? 'I can\'t find a path between those two' : farWords(m), ok: m != null, here: !!here, say: hereSay };
    },
    settings: function(){
      var x = S.settings;
      return { look: load(LOOK, 'sun'), full: me ? nameOf(me) : '', alias: me ? S.currentNameAliases[me.entry] || '' : '', first: me ? S.titleCaseFirstName(me.name) : '', hostel: hostel() ? places[hostel()][6] : '', mess: map3 ? mess() : '', messes: map3 ? MESSES.map(function(m){ return { id: m, name: places[m][6].replace(' Mess', '') }; }) : [], gfx: map3 ? load(GFX, 'auto') : '', gfxNote: gfxNote(),
        elective: me && me.pickedElective ? me.hsElective : '', electives: me && me.pickedElective ? D.electives.map(function(e){ return e.code; }) : [], meals: !!me && S.messItemsOn(), arrive: x.arrive, prep: x.prep, buffer: x.buffer, sleep: x.sleepTarget, winddown: x.winddown, about: ABOUT };
    }
  };
  function leaf(d){ return { iso: d.from, till: d.to || '', text: d.text, exam: !!d.exam, in: daysTo(d.from) }; }
  // Presses one of the page's own buttons, so what it does is written once.
  function tap(a, key){ var w = document.createElement('div'), b = document.createElement('button'); if(key) w.setAttribute('data-key', key); Object.keys(a).forEach(function(k){ b.setAttribute('data-' + k, a[k]); }); w.appendChild(b); $('appBody').appendChild(w); b.click(); w.remove(); push(); }
  function change(id, v, rhythm, min, max){ appChange({ id: id, value: v, min: min, max: max, blur: function(){}, getAttribute: function(){ return rhythm || null; }, hasAttribute: function(){ return false; } }); push(); }
  function asking(){
    var b = $('hostels'); if(!b.open || !can('ask')) return null; var m = !!b.querySelector('[data-mess]'), at = m ? 'mess' : 'hostel';
    return { kind: at, title: b.querySelector('h1').textContent, text: b.querySelector('p').textContent, skip: b.querySelector('.link').textContent, all: Array.prototype.map.call(b.querySelectorAll('.hostels button'), function(x){ var id = x.getAttribute('data-' + at), c = x.querySelector('canvas'), k = 'ask:' + id; if(c && !(k in seen)){ seen[k] = ''; A.picture(k, c.toDataURL('image/png')); } return { id: id, name: x.textContent.trim(), pic: k }; }) };
  }
  function push(){ if(!started || wait) return; wait = setTimeout(function(){ wait = 0; root.classList.toggle('own-screen', !!openId && own(openId)); var s, o; try { o = state(); s = JSON.stringify(o); } catch(e){ return console.warn('app state', e); } if(s !== last){ last = s; A.state(s); if(openId === 'timetable' && o.items.some(function(i){ return i.st !== 'past' && i.pic && !(i.pic in seen); })) renderApp(); shoot(); } }, 30); }
  addEventListener('DOMContentLoaded', function(){ ['game', 'hostels', 'calPop', 'roomBtn', 'wx'].forEach(function(id){ new MutationObserver(push).observe($(id), { attributes: true, attributeFilter: ['hidden', 'open'], childList: true }); }); });
  window.PHONE = {
    open: function(id){ location.hash = id; }, home: function(){ location.hash = ''; },
    back: function(){ if(GAME.on()) $('gameExit').click(); else if($('calPop').open) $('calPop').close(); else if($('hostels').open) $('hostels').dispatchEvent(new Event('cancel', { cancelable: true })); else if(openId) location.hash = trail[trail.length - 1] || ''; else if(indoors) $('roomBtn').click(); },
    day: function(iso){ toDay(iso); }, now: function(){ view = { iso: E.todayISO(), t: null }; renderAll(); }, time: function(m){ view.t = m; moveTime(); }, timed: renderTiles,
    act: function(i){ var b = buttons()[i]; if(b) b.click(); }, note: function(k, v){ saveNote('c', k, v); renderAll(); }, login: function(v){ return login(v); }, sky: function(){ $('wx').click(); },
    hold: function(on){ if(map3) map3.freeze(on); },
    tap: tap, pane: function(id){ var d = PANES[id] && own(id) ? PANES[id]() : null; return d; },
    set: function(k, v){
      if(k === 'look') tap({ look: v }); else if(k === 'alias'){ S.setNameAlias(v); hello(); push(); } else if(k === 'mess') change('myMess', v); else if(k === 'elective') change('myElective', v);
      else if(k === 'gfx'){ change('gfx', v); setTimeout(push, 1500); setTimeout(push, 4000); } else if(k === 'arrive') change('', v, k); else change('', String(v), k, 0, 1e3);
    },
    find: function(q){ var g = squad(); return q.trim() && g ? S.searchRoster(q).filter(function(s){ return g.members.indexOf(s.entry) < 0; }).slice(0, 6).map(function(s){ return { e: s.entry, name: nameOf(s) }; }) : []; },
    squad: function(n){ n = n.trim(); if(!n) return; var g = S.loadGroups(); sq.id = 'g' + Date.now().toString(36); sq.make = false; g.push({ id: sq.id, name: n.slice(0, 30), members: me ? [me.entry] : [] }); S.saveGroups(g); renderAll(); },
    unsquad: function(){ var g = squad(); if(!g) return; S.saveGroups(S.loadGroups().filter(function(x){ return x.id !== g.id; })); sq.id = null; renderAll(); },
    place: function(id){ var p = places[id]; if(!p) return; walk.b = id; lookAt(id, 1000, { d: 150 }); showSign(p[0], p[1], map3.roof(p[1], p[2]) + 1, p[2]); push(); },
    from: function(id){ walk.a = id; push(); },
    pick: function(id){ if($('hostels').querySelector('[data-mess]')) pickMess(id); else pickHostel(id); push(); },
    game: function(){ GAME.start(); }, names: function(){ $('namesBtn').click(); }, room: function(){ $('roomBtn').click(); },
    free: function(t, b){ gap = { t: t, b: b }; if(started && map3 && (!openId || openId === 'map')) reframe(400); }, again: function(){ last = ''; push(); }
  };
  return { on: true, own: own, push: push, picture: function(k, url){ A.picture(k, url); }, free: function(){ var w = innerWidth, h = innerHeight, t = gap.t, b = Math.max(t + 60, gap.b); return { x: 0, y: 1 - (t + b) / h, w: w, h: b - t }; } };
})();
