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
  return { places: names.length, bad: bad, high: high };
};
if(require.main === module) console.log(module.exports());
