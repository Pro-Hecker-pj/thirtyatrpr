// Walks the game's student along the real paths from the Main Gate to every place, with the game's own collisions, and reports where it sticks.
var fs = require('fs'), path = require('path'), src = fs.readFileSync(path.join(__dirname, 'world.js'), 'utf8'), D = JSON.parse(fs.readFileSync(path.join(__dirname, '../public/home/campus.json')));
src = src.replace("API.graphics.state = function", "API.test = function(d){ D = d; H0 = unrle(D.hgt, D.nx * D.ny); M0 = unrle(D.mat, D.nx * D.ny); H2 = unrle(D.hgt2, D.nx * D.ny * 4); ready = true; return { route: route, walk: walk, meet: meet }; };\nAPI.graphics.state = function");
global.performance = global.performance || { now: Date.now }; global.requestAnimationFrame = function(){}; global.window = global; global.document = {};
var WORLD = new Function(src + '\nreturn WORLD;')(), T = WORLD.test(D), bad = [], names = Object.keys(D.places), high = 0;
module.exports = function(){
  names.forEach(function(id){
    var p = D.places[id], g = D.places.gate, r = T.route([g[3], g[4]], [p[3], p[4]]); if(!r) return bad.push(id + ': no path');
    var P = WORLD.play(r[0][0], r[0][1], 0), i = 0, still = 0, n = 0; P.my = 1; P.run = true;
    while(i < r.length && n++ < 60000){
      while(i < r.length && Math.hypot(r[i][0] - P.x, r[i][1] - P.z) < 1.1) i++; if(i >= r.length) break;
      var x = P.x, z = P.z; P.yaw = Math.atan2(P.x - r[i][0], P.z - r[i][1]) + (still > 20 ? Math.sin(still * .13) * 1.6 : 0); P.jump = still > 30; T.walk(33); high = Math.max(high, P.y);
      if(Math.hypot(P.x - x, P.z - z) < .01) still++; else still = Math.max(0, still - .3); if(still > 160) break;
    }
    if(i < r.length) bad.push(id + ' (' + p[0] + ') stuck at ' + P.x.toFixed(1) + ', ' + P.z.toFixed(1) + ' height ' + P.y.toFixed(2)); WORLD.play(null);
  });
  // Then a restless one: bumps, jumps and drops beside benches, tables, steps and trees. Wherever it ends, it must be able to walk away.
  var seed = 7, rnd = function(){ seed = seed * 16807 % 2147483647; return seed / 2147483647; }, stuck = [];
  for(var t = 0; t < 260; t++){
    var pl = D.places[names[t % names.length]], P = WORLD.play(pl[3] + (rnd() - .5) * 12, pl[4] + (rnd() - .5) * 12, rnd() * 6.28); P.my = 1;
    for(var n = 0; n < 160; n++){ if(n % 14 === 0){ P.yaw += (rnd() - .5) * 4; P.run = rnd() > .5; } P.jump = rnd() > .8; T.walk(16 + rnd() * 34); }
    P.jump = false; var x = P.x, z = P.z, y = P.y, best = 0; for(n = 0; n < 8; n++){ P.x = x; P.z = z; P.y = y; P.vx = P.vz = 0; P.yaw = n * .785; for(var m = 0; m < 25; m++) T.walk(16); best = Math.max(best, Math.hypot(P.x - x, P.z - z)); }
    if(best < .2) stuck.push(x.toFixed(2) + ',' + z.toFixed(2) + ',' + y.toFixed(2)); WORLD.play(null);
  }
  // Indoors: in at each door, wander, and the door must still lead out to where you came in.
  Object.keys(D.rooms).forEach(function(id){
    var P = WORLD.play(D.places.gate[3], D.places.gate[4], 0), x0 = P.x, z0 = P.z, far = 0, R = D.rooms[id]; if(!WORLD.enter(id)) return bad.push(id + ': no way in');
    if(T.meet(P.x, P.z, .105, P.y + .2, P.y + .5).hit) bad.push(id + ': the door is blocked'); var dx = P.x, dz = P.z; P.my = 1;
    for(var n = 0; n < 900; n++){ if(n % 40 === 39) P.yaw += (rnd() - .5) * 3; P.jump = rnd() > .97; T.walk(25); far = Math.max(far, Math.hypot(P.x - dx, P.z - dz)); if(!(P.x > 0 && P.z > 0 && P.x * 5.2 < R.size[0] && P.z * 5.2 < R.size[1] && P.y > -.01)) { bad.push(id + ': walked out through a wall'); break; } }
    if(far < 1.5) bad.push(id + ': could only go ' + far.toFixed(2)); WORLD.exit(); if(P.room || Math.hypot(P.x - x0, P.z - z0) > .01) bad.push(id + ': came out elsewhere'); WORLD.play(null);
  });
  // By cycle: every hostel row has one you can stand beside, and it rides along the paths.
  var C = WORLD.cycles(); if(C.length < 900) bad.push('only ' + C.length / 3 + ' cycles');
  ['lhc', 'sab', 'lib', 'chenab', 'cafe'].forEach(function(id){
    var p = D.places[id], g = D.places.gate, r = p && T.route([g[3], g[4]], [p[3], p[4]]); if(!r) return; var P = WORLD.play(r[0][0], r[0][1], 0), i = 0, still = 0, n = 0; WORLD.ride(true); P.my = 1;
    while(n++ < 20000){ while(i < r.length && Math.hypot(r[i][0] - P.x, r[i][1] - P.z) < 1.6) i++; if(i >= r.length) break; var x = P.x, z = P.z; P.yaw = Math.atan2(P.x - r[i][0], P.z - r[i][1]) + (still > 20 ? 1.6 * Math.sin(still * .05) : 0); T.walk(33); if(Math.hypot(P.x - x, P.z - z) < .01) still++; else still = Math.max(0, still - .3); if(still > 400) break; }
    if(i < r.length) bad.push(id + ': the cycle stuck at ' + P.x.toFixed(1) + ', ' + P.z.toFixed(1)); WORLD.ride(false); if(P.ride || !P.bike) bad.push('could not get off'); WORLD.play(null);
  });
  if(stuck.length) bad.push('caught at ' + stuck.join(' '));
  return { places: names.length, bad: bad, high: high };
};
if(require.main === module) console.log(module.exports());
