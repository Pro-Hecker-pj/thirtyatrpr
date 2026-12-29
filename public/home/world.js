/* Pixel icons for /home-draft-1, 12 by 12, drawn for this site. One letter is one pixel; a dot is empty. */
var ICONS = (function(){
var P = { k: '#1c1b3a', w: '#ffffff', c: '#ffe9bd', y: '#ffd21f', r: '#ee3d2d', g: '#35b44a', G: '#1f8a3c', b: '#2f86e0', l: '#9fdcff', o: '#ff9226', p: '#ff6fae', n: '#8a5230', s: '#c9d0e4', t: '#e2a06f' };
var A = {
timetable: ['.kk.....kk..','.kk.....kk..','kkkkkkkkkkkk','krrrrrrrrrrk','krrrrrrrrrrk','kwwwwwwwwwwk','kwbbwyywggwk','kwbbwyywggwk','kwwwwwwwwwwk','kwppwbbwoowk','kwppwbbwoowk','kkkkkkkkkkkk'],
map:       ['....kkkk....','...krrrrk...','..krrwwrrk..','..krrwwrrk..','..krrrrrrk..','...krrrrk...','kkkkkrrkkkkk','kggcckkccllk','kggcccccgllk','kgGGccccgllk','kGGGgccggglk','kkkkkkkkkkkk'],
attendance:['............','..........kk','.........kgk','kkkkkkkkkgkk','kwwwwwwkggk.','kwwwwwkggkk.','kkgkwkggkwk.','kggkkggkwwk.','kwkggggkwwk.','kwwkggkwwwk.','kwwwkkwwwwk.','kkkkkkkkkkk.'],
mess:      ['...s..s.....','..s..s..s...','...s..s..s..','..s..s..s...','............','kkkkkkkkkkkk','kroyrryorryk','.kkkkkkkkkk.','.kwwwwwwwsk.','..kwwwwwsk..','...kwwwsk...','....kkkk....'],
exams:     ['.kkkkkkkkk..','.kwwwwwwwkk.','.kwrrrrwwwk.','.kwwwwwwwwk.','.kwkkkwwkkkk','.kwwwwwkyyok','.kwkkkkyyokk','.kwwwkyyokk.','.kwkkcyokwk.','.kwwwkckwwk.','.kwwwkkwwwk.','.kkkkkkkkkk.'],
squads:    ['..kk....kk..','.knnk..kkkk.','.kttk..kttk.','.kttk..kttk.','.kkkk..kkkk.','kyyyykkbbbbk','kyyyykkbbbbk','ktyytkktbbtk','.kyyk..kbbk.','.kkkk..kkkk.','.kbbk..knnk.','.kkkk..kkkk.'],
rooms:     ['..kkkkkkkkk.','..knnnnnnnk.','..knooooonk.','..knooooonk.','..knooooonk.','..knooooonk.','..knoooyonk.','..knoooyonk.','..knooooonk.','..knooooonk.','..knooooonk.','.kkkkkkkkkkk'],
findtime:  ['...kkkkkk...','.kkwwwwwwkk.','.kwwwkkwwwk.','kwwwwkkwwwwk','kwwwwkkwwwwk','kwwwwkkwwwwk','kwwwwkrrrwwk','kwwwwwwwwwwk','kwwwwwwwwwwk','.kwwwwwwwwk.','.kkwwwwwwkk.','...kkkkkk...'],
spectate:  ['............','kkkk....kkkk','kyyk....kyyk','kyykkkkkkyyk','kyyyykkyyyyk','kkkkkkkkkkkk','kllwkyykllwk','kllllkkllllk','kllllkkllllk','kbllk..kbllk','.kkkk..kkkk.','............'],
news: ['..........kk','........kkrk','......kkrrrk','.kkkkkrrrrrk','kwwkrrrrrrrk','kwwkrrrrrrrk','kwwkrrrrrrrk','.kkkkkrrrrrk','..kok.kkrrrk','..kook..kkrk','...kok....kk','....k.......'],
resources: ['............','.kkkkk......','kooooook....','kookkkkkkkk.','kokwwwwwwwk.','kokwbbbbwwk.','kkyyyyyyyyyk','kyyyyyyyyyyk','kyyyyyyyyyyk','kyyyyyyyyyyk','kyyyyyyyyyyk','.kkkkkkkkkk.'],
courses:   ['............','kkkkkk.kkkkk','kwwwwwkwwwwk','kwbbbwkwrrwk','kwwwwwkwwwwk','kwbbbwkwrrwk','kwwwwwkwwwwk','kwbbwwkwrrwk','kwwwwwkwwwwk','kkkkkwkwkkkk','....kkkkk...','.....kkk....'],
settings:  ['....kkkk....','.kk.kssk.kk.','kssksssskssk','.kssssssssk.','..ksskkssk..','kkssk..ksskk','kkssk..ksskk','..ksskkssk..','.kssssssssk.','kssksssskssk','.kk.kssk.kk.','....kkkk....'],
br:        ['.kkk....kkk.','krrrk..kyyyk','krwrk..kywyk','krrrk..kyyyk','.krk....kyk.','..krk..kyk..','...krkkyk...','....kssk....','...kskksk...','..ksk..ksk..','.ksk....ksk.','.kk......kk.'],
team:      ['kkkkkkkkkkkk','kyyyyyyyyyyk','kkkyyyyyykkk','kykyywwyykyk','kykyywyyykyk','.kkyyyyyykk.','..kkyyyykk..','....kyok....','....kyok....','...kkkkkk...','..knnnnnnk..','..kkkkkkkk..'],
find:      ['...kkkkk....','..klllllk...','.klwwlllk...','.klwllllk...','.kllllllk...','.kllllllk...','..kllllk....','...kkkkok...','.......kok..','........kok.','.........kok','..........kk'],
sun:       ['.....yy.....','.y...yy...y.','..y......y..','....yyyy....','...ywwyyy...','yy.ywyyyy.yy','yy.yyyyyy.yy','...yyyyoo...','....yyoo....','..y......y..','.y...yy...y.','.....yy.....'],
moon:      ['....www.....','..wwww......','.wwww.......','.www........','wwww........','wwww........','wwww........','wwwww.....w.','.wwwwww.www.','.wwwwwwwwws.','..wwwwwwws..','....wwwss...']
};
return function(id){
  var s = ''; A[id].forEach(function(row, y){ for(var x = 0; x < 12; ){ var c = row[x], e = x + 1; while(row[e] === c && e < 12) e++; if(P[c]) s += '<path fill="' + P[c] + '" d="M' + x + ' ' + y + 'h' + (e - x) + 'v1h-' + (e - x) + 'z"/>'; x = e; } });
  return '<svg class="px" viewBox="0 0 12 12" shape-rendering="crispEdges" aria-hidden="true">' + s + '</svg>';
};
})();
/* The brighter stars seen from Ropar and the shapes people draw between them, for the night sky on /home-draft-1.
   Each constellation: name, stars as [right ascension in hours, declination in degrees, magnitude, tint (1 warm, -1 blue)] for the
   year 2000, then the lines as runs of star numbers. SKY turns the whole sphere with the hour and the date. */
var STARS = [
  ['Orion', [[5.919,7.41,.5,1],[5.419,6.35,1.64,-1],[5.679,-1.94,1.77,-1],[5.604,-1.2,1.69,-1],[5.533,-.3,2.23,-1],[5.242,-8.2,.13,-1],[5.796,-9.67,2.06,-1],[5.585,9.93,3.4]], [[0,2,3,4,1,7,0],[4,5,6,2]]],
  ['Big Dipper \u00b7 Saptarshi', [[11.062,61.75,1.79],[11.031,56.38,2.37],[11.897,53.69,2.44],[12.257,57.03,3.31],[12.9,55.96,1.77],[13.399,54.93,2.23],[13.792,49.31,1.86,-1]], [[0,1,2,3,0],[3,4,5,6]]],
  ['Little Dipper \u00b7 Pole Star', [[2.53,89.26,1.98],[17.537,86.59,4.35],[16.766,82.04,4.21],[15.734,77.79,4.3],[16.292,75.76,4.95],[15.345,71.83,3],[14.845,74.16,2.08,1]], [[0,1,2,3,4,5,6,3]]],
  ['Cassiopeia', [[.153,59.15,2.27],[.675,56.54,2.23,1],[.945,60.72,2.47],[1.43,60.24,2.68],[1.907,63.67,3.37]], [[0,1,2,3,4]]],
  ['Taurus \u00b7 Rohini', [[4.599,16.51,.85,1],[4.478,15.87,3.4],[4.33,15.63,3.65],[4.382,17.54,3.76],[4.477,19.18,3.53],[5.438,28.61,1.65,-1],[5.627,21.14,3],[4.011,12.49,3.47]], [[7,2,1,0,6],[2,3,4,5]]],
  ['Pleiades \u00b7 Krittika', [[3.791,24.11,2.87,-1],[3.819,24.05,3.63,-1],[3.748,24.11,3.7,-1],[3.763,24.37,3.87,-1],[3.772,23.95,4.18,-1],[3.753,24.47,4.3,-1]], []],
  ['Gemini', [[7.577,31.89,1.58],[7.755,28.03,1.14,1],[7.335,21.98,3.53],[7.069,20.57,3.79],[6.629,16.4,1.93],[6.732,25.13,2.98],[6.383,22.51,2.88],[6.248,22.51,3.28]], [[4,3,2,1,0,5,6,7]]],
  ['Canis Major \u00b7 Sirius', [[6.752,-16.72,-1.46,-1],[6.378,-17.96,1.98],[7.05,-23.83,3],[7.14,-26.39,1.84],[7.402,-29.3,2.45],[6.977,-28.97,1.5,-1]], [[1,0,2,3,4],[3,5]]],
  ['Canis Minor \u00b7 Procyon', [[7.655,5.22,.34],[7.453,8.29,2.9]], [[0,1]]],
  ['Auriga \u00b7 Capella', [[5.278,46,.08],[5.992,44.95,1.9],[5.995,37.21,2.62],[5.438,28.61,9],[4.95,33.17,2.69],[5.033,43.82,3]], [[0,1,2,3,4,5,0]]],
  ['Perseus', [[3.08,53.51,2.93],[3.405,49.86,1.79],[3.715,47.79,3],[3.964,40.01,2.89],[3.902,31.88,2.85],[3.136,40.96,2.12]], [[0,1,2,3,4],[1,5]]],
  ['Andromeda', [[.14,29.09,2.06],[.655,30.86,3.27],[1.162,35.62,2.05,1],[2.065,42.33,2.1,1]], [[0,1,2,3]]],
  ['Pegasus', [[.14,29.09,9],[23.063,28.08,2.42,1],[23.079,15.21,2.49],[.22,15.18,2.83],[22.691,10.83,3.4],[22.17,6.2,3.5],[21.736,9.88,2.39,1],[22.717,30.22,2.94]], [[0,1,2,3,0],[2,4,5,6],[1,7]]],
  ['Aries', [[2.833,27.26,3.6],[2.12,23.46,2,1],[1.911,20.81,2.64],[1.892,19.29,3.9]], [[0,1,2,3]]],
  ['Leo', [[10.14,11.97,1.35,-1],[10.122,16.76,3.5],[10.333,19.84,2,1],[10.278,23.42,3.4],[9.879,26.01,3.9],[9.764,23.77,2.98],[11.235,20.52,2.56],[11.818,14.57,2.14],[11.237,15.43,3.3]], [[5,4,3,2,1,0,8,7,6,2],[6,8]]],
  ['Virgo \u00b7 Chitra', [[13.42,-11.16,.98,-1],[12.694,-1.45,2.74],[12.927,3.4,3.4],[13.036,10.96,2.83],[12.332,-.67,3.9],[11.845,1.76,3.6],[13.578,-.6,3.37]], [[3,2,1,4,5],[1,0,6,2]]],
  ['Bo\u00f6tes \u00b7 Swati', [[14.261,19.18,-.05,1],[14.75,27.07,2.35],[15.258,33.31,3.47],[15.032,40.39,3.5],[14.535,38.31,3.03],[14.53,30.37,3.6],[13.911,18.4,2.68]], [[6,0,1,2,3,4,5,0]]],
  ['Corona Borealis', [[15.549,31.36,4.1],[15.464,29.11,3.7],[15.578,26.71,2.23],[15.712,26.3,3.8],[15.827,26.07,4.6],[15.96,26.88,4.1]], [[0,1,2,3,4,5]]],
  ['Corvus', [[12.263,-17.54,2.6],[12.498,-16.52,2.9],[12.573,-23.4,2.65],[12.169,-22.62,3]], [[0,1,2,3,0]]],
  ['Hercules', [[17.251,36.81,3.1],[16.715,38.92,3.5],[16.688,31.6,2.8],[17.005,30.93,3.9]], [[0,1,2,3,0]]],
  ['Scorpius \u00b7 Vrishchik', [[16.49,-26.43,1,1],[16.091,-19.81,2.6],[16.006,-22.62,2.3],[15.981,-26.11,2.9],[16.353,-25.59,2.9],[16.598,-28.22,2.8],[16.836,-34.29,2.3],[16.865,-38.05,3],[16.91,-42.36,3.6],[17.203,-43.24,3.3],[17.622,-43,1.87],[17.793,-40.13,3],[17.708,-39.03,2.4],[17.56,-37.1,1.62,-1],[17.513,-37.3,2.7]], [[1,2,4,0,5,6,7,8,9,10,11,12,13,14],[3,4]]],
  ['Sagittarius \u00b7 the Teapot', [[18.403,-34.38,1.85],[18.35,-29.83,2.7],[18.466,-25.42,2.8],[18.761,-26.99,3.17],[18.921,-26.3,2.05],[19.116,-27.67,3.3],[19.044,-29.88,2.6],[18.097,-30.42,2.98]], [[0,1,2,3,4,5,6,0,7,1],[3,6]]],
  ['Lyra \u00b7 Vega', [[18.616,38.78,.03,-1],[18.746,37.61,4.3],[18.835,33.36,3.5],[18.982,32.69,3.2],[18.908,36.9,4.3]], [[0,1,2,3,4,1]]],
  ['Cygnus', [[20.69,45.28,1.25],[20.371,40.26,2.2],[19.938,35.08,3.9],[19.512,27.96,3.1,1],[20.77,33.97,2.5],[19.75,45.13,2.9]], [[0,1,2,3],[4,1,5]]],
  ['Aquila \u00b7 Shravana', [[19.846,8.87,.77],[19.771,10.61,2.7,1],[19.922,6.41,3.7],[19.425,3.11,3.4],[19.09,13.86,3],[20.188,-.82,3.2],[19.104,-4.88,3.4]], [[4,1,0,2,5],[0,3,6]]],
  ['', [[6.399,-52.7,-.74],[22.961,-29.62,1.16],[.727,-17.99,2.04],[9.46,-8.66,1.98,1],[17.582,12.56,2.1],[17.943,51.49,2.2,1],[17.507,52.3,2.8],[14.073,64.38,3.65],[5.661,-34.07,2.6],[12.934,38.32,2.9],[5.545,-17.82,2.6],[5.471,-20.76,2.8]], []]
];
/* The sky over the campus on /home-draft-1: where the sun and moon really are at Ropar, and the weather there.
   Weather comes from Open-Meteo (free, no key, CC BY 4.0). Nothing about the visitor is sent, only the campus's own position. */
var SKY = (function(){
'use strict';
var R = Math.PI / 180, LAT = 30.97, LON = 76.47, KEY = 'thirtyatrpr_sky', SEEN = 'thirtyatrpr_seen_air', data = null, asked = 0, seen = null;
var URL_ = 'https://api.open-meteo.com/v1/forecast?latitude=' + LAT + '&longitude=' + LON + '&timezone=Asia%2FKolkata&past_days=1&forecast_days=7', F = 'temperature_2m,weather_code,cloud_cover,wind_speed_10m,wind_direction_10m,wind_gusts_10m,visibility';

/* ---- sun and moon: Meeus's formulas with their main terms, the moon seen from Ropar rather than the Earth's
   centre, and both lifted by the air near the horizon. Good to about a twentieth of a degree. x is east, y up, z south ---- */
function place(ra, dec, d, far){   // far: distance in Earth radii, when it is near enough to matter
  var H = R * (280.46062 + 360.98564737 * d + LON) - ra, f = R * LAT;
  var az = Math.atan2(Math.sin(H), Math.cos(H) * Math.sin(f) - Math.tan(dec) * Math.cos(f)) + Math.PI, alt = Math.asin(Math.sin(f) * Math.sin(dec) + Math.cos(f) * Math.cos(dec) * Math.cos(H));
  if(far) alt -= Math.asin(Math.cos(alt) / far);
  var h = alt / R; if(h > -2) alt += R * Math.max(0, 1.02 / Math.tan(R * (h + 10.3 / (h + 5.11))) / 60) * Math.min(1, (h + 2) / 1.2);
  return { alt: alt / R, az: az, dir: [Math.sin(az) * Math.cos(alt), Math.sin(alt), -Math.cos(az) * Math.cos(alt)] };
}
function days(iso, t){ var p = iso.split('-'); return Date.UTC(+p[0], p[1] - 1, +p[2], 0, t - 330) / 864e5 - 10957.5; }   // since noon on 1 January 2000, in Greenwich
// The star sphere: where its three axes point over Ropar (towards 0 h, 6 h and the pole), as the columns of a turn.
function sphere(d){
  var s = R * (280.46062 + 360.98564737 * d + LON), f = R * LAT, S = Math.sin(s), C = Math.cos(s), sf = Math.sin(f), cf = Math.cos(f);
  return [-S, C * cf, C * sf, C, S * cf, S * sf, 0, sf, -cf];
}
// The star list as this year's directions: the Earth's axis has swung about a third of a degree since the list's year.
function stars(){
  var T = (Date.now() / 864e5 - 10957.5) / 365.25, pts = [], lines = [], names = [];
  STARS.forEach(function(c){
    var v = c[1].map(function(s){ var a = R * s[0] * 15, d = R * s[1], q = a + R * T * (46.1 + 20.04 * Math.sin(a) * Math.tan(d)) / 3600; d += R * T * 20.04 * Math.cos(a) / 3600; return [Math.cos(d) * Math.cos(q), Math.cos(d) * Math.sin(q), Math.sin(d), s[2], s[3] || 0]; }), m = [0, 0, 0];
    v.forEach(function(s){ if(s[3] < 9) pts.push.apply(pts, s); for(var i = 0; i < 3; i++) m[i] += s[i] / v.length; });
    c[2].forEach(function(r){ for(var i = 1; i < r.length; i++) lines.push.apply(lines, v[r[i - 1]].concat(v[r[i]])); });
    if(c[0]) names.push({ name: c[0], dir: m });
  });
  return { pts: pts, lines: lines, names: names };
}
function bodies(iso, t){   // t: minutes after midnight in India
  var d = days(iso, t), e = R * 23.4397;
  var S = function(x){ return Math.sin(R * x); }, C = function(x){ return Math.cos(R * x); };
  var M = 357.52911 + .98560028 * d, L = R * (280.46646 + .98564736 * d + 1.9146 * S(M) + .02 * S(2 * M) - .0057);
  var sun = place(Math.atan2(Math.sin(L) * Math.cos(e), Math.cos(L)), Math.asin(Math.sin(e) * Math.sin(L)), d);
  var D = 297.85019 + 12.19074912 * d, N = 134.9634 + 13.06499295 * d, A = 93.27209 + 13.22935024 * d;   // elongation, anomaly, distance from the node
  var l = R * (218.31645 + 13.17639648 * d + 6.2888 * S(N) + 1.274 * S(2 * D - N) + .6583 * S(2 * D) + .2136 * S(2 * N) - .1851 * S(M) - .1143 * S(2 * A) + .0588 * S(2 * D - 2 * N) + .0571 * S(2 * D - M - N) + .0533 * S(2 * D + N) + .0458 * S(2 * D - M) - .0409 * S(M - N) - .0347 * S(D) - .0304 * S(M + N));
  var b = R * (5.1281 * S(A) + .2806 * S(N + A) + .2777 * S(N - A) + .1732 * S(2 * D - A) + .0554 * S(2 * D - N + A) + .0463 * S(2 * D - N - A) + .0326 * S(2 * D + A));
  var far = (385001 - 20905 * C(N) - 3699 * C(2 * D - N) - 2956 * C(2 * D) - 570 * C(2 * N)) / 6378;
  var moon = place(Math.atan2(Math.sin(l) * Math.cos(e) - Math.tan(b) * Math.sin(e), Math.cos(l)), Math.asin(Math.sin(b) * Math.cos(e) + Math.cos(b) * Math.sin(e) * Math.sin(l)), d, far);
  moon.lit = (1 - (sun.dir[0] * moon.dir[0] + sun.dir[1] * moon.dir[1] + sun.dir[2] * moon.dir[2])) / 2;
  return { sun: sun, moon: moon };
}

/* ---- colours by the sun's height: sunlight, soft light, top of the sky, horizon, glow round the sun ---- */
var STEPS = [
  [-18, [.2, .23, .38], [.36, .38, .58], [.03, .04, .15], [.13, .14, .34], [0, 0, 0]],
  [-8, [.17, .18, .3], [.4, .4, .62], [.09, .1, .32], [.38, .3, .55], [.3, .12, .12]],
  [-2, [.3, .16, .12], [.5, .43, .6], [.2, .2, .5], [.96, .5, .42], [.75, .3, .08]],
  [3, [.85, .45, .2], [.52, .46, .58], [.3, .4, .74], [1, .68, .44], [.6, .32, .08]],
  [10, [.85, .62, .36], [.52, .53, .62], [.3, .57, .92], [.98, .86, .68], [.32, .2, .06]],
  [24, [.68, .61, .48], [.54, .59, .69], [.2, .58, .98], [.74, .91, 1], [.1, .08, .04]]
];
function mix(a, b, k){ return a.map(function(v, i){ return v + (b[i] - v) * k; }); }
function css(c){ return 'rgb(' + c.map(function(v){ return Math.round(Math.max(0, Math.min(1, v)) * 255); }).join() + ')'; }
function light(iso, t, w){
  var o = bodies(iso, t), a = o.sun.alt, i = 0; while(i < STEPS.length - 2 && a > STEPS[i + 1][0]) i++;
  var k = Math.max(0, Math.min(1, (a - STEPS[i][0]) / (STEPS[i + 1][0] - STEPS[i][0]))), c = STEPS[i].slice(1).map(function(v, q){ return mix(v, STEPS[i + 1][q + 1], k); });
  var g = Math.max(0, w.cloud - .45) / .55, dull = Math.max(g * (w.rain ? 1 : .8), w.fog * .85), y = Math.max(.1, (c[3][0] + c[3][1] + c[3][2]) / 3), moon = o.moon.alt > 0 ? o.moon.lit : 0;
  c[0] = c[0].map(function(v){ return v * (1 - dull * .82) * (a < -6 ? .45 + .55 * moon : 1); }); c[1] = mix(c[1], c[1].map(function(){ return (c[1][0] + c[1][1] + c[1][2]) / 3 * (w.storm ? .8 : w.rain ? .95 : 1.06); }), dull);
  c[2] = mix(c[2], [y * .55, y * .6, y * .68], dull); c[3] = mix(c[3], w.fog > g ? [y * .9, y * .91, y * .92] : [y * .76, y * .8, y * .86], dull); c[4] = c[4].map(function(v){ return v * (1 - dull); });
  // Shadows fall from the sun, then from the moon; with neither up, a soft light from above.
  var s = a > -3 ? o.sun.dir : o.moon.alt > 6 ? o.moon.dir : [-.45, .75, .5], h = Math.hypot(s[0], s[2]) || 1, up = Math.max(.12, s[1]), n = Math.hypot(h, up);
  return { dir: [s[0] / n, up / n, s[2] / n], sun: c[0], amb: c[1], top: c[2], low: c[3], halo: c[4], sunAt: o.sun.dir, moonAt: o.moon.dir, alt: a, sky: [css(c[2]), css(c[3])],
    night: Math.max(0, Math.min(1, (3 - a) / 7)), up: a > -.83, az: o.sun.az, moonAlt: o.moon.alt, moonAz: o.moon.az, moonLit: o.moon.lit, eq: sphere(days(iso, t)) };
}

/* ---- weather ---- */
function name(c){ return c >= 95 ? 'Thunderstorm' : c === 65 || c === 67 || c === 82 ? 'Heavy rain' : c === 63 || c === 81 ? 'Rain' : c >= 61 ? 'Light rain' : c >= 51 ? 'Drizzle' : c >= 45 ? 'Fog' : c === 3 ? 'Cloudy' : c === 2 ? 'Partly cloudy' : c === 1 ? 'Mostly clear' : 'Clear'; }
function shape(v){
  var c = v.weather_code || 0, vis = v.visibility == null ? 2e4 : v.visibility, d = R * ((v.wind_direction_10m || 0) + 180), kmh = v.wind_speed_10m || 0, s = kmh / 3.6, foggy = c === 45 || c === 48 || vis < 1000, near = v.near, hazy = near && !foggy && c < 51 && vis <= 5100;
  return { cloud: Math.max((v.cloud_cover || 0) / 100, c >= 51 ? .75 : 0), rain: c >= 95 ? 1 : { 'Heavy rain': 1, Rain: .7, 'Light rain': .42, Drizzle: .22 }[name(c)] || 0, storm: c >= 95,
    fog: Math.max(foggy ? .6 : 0, .95 * Math.max(0, Math.min(1, 1 - Math.log(Math.max(vis, 50) / 200) / 3.91))),   // 200 m hides nearly everything, 10 km nothing
     wind: [Math.sin(d) * s, -Math.cos(d) * s], gust: (v.wind_gusts_10m || kmh * 1.4) / 3.6, kmh: v.wind_speed_10m == null ? null : Math.round(kmh), gustKmh: v.wind_gusts_10m ? Math.round(v.wind_gusts_10m) : null,
    from: ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west'][Math.round((v.wind_direction_10m || 0) / 45) % 8], temp: v.temperature_2m == null ? null : Math.round(v.temperature_2m), name: foggy && c < 51 ? 'Fog' : hazy ? (v.damp >= 80 ? 'Mist' : 'Haze') : name(c), live: true };
}
var CALM = { cloud: .18, rain: 0, storm: false, fog: 0, wind: [1.6, .6], gust: 2.5, kmh: null, temp: null, name: '', live: false };
var TRY = [null, ['Clear', 0, 5, 6, 2e4], ['Clouds', 2, 55, 14, 2e4], ['Light rain', 61, 85, 10, 9e3], ['Thunderstorm', 95, 100, 38, 5e3], ['Haze', 0, 10, 4, 2500], ['Fog', 45, 60, 3, 250], ['Windy', 1, 30, 45, 2e4]], tried = 0;
function at(iso, t, now){
  if(tried){ var p = TRY[tried], w = shape({ weather_code: p[1], cloud_cover: p[2], wind_speed_10m: p[3], wind_direction_10m: 300, visibility: p[4] }); w.name = p[0]; w.trial = true; return w; }
  if(!data) return CALM;
  // Now: the forecast's own visibility misses most winter haze, so what Chandigarh airport measured in the last two hours counts instead.
  if(now && data.current && Date.now() - data.got < 36e5) return shape(seen && Math.abs(Date.now() - seen.t) < 72e5 ? Object.assign({}, data.current, { visibility: seen.vis, damp: seen.damp, near: true, weather_code: seen.vis >= 1000 && /^4[58]$/.test(data.current.weather_code) ? 3 : data.current.weather_code }) : data.current);
  var h = data.hourly, i = h.time.indexOf(iso + 'T' + ('0' + Math.min(23, Math.round(t / 60))).slice(-2) + ':00'), v = {};
  if(i < 0 || h.weather_code[i] == null) return CALM;
  F.split(',').forEach(function(k){ v[k] = h[k][i]; }); return shape(v);
}
var AIR = 'https://mesonet.agron.iastate.edu/api/1/currents.json?station=VICG&network=IN__ASOS';   // Chandigarh airport's reports, kept by Iowa State University: free, no key
function look(done){
  try { var c = JSON.parse(localStorage.getItem(SEEN)); if(c && c.vis >= 0) seen = c; } catch(e){}
  fetch(AIR, { credentials: 'omit', referrerPolicy: 'no-referrer' }).then(function(r){ if(!r.ok) throw 0; return r.json(); }).then(function(j){
    var o = j.data && j.data[0]; if(!o || typeof o.vsby !== 'number' || !o.utc_valid) return; seen = { t: Date.parse(o.utc_valid), vis: Math.round(o.vsby * 1609.34), damp: o.relh || 0 }; try { localStorage.setItem(SEEN, JSON.stringify(seen)); } catch(e){} done();
  }).catch(function(){});
}
function load(done){
  if(!data){ try { var c = JSON.parse(localStorage.getItem(KEY)); if(c && c.hourly && c.hourly.time && Date.now() - c.got < 9e5) data = c; } catch(e){} if(data){ look(done); return done(); } }
  if(Date.now() - asked < 9e5 || (data && Date.now() - data.got < 9e5)) return; asked = Date.now(); look(done);
  fetch(URL_ + '&current=' + F + '&hourly=' + F, { credentials: 'omit', referrerPolicy: 'no-referrer' }).then(function(r){ if(!r.ok) throw 0; return r.json(); }).then(function(j){
    if(!j.hourly || !j.hourly.time) return; data = { got: Date.now(), current: j.current, hourly: j.hourly }; try { localStorage.setItem(KEY, JSON.stringify(data)); } catch(e){} done();
  }).catch(function(){});   // no weather: the page keeps its plain clear sky
}
return { light: light, stars: stars, place: place, days: days, at: at, load: load, bodies: bodies, next: function(){ tried = (tried + 1) % TRY.length; }, live: function(){ tried = 0; } };
})();
/* The block world on /home-draft-1: the campus as cubes, drawn with plain WebGL2. The data is public/home/campus.json?v=ae3443bd88,
   made by build/blockworld.py from the team's campus map. At rest it draws the weather at about 25 frames a second,
   and not at all when the page is hidden or the visitor asks for less motion. */
var WORLD = (function(){
'use strict';
var soft = false;   // while the light glides under a finger, a phone draws fewer pixels
var gl, cv, cam = { x: 399, z: 140, d: 330, yaw: .42, pitch: .74, h: 1.5 }, off = { x: 0, y: 0 }, W = 1, H = 1, dpr = 1, D = null, ready = false;
var prog, U = {}, vao, count = 0, cube, texH, texS, H0, HT, M0, H2, M2, kinds = [], EX = {}, light = null, glow = -1, dirty = false, raf = 0, last = 0;
var room = null, inner = {}, sheets = [0, 0], outside = null, fly = null, run = null, resting = false, me = { x: 0, z: 0, a: 0, step: 0, on: false }, coins = [], onframe = function(){}, calm = false;
var held = false, lean = false,   // lean: native screens move over the campus (the Android app), so it leaves the graphics chip room
   tick = 0, wx = { cloud: 0, rain: 0, fog: 0, wind: [0, 0], gust: 0, storm: false }, blow = [0, 0], blown = [0, 0], drift = [0, 0], flash = 0, nextFlash = 0, pace = 40, slow = 0, timer = 0, skyP, rainP, landP, signP, board = {}, bare, rings = [], around = null, lens, fast = true;
var SKYF = 'uniform vec3 uS1,uS2,uHalo,uSd;uniform float uCl;' +
'vec3 base(vec3 d){float e=clamp(d.y,0.,1.);vec3 c=mix(uS2,uS1,pow(min(1.,e*2.1),.62));float a=max(dot(normalize(d.xz+1e-5),normalize(uSd.xz+1e-5)),0.);return c+uHalo*(pow(a,5.)*exp(-e*4.5)*.42+pow(max(dot(d,uSd),0.),60.)*.32);}' +
'float hs(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}' +
'float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}' +
'float cl(vec2 p){return ns(p*.16)*.6+ns(p*.4+7.)*.28+ns(p+3.)*.12;}';
var QV = '#version 300 es\nout vec2 v;void main(){v=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(v,0,1);}';
// The sky: gradient and glow, pixel stars, sun and moon (its lit side faces the sun), and flat block clouds blown by the wind.
var QS = '#version 300 es\nprecision highp float;in vec2 v;out vec4 o;' + SKYF + 'uniform vec3 uF,uR,uU,uMd,uSunC,uAmb;uniform vec2 uFx,uOff,uDrift;uniform float uDrop,uNight,uTime,uFog,uRain,uBow;uniform mat3 uEq;' +
'float fb(vec2 p){return ns(p)*.5+ns(p*2.1+3.)*.27+ns(p*4.3+9.)*.15+ns(p*9.1+1.)*.08;}float cf(vec2 p){return cl(p)+(ns(p*1.3+2.)-.5)*.13+(ns(p*3.1+5.)-.5)*.075+(ns(p*7.3)-.5)*.035;}' +
'void main(){float gl=0.;vec2 q=(v-uOff)/uFx;vec3 r=uF+uR*q.x+uU*q.y;float h=length(r.xz),s=r.y/h+uDrop;vec3 d=normalize(vec3(r.xz/h,max(s,0.)).xzy);vec3 c=base(d);float clear=(1.-uFog)*(1.-uCl*.55);' +
'if(s>0.){vec3 eq=d*uEq,a=abs(eq);vec2 g=a.x>a.y&&a.x>a.z?eq.yz/eq.x+vec2(3.*sign(eq.x),0.):a.y>a.z?eq.xz/eq.y+vec2(9.*sign(eq.y),0.):eq.xy/eq.z+vec2(15.*sign(eq.z),0.);float st=hs(floor(g*330.)+11.);if(st>.9925)c+=vec3(.8,.85,1.)*uNight*clear*(.07+.2*fract(st*4700.))*smoothstep(.0,.12,d.y);' +
'vec3 e1=normalize(cross(vec3(0,1,0),uMd)),e2=cross(uMd,e1);\n#ifdef HI\n' +
// The moon as it looks from here: the real phase, smooth, with its dark seas, and the unlit part just visible by earthlight.
'vec2 mq=vec2(dot(d,e1),dot(d,e2))/.034;float m2=dot(mq,mq);if(dot(d,uMd)>.9&&uMd.y>-.03){float ml=clamp(.5-.5*dot(uMd,uSd),0.,1.);c+=vec3(.55,.62,.8)*exp(-sqrt(m2)*.9)*.16*ml*uNight*clear;if(m2<1.){vec3 N=e1*mq.x+e2*mq.y-uMd*sqrt(1.-m2);float li=smoothstep(-.04,.2,dot(N,uSd));vec2 g=mq*2.1+vec2(3.7,8.2);float sea=smoothstep(.44,.66,fb(g*.75))*.42,cr=fb(g*3.2)*.3;' +
'vec3 mc=vec3(1.,.97,.9)*(.98-sea-cr*.5+.12)*(.82+.18*sqrt(1.-m2));float e=smoothstep(1.,.9,m2);c=mix(c,mix(c+vec3(.025,.03,.045)*uNight,mc,li*(.3+.7*uNight)*clear),e);gl=max(gl,li*.22*uNight*clear*e);}}' +
// The sun: a small, dazzling disc, redder and dimmer at the edge and near the horizon, with the glare the air gives it.
'float sa=acos(clamp(dot(d,uSd),-1.,1.)),su=smoothstep(-.03,.02,uSd.y)*clear*(1.-uRain*.8);vec3 sc=mix(vec3(1.,.42,.14),vec3(1.,.96,.86),smoothstep(-.02,.32,uSd.y));c+=sc*su*(exp(-sa*5.)*.2+exp(-sa*22.)*.42);float sd=smoothstep(.0205,.0185,sa);c=mix(c,max(c,sc*(1.35-.2*sa/.02)),sd*su);gl=max(gl,sd*su);' +
// Clouds: soft heaps that are bright toward the sun, grey underneath and rimmed with light when it is behind them.
'vec2 cp=d.xz/(d.y+.09)*9.+uDrift;float ct=.74-uCl*.52,cn=cf(cp);float cd=smoothstep(ct-.03,ct+.17,cn);if(cd>0.){vec2 ld=normalize(uSd.xz+1e-5)*(1.2-uSd.y*.7);float th=0.;for(int i=1;i<=4;i++)th+=max(0.,cf(cp+ld*float(i)*.75)-ct+.03);float lt=exp(-th*(2.6+uRain*2.5)),pd=1.-exp(-cd*5.),fw=pow(max(dot(d,uSd),0.),10.);' +
' vec3 lc=mix(vec3(1.),uSunC*1.35+.12,.75)*(1.-uNight*.82)+uSunC*uNight*.35,sh=mix(mix(uS1,uS2,.6)*.86,vec3(.74,.78,.85),.5*(1.-uNight)*smoothstep(.1,.5,uSd.y))*(1.-uRain*.22);vec3 cc=mix(sh,max(lc,sh),lt*pd*.85+.08)+uSunC*fw*(1.-cd)*1.1*su;c=mix(c,cc,cd*.94*smoothstep(0.,.1,d.y));gl*=1.-cd*.92;}' +
'float k;vec2 mp;' +
'\n#else\n' +
'vec2 mp=(floor(vec2(dot(d,e1),dot(d,e2))/.0065)+.5)*.0065/.046;if(dot(d,uMd)>.9&&dot(mp,mp)<1.&&uMd.y>-.03){vec3 N=e1*mp.x+e2*mp.y-uMd*sqrt(1.-dot(mp,mp));float li=smoothstep(-.05,.12,dot(N,uSd));c=mix(c,vec3(1.,.97,.86)*(.86+.14*hs(floor(mp*3.))),li*(.25+.75*uNight)*clear);}' +
'e1=normalize(cross(vec3(0,1,0),uSd));e2=cross(uSd,e1);mp=(floor(vec2(dot(d,e1),dot(d,e2))/.0065)+.5)*.0065/.04;float k=dot(mp,mp);if(dot(d,uSd)>.8&&uSd.y>-.06){c+=vec3(1.,.7,.35)*.2*exp(-k*.12)*clear;if(k<1.)c=mix(c,mix(vec3(1.,.9,.6),vec3(1.,.98,.86),smoothstep(0.,.25,uSd.y)),clear*(1.-uRain*.6));}' +
'\n#endif\n' +
'float bw=(acos(clamp(dot(d,-uSd),-1.,1.))-.7)/.055;if(uBow>0.&&bw>0.&&bw<1.)c=mix(c,clamp(abs(mod((1.-bw)*4.8+vec3(0,4,2),6.)-3.)-1.,0.,1.),uBow*.45);' +
'\n#ifndef HI\n' +
'vec2 p=floor(d.xz/(d.y+.075)*9.+uDrift);float n=cl(p),t=.74-uCl*.52;if(n>t){float den=smoothstep(t,t+.06,n),sh=smoothstep(-.05,.1,cl(p+normalize(uSd.xz+1e-5)*2.)-n+.02);vec3 cc=mix(uS2*1.02+uSunC*.32+.05,uS1*.45+uS2*.42,clamp(sh*.45+uCl*.25+uRain*.35,0.,.95));c=mix(c,cc,den*.93*smoothstep(.0,.07,d.y));}' +
'\n#endif\n}' +
'o=vec4(mix(c,uS2,uFog*.9),1.-gl*(1.-uFog));}';
// Haze shared by the campus and the land round it. Distances are in views (uD), so zooming in clears the air as it does for real.
var HAZE = 'uniform float uD,uFog,uRain;float haze(vec3 V,vec3 w,vec2 dr){float l=length(V),s=l/uD;float f=(.014+uFog*1.5+uRain*(.05+.12*ns(w.xz*.02+dr*2.)))*pow(max(s-.45,0.),1.4)*(uFog>0.?.75+.5*ns(w.xz*.03+dr*.6)*1.4:1.)*(1.1-.4*clamp(w.y/12.,0.,1.));return clamp(1.-exp(-f-4.*pow(l/11000.,4.)),0.,1.);}';
// The land round the campus, from build/surroundings.py: k is the cover (trees, scrub, grass, fields, buildings, bare, water).
var LV = '#version 300 es\nprecision highp float;layout(location=0) in vec3 p;layout(location=1) in uvec2 k;uniform mat4 uVP;uniform vec2 uOff;out vec3 w;flat out int n;flat out int m;void main(){w=vec3(p.x,p.y*.5-.06,p.z);n=int(k.x);m=int(k.y);gl_Position=uVP*vec4(w,1);gl_Position.xy+=uOff*gl_Position.w;}';
var LF = '#version 300 es\nprecision highp float;in vec3 w;flat in int n;flat in int m;out vec4 o;' + SKYF + HAZE + 'uniform vec3 uSun,uSunC,uAmb,uEye;uniform float uNight,uTime;uniform vec2 uDrift;' +
'void main(){vec3 N=n==0?vec3(0,1,0):n==1?vec3(1,0,0):n==2?vec3(-1,0,0):n==3?vec3(0,0,1):vec3(0,0,-1);vec2 q=w.xz-N.xz*.05;float fine=clamp(1.4-length(fwidth(w.xz))*.35,0.,1.),mid=clamp(1.3-length(fwidth(w.xz))*.03,0.,1.);vec3 col;float em=0.;' +
'float r=hs(floor(q*2.))-.5,b=hs(floor(q/4.)+3.);vec2 g=q+10.*vec2(ns(q*.011),ns(q*.011+9.));vec2 fd=floor(g/vec2(52.,37.));float f=hs(fd+2.);' +
'if(m==0)col=mix(vec3(.16,.4,.18),vec3(.28,.52,.22),b*mid+.3*(1.-mid));else if(m==1)col=mix(vec3(.44,.5,.26),vec3(.36,.46,.24),b);else if(m==2)col=mix(vec3(.45,.6,.28),vec3(.56,.62,.34),ns(q*.05));' +
'else if(m==3){col=f<.44?vec3(.33,.58,.24):f<.66?vec3(.43,.66,.29):f<.75?vec3(.86,.76,.25):f<.88?vec3(.55,.66,.33):vec3(.68,.55,.38);col=mix(vec3(.44,.6,.29),col,.35+.65*mid);col*=1.-.07*step(.5,fract((hs(fd)>.5?g.x:g.y)*.5))*fine;}' +
'else if(m==4){col=b<.45?vec3(.86,.83,.77):b<.62?vec3(.78,.62,.5):b<.8?vec3(.72,.73,.74):vec3(.9,.78,.62);if(n>0){float wn=step(.35,fract(w.y))*step(.4,fract((q.x+q.y)*.8));col=mix(col,vec3(.3,.36,.44),wn*.7*fine);em=wn*fine*step(.45,hs(floor((q.x+q.y)*.8+w.y*vec2(7,3))))*uNight;}em=max(em,(1.-fine)*step(.86,hs(floor(q/3.)))*uNight*.9);}' +
'else if(m==5)col=mix(vec3(.72,.64,.5),vec3(.62,.55,.42),ns(q*.06));else col=vec3(.2,.42,.55);' +
'col*=1.+r*.12*fine;float lit=1.;if(uCl>.12&&uCl<.93)lit=1.-.6*smoothstep(.62-uCl*.3,.72-uCl*.3,cl(floor(w.xz/2.)*.16+uDrift*.5));col*=1.-.24*uRain;vec3 L=uAmb*(n==0?1.:n<3?.8:.9)+uSunC*max(dot(N,uSun),0.)*lit;' +
'vec3 V=w-uEye;vec3 hz=base(normalize(vec3(V.x,0.,V.z)));vec3 c=mix(col*L,vec3(1.,.8,.45),em);if(m==6){vec3 R=reflect(normalize(V),vec3(0,1,0));c=mix(c,base(R),.72)+uSunC*pow(max(dot(normalize(R+.02*vec3(ns(q*.7+uTime)-.5,0.,ns(q*.7-uTime)-.5)),uSd),0.),90.)*1.2;}o=vec4(mix(c,hz,haze(V,w,uDrift)),1);}';
// Rain: real drops in the air in front of the camera. Each keeps its place in the world while it falls, so near ones pass fast and far
// ones hang back, and the wind leans them all the same way.
var RV = '#version 300 es\nprecision highp float;uniform mat4 uVP;uniform vec2 uOff,uPx,uWind;uniform vec3 uC;uniform float uTime,uRain;out vec2 v;out float a;float h(float n){return fract(sin(n*12.9898)*43758.5453);}' +
'void main(){float i=float(gl_InstanceID);vec3 B=vec3(76.,58.,76.);vec3 s=vec3(h(i+.1),h(i+.37),h(i+.71));float z=h(i+.93);vec3 d=vec3(uWind.x*26.+(z-.5)*1.5,-46.-14.*z,uWind.y*26.+(s.x-.5)*1.5);vec3 p=uC+mod(s*B+d*uTime-uC,B)-B*.5;' +
'float ln=.032+.02*z;vec4 A=uVP*vec4(p,1),E=uVP*vec4(p+d*ln,1);vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1);if(A.w<3.||E.w<3.){gl_Position=vec4(2,2,2,1);return;}vec2 P=A.xy/A.w,Q=E.xy/E.w,t=(Q-P)*uPx;float L=max(length(t),.001);vec2 nn=vec2(-t.y,t.x)/L;' +
'float wd=clamp(46./A.w,.9,2.6);vec2 S=mix(P,Q,q.y)+nn*(q.x-.5)*2.*wd/uPx*1.6;v=vec2(q.x*2.-1.,q.y);a=smoothstep(3.,12.,A.w)*(1.-smoothstep(46.,74.,A.w))*(.35+.65*z)*min(1.,L/6.);gl_Position=vec4(S+uOff,0,1);}';
var RF = '#version 300 es\nprecision highp float;in vec2 v;in float a;out vec4 o;uniform vec3 uS1,uS2;uniform float uNight,uRain;void main(){float e=(1.-v.x*v.x)*smoothstep(0.,.55,v.y)*(1.-smoothstep(.86,1.,v.y));o=vec4(mix(uS1*.4+uS2*.6,vec3(.93,.97,1.),.62-.3*uNight),1.)*e*a*(.2+.22*uRain)*(1.-.35*uNight);}';
var VS = '#version 300 es\nprecision highp float;layout(location=0) in vec3 p;layout(location=1) in uvec2 k;\n#ifdef HI\nuniform int uMir;\n#endif\nuniform mat4 uVP,uM;uniform int uMat;uniform vec2 uOff,uWind,uBlow;uniform float uTime;out vec3 w;flat out vec3 vn;flat out int m;' +
'const vec3 N[8]=vec3[8](vec3(0,1,0),vec3(1,0,0),vec3(-1,0,0),vec3(0,0,1),vec3(0,0,-1),vec3(0,-1,0),vec3(0),vec3(0));' +
'void main(){vec4 q=uM*vec4(p*.03125,1);w=q.xyz;vn=k.x==6u?vec3(0):k.x==7u?vec3(9):normalize(mat3(uM)*N[k.x]);m=uMat<0?int(k.y):uMat;if(m>=8&&m<15){float a=length(uWind),L=min(.4,.008*a+.001*a*a);vec2 dr=uWind/max(a,.01),g=q.xz-uBlow;float ph=q.x*.1+q.z*.07;q.xz+=(dr*(.5+.32*sin(dot(g,dr)*.09)+.22*sin(uTime*1.7+ph))+vec2(dr.y,-dr.x)*.3*sin(uTime*2.3+ph*1.3))*L*q.y;}gl_Position=uVP*q;gl_Position.xy+=uOff*gl_Position.w;\n#ifdef HI\nif(uMir>0&&k.x==0u&&q.y<.3)gl_Position=vec4(2.,2.,2.,1.);\n#endif\n}';
var FS = '#version 300 es\nprecision highp float;precision highp int;precision highp sampler2D;\n#ifdef HI\nprecision highp sampler2DShadow;uniform sampler2DShadow uSh;uniform sampler2D uMi;uniform mat4 uLV;uniform vec4 uLp;uniform vec2 uPx;uniform int uMir;\n#endif\nin vec3 w;flat in vec3 vn;flat in int m;out vec4 o;' +
'uniform sampler2D uH,uS;uniform vec3 uSun,uSunC,uAmb;uniform sampler2D uL;uniform vec2 uTent;uniform int uGlow,uMat;uniform float uNight,uTime;uniform vec3 uEye;uniform vec2 uDrift;uniform float uRoom;uniform sampler2D uLm;uniform vec2 uHall;uniform vec4 uMs[2];uniform vec2 uSl[5];uniform vec4 uWho[16];uniform vec4 uKey;' + SKYF + HAZE +
'float h1(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}' +
'\n#ifdef HI\nfloat bmp(vec2 p){return ns(p)*.6+ns(p*2.3+5.)*.4;}\n#endif\n' +
'float ht(ivec2 c){ivec2 s=textureSize(uH,0);if(c.x<0||c.y<0||c.x>=s.x||c.y>=s.y)return 0.;return texelFetch(uH,c,0).r*255.;}' +
// SAB's front: square blocks that each lean out by their own amount, four rows to a floor. Beside the corner entrance they are red, grey, beige
// and white, and every one carries its letter of the genetic code: A on red, C on grey, U on beige, G on white.
'vec3 tl(float u,float y,float sd,vec3 W,vec3 E,vec3 R,float cl,float far){float g=floor(y/1.65),v=(y-g*1.65)/.4;if(v>=4.)return W*(.9-.12*far);float i=floor(u/.36),r=floor(v),a=h1(vec3(i,g*4.+r,sd)),b=h1(vec3(i,g,sd+5.)),t=h1(vec3(i,g*4.+r,sd+8.)),c=mod(i,15.);vec2 f=vec2(fract(u/.36),fract(v));' +
' vec3 col=W;int L=3;if(cl>.5){float k=b<.6?h1(vec3(i,g,sd+6.)):a;bool red=c==9.||(c==10.&&a<.45)||(g==1.&&(c==2.||c==5.||c==12.||(c==8.&&a<.5)))||a>.94;if(red){col=R;L=0;}else if(k<.3){col=vec3(.66,.68,.69);L=1;}else if(k<.52){col=E;L=2;}else if(k<.68)col=vec3(.82,.83,.84);}' +
' float d=.06+.2*t;vec3 base=col;col*=.9+.14*t+.05*f.y;if(f.y<d)col=W*.55;else if(f.x<.05+.1*a)col*=.74;if(cl>.5&&far>.35){ivec2 p=ivec2(floor((f-vec2(.38,d+.18))/.1));if(p.x>=0&&p.x<3&&p.y>=0&&p.y<5){int B=L==0?11245:L==1?29263:L==2?23407:29551;if((B>>(p.y*3+p.x)&1)==1)col=mix(col,L==0?vec3(1):base*(L==3?.72:1.32),far);}}' +
' return mix(base*.93,col,.2+.8*far);}' +
'const vec3 SL=vec3(.29,.3,.32);int ST=0;void main(){vec3 n=vn,gn=vn;bool sk=vn.x>5.;if(sk||dot(vn,vn)<.1){gn=normalize(cross(dFdx(w),dFdy(w)));if(dot(gn,w-uEye)>0.)gn=-gn;if(sk)n=abs(gn.y)>.5?vec3(0,sign(gn.y),0):abs(gn.x)>abs(gn.z)?vec3(sign(gn.x),0,0):vec3(0,0,sign(gn.z));}vec3 q=w-n*.02;ivec2 c=ivec2(floor(q.xz*2.));bool dyn=uMat>=0;vec3 px=floor(q*8.);float grain=clamp(1.3-length(fwidth(w*16.))*.62,0.,1.);float far=clamp(1.3-length(fwidth(w*8.))*.62,0.,1.);' +
'float r=mix((h1(px)-.5)*far*.8,h1(floor(q*16.)+31.)-.5,grain*.65),rb=h1(floor(q)+7.);vec3 col;float em=0.,gs=0.,pj=0.;vec3 nn=n;float ao=1.;' +
'if(m>=16){int k=m-16;vec4 K=texelFetch(uL,ivec2(k,0),0);vec3 A=texelFetch(uL,ivec2(k,2),0).rgb,B2=texelFetch(uL,ivec2(k,3),0).rgb,RF=texelFetch(uL,ivec2(k,1),0).rgb;int st=int(K.a*255.+.5);ST=st;col=K.rgb;float ys=texelFetch(uL,ivec2(k,1),0).a*4.,top=uRoom>.5?0.:ht(c)*ys;bool air=top<.5||sk;if(uRoom>.5)ys=1.;' +
' if(dyn){}else if(st==23){col=K.rgb;em=max(uRoom,uNight);}else if(n.y>.5){col=RF;if(st>=25&&st<=28||st==33||st==34){vec2 g=w.xz;float sm=clamp(1.4-length(fwidth(g))*3.2,0.,1.),t=0.,av=.4;' +
'   if(st==25){t=step(.5,fract(g.y*1.9+abs(fract(g.x*1.25)-.5)*1.4));av=.5;}else if(st==26){float b=max(step(fract(g.x*.25),.12),step(fract(g.y*.25),.12));t=b;av=.23;col*=1.-.1*sm*max(step(fract(g.x),.06),step(fract(g.y),.06));}' +
'   else if(st==27){vec2 e=abs(fract(g*.8)-.5);t=step(e.x+e.y,.14);av=.05;col*=1.-.09*sm*max(step(fract(g.x*1.6),.08),step(fract(g.y*1.6),.08));}else if(st>=33){vec2 e=st==33?g.yx:g;float b=fract(e.x/.85);t=step(b,.14);av=.14;col*=1.-.13*sm*(1.-t)*max(step(fract(e.y*1.1+.5*step(.57,b)),.045),step(abs(b-.57),.022));t*=1.-.55*step(fract(e.y*5.),.14)-.4*step(abs(b-.07),.012);}else{t=step(.5,fract(g.y*1.));av=.5;}' +
'   col=mix(col,A,mix(av,t,sm)*(st==25?.85:1.));}if(st==8){vec2 d=w.xz-uTent;float rr=length(d),an=atan(d.y,d.x)*2.546+.5;float rib=abs(fract(an)-.5)*rr*.785/2.;float ring=abs(fract(rr/3.6)-.5);col=mix(col,A,step(rib,.07)*.85);col=mix(col,A,step(ring,.045)*step(3.,rr)*.7);}' +
'  else if(st==4&&!air){vec2 g=fract(q.xz*vec2(.5,1.));if(g.x<.08||g.y<.14)col=vec3(.62,.67,.72);}else if(st==12){col*=.84+.2*step(.5,fract(q.x*2.));}else if(st==11){col*=.92+.1*step(.5,fract(q.z*.5));}else if(st!=1&&rb>.965)col=mix(col,vec3(.8,.84,.88),.7);' +
'  if(!air&&st!=1){vec2 f=fract(q.xz*2.);float tp=top/ys-.1;if((f.x<.25&&ht(c-ivec2(1,0))<tp)||(f.x>.75&&ht(c+ivec2(1,0))<tp)||(f.y<.25&&ht(c-ivec2(0,1))<tp)||(f.y>.75&&ht(c+ivec2(0,1))<tp))col=mix(K.rgb,vec3(1),.35);}col*=1.+r*.09;}' +
' else if(n.y>-.5){float u=abs(n.x)>.5?q.z:q.x,y=q.y*ys,iu=floor(u),fu=u-iu,s=floor(y/2.),fs=y/2.-s,sd=n.x*3.+n.z*5.;vec3 gl=vec3(.24,.34,.44);bool win=false;float pane=iu;' +
'  if(st==0){win=fu>.28&&fu<.74&&fs>.38&&fs<.8;gl=A;}' +
'  else if(st==2){float b=floor(iu/3.),k3=iu-b*3.;if(k3<2.){pane=b;if(fs<.4)col=s<1.?K.rgb:K.rgb*.8;else if(fs<.9){win=true;gl=vec3(.3,.36,.42);if(u-b*3.>.95&&u-b*3.<1.08)win=false;}if(fs<.06)col*=.8;}else win=fu>.3&&fu<.7&&fs>.45&&fs<.78;}' +
'  else if(st==3){float su=floor(u*3.),t=h1(vec3(su,s,sd));col=t<.42?K.rgb:t<.72?vec3(.7,.73,.76):t<.86?vec3(.46,.5,.56):B2;float wu=fract(u*.5);if(h1(vec3(floor(iu/2.),s,sd+9.))<.36&&fs>.18&&fs<.88&&wu>.1&&wu<.9){if(fs>.28&&fs<.78&&wu>.2&&wu<.8){win=true;gl=vec3(.24,.31,.39);pane=floor(iu/2.);}else col=A;}else if(fs<.07)col=vec3(.55,.58,.62);if(y<.45){col=SL;win=false;}}' +
'  else if(st==4){if(y<2.){col=A;win=mod(iu,3.)<1.&&fu>.2&&fu<.7&&y>.7&&y<1.6;gl=B2;if(y<.35)col=SL;}else{float su=u*2.,b=mod(iu,9.);col=K.rgb*(fract(su*.5)<.5?1.:.9);if(b<1.){float X=fu-.5,Y=fs-.5;col=min(abs(X-Y),abs(X+Y))<.1||abs(X)>.42?vec3(.95,.94,.9):B2*1.15;}else{win=fract(su)>.3&&fract(su)<.74&&fs>.16&&fs<.84&&h1(vec3(floor(su),s,sd))<.74;gl=B2;pane=floor(su);}if(fs<.06)col*=.84;}}' +
'  else if(st==5){if(fs>.26&&mod(u,4.)>.35){win=true;gl=A;pane=floor(u*.5);if(fract(u*.5)<.06)gl*=.6;}if(fs>.22&&fs<.27)col*=.8;}' +
'  else if(st==6){float b=mod(u,4.);if(y<.35||b<.45){}else if(y>top-1.5&&y<top-.12&&fract(u*2.)<.56)col=vec3(.97,.96,.93);else if(y>top-.55)col=A;else if(fs<.1)col=K.rgb*.93;else{float f=(b-.45)/1.183;if(fract(f)<.09||fract(f)>.96||fs<.17||abs(fs-.52)<.03||fs>.95)col=vec3(.94,.75,.17);else{win=true;gl=B2*.72;pane=floor(u);}}}' +
'  else if(st==7){if(y<2.)col=A;else if(mod(iu,5.)<1.)col=mix(A,K.rgb,.15);else if(mod(iu,5.)==3.&&fs<.3)col=B2;win=y>.3&&fu>.25&&fu<.75&&fs>.36&&fs<.8;gl=vec3(.33,.4,.47);}' +
'  else if(st==12)col*=.84+.2*step(.5,fract(u*2.));' +
'  else if(st==21){col=y<.42?SL:y>7.05?K.rgb*(fract(y*3.)<.1?.8:1.):tl(u,y-.45,sd,K.rgb,A,B2,1.,far);}' +
'  else if(st==29){col=K.rgb*(.98+.04*step(.5,fract(u*.5)));if(y<.42)col=SL;else if(mod(iu,6.)<4.&&fu>.3&&fu<.62&&fs>.5&&fs<.72){win=true;gl=A;}}' +
'  else if(st==22){col*=(fract(u*4.)<.1?.84:1.)*(.95+.08*h1(vec3(floor(u*4.),1.,sd)));float g=fract(u/1.25)*1.25,v=y-.3;if(g>.14&&g<1.11&&v>0.&&v<.82){if(g<.25||g>1.||v<.11||v>.71)col=A;else{win=true;gl=B2;pane=floor(u/1.25);}}}' +
'  else if(st==24){float b=floor(u/1.2),f2=u-b*1.2;vec3 fr=s<1.?vec3(.16,.17,.19):s<2.?vec3(.24,.45,.7):vec3(.83,.66,.36);if(f2>.28&&f2<.92&&fs>.3&&fs<.86){if(fs>.8)col=vec3(.62,.62,.61);else if(f2<.35||f2>.85||fs<.36||abs(f2-.6)<.02)col=fr;else{win=true;gl=vec3(.25,.31,.38);pane=b;if(s<1.&&fract(u*8.)<.3){win=false;col=fr;}}}else if(fs<.05)col*=.88;}' +
'  else if(st>=13&&st<=15){float jo=max(step(fract(y*1.5),.09),step(fract(u*.5+.5*mod(floor(y*1.5),2.)),.04));col*=(1.-.2*jo*far)*(.96+.07*h1(vec3(floor(u*.5),floor(y*1.5),sd)));if(y<.7)col=SL*(.92+.14*h1(vec3(floor(u*2.),floor(y*3.),sd)));' +
'   bool lo=y>.78&&y<1.7&&mod(u,4.)>.6,hi=st==15&&y>2.9&&y<3.8&&mod(u,4.)>.6&&h1(vec3(floor(u*.25),5.,sd))>.2;if(st>13&&(lo||hi)){float g=mod(u,4.)-.6,v=lo?y-.78:y-2.9;if(fract(g/1.134)<.07||v<.08||v>.84)col=A;else{win=true;gl=B2;pane=floor(u);}}}' +
'  else if(st==16){bool ew=abs(n.x)>.5,side=q.z<(ew?198.8:199.5)&&n.z<.5;float x=mod(ew?208.2-u:u,10.),o=mod(s,2.),f=0.;bool W=false;if(ew&&u>211.)x=221.4-u<.8?2.05+(221.4-u):4.2+mod(220.6-u,3.6);' +   // Brahmaputra, from the user's photo: rooms, a tall glass strip, a wide dark panel, staggered rooms, then a plain bay between brown columns
'   if(side){col=K.rgb*.93;if(!ew&&mod(iu,2.)<1.&&fs>.36&&fs<.68&&((fu>.1&&fu<.32)||(fu>.42&&fu<.64))){win=true;gl=vec3(.27,.32,.38);pane=iu;}}' +   // round the north corner: plain, with small windows in pairs
'   else if(x<2.1){float b=floor(x/.525);W=(b==1.||b==2.)==(o<.5);f=fract(x/.525);pane=floor(u/.525);if(!W)col=A;}' +
'   else if(x<2.8){if(x>2.24&&x<2.66&&fs>.05){win=true;gl=vec3(.2,.29,.34);pane=floor(u/10.)+200.;if(abs(fs-.5)<.02||abs(x-2.45)<.012){win=false;col=vec3(.3,.33,.34);}}}' +
'   else if(x<4.2){col=mix(A,B2,.7);if(x>3.6&&x<3.94&&fs>.28&&fs<.68){win=true;gl=vec3(.27,.32,.38);pane=floor(u);if(abs(x-3.77)<.014){win=false;col=K.rgb;}}}' +
'   else if(x<7.8){float a=mod(x-4.2+o*.9,1.8);W=a<1.1;f=fract(a/.55);pane=floor(u/.55);if(!W)col=A;}' +
'   else col=x<8.||x>9.8||fs<.17?A:K.rgb*.97;' +
'   if(W){col=K.rgb*(f<.05||f>.95?.86:.97);if(f>.3&&f<.8&&fs>.26&&fs<.66){win=abs(f-.55)>.025;if(!win)col=vec3(.42,.38,.34);gl=vec3(.27,.32,.38);}}if(!side&&x<7.8&&fs<.08&&!(x>2.24&&x<2.66))col=K.rgb;}' +
'  else if(st==17){float g=floor(u/5.),q5=u-g*5.;if(mod(g,4.)>2.5&&q5<3.){if(fs>.22&&fs<.86){col=fract(q5*1.34)<.16||abs(fs-.54)<.05?vec3(.93,.9,.85):vec3(.47,.19,.15);}}else if(q5<3.4){if(fs>.42&&fs<.86){col=vec3(.5,.47,.43);win=fract(q5*.9)>.35&&fract(q5*.9)<.8&&fs<.8;gl=vec3(.27,.31,.36);pane=floor(u);}else if(fs<.42&&fs>.38)col*=.86;}else if(q5<4.3){if(fs<.42&&fs>.06)col=h1(vec3(g,s,sd))<.6?A:B2;else if(fs<.86)col=vec3(.43,.4,.37);}if(fs<.05)col*=.88;}' +
'  else if(st==18){float t=y-.45,g=floor(t/1.65),b=mod(u,26.);bool op=b>6.&&y>4.;col=y<.42?SL:y>7.05||op?K.rgb*(!op&&fract(y*3.)<.1?.8:1.):tl(u,t,sd,K.rgb,A,B2,0.,far);' +
'   if(op&&y<7.05){float f=(y-4.)/1.5;f-=floor(f);win=f>.34&&f<.86&&mod(u,5.)>.6;gl=A;pane=floor(u);if(win&&abs(f-.4)<.03){win=false;col=vec3(.75,.79,.81);}if(f<.05)col*=.72;}' +
'   else if(y>.45&&y<7.05){float i=floor(u/.72),v=t-g*1.65;win=h1(vec3(i,g,sd+2.))<.16&&fract(u/.72)<.5&&v>.42&&v<1.6;gl=A;pane=i;}' +
'   if(y>7.72)col=fract(u*3.)<.3||y>7.92?vec3(.86,.85,.82):vec3(.33,.19,.18);}' +
'  else if(st==19){float b=mod(u,4.);if(y<.3)col*=.9;else if(b>.7&&b<3.6&&y>.7&&y<1.75){if(fract((b-.7)*1.03)<.1||y<.8||y>1.65)col=A;else{win=true;gl=B2;pane=iu;}}}' +
'  else if(st==20){if(fract(u*1.4)<.16||fract(y*1.1)<.14)col=A;}' +
'  else if(st==30){vec2 e=w.xz-uHall;nn=normalize(vec3(e.x,0.,e.y));float a=atan(e.x,e.y)*6.2,rw=floor(y*1.7);col*=(1.-.2*far*max(step(fract(y*1.7),.07),step(fract(a*.7+.5*mod(rw,2.)),.03)))*(.97+.05*h1(vec3(floor(a*.7+.5*mod(rw,2.)),rw,3.)));}' +
'  else if(st==32){float v=y-1.12,m3=mod(iu,3.);bool sab=n.x>.5||n.z<-.5;if(y<.1)col=SL;' +   // the Lecture Halls: smooth plaster below, ribbed grey sheeting above; toward SAB only a few narrow windows, in pairs
'   else if(v<0.){if(sab){if(mod(iu,6.)<1.&&fu>.2&&fu<.62&&y>.24&&y<1.02){if(fu<.25||fu>.57||y<.28||y>.98||abs(y-.74)<.016)col=A;else{win=true;gl=B2*.6;pane=iu;}}}else if(fu>.25&&fu<.75&&y>.24&&y<1.02){if(fu<.3||fu>.7||y<.28||y>.98||abs(y-.74)<.016)col=A;else{win=true;gl=B2;pane=iu;}}}' +
'   else if(v<.05)col*=.8;else{float f=fu<.5?fu-.12:fu-.55;col=mix(K.rgb,vec3(.7,.73,.78),.5)*(fract(y*11.)<.3?1.-.16*far:1.);if((!sab||(m3>.5&&m3<1.5))&&v>.3&&v<.9&&f>0.&&f<.33){if(f<.045||f>.285||v<.35||v>.85||abs(v-.52)<.022)col=vec3(.93,.94,.95);else{win=true;gl=B2;pane=iu*2.+step(.5,fu)+61.;}}else if(sab&&m3<.5&&fu<.07)col*=.7;}}' +
'  else if(st==31){vec4 M=uMs[A.r>.5?1:0];float dx=w.x-M.x,ax=abs(dx),fl=M.w,tp=fl+.1,v=-9.,bn=3.,e=ax-M.z;bool two=fl>2.5,fr=e<=0.;if(fr){if(n.z<-.5){v=(-e-.4)/2.;bn=two?2.:5.;}}else if(n.z<.5&&n.x*dx>-.1&&abs(e-w.z+M.y)<1.){nn=normalize(vec3(sign(dx),0.,-1.));v=((e+w.z-M.y)*.707-.4)/2.;if(dx<0.&&v<1.)v=-9.;}' +
'   float g=two?floor(y/1.5):0.,yy=two?y/1.5-g:y*.5,lo=two?.14:.26,hi=two?.84:.8,f=(fract(v)-.05)/.9;vec3 Y=vec3(.93,.68,.12);if(y<.1)col=SL;else if(y>tp-.2)col=vec3(.21,.21,.23);' +
'   else if(!two&&fr&&ax<1.65&&n.z<-.5){if(y<1.4){float c=fract(ax*1.5);if(c<.07||c>.93||y>1.32||abs(y-.95)<.03)col=Y;else{win=true;gl=vec3(.5,.56,.58);pane=floor(ax*1.5);}}}' +
'   else if(v>=0.&&v<bn&&f>0.&&f<1.&&yy>lo&&yy<hi){float c=fract(f*3.),h=(yy-lo)/(hi-lo);if(c<.05||c>.95||h<.05||h>.95||abs(h-.68)<.025||abs(h-.34)<.018)col=Y;else{win=true;gl=vec3(.17,.38,.58);pane=floor(v)*3.+floor(f*3.)+(fr?0.:40.);}}' +
'   else if(two&&!fr&&v>4.1&&v<4.7&&yy>.4&&yy<.62){float c=fract((v-4.1)*5.);if(c<.12||yy<.44||yy>.58)col=Y;else{win=true;gl=vec3(.17,.38,.58);pane=floor(v*5.);}}}' +
'  else if(st==35){vec2 e=w.xz-uSl[4];if(dot(e,e)<6.)nn=normalize(vec3(e.x,0.,e.y))*(dot(e,n.xz)<0.?-1.:1.);else{float bd=9.;int bi=0;vec2 bt=vec2(1,0);float bu=0.;for(int i=0;i<4;i++){vec2 a=uSl[i],t=uSl[(i+1)%4]-a;float L=length(t);t/=L;float ds=abs(dot(w.xz-a,vec2(t.y,-t.x)));if(ds<bd){bd=ds;bi=i;bt=t;bu=dot(w.xz-a,t);}}nn=vec3(bt.y,0.,-bt.x);' +   // the west block of the Lecture Halls and its circle
'   if(y<.1&&y>=0.)col=SL;if((bi==0||bi==3)&&bu>.35){float a=fract((bu-.35)/.66)*.66;pane=floor((bu-.35)/.66);if(a>.1&&a<.44&&y>.84&&y<1.2){if(a<.14||a>.4||y<.88||y>1.16)col=A;else{win=true;gl=B2;}}}}}' +
'  else if(st==36){vec2 t=vec2(-0.8584,0.5130),e=vec2(-0.5130,-0.8584);float a=dot(w.xz-vec2(397.8812,178.9483),t);bool out_=a<.0||a>4.5749;vec2 m=out_&&dot(n.xz,a<0.?-t:t)>0.?(a<0.?-t:t):dot(n.xz,e)>0.?e:-e;nn=vec3(m.x,0.,m.y);}' +   // the Lecture Halls' entrance: thin rows lit as straight walls
'  else if(st==9){win=fu>.3&&fu<.72&&y>.7&&y<top-.9;gl=A;}' +
'  else if(st==10){float cr=floor(q.y*2.4);if(fract(q.y*2.4)<.16||fract(u*1.2+cr*.5)<.07)col=A;else col*=.93+.14*h1(vec3(floor(u*1.2+cr*.5),cr,sd));}' +
'  if(st==8)col=mix(col,A,.15);if(!air&&st!=1&&st!=12&&st!=31&&st!=35&&y>top-.14*ys&&y<top){col=mix(K.rgb,vec3(1),.5);win=false;}col*=1.+r*.1;' +
'  if(win){pj=h1(vec3(pane,s,sd));float on=step(h1(vec3(pane,s,sd+3.)),k==uGlow?1.:.6)*uNight;gs=1.-on;col=mix(gl*(uRoom>.5?1.+.35*step(.62,fract(fs+fu*.4)):.85),(pj>.7?vec3(.93,.94,.9):vec3(1.,.8,.45))*(.78+.3*fs+.12*fract(pj*9.)),on);col=mix(col,gl*.35,uNight*(1.-on)*.7);em=on;}}' +
' else if(uRoom<.5)col*=.7;if(!dyn&&em<.5&&k==uGlow)col=mix(col,vec3(1.,.93,.5),.16);}' +
'else if(m==0||m==1){vec3 a=m==0?vec3(.45,.58,.27):vec3(.43,.61,.27);float dr=ns(w.xz*.11)*.6+ns(w.xz*.43+7.)*.4;a=mix(a,vec3(.6,.58,.33),smoothstep(.42,.72,dr)*.6);a=mix(a,vec3(.56,.46,.33),smoothstep(.68,.8,dr)*.6);col=a*(1.+r*.24+(rb-.5)*.07);if(n.y>.5&&far>.3){float fl=h1(px+91.);if(fl>.994)col=mix(col,fl>.9994?vec3(1.,.42,.62):fl>.9988?vec3(1.,.93,.45):fl>.997?vec3(.5,.33,.18):vec3(.66,.47,.24),far*.9);}' +
' if(n.y<.5&&q.y<-.28-.25*step(.5,h1(vec3(px.x+px.z,1.,2.))))col=vec3(.62,.41,.25)*(1.+r*.3);if(q.y<-2.2)col=vec3(.5,.49,.56)*(1.+r*.25);}' +
'else if(m==2)col=vec3(.9,.77,.52)*(1.+r*.14);else if(m==3)col=vec3(.79,.75,.68)*(1.+r*.1);else if(m==4)col=vec3(.9,.82,.7)*(1.+r*.12);' +
'else if(m==5){float ch=mod(float(c.x+c.y),2.);col=mix(vec3(.88,.78,.67),vec3(.94,.86,.76),ch)*(1.+r*.08);}else if(m==6)col=vec3(.78,.5,.38)*(1.+r*.08);' +
'else if(m==7)col=mix(vec3(.7,.6,.38),vec3(.55,.66,.33),step(.55,h1(vec3(floor(w.xz/5.),4.))*.6+rb*.4))*(1.+r*.24);' +
'else if(m<14){col=m==8?vec3(.17,.5,.22):m==9?vec3(.24,.57,.25):m==10?vec3(.13,.43,.25):m==11?vec3(.36,.6,.24):m==12?vec3(.33,.6,.24):vec3(.5,.66,.27);vec3 lc=floor(q*6.);float cl1=h1(lc+3.),cl2=h1(floor(q*1.35)+11.);col*=(.8+.4*cl2)*(1.+r*.5);col=mix(col,col*vec3(1.35,1.22,.8),step(.74,cl1)*.55);col*=1.-.42*step(cl1,.2)*(.35+.65*far);col*=mix(.7,1.12,clamp((w.y-.8)/3.6,0.,1.));' +
' if(n.y>.5)col*=1.1;}' +
'else if(m==14)col=vec3(.5,.32,.2)*(1.+r*.3);else col=vec3(.62,.41,.25)*(1.+r*.3);' +
// Brahmaputra's badminton court: a grey slab, a green court and white lines, all to the real size (13.4 by 6.1 m; a block is 3.07 m).
'if(n.y>.5&&!dyn&&uRoom<.5&&w.y<.05&&abs(w.x-238.58)<3.&&abs(w.z-202.17)<3.){vec2 e=w.xz-vec2(238.58,202.17);e=abs(vec2(dot(e,vec2(.9063,.4226)),dot(e,vec2(-.4226,.9063))));if(e.x<1.42&&e.y<2.55){float fw=max(length(fwidth(w.xz)),.0005);bool in1=e.x<1.&&e.y<2.19;col=(in1?vec3(.2,.47,.35):vec3(.6,.63,.58))*(1.+r*.07);' +
' vec4 X=abs(vec4(e.x-.985,e.x-.836,e.y-2.175,e.y-1.928));float ln=9.;if(in1){ln=min(min(X.x,X.y),min(X.z,X.w));ln=min(ln,abs(e.y-.645));if(e.y>.645)ln=min(ln,e.x);}col=mix(col,vec3(.95,.96,.94),clamp((.013+.5*fw-ln)/fw,0.,1.)*min(1.,.026/fw+.25));}}' +
'\n#ifdef HI\n' +
// Close up, every surface gets its own small bumps: plaster, bark, leaves, grass, paving. They fade out with distance so nothing shimmers.
'float hd=clamp(1.5-length(fwidth(w*34.))*.7,0.,1.);if(hd>0.&&!dyn&&em<.5&&gs<.5){vec2 g=abs(n.x)>.5?q.zy:abs(n.y)>.5?q.xz:q.xy;bool lf=m>=8&&m<14,gr=n.y>.5&&(m<2||m==7);float a=lf?13.:gr?30.:m>=16?17.:21.;vec2 k2=gr?vec2(1.,.55):m==14?vec2(1.6,.25):vec2(1.);' +
'float h0=bmp(g*a*k2),hx=bmp((g+vec2(.012,0.))*a*k2),hy=bmp((g+vec2(0.,.012))*a*k2);float am=(lf?.8:gr?.7:m>=16?.16:.4)*hd;vec2 dg=vec2(h0-hx,h0-hy)*am*2.4;nn=normalize(nn+(abs(n.x)>.5?vec3(0.,dg.y,dg.x):abs(n.y)>.5?vec3(dg.x,0.,dg.y):vec3(dg.x,dg.y,0.)));col*=1.+(h0-.5)*am*(m>=16?.5:.85);}' +
'\n#endif\n' +
'float lit=1.;if(uRoom>.5){if(n.y<.5&&w.y<1.)ao=.86+.14*max(w.y,0.);}else if(!dyn){ivec2 sc=ivec2(floor((w.xz+n.xz*.25)*2.));ivec2 ts=textureSize(uS,0);if(n.y>.5)sc=c;' +
' if(sc.x>=1&&sc.y>=1&&sc.x<ts.x-1&&sc.y<ts.y-1){vec2 sp=(w.xz+n.xz*.25)*2.-.5,sf=fract(sp);ivec2 s0=ivec2(floor(sp));float a=0.,b=0.,y0=max(w.y,0.);for(int i=0;i<4;i++){ivec2 e=ivec2(i&1,i>>1);float g=(e.x==1?sf.x:1.-sf.x)*(e.y==1?sf.y:1.-sf.y);if(texelFetch(uH,s0+e,0).r*255.>y0+.1)continue;a+=g*step(texelFetch(uS,s0+e,0).r*31.875,y0+.2);b+=g;}lit=b>.01?a/b:step(texelFetch(uS,sc,0).r*31.875,y0+.2);}' +
' if(n.y>.5&&w.y>-.1){vec2 f=fract(q.xz*2.);float y=w.y+.5;float a=0.;' +
'  a=max(a,step(y,ht(c-ivec2(1,0)))*(1.-f.x));a=max(a,step(y,ht(c+ivec2(1,0)))*f.x);a=max(a,step(y,ht(c-ivec2(0,1)))*(1.-f.y));a=max(a,step(y,ht(c+ivec2(0,1)))*f.y);ao=1.-a*.34;}' +
' else if(n.y<.5&&w.y>0.)ao=.78+.22*clamp(w.y/2.,0.,1.);}' +
'\n#ifdef HI\n' +
// True shadows from the sun's own view of the campus, soft at the edge. Outside that view the simple ones carry on.
'if(uMir==0){vec4 lp=uLV*vec4(w+(abs(n.y)<.5&&abs(dot(nn,n))<.94?nn*.24:n*(uLp.x*1.6+.012)),1.);vec3 lq=lp.xyz*.5+.5;float ed=max(abs(lp.x),abs(lp.y));if(ed<1.){float t=0.;for(int i=0;i<9;i++)t+=texture(uSh,vec3(lq.xy+vec2(float(i%3)-1.,float(i/3)-1.)*uLp.y,lq.z-uLp.z));lit=mix(t/9.,lit,smoothstep(.86,1.,ed));}}' +
'\n#endif\n' +
'if(uRoom<.5&&uCl>.12&&uCl<.93)lit*=1.-.6*smoothstep(.62-uCl*.3,.72-uCl*.3,cl(floor(w.xz/2.)*.16+uDrift*.5));' +
'if(!dyn)for(int i=0;i<16;i++){vec4 W4=uWho[i];if(W4.w<=0.)break;vec3 e=(W4.xyz-w)/W4.w;if(dot(e,e)>9.)continue;float k=0.;for(int j=0;j<3;j++){vec3 f=e+vec3(0.,j==0?.12:j==1?.3:.48,0.);float t=dot(f,uSun),rr=j==1?.125:.1;if(t>0.)k=max(k,1.-smoothstep(rr*.6,rr*1.3+t*.05,length(f-uSun*t)));}lit*=1.-k;if(abs(e.y)<.04)ao*=1.-.4*(1.-smoothstep(.04,.2,length(e.xz)));}' +
'float wet=0.;if(uRain>0.&&!dyn){col*=1.-.24*uRain;if(n.y>.5&&w.y<.3){wet=smoothstep(.6,.68,ns(floor(w.xz*2.)*.11))*uRain*((m>1&&m<7)?.55:.16);float near=clamp(1.5-length(fwidth(w.xz))*9.,0.,1.);if(near>0.){vec2 u=w.xz*1.6,i=floor(u);float t=fract(uTime*1.3+h1(vec3(i,1.)));vec2 e=fract(u)-.5-.25*(vec2(h1(vec3(i,2.)),h1(vec3(i,3.)))-.5);float d=length(e),on=step(h1(vec3(i,floor(uTime*1.3+h1(vec3(i,1.))))),.25+.6*uRain);' +
'col+=on*near*((1.-smoothstep(0.,.05,abs(d-t*.42)))*(1.-t)*(.1+wet*.6)+(1.-smoothstep(.03,.07,d))*step(t,.12)*.4);}}}' +
'bool st0=dot(vn,vn)<.1;if(sk){nn=normalize(nn-n+gn);if(n.y>.5&&ST==37){vec2 r=w.xz*7.;float k=ns(r+vec2(uTime*.7,ns(r*.6-uTime*.5)*2.));col*=.72+.5*k;col+=vec3(.2,.27,.27)*smoothstep(.74,.92,k)*(1.-uNight*.6);}else if(n.y>.5&&ST==38){float h=h1(vec3(floor(w.xz*11.),3.));col*=mix(1.,.72+.5*h,clamp(1.5-length(fwidth(w.xz*11.))*1.4,0.,1.));}else if(n.y>.5&&gn.y<.995&&m>=16){vec2 rd=normalize(vec2(-gn.z,gn.x)+1e-5);col*=1.-.2*step(fract(dot(w.xz,rd)*5.),.1)*clamp(1.3-length(fwidth(w.xz*5.))*1.4,0.,1.);}}if(st0){nn=gn;col=vec3(.56,.57,.6);ao=1.;}float d=max(dot(nn,uSun),0.);float side=n.y>.5?1.:n.y<-.5?(uRoom>.5?1.15:.5):mix(.9,.8,nn.x*nn.x);vec3 L=uAmb*side*ao+uSunC*d*lit;' +
'\n#ifdef HI\n' +
'if(m>=8&&m<14)L+=uSunC*vec3(.75,1.,.35)*lit*.5*pow(max(dot(normalize(w-uEye),uSun),0.),3.);if(uMir==0)L*=1.03;' +   // leaves glow when the sun is behind them
'\n#endif\n' +
// After dark the road lamps light the ground, walls and trees near them, and lit windows spill a little onto the grass outside.
'if(uKey.w>0.)L=max(L,vec3(1.,.93,.84)*uKey.w*(.52+.5*max(dot(nn,uKey.xyz),0.)+(n.y>.5?.12:0.)));' +   // a soft lamp for people standing on the grass after dark
'if(uRoom<.5&&uNight>0.){vec2 g=texture(uLm,(w.xz+n.xz*.4)*2./vec2(textureSize(uH,0))).rg;L+=uNight*(vec3(.95,.8,.6)*g.r*.3*clamp(1.25-w.y*.3,0.,1.)*side+vec3(1.,.76,.48)*g.g*.4*(n.y>.5?step(w.y,.4):.3*exp(-w.y*.6)));}' +
'vec3 V=w-uEye;vec3 hz=base(normalize(vec3(V.x,0.,V.z)));vec3 c3=mix(mix(col*L,col,em),uS1*.5+uS2*.5,wet);float gw=em*uNight;' +
'\n#ifdef HI\n' +
// Wet ground mirrors what stands on it: the same campus drawn upside down, shaken a little by the rain.
'if(uMir==0&&uRain>0.&&!dyn&&n.y>.5&&w.y<.3&&uRoom<.5){float wt=max(wet,uRain*((m>1&&m<7)||m>=16?.85:.1)*(.45+.55*smoothstep(.3,.7,ns(w.xz*.9))));vec2 sc=gl_FragCoord.xy*uPx+(vec2(ns(w.xz*7.+uTime*2.),ns(w.xz*7.-uTime*2.+9.))-.5)*.012;vec4 M=texture(uMi,sc);float fr=.5+.5*pow(1.-abs(normalize(V).y),2.);vec3 sk=base(reflect(normalize(V),vec3(0,1,0)));c3=mix(mix(col*L,col,em),mix(sk,M.rgb,M.a),clamp(wt*fr*1.15,0.,.85));}' +
'\n#endif\n' +
// Glass mirrors the sky across from it, clouds and all; each pane sits a hair off its neighbour, and a low sun flares in it.
// Polished steel at any slant (the Spiral): it mirrors the sky, the sun and the lawn, a little wavy from the hand-beaten sheets.
'if(st0){vec2 bw=vec2(ns(w.xy*1.7+w.z),ns(w.zy*1.7+w.x+9.))-.5;vec3 e=reflect(normalize(V),normalize(nn+vec3(bw.x,bw.y*.6,bw.y)*.11));vec3 up=base(normalize(vec3(e.x,max(e.y,.02),e.z)));vec3 e0=reflect(normalize(V),nn);vec2 p=e0.xz/(max(e0.y,0.)+.075)*9.+uDrift;float t=.74-uCl*.52;up=mix(up,uS2*1.02+uSunC*.3,.7*smoothstep(t-.05,t+.1,cl(p))*smoothstep(.02,.2,e0.y));vec3 dn=vec3(.33,.34,.33)*(uAmb+uSunC*.4);vec3 e2=mix(dn,up,smoothstep(-.12,.06,e.y));c3=mix(c3,e2,.6)+uSunC*vec3(1.,.8,.55)*(pow(max(dot(e,uSd),0.),60.)*.9+pow(max(dot(e,uSd),0.),7.)*.22)*step(0.,uSd.y)*(1.-uCl*.8);}' +
'if(gs>0.&&uRoom<.5&&!dyn){vec3 D=normalize(V),e3=reflect(D,n);e3.y=abs(e3.y)*.75+.03;e3=normalize(e3+(vec3(pj,fract(pj*7.),fract(pj*13.))-.5)*.05);vec3 e=base(e3);vec2 p=floor(e3.xz/(e3.y+.075)*9.+uDrift);float t=.74-uCl*.52;e=mix(e,uS2*1.02+uSunC*.3,.8*smoothstep(t,t+.06,cl(p)));float fr=.26+.55*pow(1.-abs(dot(D,n)),2.5);c3=mix(c3,e*.92,fr*gs*(.55+.45*lit))+vec3(1.,.84,.58)*(pow(max(dot(e3,uSd),0.),240.)*1.8+pow(max(dot(e3,uSd),0.),24.)*.16)*gs*lit*(1.-uCl*.8)*(1.-uFog)*step(0.,uSd.y);}float hzz=haze(V,w,uDrift);o=vec4(uRoom>.5?c3:mix(c3,hz,hzz),1);' +
'\n#ifdef HI\n' +
'if(uMir==0)o.a=1.-clamp(gw*.42+gs*lit*pow(max(dot(reflect(normalize(V),n),uSd),0.),90.),0.,1.)*(1.-hzz);' +   // what is left of the alpha tells the bloom how much this spot shines
'\n#endif\n}';

// The named stars, brightest largest, and the thin lines between them. They sit on the turning sphere (uEq) and hide behind clouds and the moon.
var TV = '#version 300 es\nprecision highp float;layout(location=0) in vec4 p;layout(location=1) in float k;uniform mat3 uEq;uniform vec3 uF,uR,uU,uMd;uniform vec2 uFx,uOff,uDrift;uniform float uPx,uNight,uFog,uTime,uLine;out vec4 c;' + SKYF +
'void main(){vec3 d=uEq*p.xyz;float f=dot(d,uF);gl_Position=vec4(vec2(dot(d,uR),dot(d,uU))*uFx+uOff*f,0.,f);float t=.74-uCl*.52,n=cl(floor(d.xz/(max(d.y,0.)+.075)*9.+uDrift)),a=uNight*uNight*(1.-uFog)*(1.-.85*smoothstep(t,t+.06,n))*smoothstep(0.,.1,d.y)*step(dot(d,uMd),.9988);' +
'float s=clamp(8.2-1.35*p.w,2.6,9.);gl_PointSize=s*2.4*uPx;c=uLine>0.?vec4(.55,.7,1.,a*uLine):vec4(k>.5?vec3(1.,.8,.62):k<-.5?vec3(.76,.86,1.):vec3(1.,.98,.94),a*clamp(1.15-.16*p.w,.4,1.)*(1.+.05*sin(uTime*.7+p.x*90.)));}';
var TF = '#version 300 es\nprecision highp float;in vec4 c;out vec4 o;uniform float uLine;void main(){float a=c.a;if(uLine<=0.){vec2 q=abs(gl_PointCoord*2.-1.);a*=max(max(q.x,q.y)<.42?1.:0.,min(q.x,q.y)<.13?.45*(1.-max(q.x,q.y)):0.);}o=vec4(c.rgb,1.)*a;}';
var starP, night = {}, starList = null;
function points(data, size){ var v = gl.createVertexArray(); gl.bindVertexArray(v); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, Math.min(4, size), gl.FLOAT, false, size * 4, 0); if(size > 4){ gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 1, gl.FLOAT, false, size * 4, 16); } gl.bindVertexArray(null); return { v: v, n: data.length / size }; }
function drawStars(){
  if(!night.pts || light.night < .05 || wx.fog > .9) return; var u = starP.u; gl.useProgram(starP.p); shared(starP.p, u); gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
  gl.uniformMatrix3fv(u.uEq, false, light.eq); gl.uniform3fv(u.uF, B.f); gl.uniform3fv(u.uR, B.r); gl.uniform3fv(u.uU, B.u); gl.uniform2f(u.uFx, B.fx, B.fy); gl.uniform3fv(u.uMd, light.moonAt); gl.uniform1f(u.uPx, dpr);
  gl.uniform1f(u.uLine, .2 + .4 * Math.max(0, Math.min(1, (.12 - cam.pitch) * 6))); gl.bindVertexArray(night.lines.v); gl.drawArrays(gl.LINES, 0, night.lines.n);
  gl.uniform1f(u.uLine, 0); gl.bindVertexArray(night.pts.v); gl.drawArrays(gl.POINTS, 0, night.pts.n); gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST);
}
// Where light falls after dark, worked out once: red is the lit roads, one even soft band rather than a pool under each lamp, green is the spill outside lit walls.
function lampMap(){
  var nx = D.nx, ny = D.ny, a = new Float32Array(nx * ny), b = new Float32Array(nx * ny), t = new Float32Array(nx * ny), out = new Uint8Array(nx * ny * 2), L = D.lamps || [], R = 16, i, j, k, K = [1, 2, 3, 2, 1];
  for(k = 0; k < L.length; k += 2) for(j = Math.max(0, Math.floor(L[k + 1] - R)); j < Math.min(ny, L[k + 1] + R); j++) for(i = Math.max(0, Math.floor(L[k] - R)); i < Math.min(nx, L[k] + R); i++){ var q = 1 - (Math.pow(i + .5 - L[k], 2) + Math.pow(j + .5 - L[k + 1], 2)) / R / R; if(q > 0) a[j * nx + i] += q * q; }
  for(i = 0; i < nx * ny; i++) b[i] = H0[i] > 1 ? 1 : 0;
  [1, nx, 1, nx].forEach(function(s){ for(i = 2 * nx; i < nx * (ny - 2); i++){ var v = 0; for(k = -2; k <= 2; k++) v += b[i + k * s] * K[k + 2]; t[i] = v / 9; } b.set(t); });
  for(i = 0; i < nx * ny; i++){ out[i * 2] = 255 * (1 - Math.exp(-a[i] * .45)); out[i * 2 + 1] = Math.min(255, b[i] * 400); }
  gl.activeTexture(gl.TEXTURE4); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG8, nx, ny, 0, gl.RG, gl.UNSIGNED_BYTE, out);
  [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER].forEach(function(f){ gl.texParameteri(gl.TEXTURE_2D, f, gl.LINEAR); }); [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach(function(f){ gl.texParameteri(gl.TEXTURE_2D, f, gl.CLAMP_TO_EDGE); });
}
// Signs: real lettering on small flat boards, painted once into one picture.
var GV = '#version 300 es\nprecision highp float;layout(location=0) in vec3 p;layout(location=1) in vec2 t;layout(location=2) in vec3 n;uniform mat4 uVP;uniform vec2 uOff;out vec3 w;out vec2 v;out vec3 N;void main(){w=p;v=t;N=n;gl_Position=uVP*vec4(p,1);gl_Position.xy+=uOff*gl_Position.w;}';
var GF = '#version 300 es\nprecision highp float;in vec3 w;in vec2 v;in vec3 N;out vec4 o;' + SKYF + HAZE + 'uniform sampler2D uT;uniform vec3 uSun,uSunC,uAmb,uEye;uniform float uNight;uniform vec2 uDrift;void main(){vec4 c=texture(uT,v);if(c.a<.5)discard;vec3 M=normalize(N),L=uAmb*.95+uSunC*max(dot(M,uSun),0.);vec3 V=w-uEye,k=c.rgb/c.a,K=k*mix(L,vec3(.9),uNight*.5);float hi=max(k.r,max(k.g,k.b)),lo=min(k.r,min(k.g,k.b));' +
  // polished steel: each letter mirrors the sky above and the ground below, and a glint slides along the name as the camera moves
  'float gl=0.;if(dot(N,N)>6.){if(lo>.55){K=mix(vec3(1.)*min(L+.25,vec3(1.)),vec3(1.,.83,.3),smoothstep(.25,.7,uNight));gl=smoothstep(.25,.7,uNight);}}' +   // letters that are lamps: white by day, yellow after dark
  'else if(dot(N,N)>2.&&lo>.42&&hi-lo<.17){vec3 e=normalize(V),b=normalize(M+vec3(0.,(lo-.8)*1.1,0.)),R=reflect(e,b);vec3 en=mix(vec3(.3,.31,.27)*L,base(normalize(vec3(R.x,abs(R.y)+.04,R.z))),smoothstep(-.12,.1,R.y));en=mix(vec3(dot(en,vec3(.33))),en,.3)*1.12;float g=pow(.5+.5*sin(dot(w,vec3(.8,-.7,.8))+dot(e,vec3(11.,5.,11.))),26.),f=pow(1.-abs(dot(e,M)),3.);K=mix(K,en*(.55+.6*lo),.5+.35*f)+(uSunC*.55+uAmb*.35+uNight*.25)*g+uSunC*pow(max(dot(R,uSun),0.),40.)*1.6;}o=vec4(mix(K,base(normalize(vec3(V.x,0.,V.z))),haze(V,w,uDrift)),1);' +
  '\n#ifdef HI\no.a=1.-gl*.6;\n#endif\n}';
// Burger House's printed front, painted by hand after a photo: the wall, the door beside its yellow poster, and the lit name board.
function poster(g, what, h){
  var T = function(s, x, y, z, c, f){ g.fillStyle = c || '#fff'; g.font = (f || '700 ') + z + 'px Rockwell,"Roboto Slab",Georgia,serif'; g.fillText(s, x, y); };
  var O = function(x, y, a, b, c, r){ g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b, r || 0, 0, 7); g.fill(); };
  var V = function(x, y, w, z){ g.strokeStyle = '#c8963a'; g.lineWidth = z; g.lineCap = 'butt'; g.lineJoin = 'miter'; g.beginPath(); g.moveTo(x - w, y + w); g.lineTo(x, y); g.lineTo(x + w, y + w); g.stroke(); };
  var hex = function(x, y, w, k){ g.strokeStyle = '#e9e9ea'; g.lineWidth = w * .035; g.beginPath(); [[-1, -.36], [-.45, -.62], [.45, -.62], [1, -.36], [1, .36], [0, .82], [-1, .36]].forEach(function(p, i){ g[i ? 'lineTo' : 'moveTo'](x + p[0] * w, y + p[1] * w); }); g.closePath(); g.stroke(); bun(x, y - w * .72, w * .3); T('Burger', x, y - w * .06, w * .5); T('HOUSE', x, y + w * .32, w * .24); };
  var bun = function(x, y, w){ O(x, y + w * .42, w * .95, w * .3, '#d08a3c'); g.fillStyle = '#5a2e18'; g.fillRect(x - w, y + w * .05, w * 2, w * .32); g.fillStyle = '#d8352b'; g.fillRect(x - w * .95, y - w * .06, w * 1.9, w * .14); O(x, y - w * .08, w * 1.08, w * .16, '#6fae3a'); g.fillStyle = '#e39a45'; g.beginPath(); g.ellipse(x, y - w * .14, w, w * .72, 0, Math.PI, 0); g.fill(); for(var i = -2; i <= 2; i++) O(x + i * w * .3, y - w * (.55 - Math.abs(i) * .09), w * .06, w * .035, '#fbe6bb'); };
  var pizza = function(x, y, w){ O(x, y, w, w * .52, '#c98a45'); O(x, y - w * .03, w * .86, w * .42, '#f0bd45'); [[-.5, -.05], [-.1, -.22], [.35, -.12], [.1, .16], [-.3, .18], [.55, .1]].forEach(function(p, i){ O(x + p[0] * w, y + p[1] * w, w * .1, w * .06, i % 2 ? '#4f8f35' : '#c8321f'); }); };
  if(/^#(love|evol)/.test(what)){   // I ♥ IIT ROPAR, in two halves: saffron, white and green faces in black metal; from behind only the metal
    var back = what[1] === 'e', half = what.slice(-1) === '1', f = '900 ' + h * .98 + 'px "Arial Narrow",Arial,sans-serif'; if(back){ g.translate(512, 0); g.scale(-1, 1); }
    var ink = function(s, x, w){ g.font = f; g.save(); g.translate(x, h * .53); g.scale(w / g.measureText(s).width, 1); g.lineWidth = h * .11; g.strokeStyle = '#17181b'; g.strokeText(s, 0, 0); if(!back){ var c = g.createLinearGradient(0, -h * .36, 0, h * .36); [['#cd6235', 0, .35], ['#f4f2ec', .35, .65], ['#1f463b', .65, 1]].forEach(function(b){ c.addColorStop(b[1], b[0]); c.addColorStop(b[2], b[0]); }); g.fillStyle = c; g.fillText(s, 0, 0); } else { g.fillStyle = '#17181b'; g.fillText(s, 0, 0); } g.restore(); };
    if(!half) return void 'ROPAR'.split('').forEach(function(l, i){ ink(l, 58 + i * 99, 82); });
    ink('I', 34, 34); ink('I', 330, 34); ink('I', 384, 34); ink('T', 452, 84);
    g.beginPath(); g.moveTo(170, h * .94); g.bezierCurveTo(60, h * .55, 78, h * .06, 132, h * .06); g.quadraticCurveTo(162, h * .06, 170, h * .24); g.quadraticCurveTo(178, h * .06, 208, h * .06); g.bezierCurveTo(262, h * .06, 280, h * .55, 170, h * .94); g.closePath(); g.lineWidth = h * .07; g.strokeStyle = '#17181b'; g.stroke(); g.fillStyle = back ? '#17181b' : '#b3262b'; g.fill(); return;
  }
  if(what === '#juice'){   // Sohail's doors: two posters of tall glasses, fruit at the foot
    [[0, '#c9432c', ['#f39a1f', '#f6c42d', '#d8452f']], [256, '#7a4a86', ['#e06aa0', '#8a5a3a', '#f0a04a']]].forEach(function(q){ g.fillStyle = q[1]; g.fillRect(q[0] + 8, 4, 240, h - 8); g.fillStyle = 'rgba(255,240,200,.25)'; g.fillRect(q[0] + 8, 4, 240, h * .3);
      q[2].forEach(function(c, i){ var x = q[0] + 58 + i * 70, y = h * (.2 + i % 2 * .1); g.fillStyle = '#fff6e0'; g.fillRect(x - 27, y - 8, 54, h * .55 + 12); g.fillStyle = c; g.fillRect(x - 22, y, 44, h * .55); g.fillStyle = '#e8453a'; g.fillRect(x + 6, y - h * .13, 7, h * .13); });
      ['#f08a24', '#7fb23e', '#d8352b', '#f6c42d', '#f08a24'].forEach(function(c, i){ O(q[0] + 32 + i * 48, h * .9, 25, 25, c); }); }); return;
  }
  if(what === '#kerala'){   // Kerala Canteen's doors: idli, uttapam and vada on one, dosas on the other
    g.fillStyle = '#14130f'; g.fillRect(8, 4, 240, h - 8); g.fillRect(264, 4, 240, h - 8); g.strokeStyle = '#e8862a'; g.lineWidth = 5; g.strokeRect(272, 14, 224, h - 28);
    O(90, h * .16, 62, h * .09, '#3f8f3a'); [[60, .16], [92, .13], [118, .17]].forEach(function(q){ O(q[0], h * q[1], 26, h * .045, '#f6f1e6'); }); T('IDLY', 192, h * .13, 34); O(168, h * .43, 68, h * .09, '#e8a44a'); [[140, .42], [175, .46], [195, .41], [160, .4]].forEach(function(q){ O(q[0], h * q[1], 9, h * .014, '#c8321f'); }); T('UTTAPAM', 70, h * .34, 24, '#ff9a5a');
    [[56, .69], [98, .67], [78, .74]].forEach(function(q){ O(q[0], h * q[1], 28, h * .045, '#c9782a'); O(q[0], h * q[1], 8, h * .013, '#14130f'); }); T('VADA', 190, h * .68, 34, '#ff7a6a'); T('Good Food', 100, h * .87, 27, '#f4e6b8', 'italic 400 '); T('Good Mood', 130, h * .94, 27, '#f0a63a', 'italic 400 ');
    T('Delicious', 384, h * .1, 30, '#f4e6b8', 'italic 400 '); T('DOSA', 384, h * .21, 72, '#ffc21f'); g.fillStyle = '#d98a3a'; g.beginPath(); g.moveTo(290, h * .32); g.lineTo(484, h * .5); g.lineTo(316, h * .54); g.fill(); g.fillStyle = '#f0b45a'; g.beginPath(); g.moveTo(290, h * .32); g.lineTo(484, h * .5); g.lineTo(330, h * .46); g.fill();
    [.62, .73, .84].forEach(function(y){ O(340, h * y, 46, h * .04, '#d98a3a'); O(436, h * y, 34, h * .035, '#e8b25a'); }); T('GOOD FOOD  GOOD MOOD', 384, h * .92, 13, '#ffc21f'); return;
  }
  if(what === '#canteen'){ g.fillStyle = '#17180f'; g.fillRect(0, 0, 512, h); g.fillStyle = '#e7b93a'; g.fillRect(0, 0, 512, h * .1); g.fillStyle = '#3f7f35'; g.fillRect(0, h * .1, 120, h * .5); O(70, h * .72, 62, h * .2, '#e0913a'); O(150, h * .8, 34, h * .12, '#f6f1e6'); O(462, h * .7, 40, h * .2, '#4f8f35'); T('Kerala Canteen', 290, h * .42, h * .36, '#ffcf4a', 'italic 700 '); T('IIT Ropar', 310, h * .76, h * .22); return; }
  if(what === '#menu'){ g.fillStyle = '#f3efe2'; g.fillRect(0, 0, 512, h); g.fillStyle = '#3f9a4a'; g.fillRect(0, h * .84, 512, h * .16); g.fillStyle = '#cf5a2a'; g.fillRect(0, 0, 512, h * .13); g.fillStyle = '#54504a'; for(var i = 0; i < 24; i++) g.fillRect(24 + i % 3 * 115, h * (.2 + (i / 3 | 0) * .075), 60 + i * 37 % 40, h * .03); O(410, h * .48, 60, h * .26, '#7fb23e'); O(440, h * .5, 36, h * .2, '#f6c42d'); return; }
  if(what === '#nopark'){ g.fillStyle = '#ffd400'; g.fillRect(0, 0, 512, h); g.lineWidth = 26; g.strokeStyle = '#d8231f'; g.beginPath(); g.arc(256, h * .33, h * .22, 0, 7); g.stroke(); T('P', 256, h * .34, h * .3, '#16171a', '900 '); T('NO PARKING', 256, h * .76, 74, '#16171a'); return; }
  if(what === '#name'){ g.shadowColor = '#7fb4ff'; g.shadowBlur = 16; T('Burger House', 256, h * .58, h * .68); T('Burger House', 256, h * .58, h * .68); g.shadowBlur = 0; T('IIT ROPAR, PUNJAB', 416, h * .12, h * .14, '#dfe8ff'); return; }
  if(what === '#picture'){   // a framed print: a haloed figure seated on a pale ground
    g.fillStyle = '#f2e7a8'; g.fillRect(44, 44, 424, h - 88); g.strokeStyle = '#6d4a16'; g.lineWidth = 10; g.strokeRect(44, 44, 424, h - 88);
    O(256, h * .36, 96, 96, '#7d9a6a'); O(256, h * .36, 74, 74, '#f7e9a0'); O(256, h * .37, 36, 44, '#d9a765'); g.fillStyle = '#d8a522'; g.beginPath(); g.moveTo(214, h * .31); g.lineTo(256, h * .2); g.lineTo(298, h * .31); g.fill();
    O(256, h * .58, 74, 86, '#e0b070'); O(256, h * .74, 134, 40, '#c77a2c'); g.fillStyle = '#5f8f6a'; g.fillRect(236, h * .5, 40, h * .22); g.fillStyle = '#8a7a40'; g.fillRect(96, h * .84, 320, 12); return;
  }
  if(what === '#nescafe'){   // white letters on red, the N's stroke running over the rest of the name
    var z = h * .62; g.fillStyle = '#fff'; do { g.font = '700 ' + z + 'px Arial,sans-serif'; z--; } while(g.measureText('NESCAFÉ').width > 440); g.fillText('NESCAFÉ', 256, h * .6);
    var a0 = 256 - g.measureText('NESCAFÉ').width / 2; g.fillRect(a0 + 4, h * .19, g.measureText('NESCAF').width - 12, h * .075); return;
  }
  if(what === '#door'){
    g.fillStyle = '#f3cf62'; g.fillRect(12, 10, 288, h * .7); g.fillStyle = '#111'; g.fillRect(12, h * .7, 288, h * .3 - 10); pizza(105, h * .42, 82); bun(228, h * .26, 40); bun(238, h * .52, 26); T('PIZZA | BURGER', 156, h * .78, 22); T('SHAKES | ICE CREAM', 156, h * .88, 21);
    g.strokeStyle = '#b9bcc2'; g.lineWidth = 8; g.strokeRect(12, 10, 288, h - 20); g.fillStyle = '#17171a'; g.fillRect(316, 10, 184, h - 20); g.strokeRect(316, 10, 184, h - 20); T('WELCOME', 408, h * .13, 28); T('TO', 408, h * .21, 26); hex(408, h * .47, 66); T('BURGERS', 408, h * .69, 30); V(385, h * .84, 40, 7); V(440, h * .87, 34, 7); return;
  }
  hex(88, h * .43, 58); T('Best', 58, h * .635, 20, '#d9d9da', 'italic 400 '); T('BURGERS', 88, h * .71, 30); T('in town', 112, h * .78, 17, '#d9d9da', 'italic 400 ');
  g.fillStyle = '#2b2622'; g.fillRect(172, h * .03, 96, h * .46);
  g.fillStyle = '#efe6dc'; g.beginPath(); g.moveTo(286, h * .14); g.lineTo(324, h * .14); g.lineTo(312, h * .44); g.lineTo(298, h * .44); g.fill(); g.fillRect(302, h * .43, 6, h * .05); g.fillRect(290, h * .47, 30, 5); g.strokeStyle = '#fff'; g.lineWidth = 3; g.beginPath(); g.moveTo(304, h * .14); g.lineTo(298, h * .03); g.stroke();
  [['#f08a24', 330], ['#f6a53a', 352], ['#7fb23e', 374], ['#cf3a2c', 396], ['#e8c14a', 416]].forEach(function(c){ O(c[1], h * .08, 13, 13, c[0]); }); bun(372, h * .34, 42); O(468, h * .2, 36, 18, '#c98a45', -.4); O(466, h * .18, 30, 9, '#6fae3a', -.4); O(470, h * .15, 28, 9, '#e0a85c', -.4); pizza(432, h * .57, 56);
  T('PIZZA | BURGER | SANDWICH', 284, h * .85, 16); T('SHAKES | ICE CREAM', 284, h * .92, 16); V(54, h * .85, 50, 9); V(54, h * .95, 22, 6);
  g.save(); g.translate(446, h * .86); g.rotate(-Math.PI / 2); V(0, 0, 44, 9); g.restore();
}
function signs(){
  var S = D.signs || [], c = document.createElement('canvas'), g = c.getContext('2d'), y = 0, at = [], P = [], I = [];
  // Four columns, each board under the shortest: a picture taller than the graphics card's limit (8192 on many phones, 4096 on some) leaves every board black
  var tall = [0, 0, 0, 0]; S.forEach(function(s){ var h = Math.round(512 * s[5] / s[4]), q = tall.indexOf(Math.min.apply(null, tall)); at.push([q * 516, tall[q], h]); tall[q] += h + 4; }); y = Math.max.apply(null, tall);
  var fit = Math.min(1, gl.getParameter(gl.MAX_TEXTURE_SIZE) / Math.max(y, 2060)); c.width = 2060 * fit | 0; c.height = y * fit | 0 || 1; if(fit < 1) g.scale(c.width / 2060, c.height / y); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  S.forEach(function(s, i){
    var x = at[i][0], t = at[i][1], h = at[i][2], n = s[6].length, big = h / (n + .35); if(s[7]){ g.fillStyle = s[7]; g.fillRect(x, t, 512, h); }
    s[6].forEach(function(l, k){
      if(l[0] === '#'){ g.save(); g.beginPath(); g.rect(x, t, 512, h); g.clip(); g.translate(x, t); poster(g, l, h); g.restore(); return; }
      if(l[0] === '@'){   // annam.ai: a round leaf curling into an a, then the name in lower case
        var r0 = h * .3, cx = x + r0 + 14, cy = t + h / 2; g.lineCap = 'round'; g.strokeStyle = '#4aa657'; g.lineWidth = h * .13; g.beginPath(); g.arc(cx, cy, r0, .5, 5.6); g.stroke(); g.strokeStyle = s[8]; g.beginPath(); g.arc(cx, cy, r0 * .42, -.4, 4.4); g.stroke(); g.beginPath(); g.moveTo(cx + r0, cy - r0 * .5); g.lineTo(cx + r0, cy + r0 * .8); g.stroke();
        g.fillStyle = s[8]; g.font = '700 ' + h * .66 + 'px Arial,sans-serif'; g.fillText(l.slice(1), x + 256 + r0 + 12, cy + h * .02, 480 - r0 * 2 - 40); return;
      }
      var f = function(z){ g.font = '700 ' + z + 'px "Noto Sans Devanagari","Kohinoor Devanagari","Noto Sans Gurmukhi",Arial,sans-serif'; }, z = big * (s[9] ? 1.05 : .8); f(z); z = Math.min.apply(null, (s[8] === 'silver' ? s[6] : [l]).map(function(m){ return Math.min(z, z * 470 / g.measureText(m).width); })); f(z);   // silver names: one size for every line
     
      var my = t + h * (k + .5 + .175) / (n + .35); if(s[9]){ g.strokeStyle = s[9]; g.lineWidth = z * .16; g.strokeText(l, x + 256, my); } if(s[8] === 'silver'){ g.fillStyle = '#0008'; g.fillText(l, x + 256 + z * .05, my + z * .06); var m = g.createLinearGradient(0, my - z * .45, 0, my + z * .4); m.addColorStop(0, '#ffffff'); m.addColorStop(.5, '#cfd6dd'); m.addColorStop(.55, '#a9b3bd'); m.addColorStop(1, '#e8edf1'); g.fillStyle = m; } else g.fillStyle = s[8] === 'light' ? '#fff' : s[8]; g.fillText(l, x + 256, my);
    });
    // left and up along the board, as its reader sees them
    var a = { n: [1, 0, 0, 0, 1, 0, 0, 0, -1], s: [-1, 0, 0, 0, 1, 0, 0, 0, 1], w: [0, 0, -1, 0, 1, 0, -1, 0, 0], e: [0, 0, 1, 0, 1, 0, 1, 0, 0], u: [1, 0, 0, 0, 0, 1, 0, 1, 0] }[s[3]] || [-s[3][1], 0, s[3][0], 0, 1, 0, s[3][0], 0, s[3][1]], o = P.length / 8;
    var shine = s[8] === 'light' ? 3 : s[8] === 'silver' ? 2 : 1;   // a long normal marks metal letters, a longer one lamps, for the shader
    [[1, 1], [1, -1], [-1, -1], [-1, 1]].forEach(function(q){ for(var k = 0; k < 3; k++) P.push([s[0], s[1], s[2]][k] + a[k] * q[0] * s[4] / 2 + a[3 + k] * q[1] * s[5] / 2 + a[6 + k] * .11); P.push((x + (q[0] > 0 ? 1 : 511)) / 2060, (t + (q[1] > 0 ? 1 : h - 1)) / (y || 1), a[6] * shine, a[7] * shine, a[8] * shine); });
    I.push(o, o + 1, o + 2, o, o + 2, o + 3);
  });
  var va = gl.createVertexArray(); gl.bindVertexArray(va); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(P), gl.STATIC_DRAW); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(I), gl.STATIC_DRAW);
  [[0, 3, 0], [1, 2, 12], [2, 3, 20]].forEach(function(q){ gl.enableVertexAttribArray(q[0]); gl.vertexAttribPointer(q[0], q[1], gl.FLOAT, false, 32, q[2]); }); gl.bindVertexArray(null);
  gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  board = { vao: va, n: I.length };
}
function drawSigns(){
  if(!board.n) return; var u = signP.u; gl.useProgram(signP.p); gl.bindVertexArray(board.vao); shared(signP.p, u); gl.uniform1i(u.uT, 3); gl.uniformMatrix4fv(u.uVP, false, VP); gl.uniform3fv(u.uSun, light.dir); gl.uniform3fv(u.uEye, eye); gl.uniform1f(u.uD, clearTo());
  gl.disable(gl.CULL_FACE); gl.drawElements(gl.TRIANGLES, board.n, gl.UNSIGNED_SHORT, 0); gl.enable(gl.CULL_FACE);
}
function sh(t, s){ var x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if(!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(x)); return x; }
var early = null;
function compile(){ gl.getExtension('KHR_parallel_shader_compile'); var o = {}; [[VS, FS], [QV, QS], [RV, RF], [LV, LF], [GV, GF], [TV, TF]].forEach(function(q){ o[q[0]] = linker(q[0], q[1]); }); return o; }
function unrle(a, n){ var o = new Uint8Array(n), k = 0; for(var i = 0; i < a.length; i += 2){ o.fill(a[i], k, k + a[i + 1]); k += a[i + 1]; } return o; }

// A crown is four blocks crossing each other, so from above it is nearly round and from the side it narrows to the top: broad ones like
// the campus's neems, tall ones, and round young ones. Crowded trees overlap, and two leaf faces lying in exactly the same plane flicker
// as the graphics card swaps between them, so each tree is cut a little differently from every neighbour it touches. In 32nds of a block:
// half-widths a > c > b > e, then the tops of the four blocks.
function treeCut(x, z, s, q){   // the q-th way to cut the tree at (x, z), and the planes its faces lie in
  var cx = x * 32 + 16, cz = z * 32 + 16, habit = (x * 5 + z * 3) % 7, tall = habit > 4 ? 1.22 : 1, slim = habit > 4 ? .8 : habit < 2 ? 1.06 : 1, h = (x * 7 + z * 13 + q * 11) % 48, a = Math.round([30, 44, 52][s] * slim) + h % 6 * 2 + (q / 48 | 0) % 2, b = Math.round(a * .62) + (q / 48 | 0), c = Math.round(a * .78) + h % 2, e = Math.round(a * .44) + (q / 24 | 0) % 3;
  var y = Math.round([62, 88, 110][s] * tall) + (h / 6 | 0) * 3, P = [[cx + a, cx + b, cx + c, cx + e], [cx - a, cx - b, cx - c, cx - e], [cz + a, cz + b, cz + c, cz + e], [cz - a, cz - b, cz - c, cz - e], [y, y + 5 + h % 3, y + Math.round([20, 26, 32][s] * tall) + h % 5, y + Math.round([30, 42, 52][s] * tall) + h % 4]];
  return [a, b, c, e].concat(P[4], [P]);
}
// Finding the cuts takes a phone a quarter of a second, so build/cuts.js does it once and campus.json carries the answers (D.cut).
function treeSizes(T, cut){
  var wide = 1024, big = [40, 56, 64], at = new Int32Array(wide * wide), out = [], pick = [], q, k;
  if(cut && cut.length * 3 === T.length) return cut.map(function(q, i){ return treeCut(T[i * 3], T[i * 3 + 1], T[i * 3 + 2], q); });
  for(k = 0; k < T.length; k += 3){
    var x = T[k], z = T[k + 1], s = T[k + 2], near = [], best = null, score = -1, was = 0;
    for(var j = -4; j <= 4; j++) for(var i = -4; i <= 4; i++){ var o = x + i >= 0 && z + j >= 0 && at[(z + j) * wide + x + i]; if(o && Math.max(Math.abs(i), Math.abs(j)) * 32 < big[s] + big[T[o * 3 - 1]]) near.push(out[o - 1][8]); }
    for(q = 0; q < 160 && score < 2; q++){
      var C = treeCut(x, z, s, q), P = C[8], m = 2;
      for(var f = 0; f < 5 && m > score; f++) for(var n = 0; n < 4; n++){
        var v = P[f][n], r = v & 31; m = Math.min(m, Math.min(r, 32 - r) * 1.5);   // walls and roofs stand on whole blocks
        for(var t = 0; t < near.length; t++) for(var w = 0; w < 4; w++) m = Math.min(m, Math.abs(v - near[t][f][w]));
      }
      if(m > score){ score = m; best = C; was = q; }
    }
    out.push(best); pick.push(was); at[z * wide + x] = out.length;
  }
  treeSizes.pick = pick; return out;
}

function span(q){ var x = [q[0], q[3], q[6], q[9]], y = [q[1], q[4], q[7], q[10]], z = [q[2], q[5], q[8], q[11]], lo = Math.min, hi = Math.max; return [lo.apply(0, x), lo.apply(0, z), hi.apply(0, x), hi.apply(0, z), lo.apply(0, y), hi.apply(0, y)]; }   // x0, z0, x1, z1, y0, y1
function patches(q, step, each){   // a slanted sheet as many small upright boxes, for shade and for walking into
  var at = function(u, v){ return [0, 1, 2].map(function(i){ return (q[i] * (1 - u) + q[3 + i] * u) * (1 - v) + (q[9 + i] * (1 - u) + q[6 + i] * u) * v; }); }, d = function(a, b){ return Math.hypot(q[a] - q[b], q[a + 1] - q[b + 1], q[a + 2] - q[b + 2]); }, n = Math.ceil(Math.max(d(0, 3), d(9, 6)) / step), m = Math.ceil(Math.max(d(0, 9), d(3, 6)) / step), i, j;
  for(i = 0; i < n; i++) for(j = 0; j < m; j++) each(span([].concat(at(i / n, j / m), at((i + 1) / n, j / m), at((i + 1) / n, (j + 1) / m), at(i / n, (j + 1) / m))));
}
/* ---- the mesh: equal neighbours merge into one big face ---- */
function mesh(){
  var nx = D.nx * 2, ny = D.ny * 2, cap = 1 << 17, vb = new ArrayBuffer(cap * 8), pi = new Int16Array(vb), by = new Uint8Array(vb), nv = 0;
  function face(n, m, a){   // four corners in blocks
    if((nv + 4) > cap){ cap *= 2; var b = new ArrayBuffer(cap * 8); new Uint8Array(b).set(by); vb = b; pi = new Int16Array(vb); by = new Uint8Array(vb); }
    for(var i = 0; i < 4; i++, nv++){ pi[nv * 4] = Math.round(a[i * 3] * 32); pi[nv * 4 + 1] = Math.round(a[i * 3 + 1] * 32); pi[nv * 4 + 2] = Math.round(a[i * 3 + 2] * 32); by[nv * 8 + 6] = n; by[nv * 8 + 7] = m; }
  }
  function under(x0, y0, z0, x1, z1, m){ face(5, m, [x0,y0,z0, x1,y0,z0, x1,y0,z1, x0,y0,z1]); }   // seen only from the ground, looking up
  function box(x0, y0, z0, x1, y1, z1, m){
    face(0, m, [x0,y1,z0, x0,y1,z1, x1,y1,z1, x1,y1,z0]); face(1, m, [x1,y0,z0, x1,y1,z0, x1,y1,z1, x1,y0,z1]); face(2, m, [x0,y0,z1, x0,y1,z1, x0,y1,z0, x0,y0,z0]);
    face(3, m, [x1,y0,z1, x1,y1,z1, x0,y1,z1, x0,y0,z1]); face(4, m, [x0,y0,z0, x0,y1,z0, x1,y1,z0, x1,y0,z0]);
  }
  var flat = function(n, m, a){ for(var q = 0; q < 12; q += 3){ a[q] /= 2; a[q + 2] /= 2; } face(n, m, a); };   // two cells to a block
  var done = new Uint8Array(nx * ny), i, j, k, a, b;
  for(j = 0; j < ny; j++) for(i = 0; i < nx; i++){
    k = j * nx + i; if(done[k]) continue;
    var m = M2[k], h = H2[k]; a = 1; while(i + a < nx && !done[k + a] && M2[k + a] === m && H2[k + a] === h) a++;
    for(b = 1; j + b < ny; b++){ var ok = true; for(var q = 0; q < a; q++){ var kk = k + b * nx + q; if(done[kk] || M2[kk] !== m || H2[kk] !== h){ ok = false; break; } } if(!ok) break; }
    for(var r = 0; r < b; r++) done.fill(1, k + r * nx, k + r * nx + a);
    flat(0, m, [i,h,j, i,h,j + b, i + a,h,j + b, i + a,h,j]);
  }
  var at = function(x, z){ return x < 0 || z < 0 || x >= nx || z >= ny ? -4 : H2[z * nx + x]; }, mt = function(x, z, h){ return h > 0 ? M2[z * nx + x] : 0; };
  [[1, 1, 0], [2, -1, 0], [3, 0, 1], [4, 0, -1]].forEach(function(f){
    var alongZ = f[1] !== 0, A = alongZ ? nx : ny, B = alongZ ? ny : nx;
    for(var u = 0; u < A; u++) for(var v = 0; v < B; ){
      var x = alongZ ? u : v, z = alongZ ? v : u, h = at(x, z), l = at(x + f[1], z + f[2]);
      if(h <= l){ v++; continue; }
      var m = mt(x, z, h), e = v + 1;
      while(e < B){ var x2 = alongZ ? u : e, z2 = alongZ ? e : u; if(at(x2, z2) !== h || at(x2 + f[1], z2 + f[2]) !== l || mt(x2, z2, h) !== m) break; e++; }
      if(f[0] === 1) flat(1, m, [u + 1,l,v, u + 1,h,v, u + 1,h,e, u + 1,l,e]); else if(f[0] === 2) flat(2, m, [u,l,e, u,h,e, u,h,v, u,l,v]);
      else if(f[0] === 3) flat(3, m, [e,l,u + 1, e,h,u + 1, v,h,u + 1, v,l,u + 1]); else flat(4, m, [v,l,u, v,h,u, e,h,u, e,l,u]);
      v = e;
    }
  });
  HT = new Uint8Array(nx * ny); for(k = 0; k < nx * ny; k++) HT[k] = H2[k] * 8;
  var tall = function(x0, z0, x1, z1, h){ h = Math.min(255, Math.round(h * 8)); for(var j = Math.max(0, Math.round(z0 * 2)); j < Math.min(ny, Math.round(z1 * 2)); j++) for(var i = Math.max(0, Math.round(x0 * 2)); i < Math.min(nx, Math.round(x1 * 2)); i++) if(h > HT[j * nx + i]) HT[j * nx + i] = h; };
  var cut = treeSizes(D.trees, D.cut);
  for(k = 0; k < D.trees.length; k += 3){
    var tx = D.trees[k] + .5, tz = D.trees[k + 1] + .5, s = D.trees[k + 2], t = (D.trees[k] * 7 + D.trees[k + 1] * 13) % 29, lm = t === 0 ? 12 : t === 1 ? 13 : 8 + t % 4;
    var z4 = cut[k / 3].map(function(v){ return v / 32; }), base = [.75, 1.1, 1.4][s], mid = z4[4], top = z4[7], stem = [.13, .17, .21][s];
    box(tx - stem, 0, tz - stem, tx + stem, base + .4, tz + stem, 14);
    box(tx - z4[0], base + .25, tz - z4[1], tx + z4[0], z4[4], tz + z4[1], lm); box(tx - z4[1], base + .32, tz - z4[0], tx + z4[1], z4[5], tz + z4[0], lm);
    box(tx - z4[2], base, tz - z4[2], tx + z4[2], z4[6], tz + z4[2], lm); box(tx - z4[3], z4[6], tz - z4[3], tx + z4[3], z4[7], tz + z4[3], lm);
    under(tx - z4[0], base + .25, tz - z4[1], tx + z4[0], tz + z4[1], lm); under(tx - z4[1], base + .32, tz - z4[0], tx + z4[1], tz + z4[0], lm); under(tx - z4[2], base, tz - z4[2], tx + z4[2], tz + z4[2], lm);
    tall(tx - z4[0], tz - z4[1], tx + z4[0], tz + z4[1], mid); tall(tx - z4[1], tz - z4[0], tx + z4[1], tz + z4[0], mid); tall(tx - z4[3], tz - z4[3], tx + z4[3], tz + z4[3], top);
  }
  // Things that hang in the air: bridges, the SAB canopy, the frames on the gate.
  for(k = 0; k < D.decks.length; k += 7){ var d = D.decks.slice(k, k + 7).map(function(v, q){ return q < 6 ? v / 4 : v; }); box(d[0], d[4], d[1], d[2], d[5], d[3], 16 + d[6]); if(d[4] >= .15) under(d[0], d[4], d[1], d[2], d[3], 16 + d[6]); if(d[5] > .3 && !/lattice|slats/.test(D.kinds[d[6]][0])) tall(d[0], d[1], d[2], d[3], d[5]); }
  for(k = 0; k < (D.skew || []).length; k += 13){ var sk = D.skew.slice(k + 1, k + 13); face(D.skew[k] > 999 ? 7 : 6, 16 + D.skew[k] % 1000, sk); patches(sk, .4, function(b){ tall(b[0], b[1], b[2], b[3], b[5]); }); }   // flat faces at any slant
  // The person: round-numbered little boxes are drawn one by one from this unit cube.
  var cubeAt = nv / 4; box(-.5, 0, -.5, .5, 1, .5, 0); face(5, 0, [-.5,0,-.5, .5,0,-.5, .5,0,.5, -.5,0,.5]);
  sheets = [0, nv / 4 * 24]; for(k = 0; k < (D.clear || []).length; k += 6){ var g = D.clear, gk = D.kinds.findIndex(function(q){ return q[0] === 'glass'; }); box(g[k], g[k + 4], g[k + 1], g[k + 2], g[k + 5], g[k + 3], 16 + Math.max(0, gk)); face(5, 16 + Math.max(0, gk), [g[k],g[k + 4],g[k + 1], g[k + 2],g[k + 4],g[k + 1], g[k + 2],g[k + 4],g[k + 3], g[k],g[k + 4],g[k + 3]]); sheets[0] += 36; }   // see-through roofs
  inner = {}; Object.keys(D.rooms || {}).forEach(function(id){ var R = D.rooms[id].r, a = nv / 4; for(var q = 0; q < R.length; q += 7) box(R[q] / 4, R[q + 4] / 4, R[q + 1] / 4, R[q + 2] / 4, R[q + 5] / 4, R[q + 3] / 4, 16 + R[q + 6]); inner[id] = [(nv / 4 - a) * 6, a * 24];
    var all = R.concat(D.rooms[id].shut || []); for(q = R.length; q < all.length; q += 7) box(all[q] / 4, all[q + 4] / 4, all[q + 1] / 4, all[q + 2] / 4, all[q + 5] / 4, all[q + 3] / 4, 16 + all[q + 6]);   // closed for whoever walks in: the other walls, the ceiling and every underside
    for(q = 0; q < all.length; q += 7) if(all[q + 4] > 0) under(all[q] / 4, all[q + 4] / 4, all[q + 1] / 4, all[q + 2] / 4, all[q + 3] / 4, 16 + all[q + 6]); inner[id][2] = (nv / 4 - a) * 6; });
  var faces = nv / 4;
  var idx = new Uint32Array(faces * 6); for(i = 0; i < faces; i++) idx.set([i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3], i * 6);
  vao = gl.createVertexArray(); gl.bindVertexArray(vao);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Uint8Array(vb, 0, nv * 8), gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.SHORT, false, 8, 0); gl.enableVertexAttribArray(1); gl.vertexAttribIPointer(1, 2, gl.UNSIGNED_BYTE, 8, 6);
  count = cubeAt * 6; cube = cubeAt * 24;
}
function tex(unit, data){
  var t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, D.nx * 2, D.ny * 2, 0, gl.RED, gl.UNSIGNED_BYTE, data);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  return t;
}
// For each column, how high the shade reaches: walk toward the sun and see what stands in the way.
var shadeKey = '', peak = 1, talls = null, job = null;
function shade(s, bit){   // bit: the time is being dragged, so the work is cut into slices of a few milliseconds and the picture never waits for it
  var key = s.map(function(v){ return v.toFixed(2); }).join(); if(key === shadeKey && !(job && !bit)) return; if(bit && job) return void (job.next = s);
  // Heights and results are in eighths of a block, steps in half blocks. The tallest thing sets how far a shadow can reach.
  var nx = D.nx * 2, ny = D.ny * 2, hl = Math.hypot(s[0], s[2]) || 1e-6, dx = s[0] / hl, dz = s[2] / hl, drop = s[1] / hl * 4, n = Math.min(56, Math.ceil(peak / drop)), J = { out: new Uint8Array(nx * ny), sx: [], sz: [], sd: [], n: n, at: 0, next: null }, k;
  shadeKey = key; if(!talls || talls.of !== HT){ talls = []; for(k = 0; k < HT.length; k++) if(HT[k]) talls.push(k); talls = Int32Array.from(talls); talls.of = HT; }
  for(k = 1; k <= n; k++){ J.sx.push(Math.round(dx * k)); J.sz.push(Math.round(dz * k)); J.sd.push(k * drop); }
  if(bit){ job = J; setTimeout(slice, 0); } else { job = null; cast(J, 1e9); }
}
function slice(){ var J = job; if(!J || !ready) return void (job = null); if(!cast(J, 4)) return void setTimeout(slice, 6); job = null; touch(); if(J.next) shade(J.next, true); }
function cast(J, ms){   // true once the whole campus is done
  var nx = D.nx * 2, ny = D.ny * 2, out = J.out, end = performance.now() + ms, n = J.n, sx = J.sx, sz = J.sz, sd = J.sd;
  while(J.at < talls.length){
    for(var stop = Math.min(talls.length, J.at + 400); J.at < stop; J.at++){
      var q = talls[J.at], i = q % nx, j = (q - i) / nx, h = HT[q];   // each tall cell throws its shade away from the sun
      for(var k = 0; k < n; k++){ var v = h - sd[k]; if(v <= 0) break; var x = i - sx[k], z = j - sz[k]; if(x < 0 || z < 0 || x >= nx || z >= ny) break; var c = z * nx + x; if(v > out[c]) out[c] = v; }
    }
    if(J.at < talls.length && performance.now() > end) return false;
  }
  gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, texS); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, nx, ny, gl.RED, gl.UNSIGNED_BYTE, out); return true;
}

/* ---- on foot: the campus at its real size (a block is 3.07 m, the student 1.8 m) ---- */
var ROOMY = 5.2;   // the rooms are built 5.2 times larger than the campus; you walk in them in campus sizes and only the picture is scaled
var play = null, solids = null, others = [], TALL = .5, STEP = .2, GIRTH = .105;
function solidGrid(){   // every wall, rail, step and trunk, listed under the blocks of ground it stands over
  if(solids) return solids; solids = { at: {}, b: [] };
  var add = function(x0, z0, x1, z1, y0, y1){ var n = solids.b.push([x0, z0, x1, z1, y0, y1]) - 1; for(var j = Math.floor(z0); j <= Math.floor(z1); j++) for(var i = Math.floor(x0); i <= Math.floor(x1); i++){ var k = j * D.nx + i; (solids.at[k] = solids.at[k] || []).push(n); } };
  for(var k = 0; k < D.decks.length; k += 7){ var d = D.decks; add(d[k] / 4, d[k + 1] / 4, d[k + 2] / 4, d[k + 3] / 4, d[k + 4] / 4, d[k + 5] / 4); }
  for(k = 0; k < D.trees.length; k += 3){ var w = [.13, .17, .21][D.trees[k + 2]], x = D.trees[k] + .5, z = D.trees[k + 1] + .5; add(x - w, z - w, x + w, z + w, 0, 1.6); }
  for(k = 0; k < (D.skew || []).length; k += 13){ var s = D.skew.slice(k + 1, k + 13); if(Math.min(s[1], s[4], s[7], s[10]) < 3) patches(s, .15, function(b){ add.apply(null, b); }); }   // nobody gets up to the higher ones
  var g = D.clear || []; for(k = 0; k < g.length; k += 6) add(g[k], g[k + 1], g[k + 2], g[k + 3], g[k + 4], g[k + 5]);
  return solids;
}
// What a body this wide meets around (x, z): is anything between y0 and y1, and the highest floor not above `y0`.
function meetIn(x, z, r, y0, y1){
  var R = D.rooms[play.room], k = ROOMY * 4, o = { hit: false, floor: 0 }, x0 = (x - r) * k, x1 = (x + r) * k, z0 = (z - r) * k, z1 = (z + r) * k; y0 *= k; y1 *= k;
  if(x0 < 0 || z0 < 0 || x1 > R.size[0] * 4 || z1 > R.size[1] * 4) o.hit = true;
  [R.r, R.shut].forEach(function(L){ for(var q = 0; q < L.length; q += 7){ if(L[q] >= x1 || L[q + 2] <= x0 || L[q + 1] >= z1 || L[q + 3] <= z0) continue; if(L[q + 5] <= y0){ if(L[q + 5] / k > o.floor) o.floor = L[q + 5] / k; } else if(L[q + 4] < y1) o.hit = true; } });
  return o;
}
function meet(x, z, r, y0, y1){
  if(play && play.room) return meetIn(x, z, r, y0, y1);
  var x0 = x - r, x1 = x + r, z0 = z - r, z1 = z + r, o = { hit: false, floor: 0 }, S = solidGrid(), i, j;
  if(x0 < 1 || z0 < 1 || x1 > D.nx - 1 || z1 > D.ny - 1){ o.hit = true; return o; }
  for(j = Math.floor(z0 * 2); j <= Math.floor(z1 * 2); j++) for(i = Math.floor(x0 * 2); i <= Math.floor(x1 * 2); i++){ var h = H2[j * D.nx * 2 + i]; if(h > y0) o.hit = true; else if(h > o.floor) o.floor = h; }
  for(j = Math.floor(z0); j <= Math.floor(z1); j++) for(i = Math.floor(x0); i <= Math.floor(x1); i++){ var L = S.at[j * D.nx + i]; if(L) for(var q = 0; q < L.length; q++){ var b = S.b[L[q]]; if(b[0] >= x1 || b[2] <= x0 || b[1] >= z1 || b[3] <= z0) continue; if(b[5] <= y0){ if(b[5] > o.floor) o.floor = b[5]; } else if(b[4] < y1) o.hit = true; } }
  return o;
}
function walk(dt){
  var P = play, s = Math.min(.05, dt / 1000), c = Math.cos(P.yaw), n = Math.sin(P.yaw), top = P.run ? 2.75 : 1.3, k = 1 - Math.exp(-s * (P.air ? 3 : 11)), m = Math.min(1, Math.hypot(P.mx, P.my));   // an easy jog of 4 m/s, a sprint of 8.5
  if(P.ride){   // a cycle goes where it points: it turns toward where you push, tighter when slow, and rolls on when you let go. 9 m/s, 15 flat out
    var v = P.vx * Math.sin(P.a) + P.vz * Math.cos(P.a), t0 = m > .1 ? Math.atan2(c * P.mx - n * P.my, -n * P.mx - c * P.my) - P.a : 0; t0 = Math.atan2(Math.sin(t0), Math.cos(t0));
    P.a += Math.max(-1, Math.min(1, t0 * 2.5)) * (3.4 - Math.min(1.6, v * .4)) * s; var want = m > .1 ? (P.run ? 4.9 : 2.9) * m * Math.max(.2, Math.cos(t0)) : 0; v += (want - v) * (1 - Math.exp(-s * (want > v ? 1.6 : m > .1 ? 3 : 1.3))); if(v < .03) v = 0;
    P.vx = Math.sin(P.a) * v; P.vz = Math.cos(P.a) * v; P.jump = false;
  } else P.vx += ((c * P.mx - n * P.my) * top - P.vx) * k, P.vz += ((-n * P.mx - c * P.my) * top - P.vz) * k;
  if(P.jump && !P.air){ P.vy = 2.6; P.air = true; }
  var go = Math.hypot(P.vx, P.vz) * s, parts = Math.max(1, Math.ceil(go / .05)), dx = P.vx * s / parts, dz = P.vz * s / parts, lift = P.air ? .06 : STEP;
  if(meet(P.x, P.z, GIRTH, P.y + lift, P.y + TALL).hit) free: for(var r = .03; r < .6; r += .03) for(var w = 0; w < 6.28; w += .4) if(!meet(P.x + Math.cos(w) * r, P.z + Math.sin(w) * r, GIRTH, P.y + lift, P.y + TALL).hit){ P.x += Math.cos(w) * r; P.z += Math.sin(w) * r; break free; }   // caught on the edge of a bench: slip off it
  for(var i = 0; i < parts; i++){   // each way on its own, so you slide along a wall and don't stick to it
    if(!meet(P.x + dx, P.z, GIRTH, P.y + lift, P.y + TALL).hit) P.x += dx; else P.vx = 0;
    if(!meet(P.x, P.z + dz, GIRTH, P.y + lift, P.y + TALL).hit) P.z += dz; else P.vz = 0;
  }
  var floor = meet(P.x, P.z, GIRTH, P.y + lift, P.y + TALL).floor;
  if(P.air || floor < P.y - STEP * 1.1){ P.air = true; P.vy -= 7.2 * s; var y = P.y + P.vy * s; if(P.vy > 0 && meet(P.x, P.z, GIRTH, P.y + lift, y + TALL).hit){ P.vy = 0; y = P.y; } if(y <= floor && P.vy <= 0){ y = floor; P.vy = 0; P.air = false; } P.y = y; } else P.y = floor;
  P.eyeY += (P.y - P.eyeY) * (1 - Math.exp(-s * (P.air ? 30 : 14)));
  P.pace = Math.hypot(P.vx, P.vz); P.step += P.ride ? Math.min(P.pace, 3) * 3 * s : Math.min(P.pace, 1.75) * 8.5 * s;
  if(P.pace > .08 && !P.ride){ var t = Math.atan2(P.vx, P.vz) - P.a; t = Math.atan2(Math.sin(t), Math.cos(t)); P.a += t * (1 - Math.exp(-s * 12)); }
  P.wide += ((P.pace > (P.ride ? 3.2 : 1.6) && P.run ? 1 : 0) - P.wide) * (1 - Math.exp(-s * 5)); P.dt = s;
  if(P.ride && P.pace > .5){ var q = P.a - Math.PI - P.yaw; P.yaw += Math.atan2(Math.sin(q), Math.cos(q)) * (1 - Math.exp(-s * .9)); }   // the camera swings round behind the cycle
}
// Over the right shoulder. The camera is a small ball pushed out from the head; a wall in its way keeps it nearer.
function follow(){
  var P = play, cp = Math.cos(P.pitch), sp = Math.sin(P.pitch), cy = Math.cos(P.yaw), sy = Math.sin(P.yaw), at = [P.x, P.eyeY + (P.first ? .52 : .54) + (P.ride ? .06 : 0), P.z];
  cam.x = P.x; cam.z = P.z; cam.yaw = P.yaw; cam.pitch = P.pitch; cam.d = 26;
  if(P.first) return at;
  var free = function(d, m){ for(var t = 0; t < m; t += .05){ var u = Math.min(m, t + .05), y = at[1] + d[1] * u; if(y < .09 || meet(at[0] + d[0] * u, at[2] + d[2] * u, .1, y - .1, y + .1).hit) return t; } return m; };
  var s = free([cy, 0, -sy], .36); at = [at[0] + cy * s, at[1], at[2] - sy * s];
  var b = [sy * cp, sp, cy * cp], m = free(b, P.dist + (P.ride ? .35 : 0) + .5 * P.wide); P.gap = m < P.gap ? m : P.gap + (m - P.gap) * (1 - Math.exp(-(P.dt || .016) * 6)); return [at[0] + b[0] * P.gap, at[1] + b[1] * P.gap, at[2] + b[2] * P.gap];
}

/* ---- camera ---- */
function mul(a, b){ var o = new Float32Array(16); for(var c = 0; c < 4; c++) for(var r = 0; r < 4; r++){ var s = 0; for(var k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k]; o[c * 4 + r] = s; } return o; }
var F = 1 / Math.tan(.26), VP, eye, B;
function matrices(){
  var cp = Math.cos(cam.pitch), sp = Math.sin(cam.pitch), cy = Math.cos(cam.yaw), sy = Math.sin(cam.yaw);
  var f = [-sy * cp, -sp, -cy * cp], r = [cy, 0, -sy], u = [-sy * sp, cp, -cy * sp], low = Math.max(cam.d < 40 ? .02 : .1, cam.pitch), back = Math.cos(low) * cam.d;
  if(play){ var K = play.room ? ROOMY : 1; eye = play.eye = follow().map(function(v){ return v * K; }); cp = Math.cos(cam.pitch); } else eye = [cam.x + sy * back, cam.h + Math.sin(low) * cam.d, cam.z + cy * back]; B = { f: f, r: r, u: u };   // below that the camera stays where it is and tilts up at the sky
  var dot = function(a){ return a[0] * eye[0] + a[1] * eye[1] + a[2] * eye[2]; }, n = play ? .055 * (K || 1) : Math.max(2, cam.d * .2), z = play ? 2600 : cam.d * 4 + 2500, asp = Math.min(W / H, 1.5);
  // On a wide screen the height sets the scale; on a tall one the width does, so a phone doesn't see only a sliver.
  // Looking up at the sky takes in twice as much of it, so a whole constellation fits.
  var up = Math.max(0, Math.min(1, (.02 - cam.pitch) * 3)), fy = F * Math.min(1, W / H / .8) * (1 - .5 * up * up * (3 - 2 * up)), fx;
  if(play) fy = 2.05 - .22 * play.wide; fx = fy * H / W;
  // Tilted low on a tall screen, the ground at the bottom of the picture is close by, so what counts as too close to draw has to be closer still.
  if(!play){ var down = sp + cp * (1 + off.y) / fy; B.foot = down > 0 ? eye[1] / down * .5 : 1e9; n = Math.max(cam.d < 40 ? .12 : 1, Math.min(n, B.foot)); }
  B.fx = fx; B.fy = fy; B.n = n; B.z = z;
  var V = new Float32Array([r[0],u[0],-f[0],0, r[1],u[1],-f[1],0, r[2],u[2],-f[2],0, -dot(r),-dot(u),dot(f),1]);
  lens = function(n, z){ return mul(new Float32Array([fx,0,0,0, 0,fy,0,0, 0,0,-(z + n) / (z - n),-1, 0,0,-2 * z * n / (z - n),0]), V); }; VP = lens(n, z);
}
function project(x, y, z){
  var w = VP[3] * x + VP[7] * y + VP[11] * z + VP[15]; if(w <= 0) return null;
  return { x: ((VP[0] * x + VP[4] * y + VP[8] * z + VP[12]) / w + off.x + 1) / 2 * W, y: (1 - (VP[1] * x + VP[5] * y + VP[9] * z + VP[13]) / w - off.y) / 2 * H };
}
// The spot on flat ground under a point of the screen, or null in the sky and in the last stretch before it, where a pixel is a mile.
function ground(px, py){
  var a = (px / W * 2 - 1 - off.x) / B.fx, b = (1 - py / H * 2 - off.y) / B.fy, d = [0, 1, 2].map(function(i){ return B.f[i] + B.r[i] * a + B.u[i] * b; });
  if(d[1] > -.12 * Math.hypot(d[0], d[2])) return null;
  var t = -eye[1] / d[1]; return [eye[0] + d[0] * t, eye[2] + d[2] * t];
}
function pick(px, py){
  if(!ready || room) return null;
  var a = (px / W * 2 - 1 - off.x) / B.fx, b = (1 - py / H * 2 - off.y) / B.fy, d = [0, 1, 2].map(function(i){ return B.f[i] + B.r[i] * a + B.u[i] * b; });
  if(d[1] >= 0) return null;
  for(var t = (18 - eye[1]) / d[1]; t < 5000; t += .35){
    var x = eye[0] + d[0] * t, y = eye[1] + d[1] * t, z = eye[2] + d[2] * t, i = Math.floor(x), j = Math.floor(z), out = i < 0 || j < 0 || i >= D.nx || j >= D.ny;
    if(y < 0){   // open ground: the nearest named place, if one is close
      var best = null, bd = 9; Object.keys(D.places).forEach(function(n){ var p = D.places[n], r = Math.hypot(p[1] - x, p[2] - z); if(r < bd){ bd = r; best = { name: p[0], id: n, x: p[1], z: p[2], h: 2 }; } });
      return best;
    }
    if(!out && H0[j * D.nx + i] > y){ var k = M0[j * D.nx + i]; if(k < 16 || !D.kinds[k - 16][1]) return null; return { name: D.kinds[k - 16][1], id: D.kinds[k - 16][0], x: x, z: z, h: H0[j * D.nx + i] }; }
  }
  return null;
}

/* ---- drawing ---- */
function boxAt(m, sx, sy, sz, ox, oy, oz, base, piv, ang){   // a scaled cube at an offset, swung about a pivot height, then placed by `base`
  var c = Math.cos(ang || 0), s = Math.sin(ang || 0), p = piv || 0;
  var M = new Float32Array([sx,0,0,0, 0,sy * c,sy * s,0, 0,-sz * s,sz * c,0, ox, p + (oy - p) * c - oz * s, (oy - p) * s + oz * c, 1]);
  gl.uniformMatrix4fv(U.uM, false, mul(base, M)); gl.uniform1i(U.uMat, m); gl.drawElements(gl.TRIANGLES, 36, gl.UNSIGNED_INT, cube);
}
function place(x, y, z, a, s){ var c = Math.cos(a) * s, n = Math.sin(a) * s; return new Float32Array([c,0,-n,0, 0,s,0,0, n,0,c,0, x,y,z,1]); }
function person(at){
  if(play){ others.forEach(function(q){ if((q.room || null) === (play.room || null) && Math.hypot(q.x - play.x, q.z - play.z) < 70) walker(q); }); if(play.bike && !play.room) cycle(place(play.bike.x, play.bike.y, play.bike.z, play.bike.a, .19), EX.bag); if(!play.first && play.gap >= .22) walker(play); return; }
  if(at){ var P0 = place(at[0], at[1], at[2], at[3] + Math.sin(tick * .5) * .12, 1); return body(P0, 0); }
  // Life size close up (1.8 m), and never taller than the smallest hut. From far off a small red arrow over the head shows where to look.
  var s = Math.max(.19, Math.min(.34, cam.d * .0045)), y = (D.rise || []).reduce(function(h, q){ return me.x >= q[0] && me.x < q[2] && me.z >= q[1] && me.z < q[3] ? Math.max(h, q[4]) : h; }, H0[(me.z | 0) * D.nx + (me.x | 0)]), hop = run ? Math.abs(Math.sin(me.step)) * .7 * s : 0, sw = run ? Math.sin(me.step) * .9 : 0;
  body(place(me.x, y + hop, me.z, me.a, s), sw);
  if(cam.d > 45){ gl.disable(gl.DEPTH_TEST); var q = place(me.x, y + hop + 3.2 * s, me.z, cam.yaw, Math.min(.9, cam.d * .0055)), up = .35 + .2 * Math.sin(tick * 3); for(var i = 0; i < 4; i++) boxAt(EX.bag, .22 + i * .26, .24, .22 + i * .26, 0, up + i * .24, 0, q); gl.enable(gl.DEPTH_TEST); }   // nothing hides the arrow
}
function walker(Q){   // you, or someone playing with you
  var k = play.room ? ROOMY : 1, go = Math.min(1, Q.pace / 1.3), up = Q.air || Q.ride ? 0 : Math.abs(Math.sin(Q.step)) * .1 * go * .19, P = place(Q.x * k, (Q.y + up + (Q.ride ? .1 : 0)) * k, Q.z * k, Q.a, .19 * k);
  if(Q.ride) cycle(place(Q.x, Q.y, Q.z, Q.a, .19), Q.shirt == null ? EX.bag : Q.shirt);
  body(P, Q.air ? .5 : Math.sin(Q.step) * (.55 * go + .3 * (Q.wide || 0)), Q.shirt, Q.ride);
}
function cycle(P, paint){   // wheels of turned bars, a frame, a seat and handlebars
  [-.9, .9].forEach(function(z){ var b = mul(P, new Float32Array([1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,z,1])); for(var i = 0; i < 4; i++){ boxAt(EX.hair, .1, 1.14, .47, 0, 0, 0, b, .57, i * .785); boxAt(EX.rim, .13, .86, .355, 0, .14, 0, b, .57, i * .785); } });
  boxAt(paint, .11, .12, 1.15, 0, 1.18, .12, P); boxAt(paint, .1, .75, .11, 0, .55, -.38, P, .55, -.12); boxAt(paint, .1, 1.05, .11, 0, .52, .78, P, .57, -.12); boxAt(paint, .1, .1, .95, 0, .52, -.45, P);
  boxAt(EX.hair, .34, .13, .5, 0, 1.32, -.42, P); boxAt(EX.hair, .95, .09, .1, 0, 1.6, .64, P);
}
function body(P, sw, shirt, ride){
  if(shirt == null && mine_) return dress(P, mine_, { t: tick, sw: sw, ride: ride });
  if(shirt == null) shirt = EX.shirt; var leg = ride ? [-.75 + sw * .8, -.75 - sw * .8] : [sw, -sw], arm = ride ? [-.95, -.95] : [-sw, sw];
  boxAt(EX.jeans, .42, .95, .5, -.27, 0, 0, P, .95, leg[0]); boxAt(EX.jeans, .42, .95, .5, .27, 0, 0, P, .95, leg[1]);
  boxAt(shirt, 1.05, 1.05, .6, 0, .95, 0, P); boxAt(shirt, .32, .95, .4, -.7, 1.02, 0, P, 1.95, arm[0]); boxAt(shirt, .32, .95, .4, .7, 1.02, 0, P, 1.95, arm[1]);
  boxAt(EX.bag, .8, .85, .35, 0, 1.05, -.47, P); boxAt(EX.skin, .95, .9, .9, 0, 2, 0, P); boxAt(EX.hair, 1.05, .38, 1.02, 0, 2.62, -.02, P); boxAt(EX.hair, 1.05, .6, .3, 0, 2.2, -.38, P);
  boxAt(EX.hair, .14, .2, .06, -.2, 2.33, .44, P); boxAt(EX.hair, .14, .2, .06, .2, 2.33, .44, P);
}
/* ---- people and things put on the grass for a page: the team, a squad, the road through the exams ---- */
var stage = null, dyes = {}, dyeN = 0;
// A colour of its own for a block. The palette has room for 48 of them; after that the oldest is painted over.
function dye(h){
  if(h in dyes) return dyes[h]; var i = 192 + dyeN++ % 48, v = parseInt(String(h).slice(1).replace(/^(.)(.)(.)$/, '$1$1$2$2$3$3'), 16) || 0; Object.keys(dyes).forEach(function(k){ if(dyes[k] === 16 + i) delete dyes[k]; });
  kinds.set([v >> 16, v >> 8 & 255, v & 255, 1], i * 4); gl.activeTexture(gl.TEXTURE2); gl.texSubImage2D(gl.TEXTURE_2D, 0, i, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, kinds.subarray(i * 4, i * 4 + 4)); gl.activeTexture(gl.TEXTURE0); return dyes[h] = 16 + i;
}
function joint(P, x, y, z, ax, az){ var c = Math.cos(ax), s = Math.sin(ax), d = Math.cos(az), e = Math.sin(az); return mul(P, new Float32Array([d,e,0,0, -e * c,d * c,s,0, e * s,-d * s,c,0, x,y,z,1])); }   // everything hung on it swings together
function soul(q, now){
  var t = tick + q.ph, on = q.pick, dt = now - q.t0, k = Math.min(1, Math.max(0, dt / q.ms)), x = q.x, z = q.z, a = q.a, sw = 0, y = 0;
  if(q.from && k < 1){ x = q.from[0] + (q.x - q.from[0]) * k; z = q.from[1] + (q.z - q.from[1]) * k; a = Math.atan2(q.x - q.from[0], q.z - q.from[1]); sw = Math.sin(dt * .011) * .7; y = Math.abs(sw) * .03; }
  else if(!calm) a += Math.sin(t * .37) * .16;
  if(q.hop){ var h = (now - q.hop) / 460; if(h < 1) y += Math.sin(Math.PI * Math.max(0, h)) * .17; else q.hop = 0; }
  q.at = [x, y, z]; dress(place(x, y, z, a + (q.turn || 0), .19 * (q.look.tall || 1)), q.look, { t: t, sw: sw, on: on || !!q.arms, pose: q.pose, arms: k < 1 && q.from ? '' : q.arms, head: q.head, mood: q.mood });
}
// One student in their own skin. P: where they stand. o: t the time, sw how far the legs swing, on picked (smiles and waves), pose, ride on a cycle.
function dress(P, c, o){
  var D_ = dye, t = o.t, sw = o.sw || 0, on = o.on, breathe = calm ? 0 : Math.sin(t * 1.9) * .018, sit = o.pose === 'desk', skirt = c.low === 'skirt', bare = c.low === 'shorts';
  var top = D_(c.top), low = D_(c.legs), skin = c.skin ? D_(c.skin) : EX.skin, hair = D_(c.hair), white = D_('#f4f1e8'), dark = D_('#1c1b3a'), shoe = D_(c.shoe), trim = D_(c.trim);
  if(sit){   // at a desk, with a laptop: in class
    [-.24, .24].forEach(function(s){ boxAt(low, .38, .4, .95, s, .62, .42, P); boxAt(bare ? skin : low, .34, .66, .36, s, .06, .78, P); boxAt(shoe, .38, .16, .56, s, 0, .86, P); });
    boxAt(D_('#8a5a2b'), 1, .12, .8, 0, .5, -.06, P); [-.4, .4].forEach(function(s){ boxAt(dark, .1, .5, .1, s, 0, -.36, P); });
    boxAt(D_('#c98d4f'), 2, .12, .95, 0, 1.42, 1.25, P); [-.88, .88].forEach(function(s){ boxAt(dark, .1, 1.42, .1, s, 0, 1.55, P); boxAt(dark, .1, 1.42, .1, s, 0, .95, P); });
    boxAt(D_('#aab2c8'), .78, .05, .5, 0, 1.54, 1.15, P); boxAt(D_('#aab2c8'), .78, .56, .06, 0, 1.56, 1.42, P, 1.56, .22); boxAt(D_('#9fe0ff'), .68, .46, .03, 0, 1.61, 1.375, P, 1.56, .22); P = mul(P, new Float32Array([1,0,0,0, 0,1,0,0, 0,0,1,0, 0,-.42,0,1]));
  } else {
    [-1, 1].forEach(function(s){ var L = joint(P, s * .26, .98, 0, o.ride ? -.75 + sw * s * .8 : sw * s * (skirt ? .5 : 1), 0); if(bare){ boxAt(skin, .36, .5, .42, 0, -.86, 0, L); boxAt(low, .43, .42, .5, 0, -.44, 0, L); } else boxAt(skirt ? skin : low, .4, .82, .46, 0, -.86, 0, L); boxAt(shoe, .44, .2, .64, 0, -.98, .07, L); boxAt(white, .45, .07, .65, 0, -.98, .07, L); });
    if(skirt) boxAt(low, 1.12, .62, .74, 0, .4, 0, P);
  }
  // clothes
  boxAt(top, 1.02, 1 + breathe, .58, 0, .96, 0, P);
  if(c.wear === 'jacket'){ boxAt(white, .34, .94, .03, 0, 1, .295, P); boxAt(trim, 1.04, .1, .6, 0, .94, 0, P); }
  else if(c.wear === 'hoodie'){ boxAt(top, .86, .3, .34, 0, 1.82, -.3, P); boxAt(trim, .56, .26, .04, 0, 1.12, .29, P); [-.1, .1].forEach(function(s){ boxAt(white, .04, .3, .03, s, 1.58, .3, P); }); }
  else if(c.wear === 'stripe') [1.16, 1.42].forEach(function(h){ boxAt(trim, 1.035, .13, .595, 0, h, 0, P); });
  else if(c.wear === 'shirt'){ boxAt(trim, .09, .9, .03, 0, 1, .295, P); [-.17, .17].forEach(function(s){ boxAt(trim, .28, .14, .07, s, 1.84, .27, P); }); [1.2, 1.45, 1.7].forEach(function(h){ boxAt(white, .05, .05, .03, 0, h, .315, P); }); boxAt(trim, .24, .22, .03, .28, 1.42, .295, P); }
  else if(c.wear === 'kurta'){ if(!sit) boxAt(top, 1.05, .52, .66, 0, .46, 0, P); boxAt(trim, .16, .5, .03, 0, 1.42, .295, P); boxAt(trim, .5, .09, .06, 0, 1.88, .27, P); if(!sit) boxAt(trim, 1.06, .07, .67, 0, .46, 0, P); }
  else { boxAt(trim, .44, .1, .06, 0, 1.87, .27, P); boxAt(trim, .2, .2, .03, .24, 1.55, .295, P); }
  if(c.bag){ var bag = D_(c.bag); boxAt(bag, .82, .92, .36, 0, 1.04, -.46, P); boxAt(dark, .5, .3, .06, 0, 1.12, -.66, P); [-.32, .32].forEach(function(s){ boxAt(bag, .13, .86, .04, s, 1.09, .3, P); }); }
  // arms: from the shoulder, bare below a short sleeve
  var up = o.pose === 'wave' || on ? 1 : 0, wave = Math.sin(t * 7) * .24;
  if(o.arms) limbs(P, c, o.arms, top, skin, trim, dark); else [-1, 1].forEach(function(s){
    var ax = sit ? -1.15 : o.ride ? -.95 : sw ? -sw * s : o.pose === 'phone' && s > 0 ? -1.25 : 0, az = s * (.1 + Math.sin(t * 1.9) * .015); if(up && s > 0 && !sw){ ax = 0; az = 2.6 + (calm ? 0 : wave); } if(o.pose === 'hips' && !up && !sw) az = s * .42;
    var A = joint(P, s * .66, 1.9, 0, ax, az), l = c.wear === 'tee' || c.wear === 'stripe' ? .44 : .74; boxAt(top, .31, l, .38, 0, -l + .05, 0, A); boxAt(skin, .25, .92 - l, .3, 0, -.9, 0, A); boxAt(skin, .27, .18, .32, 0, -1.02, 0, A); if(l > .5) boxAt(trim, .33, .08, .4, 0, -.7, 0, A);
    if(o.pose === 'phone' && s > 0 && !up && !sw) boxAt(dark, .2, .36, .06, 0, -1.2, .1, A, -1, 1.2);
  });
  // head
  var H = joint(P, 0, 1.96, 0, calm || sw ? 0 : o.pose === 'phone' && !on ? .24 : Math.sin(t * .8) * .03, calm ? 0 : Math.sin(t * .53) * .035); if(o.head) H = mul(joint(P, 0, 1.96, 0, 0, o.head[2] || 0), mul(place(0, 0, 0, o.head[0], 1), joint(ONE_, 0, 0, 0, o.head[1], 0))); boxAt(skin, .36, .12, .36, 0, -.05, 0, H); boxAt(skin, .9, .84, .84, 0, .05, 0, H);
  var cut = c.cut, brow = cut === 'none' || cut === 'turban' || cut === 'scarf' ? dark : hair; if(cut !== 'scarf' && cut !== 'long') [-.47, .47].forEach(function(s){ boxAt(skin, .1, .2, .2, s, .36, 0, H); });
  var shut = o.head ? 0 : !calm && t % 4.3 < .13; [-.21, .21].forEach(function(s){ if(shut || o.mood === 'sleep' || o.mood === 'wink' && s > 0) boxAt(dark, .17, .05, .03, s, .42, .425, H); else { boxAt(white, .19, .2, .03, s, .36, .425, H); boxAt(dark, .11, .16, .03, s, .37, .438, H); } boxAt(brow, .22, .06, .04, s, .62, .425, H); });
  boxAt(D_(shade(c.skin || '#e2a06f', .85)), .14, .13, .08, 0, .26, .44, H);
  if(c.face === 'beard'){ var fur = brow; boxAt(fur, .94, .24, .5, 0, .02, .22, H); [-.44, .44].forEach(function(s){ boxAt(fur, .06, .3, .3, s, .2, .2, H); }); boxAt(fur, .44, .08, .05, 0, .21, .43, H); } else if(c.face === 'moustache') boxAt(brow, .42, .08, .05, 0, .2, .435, H);
  if(o.mood === 'calm' || o.mood === 'sleep') on = false; if(o.mood === 'wow'){ boxAt(D_('#7a2a20'), .2, .2, .03, 0, .06, c.face === 'beard' ? .475 : .425, H); } else if(on){ boxAt(D_('#7a2a20'), .3, .12, .03, 0, .1, c.face === 'beard' ? .475 : .425, H); boxAt(white, .26, .05, .03, 0, .17, c.face === 'beard' ? .482 : .432, H); } else boxAt(D_(shade(c.skin || '#e2a06f', .7)), .24, .05, .03, 0, .12, c.face === 'beard' ? .475 : .425, H);
  if(cut === 'cap'){ boxAt(trim, 1.03, .34, 1.02, 0, .7, -.03, H); boxAt(trim, .8, .09, .42, 0, .7, .6, H); roots(hair, H); boxAt(hair, .96, .4, .12, 0, .36, -.43, H); }
  else if(cut === 'turban'){ boxAt(trim, 1.02, .22, .98, 0, .68, -.02, H); boxAt(trim, 1.1, .26, 1.04, 0, .84, -.04, H); boxAt(trim, .9, .18, .86, 0, 1.08, -.04, H); boxAt(D_(shade(c.trim, .82)), .46, .1, .04, 0, .7, .485, H, .74, 0); [-1, 1].forEach(function(s){ boxAt(D_(shade(c.trim, .82)), .5, .06, .04, s * .24, .9, .49, H); }); boxAt(trim, 1, .4, .3, 0, .34, -.32, H); }
  else if(cut === 'scarf'){ boxAt(trim, 1.04, .26, 1, 0, .78, -.03, H); boxAt(trim, 1.02, 1, .5, 0, -.16, -.27, H); [-.48, .48].forEach(function(s){ boxAt(trim, .1, .92, .86, s, -.1, 0, H); }); boxAt(trim, 1, .22, .8, 0, -.18, .1, H); boxAt(D_(shade(c.trim, .85)), .4, .5, .06, .16, -.62, .42, H); }
  else if(cut !== 'none'){ var far = -.35; roots(hair, H); boxAt(hair, .98, .26, .94, 0, .8, -.03, H); boxAt(hair, .96, cut === 'long' ? .98 : .56, .3, 0, cut === 'long' ? -.12 : .32, far, H);
    if(cut === 'side'){ boxAt(hair, .6, .2, .2, -.2, .72, .42, H); boxAt(hair, .82, .16, .8, -.08, 1.02, 0, H); }
    else if(cut === 'curly'){ [[-.3, .98, .2], [.05, 1.05, .1], [.32, .98, -.1], [-.15, 1.02, -.25], [.3, .84, .36], [-.32, .84, .36], [0, .86, .4]].forEach(function(v){ boxAt(hair, .36, .24, .34, v[0], v[1], v[2], H); }); }
    else if(cut === 'spike') [[-.32, .1], [0, .2], [.32, .05], [-.15, -.25], [.2, -.25]].forEach(function(v){ boxAt(hair, .24, .26, .26, v[0], 1.02, v[1], H); });
    else if(cut === 'wolf'){
      [[-.3, .96, .22, .1], [.06, 1.04, .12, -.08], [.34, .95, .02, .12], [-.2, 1.03, -.2, -.1], [.22, 1, -.26, .08]].forEach(function(v){ boxAt(hair, .4, .22, .38, v[0], v[1], v[2], H, 0, v[3]); });
      [[-.36, .66, .2], [-.13, .6, .26], [.12, .68, .18], [.35, .62, .24]].forEach(function(v){ boxAt(hair, .22, v[2], .13, v[0], v[1], .44, H); });   // a fringe in uneven pieces
      [-.47, .47].forEach(function(s){ boxAt(hair, .14, .5, .34, s, .3, .12, H); boxAt(hair, .12, .34, .3, s * .98, -.02, -.24, H); });
      boxAt(hair, .98, .7, .22, 0, -.3, -.42, H); [[-.36, -.4, .5], [-.12, -.48, .6], [.13, -.38, .5], [.365, -.46, .6]].forEach(function(v){ boxAt(hair, .25, v[2], .2, v[0], v[1], -.42, H); });   // one piece down the back; only its lower edge is uneven
      }
    else if(cut === 'long'){ [-.45, .45].forEach(function(s){ boxAt(hair, .14, .78, .5, s, .1, -.12, H); }); boxAt(hair, .56, .14, .14, .16, .76, .42, H); }
    else { boxAt(hair, .9, .15, .14, 0, .74, .42, H); if(cut === 'pony'){ boxAt(trim, .26, .2, .14, 0, .66, -.56, H); var T = joint(H, 0, .74, -.64, .18 + (sw ? Math.abs(sw) * .5 : Math.sin(t * 1.3) * .04), 0); boxAt(hair, .3, .95, .24, 0, -.92, 0, T); } if(cut === 'bun'){ boxAt(hair, .44, .36, .44, 0, 1.02, -.18, H); boxAt(trim, .46, .07, .46, 0, 1.02, -.18, H); } } }
  if(c.extra === 'glasses' || c.extra === 'shades'){ [-.21, .21].forEach(function(s){ if(c.extra === 'shades') boxAt(dark, .34, .24, .04, s, .35, .455, H); else { boxAt(dark, .3, .05, .03, s, .59, .47, H); boxAt(dark, .3, .05, .03, s, .31, .47, H); [-.13, .13].forEach(function(e){ boxAt(dark, .05, .3, .03, s + e, .32, .47, H); }); } }); boxAt(dark, .14, .05, .03, 0, .5, .47, H); }
  if(c.extra === 'phones'){ boxAt(dark, 1.06, .1, .2, 0, cut === 'turban' ? 1.2 : 1.04, 0, H); [-.53, .53].forEach(function(s){ boxAt(dark, .1, .56, .16, s, .5, 0, H); boxAt(trim, .14, .34, .34, s, .28, 0, H); }); }
}
// Where hair grows on every head, whatever the style on top: over the ears and in front of them, behind them, and down the nape, all one piece with the crown.
function roots(hair, H){
  [-1, 1].forEach(function(s){ boxAt(hair, .08, .28, .66, s * .452, .56, -.03, H); boxAt(hair, .07, .24, .15, s * .452, .34, .19, H); boxAt(hair, .08, .46, .36, s * .452, .14, -.29, H); });
  boxAt(hair, .96, .3, .12, 0, .1, -.43, H); boxAt(hair, .78, .2, .1, 0, -.04, -.41, H);
}
var ONE_ = new Float32Array([1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1]);
// Arms with elbows, for a portrait. Each: [upper arm forward, out, forearm forward, out, what the hand does], the left one first.
var ARMS = {
  calm: [[0, .1, -.12, 0], [0, .1, -.12, 0]], wave: [[0, .1, -.12, 0], [-.3, .75, -.2, 2.2, 'open']], cross: [[-.62, -.1, -.34, -1.5], [-.5, -.1, -.5, -1.42]],
  think: [[-.55, .02, -.2, -1.5], [-.95, -.1, -1.5, -.62]], thumb: [[0, .1, -.12, 0], [-.7, .12, -.75, -1.2, 'thumb']], peace: [[0, .1, -.12, 0], [-.35, .6, -2.5, -.2, 'peace']],
  hips: [[.25, .85, -.2, -1.75], [.25, .85, -.2, -1.75]], cheer: [[-.1, 2.1, 0, .75, 'open'], [-.1, 2.1, 0, .75, 'open']], phone: [[0, .1, -.12, 0], [-.7, 0, -1.3, -.5, 'phone']], shrug: [[-.15, .35, -.6, 1.25, 'open'], [-.15, .35, -.6, 1.25, 'open']] };
function limbs(P, c, name, top, skin, trim, dark){
  var short = c.wear === 'tee' || c.wear === 'stripe', two = ARMS[name] || ARMS.calm; [-1, 1].forEach(function(s, i){
    var a = two[i], A = joint(P, s * .66, 1.9, 0, a[0], s * a[1]), F_ = joint(A, 0, -.44, 0, a[2], s * a[3]), h = a[4];
    boxAt(top, .31, short ? .42 : .52, .38, 0, short ? -.37 : -.47, 0, A); if(short) boxAt(skin, .25, .14, .3, 0, -.5, 0, A);
    boxAt(skin, .25, .5, .3, 0, -.48, 0, F_); if(!short){ boxAt(top, .3, .42, .36, 0, -.32, 0, F_); boxAt(trim, .33, .08, .39, 0, -.34, 0, F_); } boxAt(skin, .27, .2, .32, 0, -.62, 0, F_);
    if(h === 'open') boxAt(skin, .24, .14, .14, 0, -.75, 0, F_), boxAt(skin, .1, .16, .12, -s * .17, -.62, .04, F_);
    if(h === 'thumb'){ boxAt(skin, .27, .12, .13, -s * .23, -.5, .04, F_); [-.09, 0, .09].forEach(function(x){ boxAt(dark, .02, .02, .33, x, -.6, 0, F_); }); }
    if(h === 'peace') [-.08, .08].forEach(function(x){ boxAt(skin, .09, .28, .1, x * 1.15, -.88, 0, F_); }); if(h === 'phone') boxAt(dark, .22, .4, .07, 0, -.86, .16, F_);
  });
}
function shade(h, k){ var v = parseInt(h.slice(1), 16), c = function(n){ return ('0' + Math.min(255, Math.round((v >> n & 255) * k)).toString(16)).slice(-2); }; return '#' + c(16) + c(8) + c(0); }
var mine_ = null;   // your own skin, on you wherever you walk
// A castle, a tower or a flag. The flag on one that is behind you is green.
function keep(q){
  var P = place(q.x, 0, q.z, q.a, 1), S = dye('#cdbf9f'), T_ = dye('#a99977'), G = dye('#3a2f2a'), W = dye(light && light.night > .3 ? '#ffd76a' : '#5b6f8f'), F_ = dye(q.done ? '#35b44a' : '#ea3f2e'), pole = dye('#e9edf6'), t = tick * 3 + q.x;
  var teeth = function(x, z, w, h){ [-1, 0, 1].forEach(function(i){ [-1, 0, 1].forEach(function(j){ if(i || j) boxAt(S, w * .26, w * .24, w * .26, x + i * w * .37, h, z + j * w * .37, P); }); }); };
  var tower = function(x, z, w, h){ boxAt(S, w, h, w, x, 0, z, P); boxAt(T_, w * 1.08, w * .16, w * 1.08, x, 0, z, P); boxAt(T_, w * 1.14, w * .18, w * 1.14, x, h - w * .16, z, P); teeth(x, z, w * 1.14, h + w * .02); boxAt(W, w * .2, w * .34, .02, x, h * .58, z + w * .5, P); };
  var flag = function(x, y, z, k){ boxAt(pole, .035 * k, .75 * k, .035 * k, x, y, z, P); for(var i = 0; i < 6; i++) boxAt(F_, .08 * k, .26 * k, .025 * k, x + (.055 + i * .078) * k, y + (.47 + (calm ? 0 : Math.sin(t - i * .75) * .012 * (i + 1))) * k, (calm ? 0 : Math.sin(t - i * .75) * .012 * (i + 1)) * k, P); };
  if(q.kind === 'castle'){ tower(-.62, .1, .42, .92); tower(.62, .1, .42, .92); boxAt(S, 1.1, .66, .34, 0, 0, 0, P); for(var i = -2; i < 3; i++) boxAt(S, .12, .1, .34, i * .2, .66, 0, P); tower(0, -.3, .56, 1.3); boxAt(T_, .46, .5, .04, 0, 0, .17, P); boxAt(G, .34, .42, .04, 0, 0, .185, P); [-.1, 0, .1].forEach(function(x){ boxAt(T_, .025, .42, .04, x, 0, .195, P); }); flag(0, 1.42, -.3, 1); }
  else if(q.kind === 'tower'){ tower(0, 0, .6, 1.02); boxAt(T_, .36, .46, .04, 0, 0, .3, P); boxAt(G, .26, .38, .04, 0, 0, .315, P); flag(0, 1.12, 0, .9); }
  else { boxAt(T_, .3, .1, .3, 0, 0, 0, P); boxAt(S, .2, .08, .2, 0, .1, 0, P); flag(0, .14, 0, 1.05); }
}
function perform(now){
  var v = stage.yaw + .7, k = 1 - Math.min(1, (light.amb[1] + light.sun[1] * Math.max(0, light.dir[1])) / .95); if(U.uKey) gl.uniform4f(U.uKey, Math.sin(v) * .8, .6, Math.cos(v) * .8, Math.max(.8, .55 + .4 * k));
  (stage.path || []).forEach(function(p){ boxAt(dye('#e6d3a3'), p[2], .025, p[3], p[0], 0, p[1], ONE); });
  (stage.keeps || []).forEach(keep); stage.people.forEach(function(q){ soul(q, now); }); if(U.uKey) gl.uniform4f(U.uKey, 0, 0, 0, 0);
}
// How far apart things have to be before the air hides them. High over the map that follows the view; down among people it is the real distance.
function clearTo(){ if(!play && !stage) return cam.d; var f = wx.fog; if(f < .02) return 260; return 200 * Math.exp(3.91 * (1 - Math.min(1, f / .95))) / 3.07 / (.45 + Math.pow(2.6 / f, .714)); }
function onStage(){ return stage && !play && !room ? stage : null; }
function shared(p, u){   // what both the ground and the sky need to know
  gl.uniform3fv(u.uS1, light.top.map(function(v){ return v + flash * .35; })); gl.uniform3fv(u.uS2, light.low.map(function(v){ return v + flash * .4; })); gl.uniform3fv(u.uHalo, light.halo); gl.uniform3fv(u.uSd, light.sunAt); gl.uniform1f(u.uCl, wx.cloud);
  gl.uniform1f(u.uNight, light.night); gl.uniform1f(u.uTime, tick); gl.uniform1f(u.uRain, wx.rain); gl.uniform1f(u.uFog, wx.fog); gl.uniform2f(u.uDrift, drift[0], drift[1]);
  gl.uniform3fv(u.uSunC, light.sun); gl.uniform3fv(u.uAmb, light.amb.map(function(v){ return v + flash * .5; })); gl.uniform2f(u.uOff, off.x, off.y);
}
function drawSky(){
  var u = skyP.u; gl.useProgram(skyP.p); gl.bindVertexArray(bare); gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE); shared(skyP.p, u);
  gl.uniform3fv(u.uF, B.f); gl.uniform3fv(u.uR, B.r); gl.uniform3fv(u.uU, B.u); gl.uniform2f(u.uFx, B.fx, B.fy); gl.uniform1f(u.uDrop, eye[1] / 12000); gl.uniform3fv(u.uMd, light.moonAt); gl.uniform1f(u.uBow, wx.bow || 0); gl.uniformMatrix3fv(u.uEq, false, light.eq);
  gl.drawArrays(gl.TRIANGLES, 0, 3); gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE);
}
function drawLand(from, to, vp){
  if(!rings.length) return; var u = landP.u; gl.useProgram(landP.p); shared(landP.p, u); gl.uniformMatrix4fv(u.uVP, false, vp); gl.uniform3fv(u.uSun, light.dir); gl.uniform3fv(u.uEye, eye); gl.uniform1f(u.uD, clearTo());
  for(var i = from; i < to; i++){ gl.bindVertexArray(rings[i].vao); gl.drawElements(gl.TRIANGLES, rings[i].n, gl.UNSIGNED_INT, 0); }
}
// One ring of land as flat-topped blocks: neighbours of the same cover and height join into one long top, and a side is drawn wherever the
// next block is lower. Trees and houses stand a few blocks up. Blocks under the campus or an inner ring are left out.
function ringMesh(R, inner){
  var n = R.n, k = unrle(R.k, n * n), h = unrle(R.h, n * n), s = R.s, y = new Int16Array(n * n), P = [], K = [], I = [], v = 0, skip = new Uint8Array(n * n), i, j, a;
  var hash = function(a, b){ var t = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return t - Math.floor(t); };
  for(j = 0; j < n; j++) for(i = 0; i < n; i++){
    a = j * n + i; var X = R.x + i * s, Z = R.z + j * s, c = k[a], r = hash(X, Z), up = 0, edge = !inner && X + s > -6 && Z + s > -6 && X < D.nx + 6 && Z < D.ny + 6;
    if(inner ? X >= inner.x && Z >= inner.z && X < inner.x + inner.n * inner.s && Z < inner.z + inner.n * inner.s : X >= 0 && Z >= 0 && X + s <= D.nx && Z + s <= D.ny) skip[a] = 1;
    if(!edge && s < 60) up = c === 0 ? (r < .74 ? 3 + Math.floor(r * 5) : 0) : c === 4 ? (r < .6 ? 2 + Math.floor(r * 7) : 0) : c === 1 ? (r < .2 ? 1 : 0) : 0;
    y[a] = (h[a] - 20) * R.u * 2 + up - (c === 6 && !edge ? 2 : 0);
  }
  var quad = function(nn, m, q){ for(var t = 0; t < 12; t++) P.push(q[t]); K.push(nn, m, nn, m, nn, m, nn, m); I.push(v, v + 1, v + 2, v, v + 2, v + 3); v += 4; };
  for(j = 0; j < n; j++) for(i = 0; i < n; ){
    a = j * n + i; if(skip[a]){ i++; continue; }
    var e = i + 1; while(e < n && e - i < 64 && !skip[j * n + e] && k[j * n + e] === k[a] && y[j * n + e] === y[a]) e++;
    var x0 = R.x + i * s, x1 = R.x + e * s, z0 = R.z + j * s, z1 = z0 + s, t = y[a], m = k[a]; quad(0, m, [x0,t,z0, x0,t,z1, x1,t,z1, x1,t,z0]);
    var o = e < n && !skip[a + e - i] ? y[j * n + e] : t; if(o < t) quad(1, m, [x1,o,z1, x1,o,z0, x1,t,z0, x1,t,z1]);
    o = i > 0 && !skip[a - 1] ? y[a - 1] : t; if(o < t) quad(2, m, [x0,o,z0, x0,o,z1, x0,t,z1, x0,t,z0]);
    [[1, 3], [-1, 4]].forEach(function(d){
      if(j + d[0] < 0 || j + d[0] >= n) return;
      for(var q = i; q < e; ){ var b = (j + d[0]) * n + q, lo = skip[b] ? t : y[b], f = q + 1; while(f < e && (skip[b + f - q] ? t : y[b + f - q]) === lo) f++;
        if(lo < t){ var xa = R.x + q * s, xb = R.x + f * s; quad(d[1], m, d[0] > 0 ? [xa,lo,z1, xb,lo,z1, xb,t,z1, xa,t,z1] : [xb,lo,z0, xa,lo,z0, xa,t,z0, xb,t,z0]); } q = f; }
    });
    i = e;
  }
  var va = gl.createVertexArray(), b1 = gl.createBuffer(), b2 = gl.createBuffer(), ib = gl.createBuffer(); gl.bindVertexArray(va);
  gl.bindBuffer(gl.ARRAY_BUFFER, b1); gl.bufferData(gl.ARRAY_BUFFER, new Int16Array(P), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.SHORT, false, 0, 0);
  gl.bindBuffer(gl.ARRAY_BUFFER, b2); gl.bufferData(gl.ARRAY_BUFFER, new Uint8Array(K), gl.STATIC_DRAW); gl.enableVertexAttribArray(1); gl.vertexAttribIPointer(1, 2, gl.UNSIGNED_BYTE, 0, 0);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint32Array(I), gl.STATIC_DRAW); gl.bindVertexArray(null);
  return { vao: va, n: I.length };
}
// Until the real land arrives (or if it can't be fetched) the same rings are plain fields, so there is always a horizon.
function setLand(list){
  around = list; if(!ready) return;
  var L = list || [[4, 768], [16, 3072], [64, 12288]].map(function(r){ var n = 2 * r[1] / r[0]; return { s: r[0], n: n, x: 384 - r[1], z: 256 - r[1], u: 1, k: [3, n * n], h: [20, n * n] }; });
  rings.forEach(function(r){ gl.deleteVertexArray(r.vao); }); rings = L.map(function(r, i){ return ringMesh(r, L[i - 1]); }); touch();
}
// The same, one ring at a time with a breath between, so nothing moving on the screen catches.
function addLand(list){
  if(!ready){ around = list; return; } var made = [], step = function(i){ if(!ready){ around = list; made.forEach(function(r){ gl.deleteVertexArray(r.vao); }); return; } if(i < list.length){ made.push(ringMesh(list[i], list[i - 1])); setTimeout(step, 40, i + 1); return; } around = list; rings.forEach(function(r){ gl.deleteVertexArray(r.vao); }); rings = made; touch(); }; step(0);
}
// Translucent roofs go over everything solid, at one even strength.
function drawSheets(){
  if(!sheets[0]) return; gl.useProgram(prog); gl.bindVertexArray(vao); gl.uniformMatrix4fv(U.uM, false, new Float32Array([1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1])); gl.uniform1i(U.uMat, -1);
  gl.enable(gl.BLEND); gl.blendColor(0, 0, 0, .46); gl.blendFunc(gl.CONSTANT_ALPHA, gl.ONE_MINUS_CONSTANT_ALPHA); gl.depthMask(false); gl.drawElements(gl.TRIANGLES, sheets[0], gl.UNSIGNED_INT, sheets[1]); gl.depthMask(true); gl.disable(gl.BLEND);
}
/* ---- only in the game: light in the air under the lamps, and water off the wheels ---- */
// Each lamp near you is one upright sheet turned to the camera. What it shows is worked out as a solid cone of lit air: thickest in the middle, fading down and at the sides.
var LAV = '#version 300 es\nprecision highp float;uniform mat4 uVP;uniform vec3 uEye;uniform vec4 uL[24];out vec2 v;flat out float a;flat out float sd;void main(){vec4 L=uL[gl_InstanceID];vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1);vec2 e=L.xy-uEye.xz;float d=length(e);vec2 to=e/max(d,.01)*min(.22,d*.3);e=vec2(-e.y,e.x)/max(d,.01);v=vec2((q.x*2.-1.)*1.5,q.y*2.3);vec3 p=vec3(L.x+e.x*v.x-to.x,v.y+.01,L.y+e.y*v.x-to.y);a=L.z*smoothstep(.5,2.,d);sd=L.w;gl_Position=uVP*vec4(p,1.);}';
var LAF = '#version 300 es\nprecision highp float;in vec2 v;flat in float a;flat in float sd;out vec4 o;uniform float uTime,uRain,uFog;float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}' +
'void main(){float y=(1.93-v.y)/1.93,r=.13+.95*y,c=0.;if(y>0.){float m=1.-v.x*v.x/(r*r);c=m>0.?m*sqrt(m)*(1.-y)*.75/(.55+y):0.;}vec2 e=vec2(v.x,v.y-1.9);float g=exp(-dot(e,e)*9.)*.5+exp(-dot(e,e)*60.)*.5;g*=smoothstep(1.5,.9,abs(v.x))*smoothstep(2.3,2.,v.y);float f=c*(.46+.34*uRain+.5*uFog)+g*(.4+.2*uRain+.3*uFog);' +
'if(uRain>0.&&y>0.){float n=floor(v.x*46.+sd),k=h(vec2(n,3.)),z=v.y*.8+uTime*(3.2+k*1.6)+k*9.;f+=c*uRain*1.3*step(.62,h(vec2(n,floor(z))))*smoothstep(.0,.25,fract(z))*smoothstep(.42,.25,fract(z));}o=vec4(vec3(1.,.8,.52)*f*a,0.);}';
// Drops thrown up behind the wheels: small soft dots, a little longer the way they fly.
var SPV = '#version 300 es\nprecision highp float;uniform mat4 uVP;uniform vec3 uR,uU;uniform vec4 uP[150];out vec2 v;out float a;void main(){vec4 P=uP[gl_InstanceID];v=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;float s=.006+.011*P.w;a=(1.-P.w)*smoothstep(0.,.08,P.w);gl_Position=P.w>=1.?vec4(2.,2.,2.,1.):uVP*vec4(P.xyz+uR*v.x*s+uU*v.y*s*1.25,1.);}';
var SPF = '#version 300 es\nprecision highp float;in vec2 v;in float a;out vec4 o;uniform vec3 uC;void main(){float e=max(0.,1.-dot(v,v));o=vec4(uC,1.)*e*a*.8;}';
var kits = {}, spray = [], sprayAt = 0;
function kit(n, v, f){   // built the first time the game needs it
  if(kits[n]) return kits[n]; var L = linker(v, f), u = {}; if(!gl.getProgramParameter(L.p, gl.LINK_STATUS)){ console.warn(n, gl.getShaderInfoLog(L.a), gl.getShaderInfoLog(L.b)); return kits[n] = { p: null }; }
  for(var i = gl.getProgramParameter(L.p, gl.ACTIVE_UNIFORMS) - 1; i >= 0; i--){ var q = gl.getActiveUniform(L.p, i).name; u[q] = gl.getUniformLocation(L.p, q); } return kits[n] = { p: L.p, u: u };
}
function airy(K, src, dst){ gl.useProgram(K.p); gl.bindVertexArray(bare); gl.disable(gl.CULL_FACE); gl.depthMask(false); gl.enable(gl.BLEND); gl.blendFuncSeparate(src, dst, gl.ZERO, gl.ONE); gl.uniformMatrix4fv(K.u.uVP, false, VP); }   // the picture's own alpha stays: the glow stage reads it
function solid(){ gl.disable(gl.BLEND); gl.depthMask(true); gl.enable(gl.CULL_FACE); gl.useProgram(prog); gl.bindVertexArray(vao); }
function drawLamps(){
  if(light.night < .05) return; var L = D.lamps || [], near = [], a = new Float32Array(96), i, K; for(i = 0; i < L.length; i += 2){ var d = Math.hypot(L[i] - eye[0], L[i + 1] - eye[2]); if(d < 48) near.push([d, L[i], L[i + 1], i]); }
  if(!near.length || !(K = kit('lamp', LAV, LAF)).p) return; near.sort(function(p, q){ return p[0] - q[0]; }); near = near.slice(0, 24); near.forEach(function(q, n){ a.set([q[1], q[2], light.night * Math.min(1, (48 - q[0]) / 18), q[3] % 97], n * 4); });
  airy(K, gl.ONE, gl.ONE); gl.uniform3fv(K.u.uEye, eye); gl.uniform4fv(K.u['uL[0]'], a); gl.uniform1f(K.u.uTime, calm ? 0 : tick % 600); gl.uniform1f(K.u.uRain, wx.rain); gl.uniform1f(K.u.uFog, wx.fog); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, near.length); solid();
}
function drawSpray(){
  var dt = Math.max(0, Math.min(.05, tick - sprayAt)); sprayAt = tick; if(calm || play.room || (!wx.rain && !spray.length)){ spray = []; return; }
  if(wx.rain) [play].concat(others).forEach(function(q){
    if(!q.ride || q.room || q.pace < .7 || Math.hypot(q.x - play.x, q.z - play.z) > 25) return; q.wet = (q.wet || 0) + dt * Math.min(q.pace, 5) * 62 * Math.min(1, .35 + wx.rain); var sx = Math.sin(q.a), sz = Math.cos(q.a);
    for(; q.wet >= 1; q.wet--){ if(spray.length >= 150) continue; var back = Math.random() < .7 ? -.24 : .2, w = (Math.random() - .5) * .8, k = q.pace * (.35 + Math.random() * .3), up = .35 + Math.random() * .22 * q.pace; spray.push({ x: q.x + sx * back, y: q.y + .03, z: q.z + sz * back, vx: sx * k + sz * w, vz: sz * k - sx * w, vy: up, f: q.y, t: 0, life: .35 + Math.random() * .25 }); }
  });
  var a = new Float32Array(600).fill(1); spray = spray.filter(function(p){ p.t += dt / p.life; p.vy -= 3.2 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; return p.t < 1 && p.y > p.f; }); if(!spray.length) return;
  spray.forEach(function(p, i){ a.set([p.x, p.y, p.z, p.t], i * 4); }); var K = kit('spray', SPV, SPF); if(!K.p) return;
  airy(K, gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.uniform3fv(K.u.uR, B.r); gl.uniform3fv(K.u.uU, B.u); gl.uniform4fv(K.u['uP[0]'], a); gl.uniform3fv(K.u.uC, light.amb.map(function(v, i){ return Math.min(1, v * 1.05 + light.sun[i] * .25 + .12); })); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, spray.length); solid();
}
function drawRain(){
  if(!wx.rain || calm) return; var u = rainP.u, k = 30;
  gl.useProgram(rainP.p); gl.bindVertexArray(bare); gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); shared(rainP.p, u);
  gl.uniformMatrix4fv(u.uVP, false, lens(1, 200)); gl.uniform2f(u.uPx, W, H); var sp = Math.hypot(wx.wind[0], wx.wind[1]) || 1, ln = Math.min(1.7, sp / 7) / sp * 50 / 26;   // a raindrop falls at about 7 m/s
  gl.uniform2f(u.uWind, wx.wind[0] * ln, wx.wind[1] * ln); gl.uniform1f(u.uTime, tick % 600); gl.uniform3f(u.uC, eye[0] + B.f[0] * k, eye[1] + B.f[1] * k, eye[2] + B.f[2] * k);
  var gust = .82 + .18 * Math.sin(tick * .7) * Math.sin(tick * .23 + 1); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, Math.round((500 + 6500 * wx.rain) * gust * (pace > 100 ? .4 : 1)));
  gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE);
}
/* ---- high graphics: true soft shadows, beams of sunlight, contact shade, glow, wet reflections and finer surfaces ----
   Only devices that pass the test below (or a visitor who asks) get it. The plain picture never runs any of this. */
var hi = { want: 'auto', on: false, ok: null, scale: 1, state: '' }, HD = '#version 300 es\n#define HI\n';
var PF = '#version 300 es\nprecision highp float;precision highp sampler2D;in vec2 v;out vec4 o;';
var AIR = PF + 'precision highp sampler2DShadow;uniform sampler2D uZ;uniform sampler2DShadow uSh;uniform mat4 uLV;uniform vec3 uEye,uF,uR,uU,uSun;uniform vec2 uFx,uOff,uNf,uPx;uniform float uTime;' +
'float zl(vec2 t){float d=texture(uZ,t).r*2.-1.;return 2.*uNf.x*uNf.y/(uNf.y+uNf.x-d*(uNf.y-uNf.x));}vec3 ray(vec2 t){vec2 q=(t*2.-1.-uOff)/uFx;return uF+uR*q.x+uU*q.y;}' +
// this picture is half the size, so its own pixels fall exactly between two of the depth's: read the middle of one, or rounding goes either way and leaves bands
'void main(){vec2 t=(floor(gl_FragCoord.xy)*2.+.5)*uPx;float raw=texture(uZ,t).r,z=zl(t);vec3 r=ray(t),P=r*z;float ig=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));float ao=0.;' +
// contact shade: how much of the space just above this spot is filled
'if(raw<1.){vec2 e=uPx;vec3 a=ray(t+vec2(e.x,0))*zl(t+vec2(e.x,0)),a2=ray(t-vec2(e.x,0))*zl(t-vec2(e.x,0)),b=ray(t+vec2(0,e.y))*zl(t+vec2(0,e.y)),b2=ray(t-vec2(0,e.y))*zl(t-vec2(0,e.y));vec3 dx=abs(dot(a-P,uF))<abs(dot(a2-P,uF))?a-P:P-a2,dy=abs(dot(b-P,uF))<abs(dot(b2-P,uF))?b-P:P-b2;vec3 N=normalize(cross(dx,dy));' +
' vec2 rad=uFx*.5*.75/z;if(rad.y>uPx.y*1.5){rad=min(rad,vec2(.09));for(int i=0;i<10;i++){float k=(float(i)+ig)/10.,an=(float(i)*2.4+ig*6.283);vec2 s=(floor((t+vec2(cos(an),sin(an))*rad*k)/uPx)+.5)*uPx;vec3 d=ray(s)*zl(s)-P;float l=dot(d,d);ao+=max(0.,dot(d,N)/sqrt(l+1e-4)-.12)*(1.-smoothstep(.3,1.1,l));}ao=min(1.,ao*.17);}}' +
// sunbeams: walk along the line of sight through the lowest 14 blocks of air and see how much of it the sun reaches
'float far=raw<1.?z:uNf.y,t0=0.,t1=far;if(abs(r.y)>1e-4){float h0=-uEye.y/r.y,h1=(14.-uEye.y)/r.y;t0=max(0.,min(h0,h1));t1=min(far,max(h0,h1));}t1=min(t1,t0+160.);float s=0.,n=0.;if(t1>t0){for(int i=0;i<14;i++){vec3 p=uEye+r*mix(t0,t1,(float(i)+ig)/14.);vec4 q=uLV*vec4(p,1.);vec3 l=q.xyz*.5+.5;if(max(abs(q.x),abs(q.y))<1.){s+=texture(uSh,vec3(l.xy,l.z-.0006));n+=1.;}}s=n>0.?s/n:1.;s*=1.-exp(-(t1-t0)*.022);}' +
'float d16=clamp(z/uNf.y,0.,1.)*255.;o=vec4(ao,s,floor(d16)/255.,fract(d16));}';
var BLUR = PF + 'uniform sampler2D uT;uniform vec2 uD;uniform float uGet;void main(){vec2 t=v*.5+.5;vec4 c=vec4(0);float W=0.;for(int i=-4;i<=4;i++){float k=exp(-float(i*i)*.11);vec4 q=texture(uT,t+uD*float(i));c+=(uGet>.5?vec4(q.rgb*(1.-q.a),1.):q)*k;W+=k;}o=c/W;}';
// sky: how far off a spot is, 0 near and 1 at the horizon. The land past the campus is painted without a depth, so its distance comes from the height of the eye; the sun's glow then fades over the land without a line where the campus ends.
var FIN = PF + 'uniform sampler2D uT,uZ,uA,uB,uB2,uRay;uniform vec2 uNf,uHp,uOff,uFx;uniform vec3 uSunC,uSun,uF,uR,uU;uniform float uBeam,uNight,uAoK,uFilm,uEy;uniform vec4 uMo,uSf;' +
'float zl(vec2 t){float d=texture(uZ,t).r*2.-1.;return 2.*uNf.x*uNf.y/(uNf.y+uNf.x-d*(uNf.y-uNf.x));}' +
'void main(){vec2 t=v*.5+.5;vec3 c=texture(uT,t).rgb;float z=zl(t),W=.0001;if(uMo.z+abs(uMo.w)>.0004&&z>uMo.y){vec2 m=(t-vec2(.5,uMo.x))*uMo.z/z+vec2(uMo.w,0.);m*=min(1.,.03/max(length(m),1e-5));float g=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),n=1.;for(int i=0;i<8;i++){vec2 s=t+m*((float(i)+g)/8.-.5);if(zl(s)>uMo.y){c+=texture(uT,s).rgb;n+=1.;}}c/=n;}vec2 a=vec2(0);for(int i=0;i<16;i++){vec4 q=texture(uA,t+(vec2(float(i%4),float(i/4))-1.5)*uHp);float zz=(q.b*255.+q.a)/255.*uNf.y,k=1./(.02+abs(zz-z)/z);a+=q.rg*k;W+=k;}a/=W;c*=1.-a.x*uAoK*(1.-smoothstep(6.,14.,z/uNf.x));' +
'vec2 q=(v-uOff)/uFx;vec3 r=normalize(uF+uR*q.x+uU*q.y);float sky=z>uNf.y*.98?(r.y<-1e-4?uEy*dot(r,uF)/-r.y:1e6):z;sky=smoothstep(250.,2200.,sky);float ph=.1+.5*pow(max(dot(r,uSun),0.),4.)+.2*max(dot(r,uSun),0.);c+=min(uSunC*a.y*ph*uBeam,vec3(.6))*max(vec3(0),1.-c)*mix(1.,.45,sky);' +
'vec2 rp=uHp*2.;float ry=(texture(uRay,t).r*2.+texture(uRay,t+rp).r+texture(uRay,t-rp).r+texture(uRay,t+vec2(rp.x,-rp.y)).r+texture(uRay,t+vec2(-rp.x,rp.y)).r)/6.;c+=(uSunC*1.1+.08)*ry*max(vec3(0),1.-c*.8)*mix(1.,.16,sky);' +
'vec3 b=texture(uB,t).rgb,b2=texture(uB2,t).rgb;c+=(b*.55+b2*.75)*(1.-c*.5);' +
'if(uSf.z>0.){float vis=0.;for(int i=0;i<9;i++)vis+=step(.99999,texture(uZ,uSf.xy+(vec2(float(i%3),float(i/3))-1.)*vec2(.008/uSf.w,.008)).r);vis*=uSf.z/9.;if(vis>0.){vec2 A=vec2(uSf.w,1.),p=(t-.5)*A,s=(uSf.xy-.5)*A;vec3 f=vec3(0);for(int i=0;i<5;i++){float k=i==0?.32:i==1?.6:i==2?1.05:i==3?-.42:1.5,R=i==0?.035:i==1?.02:i==2?.1:i==3?.028:.055,q=length(p+s*k)/R;' +
'vec3 T=i==0?vec3(1.,.72,.4):i==1?vec3(.55,.9,.7):i==2?vec3(.5,.62,1.):i==3?vec3(1.,.6,.55):vec3(.9,.7,1.);f+=T*(1.-smoothstep(.82,1.,q))*(.35+.65*smoothstep(.3,.95,q))*(i==2?.09:.19);}vec2 e=p-s;f+=uSunC*(exp(-abs(e.y)*150.)*exp(-abs(e.x)*3.)*.42+exp(-dot(e,e)*26.)*.12);c+=f*vis*max(vec3(0),1.-c*.7);}}float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.07);c=mix(c,c*c*(3.-2.*c),.16);if(uFilm>0.){vec3 x=c*1.12;c=mix(c,clamp(x*(2.51*x+.03)/(x*(2.43*x+.59)+.14),0.,1.),.4);float y=dot(c,vec3(.3,.59,.11));c*=mix(vec3(.96,.99,1.06),vec3(1.05,1.01,.95),smoothstep(.1,.75,y));c*=1.-.1*dot(v,v);}c+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.;o=vec4(c,1);}';
// Light round the edges: from each spot look toward the sun on the screen and gather the bright sky on the way, so it spills past walls and leaves.
var RAY = PF + 'uniform sampler2D uZ,uT;uniform vec2 uS;uniform float uK,uAsp;void main(){vec2 t=v*.5+.5,d=(uS-t);float L=length(d*vec2(uAsp,1.));d*=min(1.,.75/max(L,.001))/24.;float ig=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),s=0.,w=1.,W=0.;vec2 p=t+d*ig;for(int i=0;i<24;i++){if(p.x>0.&&p.x<1.&&p.y>0.&&p.y<1.){vec2 e=(p-uS)*vec2(uAsp,1.);s+=w*step(.99999,texture(uZ,p).r)*exp(-dot(e,e)*9.);}W+=w;w*=.955;p+=d;}o=vec4(vec3(s/W*uK*exp(-L*1.5)),1.);}';
// Blades of grass round whoever is on foot: tufts on a fixed grid that follows along, only where the lawn is bare, bending with the wind.
var GRV = '#version 300 es\nprecision highp float;precision highp int;precision highp sampler2D;precision highp sampler2DShadow;uniform mat4 uVP,uLV;uniform vec4 uLp,uWho[16];uniform vec3 uEye,uSun,uSunC,uAmb;uniform vec2 uWind,uBlow;uniform float uTime,uNight,uRain;uniform int uN;uniform sampler2D uG,uLm;uniform sampler2DShadow uSh;out vec3 c;' +
'float hs(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}' +
'float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}' +
'void main(){float S=.075;vec2 id=vec2(gl_InstanceID%uN,gl_InstanceID/uN)+floor(uEye.xz/S)-float(uN/2);int b=gl_VertexID/3,k=gl_VertexID%3;float h0=h(id),h2=h(id+31.7),h3=h(id*1.7+float(b)*7.3+3.);vec2 g=(id+vec2(h0,h2))*S+(vec2(h3,fract(h3*17.))-.5)*.07;float R=float(uN)*.5*S,d=length(g-uEye.xz);' +
'gl_Position=vec4(2.,2.,2.,1.);c=vec3(0);if(d>R||texelFetch(uG,ivec2(g*4.),0).r<.5)return;float dr=ns(g*.11)*.6+ns(g*.43+7.)*.4,H=(.018+.034*h3)*(1.-smoothstep(R*.6,R,d))*mix(1.,.45,smoothstep(.55,.8,dr));' +
'float an=h3*6.283,up=k==1?1.:0.;vec2 s=vec2(cos(an),sin(an));vec3 p=vec3(g.x,0.,g.y);p.xz+=s*(k==0?-.006:k==2?.006:0.);p.y+=up*H;float a=length(uWind);vec2 w=uWind/max(a,.01),q=g-uBlow;p.xz+=up*H*(vec2(-s.y,s.x)*(h2-.5)*1.1+w*min(.9,.05*a)*(.6+.4*sin(dot(q,w)*.9+h0*2.)));' +
'float l=1.;vec4 lp=uLV*vec4(g.x,.02,g.y,1.);if(max(abs(lp.x),abs(lp.y))<1.){vec3 e=lp.xyz*.5+.5;l=texture(uSh,vec3(e.xy,e.z-uLp.z));}for(int i=0;i<16;i++){if(uWho[i].w<=0.)break;vec3 e=uWho[i].xyz-vec3(g.x,0.,g.y);if(length(e.xz)<.09)return;for(int j=0;j<3;j++){vec3 f=e+vec3(0.,j==0?.12:j==1?.3:.48,0.);float t=dot(f,uSun);if(t>0.)l*=smoothstep(.07,.15+t*.05,length(f-uSun*t));}}' +
'vec3 A=vec3(.44,.6,.27);A=mix(A,vec3(.6,.58,.33),smoothstep(.42,.72,dr)*.6);A=mix(A,vec3(.56,.46,.33),smoothstep(.68,.8,dr)*.6);A*=(.82+.36*h2)*mix(.72,1.22,up);vec3 V=normalize(p-uEye);vec2 lm=texture(uLm,g*2./vec2(textureSize(uG,0)/2)).rg;' +
'c=A*(uAmb+uSunC*l*(max(uSun.y,0.)*.75+.16+up*.7*pow(max(dot(V,uSun),0.),3.))+uNight*vec3(.95,.8,.6)*lm.r*.3)*(1.-.24*uRain);gl_Position=uVP*vec4(p,1.);}';
var lawn = null, GN = 170;
function lawnMap(){   // 77 cm cells: bare lawn, with nothing laid on it
  if(lawn) return; var w = D.nx * 4, h = D.ny * 4, a = new Uint8Array(w * h), i, j; for(j = 0; j < h; j++) for(i = 0; i < w; i++){ var k = (j >> 1) * D.nx * 2 + (i >> 1); if(M2[k] < 2 && !H2[k]) a[j * w + i] = 255; }
  for(var q = 0; q < D.decks.length; q += 7) if(D.decks[q + 4] < 1.2) for(j = Math.max(0, Math.floor(D.decks[q + 1])); j < Math.min(h, D.decks[q + 3]); j++) a.fill(0, j * w + Math.max(0, Math.floor(D.decks[q])), j * w + Math.min(w, Math.ceil(D.decks[q + 2])));
  lawn = gl.createTexture(); gl.activeTexture(gl.TEXTURE14); gl.bindTexture(gl.TEXTURE_2D, lawn); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, w, h, 0, gl.RED, gl.UNSIGNED_BYTE, a); [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER].forEach(function(p){ gl.texParameteri(gl.TEXTURE_2D, p, gl.NEAREST); }); gl.activeTexture(gl.TEXTURE0);
}
function drawGrass(){
  lawnMap(); var L = hi.links.grass, u = L.u, n = hi.scale < .75 ? 110 : GN; gl.useProgram(L.p); gl.bindVertexArray(bare); gl.disable(gl.CULL_FACE);
  gl.uniformMatrix4fv(u.uVP, false, VP); gl.uniformMatrix4fv(u.uLV, false, hi.LV); gl.uniform4f(u.uLp, hi.texel, 0, hi.bias, 0); gl.uniform4fv(u['uWho[0]'], who()); gl.uniform3fv(u.uEye, eye); gl.uniform3fv(u.uSun, light.dir); gl.uniform3fv(u.uSunC, light.sun); gl.uniform3fv(u.uAmb, light.amb);
  gl.uniform2f(u.uWind, blow[0], blow[1]); gl.uniform2f(u.uBlow, blown[0], blown[1]); gl.uniform1f(u.uNight, light.night); gl.uniform1f(u.uRain, wx.rain); gl.uniform1i(u.uN, n); gl.drawArraysInstanced(gl.TRIANGLES, 0, 9, n * n);
  gl.enable(gl.CULL_FACE); gl.useProgram(prog); gl.bindVertexArray(vao);
}
var SHN = 2048;
function prime(prog, U){ gl.useProgram(prog); gl.uniform1i(gl.getUniformLocation(prog, 'uL'), 2); gl.uniform2fv(gl.getUniformLocation(prog, 'uTent'), D.tent); gl.uniform2fv(gl.getUniformLocation(prog, 'uHall'), D.hall || [0, 0]); gl.uniform2fv(gl.getUniformLocation(prog, 'uSl'), D.slant || new Array(10).fill(0)); gl.uniform4fv(gl.getUniformLocation(prog, 'uMs'), D.mess || [0, 0, 0, 0, 0, 0, 0, 0]); gl.uniform1i(U.uH, 0); gl.uniform1i(U.uS, 1); gl.uniform1i(U.uLm, 4); }
function linker(v, f){ var p = gl.createProgram(), a = gl.createShader(gl.VERTEX_SHADER), b = gl.createShader(gl.FRAGMENT_SHADER); gl.shaderSource(a, v); gl.compileShader(a); gl.shaderSource(b, f); gl.compileShader(b); gl.attachShader(p, a); gl.attachShader(p, b); gl.linkProgram(p); return { p: p, a: a, b: b }; }
// Shaders are compiled in the background where the browser can, so the picture doesn't stop for them.
function hiBuild(){
  if(hi.links) return; var up = function(t){ return t.replace('#version 300 es\n', HD); };
  hi.links = { main: linker(up(VS), up(FS)), depth: linker(VS, '#version 300 es\nprecision mediump float;void main(){}'), air: linker(QV, AIR), blur: linker(QV, BLUR), sky: linker(QV, up(QS)), sign: linker(GV, up(GF)), ray: linker(QV, RAY), fin: linker(QV, FIN), grass: linker(GRV, '#version 300 es\nprecision mediump float;in vec3 c;out vec4 o;void main(){o=vec4(c,1.);}') }; hi.t0 = performance.now(); hi.par = gl.getExtension('KHR_parallel_shader_compile'); hi.fail = false; hi.made = false;
}
function hiReady(){   // null while compiling
  if(hi.made) return true; if(hi.fail) return false; hiBuild(); var k = Object.keys(hi.links);
  if(hi.par ? !k.every(function(n){ return gl.getProgramParameter(hi.links[n].p, hi.par.COMPLETION_STATUS_KHR); }) : performance.now() - hi.t0 < 1500) return null;
  for(var i = 0; i < k.length; i++){ var L = hi.links[k[i]]; if(!gl.getProgramParameter(L.p, gl.LINK_STATUS)){ console.warn('High graphics: ' + k[i], gl.getProgramInfoLog(L.p), gl.getShaderInfoLog(L.a), gl.getShaderInfoLog(L.b)); hi.fail = true; return false; }
    L.u = {}; for(var j = gl.getProgramParameter(L.p, gl.ACTIVE_UNIFORMS) - 1; j >= 0; j--){ var n = gl.getActiveUniform(L.p, j).name; L.u[n] = gl.getUniformLocation(L.p, n); } }
  prime(hi.links.main.p, hi.links.main.u); var T = function(u, o){ gl.useProgram(hi.links[u].p); Object.keys(o).forEach(function(n){ if(hi.links[u].u[n]) gl.uniform1i(hi.links[u].u[n], o[n]); }); };
  T('main', { uSh: 5, uMi: 6 }); T('air', { uZ: 7, uSh: 5 }); T('grass', { uG: 14, uSh: 5, uLm: 4 }); T('blur', { uT: 8 }); T('ray', { uZ: 7 }); T('fin', { uT: 8, uZ: 7, uA: 9, uB: 10, uB2: 11, uRay: 13 });
  var t = gl.createTexture(); gl.activeTexture(gl.TEXTURE5); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, SHN, SHN);
  [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL]].forEach(function(q){ gl.texParameteri(gl.TEXTURE_2D, q[0], q[1]); });
  hi.shF = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, hi.shF); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, t, 0); gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.activeTexture(gl.TEXTURE0);
  hi.size = ''; hi.shKey = ''; hi.made = true; return true;
}
function hiTarget(unit, w, h, depth){   // a picture to draw into, read back on its own texture unit
  var t = gl.createTexture(), f = gl.createFramebuffer(), o = { f: f, t: [t], w: w, h: h }; gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA8, w, h); var P = function(k){ [[gl.TEXTURE_MIN_FILTER, k], [gl.TEXTURE_MAG_FILTER, k], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]].forEach(function(q){ gl.texParameteri(gl.TEXTURE_2D, q[0], q[1]); }); }; P(unit === 9 ? gl.NEAREST : gl.LINEAR);
  gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
  if(depth === 'texture'){ var z = gl.createTexture(); gl.activeTexture(gl.TEXTURE7); gl.bindTexture(gl.TEXTURE_2D, z); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, w, h); P(gl.NEAREST); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, z, 0); o.t.push(z); }
  else if(depth){ var b = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, b); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, b); o.r = [b]; }
  return o;
}
function hiDrop(){ (hi.T ? Object.keys(hi.T) : []).forEach(function(k){ var o = hi.T[k]; gl.deleteFramebuffer(o.f); (o.t || []).forEach(function(t){ gl.deleteTexture(t); }); (o.r || []).forEach(function(b){ gl.deleteRenderbuffer(b); }); }); hi.T = null; hi.size = ''; }
function hiSize(){
  var w = Math.max(2, Math.round(cv.width * hi.scale)), h = Math.max(2, Math.round(cv.height * hi.scale)), key = w + 'x' + h; if(key === hi.size) return; hiDrop();
  var T = hi.T = { main: hiTarget(8, w, h, 'texture'), air: hiTarget(9, w >> 1 || 1, h >> 1 || 1), b1: hiTarget(10, w >> 2 || 1, h >> 2 || 1), b2: hiTarget(11, w >> 4 || 1, h >> 4 || 1), t1: hiTarget(12, w >> 2 || 1, h >> 2 || 1), t2: hiTarget(12, w >> 4 || 1, h >> 4 || 1), ray: hiTarget(13, w >> 2 || 1, h >> 2 || 1), mir: hiTarget(6, w >> 1 || 1, h >> 1 || 1, true) };
  var n = Math.min(dpr * hi.scale > 1.3 ? 2 : 4, gl.getParameter(gl.MAX_SAMPLES)), c = gl.createRenderbuffer(), z = gl.createRenderbuffer(), f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f);
  gl.bindRenderbuffer(gl.RENDERBUFFER, c); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, n, gl.RGBA8, w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, c);
  gl.bindRenderbuffer(gl.RENDERBUFFER, z); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, n, gl.DEPTH_COMPONENT24, w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, z); T.ms = { f: f, r: [c, z], w: w, h: h };
  if(gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) hi.fail = true; gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.activeTexture(gl.TEXTURE0); hi.size = key;
}
var WHO = 16;
// Everyone on foot nearby, for the shade at their feet: x, y, z and size.
function who(){
  var a = new Float32Array(WHO * 4); if(onStage()){ stage.people.slice(0, WHO).forEach(function(q, i){ var p = q.at || [q.x, 0, q.z]; a.set([p[0], p[1], p[2], q.look.tall || 1], i * 4); }); return a; } if(!play) return a; var k = play.room ? ROOMY : 1, n = 0, put = function(q){ if(n < 6 && (q.room || null) === (play.room || null)) a.set([q.x * k, (q.y + (q.ride ? .1 : 0)) * k, q.z * k, k], n++ * 4); };
  put(play); others.slice().sort(function(p, q){ return Math.hypot(p.x - play.x, p.z - play.z) - Math.hypot(q.x - play.x, q.z - play.z); }).slice(0, 5).forEach(put); return a;
}
function campusPass(L, u, vp){   // the campus mesh with a given shader and view
  gl.useProgram(L); gl.uniformMatrix4fv(u.uVP, false, vp); gl.uniformMatrix4fv(u.uM, false, ONE); gl.uniform1i(u.uMat, -1); gl.uniform2f(u.uWind, blow[0], blow[1]); gl.uniform2f(u.uBlow, blown[0], blown[1]); gl.bindVertexArray(vao); gl.drawElements(gl.TRIANGLES, count, gl.UNSIGNED_INT, 0);
}
var ONE = new Float32Array([1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1]);
function hiShadow(){   // the campus as the sun sees it, over the part in view
  var L = light.dir, R = Math.max(onStage() ? 12 : 26, Math.min(430, cam.d * .8 + 10)), cx = cam.x + Math.sin(cam.yaw) * -R * .12, cz = cam.z - Math.cos(cam.yaw) * R * .12, hl = Math.hypot(L[0], L[2]) || 1, r = [L[2] / hl, 0, -L[0] / hl], u = [L[1] * r[2], L[2] * r[0] - L[0] * r[2], -L[1] * r[0]], st = 2 * R / SHN;
  var a = Math.round((cx * r[0] + cz * r[2]) / st) * st, b = Math.round((cx * u[0] + cz * u[2]) / st) * st, c = cx * L[0] + cz * L[2], Z = R + 90, key = [a, b, R, L, onStage() ? stage.n : ''].join();   // whole texels, so edges don't crawl as you move
  if(key === hi.shKey && !(Math.hypot(blow[0], blow[1]) > 1.5 && Math.abs(tick - hi.shT) > .11) && hi.shV === vao) return; hi.shKey = key; hi.shT = tick; hi.shV = vao;
  hi.LV = new Float32Array([r[0] / R, u[0] / R, -L[0] / Z, 0, r[1] / R, u[1] / R, -L[1] / Z, 0, r[2] / R, u[2] / R, -L[2] / Z, 0, -a / R, -b / R, c / Z, 1]); hi.texel = st; hi.bias = (st * 1.2 + .02) / Z * .5;
  gl.bindFramebuffer(gl.FRAMEBUFFER, hi.shF); gl.viewport(0, 0, SHN, SHN); gl.clear(gl.DEPTH_BUFFER_BIT); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1.5, 2); gl.disable(gl.CULL_FACE);
  var D2 = hi.links.depth; gl.useProgram(D2.p); if(D2.u.uOff) gl.uniform2f(D2.u.uOff, 0, 0); if(D2.u.uTime) gl.uniform1f(D2.u.uTime, tick); campusPass(D2.p, D2.u, hi.LV); if(onStage() && stage.keeps){ var U1 = U; U = D2.u; stage.keeps.forEach(keep); U = U1; } gl.enable(gl.CULL_FACE); gl.disable(gl.POLYGON_OFFSET_FILL);
}
function hiCampus(u){ gl.uniformMatrix4fv(u.uLV, false, hi.LV); gl.uniform4f(u.uLp, hi.texel, 1.15 / SHN, hi.bias, 0); gl.uniform2f(u.uPx, 1 / hi.T.main.w, 1 / hi.T.main.h); gl.uniform1i(u.uMir, 0); }
function hiMirror(){   // for wet ground: the campus upside down
  var M = hi.links.main, u = M.u, T = hi.T.mir; gl.bindFramebuffer(gl.FRAMEBUFFER, T.f); gl.viewport(0, 0, T.w, T.h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); if(!wx.rain) return;
  gl.useProgram(M.p); shared(M.p, u); gl.uniform1i(u.uMir, 1); gl.uniform3fv(u.uEye, eye); gl.uniform1f(u.uD, clearTo()); gl.uniform1i(u.uGlow, glow); gl.uniform3fv(u.uSun, light.dir); gl.uniformMatrix4fv(u.uLV, false, hi.LV); gl.frontFace(gl.CW); gl.activeTexture(gl.TEXTURE6); gl.bindTexture(gl.TEXTURE_2D, null);   // it can't look into the picture it is painting
  campusPass(M.p, u, mul(VP, new Float32Array([1,0,0,0, 0,-1,0,0, 0,0,1,0, 0,0,0,1]))); gl.frontFace(gl.CCW); gl.bindTexture(gl.TEXTURE_2D, T.t[0]); gl.activeTexture(gl.TEXTURE0);
}
function hiFinish(to){   // everything after the scene itself
  var T = hi.T, quad = function(L, t, set){ gl.bindFramebuffer(gl.FRAMEBUFFER, t ? t.f : null); gl.viewport(0, 0, t ? t.w : cv.width, t ? t.h : cv.height); gl.useProgram(L.p); set(L.u); gl.drawArrays(gl.TRIANGLES, 0, 3); }, n = B.n, z = B.z, m = T.main;
  gl.bindFramebuffer(gl.READ_FRAMEBUFFER, T.ms.f); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, m.f); gl.blitFramebuffer(0, 0, m.w, m.h, 0, 0, m.w, m.h, gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT, gl.NEAREST);
  if(gl.invalidateFramebuffer) gl.invalidateFramebuffer(gl.READ_FRAMEBUFFER, [gl.COLOR_ATTACHMENT0, gl.DEPTH_ATTACHMENT]);
  gl.bindVertexArray(bare); gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE); gl.disable(gl.BLEND);
  var view = function(u){ gl.uniform3fv(u.uF, B.f); gl.uniform3fv(u.uR, B.r); gl.uniform3fv(u.uU, B.u); gl.uniform2f(u.uFx, B.fx, B.fy); gl.uniform2f(u.uOff, off.x, off.y); gl.uniform2f(u.uNf, n, z); gl.uniform3fv(u.uSun, light.dir); };
  // While the time is dragged the camera stands still, so the shadows, the beams and the glow are redrawn in turns, each every third frame.
  if(hi.turn < 0 || hi.turn === 1) quad(hi.links.air, T.air, function(u){ view(u); gl.uniform3fv(u.uEye, eye); gl.uniformMatrix4fv(u.uLV, false, hi.LV); gl.uniform2f(u.uPx, 1 / m.w, 1 / m.h); });
  var S = light.sunAt, sf = S[0] * B.f[0] + S[1] * B.f[1] + S[2] * B.f[2], sx = ((S[0] * B.r[0] + S[2] * B.r[2]) * B.fx / sf + off.x + 1) / 2, sy = ((S[0] * B.u[0] + S[1] * B.u[1] + S[2] * B.u[2]) * B.fy / sf + off.y + 1) / 2;
  var sees = sf > .15 && S[1] > -.04 ? Math.max(0, 1 - Math.max(0, Math.abs(sx - .5) - .5, Math.abs(sy - .5) - .5) * 2.2) * (1 - wx.cloud * .8) * (1 - wx.fog * .7) : 0;
  if(hi.turn < 0 || hi.turn === 2) quad(hi.links.ray, T.ray, function(u){ gl.uniform2f(u.uS, sx, sy); gl.uniform1f(u.uK, sees * 1.5); gl.uniform1f(u.uAsp, m.w / m.h); });
  var blur = function(unit, dx, dy, get){ return function(u){ gl.uniform1i(u.uT, unit); gl.uniform2f(u.uD, dx, dy); gl.uniform1f(u.uGet, get); }; }, use12 = function(t){ gl.activeTexture(gl.TEXTURE12); gl.bindTexture(gl.TEXTURE_2D, t.t[0]); };
  if(hi.turn < 0 || hi.turn === 2){ use12(T.b2); quad(hi.links.blur, T.t1, blur(8, 1 / T.t1.w, 0, 1)); use12(T.t1); quad(hi.links.blur, T.b1, blur(12, 0, 1 / T.t1.h, 0)); use12(T.b2); quad(hi.links.blur, T.t2, blur(10, 1 / T.t2.w, 0, 0)); use12(T.t2); quad(hi.links.blur, T.b2, blur(12, 0, 1 / T.t2.h, 0)); gl.activeTexture(gl.TEXTURE0); }
  var low = Math.max(0, 1 - light.dir[1]), clear = 1 - wx.cloud * .75;
  quad(hi.links.fin, to, function(u){ view(u); gl.uniform2f(u.uHp, 1 / T.air.w, 1 / T.air.h); gl.uniform3fv(u.uSunC, light.sun); gl.uniform1f(u.uBeam, (.4 + 1.25 * low * low) * clear * (1 + wx.fog)); gl.uniform1f(u.uAoK, .62 * (1 - Math.min(1, wx.fog * 1.3))); gl.uniform1f(u.uFilm, play ? 1 : 0); gl.uniform1f(u.uEy, Math.max(.2, eye[1])); var edge = Math.min(sx, 1 - sx, sy, 1 - sy); gl.uniform4f(u.uSf, sx, sy, play && edge > 0 ? Math.min(1, edge * 14) * Math.min(1, sees) : 0, m.w / m.h);
    var go = play && !calm ? Math.max(0, -(play.vx * Math.sin(play.yaw) + play.vz * Math.cos(play.yaw)) - 1.5) * .02 : 0, spin = play && !calm ? Math.atan2(Math.sin(play.yaw - (hi.yaw == null ? play.yaw : hi.yaw)), Math.cos(play.yaw - (hi.yaw == null ? play.yaw : hi.yaw))) / Math.max(.008, play.dt || .016) * .008 * B.fx * .5 : 0; hi.yaw = play ? play.yaw : null;
    gl.uniform4f(u.uMo, .5 + Math.tan(cam.pitch) * B.fy * .5, play ? play.gap + .45 : 9, go, Math.max(-.02, Math.min(.02, spin))); });
  gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE);
}
// The test: once the page has settled, draw a few high frames where nobody sees them, wait for the graphics chip to finish each, and time it.
// Only a device with room to spare passes. The answer is kept for a month, and thrown away early if the picture stutters later.
var HIKEY = 'thirtyatrpr_graphics';
function hiStore(o){ try { if(o) localStorage.setItem(HIKEY, JSON.stringify(o)); else localStorage.removeItem(HIKEY); } catch(e){} }
function hiLoad(){ try { return JSON.parse(localStorage.getItem(HIKEY)) || {}; } catch(e){ return {}; } }
function hiSay(s){ if(s !== hi.state){ hi.state = s; if(hi.tell) hi.tell(s); } }
function hiCost(){ var t = performance.now(), px = new Uint8Array(4); paint(true); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); return performance.now() - t; }
function hiTest(){
  if(hi.want !== 'auto' || hi.ok !== null || !ready || !light) return;
  if(document.hidden || room || resting || fly || run || play){ hi.wait = setTimeout(hiTest, 1500); return; }
  var r = hiReady(); if(r === null){ hiSay('testing'); hi.wait = setTimeout(hiTest, 200); return; } if(r === false) return hiJudge(false, 0);
  hiSay('testing'); var cost = [], step = function(){
    if(hi.want !== 'auto' || !ready) return; if(document.hidden || room || fly || run || play){ hi.wait = setTimeout(hiTest, 1500); return; }
    try { cost.push(hiCost()); paint(false); } catch(e){ console.warn(e); return hiJudge(false, 0); }   // the plain picture goes back on top in the same instant
    if(cost.length >= 5 && cost[cost.length - 1] > 90) return hiJudge(false, cost[cost.length - 1]);   // clearly too much: stop early
    if(cost.length < 16) return requestAnimationFrame(step); var c = cost.slice(5).sort(function(a, b){ return a - b; }), ok = c[5] <= 15 && c[9] <= 28; if(!ok && hi.scale > .7 && c[5] < 60){ hi.scale = hi.scale > .8 ? .8 : .65; cost = []; return requestAnimationFrame(step); } hiJudge(ok, c[5]);
  }; requestAnimationFrame(step);
}
function hiJudge(ok, ms){ hi.ok = ok; hi.ms = ms; hiStore({ ok: ok, at: Date.now(), ms: Math.round(ms * 10) / 10, scale: hi.scale }); hiSwitch(); }
function hiSwitch(){
  clearTimeout(hi.wait); hi.on = false; if(!ready) return;
  if(hi.want === 'off'){ hiDrop(); hiSay('off'); return touch(); }
  if(hi.want === 'on' || hi.ok){ var r = hiReady(); if(r === null){ hiSay('testing'); hi.wait = setTimeout(hiSwitch, 200); return; } hi.on = r; hiSay(r ? 'on' : 'cannot'); return touch(); }
  if(hi.ok === false){ hiDrop(); hiSay('plain'); return touch(); }
  hi.wait = setTimeout(hiTest, 4000);
}
// While it moves, watch the real pace: first draw it a little smaller, then go back to the plain picture for a week.
function hiWatch(ms){
  if(!hi.on || ms > 400) return; hi.n = (hi.n || 0) + 1; hi.sum = (hi.sum || 0) + ms; if(hi.n < 45) return; var avg = hi.sum / hi.n; hi.n = hi.sum = 0; if(avg < 30){ hi.bad = 0; return; } if(++hi.bad < 2) return; hi.bad = 0;
  if(hi.scale > .7){ hi.scale = hi.scale > .8 ? .8 : .65; return; } if(hi.want === 'on') return;   // asked for by hand: keep it, only smaller
  hi.ok = false; hiStore({ ok: false, at: Date.now() - 23 * 864e5 }); hiSwitch();
}
function draw(quiet){
  dirty = false; if(!ready || !light) return;
  if(room){ drawRoom(); if(!quiet) onframe(); return; }
  paint(hi.on && !hi.still); if(!quiet) onframe();
}
function paint(high){
  var P0 = prog, U0 = U, Y0 = skyP, G0 = signP; matrices(); gl.clearColor(0, 0, 0, 0);
  if(high){ hiSize(); hi.turn = hi.slide && !fly && !run && !play && hi.shV === vao ? ((hi.turn < 0 || hi.turn == null ? 2 : hi.turn) + 1) % 3 : -1; if(hi.turn < 1) hiShadow(); hiMirror(); prog = hi.links.main.p; U = hi.links.main.u; skyP = hi.links.sky; signP = hi.links.sign; gl.bindFramebuffer(gl.FRAMEBUFFER, hi.T.ms.f); gl.viewport(0, 0, hi.T.ms.w, hi.T.ms.h); gl.useProgram(prog); hiCampus(U); } else gl.viewport(0, 0, cv.width, cv.height);
  try { scene(); } finally { prog = P0; U = U0; skyP = Y0; signP = G0; }
  if(high) hiFinish(null);
}
// While the time is dragged, what lies behind the cards isn't painted: the depth there is set to the nearest, so nothing passes.
var under = null;
function cover(){
  if(!under || !hi.slide || play) return; var v = gl.getParameter(gl.VIEWPORT), k = v[2] / W; gl.enable(gl.SCISSOR_TEST); gl.clearDepth(0);
  under.forEach(function(r){ var x = Math.ceil((r[0] + 5) * k), w = Math.floor((r[2] - 5) * k) - x, y = Math.ceil((H - r[3] + 5) * k), h = Math.floor((H - r[1] - 34) * k) - y;   // the card's top edge moves when its text gets shorter
     if(w > 0 && h > 0){ gl.scissor(x, y, w, h); gl.clear(gl.DEPTH_BUFFER_BIT); } });
  gl.clearDepth(1); gl.disable(gl.SCISSOR_TEST);
}
function scene(){
  gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); cover();
  drawSky(); drawStars(); drawLand(1, 3, lens(Math.max(3, Math.min(play ? 1e9 : B.foot, Math.max(6, eye[1] * .4))), 32000)); gl.clear(gl.DEPTH_BUFFER_BIT); cover(); drawLand(0, 1, VP); gl.useProgram(prog); gl.bindVertexArray(vao); shared(prog, U); gl.uniform3fv(U.uEye, eye); gl.uniform1f(U.uD, clearTo()); gl.uniform2f(U.uWind, blow[0], blow[1]); gl.uniform2f(U.uBlow, blown[0], blown[1]);
  gl.uniformMatrix4fv(U.uVP, false, VP); gl.uniform1i(U.uGlow, glow); gl.uniform3fv(U.uSun, light.dir); gl.uniform4fv(U['uWho[0]'], who());
  gl.uniformMatrix4fv(U.uM, false, new Float32Array([1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1])); gl.uniform1i(U.uMat, -1);
  gl.drawElements(gl.TRIANGLES, count, gl.UNSIGNED_INT, 0);
  var cs = Math.max(.24, Math.min(.42, cam.d * .004)); coins.forEach(function(c){ if(c.got) return; var P = place(c.x, .16, c.z, last / 260 + c.x, cs); boxAt(EX.coin, .8, 1, .22, 0, 0, 0, P); boxAt(EX.coin2, .3, .55, .26, 0, .22, 0, P); });
  if(onStage()) perform(performance.now()); else if(me.on || play) person();
  if((play || onStage()) && hi.on && !hi.still) drawGrass();
  drawSigns(); drawSheets();
  if(play){ drawLamps(); drawSpray(); }
  drawRain();
}
// The inside of a place, in its own even light, over whatever the page puts behind the canvas.
function drawRoom(){
  var one = new Float32Array([1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1]); matrices(); gl.viewport(0, 0, cv.width, cv.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  if(play && D.rooms[room].open) drawSky();
  gl.useProgram(prog); gl.bindVertexArray(vao); shared(prog, U); gl.uniform1f(U.uRoom, 1); gl.uniform1f(U.uRain, 0); gl.uniform1f(U.uNight, 0); gl.uniform3f(U.uAmb, .74, .72, .7); gl.uniform3f(U.uSunC, .42, .38, .3); gl.uniform3f(U.uSun, .42, .8, .43);
  gl.uniform3fv(U.uEye, eye); gl.uniform1f(U.uD, clearTo()); gl.uniform2f(U.uWind, 0, 0); gl.uniform2f(U.uBlow, 0, 0); gl.uniformMatrix4fv(U.uVP, false, VP); gl.uniform1i(U.uGlow, -1); gl.uniform4fv(U['uWho[0]'], who()); gl.uniformMatrix4fv(U.uM, false, one); gl.uniform1i(U.uMat, -1);
  gl.drawElements(gl.TRIANGLES, inner[room][play ? 2 : 0], gl.UNSIGNED_INT, inner[room][1]); person(D.rooms[room].me); gl.uniform1f(U.uRoom, 0);
}
function ease(t){ return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
function frame(now){
  raf = 0; if(held) return; if(!play && now - (frame.at || 0) < 12) return void kick(); frame.at = now;   // 60 a second is enough for the campus, also on a 120 Hz screen: the rest is for the page over it
  var dt = Math.max(0, Math.min(50, now - last)); last = now;
  if(play){ fly = null; off.x = off.y = 0; walk(dt); }
  if(fly){
    var t = Math.max(0, Math.min(1, (now - fly.t0) / fly.ms)), e = ease(t), a = fly.a, b = fly.b;
    if(b.follow && run){ b.x = me.x; b.z = me.z; }
    cam.x = a.x + (b.x - a.x) * e; cam.z = a.z + (b.z - a.z) * e; cam.d = a.d + (b.d - a.d) * e + Math.sin(Math.PI * e) * fly.up; cam.yaw = a.yaw + (b.yaw - a.yaw) * e; cam.pitch = a.pitch + (b.pitch - a.pitch) * e; cam.h = a.h + (b.h - a.h) * e;
    off.x = a.ox + (b.ox - a.ox) * e; off.y = a.oy + (b.oy - a.oy) * e;
    if(t >= 1) fly = null;
  }
  if(run){
    run.s += dt * run.v; me.step += dt * .017;
    var i = Math.min(run.p.length - 1, Math.floor(run.s)), n = run.p[Math.min(run.p.length - 1, i + 1)], p = run.p[i], f = Math.min(1, run.s - i);
    me.x = p[0] + (n[0] - p[0]) * f; me.z = p[1] + (n[1] - p[1]) * f;
    var g = run.p[Math.min(run.p.length - 1, i + 3)]; if(g !== p) me.a = Math.atan2(g[0] - me.x, g[1] - me.z);
    coins.forEach(function(c){ if(c.i <= run.s) c.got = true; });
    if(!fly && run.follow && !stage){ cam.x += (me.x - cam.x) * Math.min(1, dt * .006); cam.z += (me.z - cam.z) * Math.min(1, dt * .006); }
    if(run.s >= run.p.length - 1){ var d = run.done; run = null; coins = []; me.a = cam.yaw; if(d) d(); }
  }
  var act = onStage() && !calm && stage.people.some(function(q){ return q.hop || q.from && now - q.t0 < q.ms; });
  var busy = fly || run || play || act, moved = dirty || busy;
  if(!calm){
    if(busy && hi.on && !document.hidden) hiWatch(now - (frame.was || now));
    var real = Math.min(200, now - (frame.was || now)) / 1000; frame.was = now; tick += real; // Wind in metres a second. It rises to the reported gusts and falls back; a cloud block is about 167 m, and the wind up there about twice as strong.
    var sp = Math.hypot(wx.wind[0], wx.wind[1]) || .01, puff = Math.max(-.5, Math.sin(tick * .43) * .5 + Math.sin(tick * .19 + 2) * .4 + Math.sin(tick * 1.07) * .2), k = (puff > 0 ? sp + (Math.max(wx.gust || 0, sp) - sp) * Math.min(1, puff * 1.2) : sp * (1 + puff * .6)) / sp;
    for(var a2 = 0; a2 < 2; a2++){ blow[a2] = wx.wind[a2] * k; blown[a2] += blow[a2] / 3.07 * real; drift[a2] += wx.wind[a2] * 2 / 167 * real; }
    if(wx.storm){ if(now > nextFlash){ if(nextFlash) flash = 1; nextFlash = now + 7000 + Math.random() * 9000; } flash = Math.max(0, flash - real * 2.2); } else flash = nextFlash = 0;   // one soft flash, seconds apart, never a flicker
    if(wx.rain && fast && !resting && !busy){ if(real > .03) frame.late = (frame.late || 0) + 1; else frame.late = Math.max(0, (frame.late || 0) - 1); if(frame.late > 25) fast = false; }   // rain runs at full speed only where the device keeps up
    if(!busy){ slow = real * 1000 > pace + 70 ? slow + 1 : Math.max(0, slow - 1); if(slow > 14){ if(hi.on && hi.want !== 'on'){ hi.ok = false; hiStore({ ok: false, at: Date.now() - 23 * 864e5 }); hiSwitch(); } else pace = 220; slow = 0; } }   // a phone that can't keep up gets a slower sky
  }
  draw(!moved); if(fly || run || play || act) kick(); else if(!calm){ clearTimeout(timer); timer = setTimeout(kick, (wx.rain || Math.hypot(blow[0], blow[1]) > 6) && fast && !resting && !lean && pace < 100 ? 0 : pace > 100 ? pace : resting ? 90 : lean ? 46 : pace - 8); }
}
function kick(){ if(!raf && ready && !held) raf = requestAnimationFrame(frame); }
function touch(){ if(!dirty){ dirty = true; if(!fly && !run && ready) kick(); } }

/* ---- the way there: roads and paths are quick, grass is slow, walls are walls ---- */
var walls_; function fences(){ if(!walls_){ walls_ = Uint8Array.from(H0, function(v){ return v ? 1 : 0; }); (D.fenced || []).forEach(function(n){ walls_[n] = 1; }); } return walls_; }   // buildings and fences
function route(a, b){
  var nx = D.nx, N = nx * D.ny, cost = [5, 4, 2, 1, 1, 1.3, 3, 9], g = new Float32Array(N).fill(1e9), wall = fences(), from = new Int32Array(N).fill(-1), heap = [];
  var snap = function(p){ var x = Math.floor(p[0]), z = Math.floor(p[1]), best = -1, bd = 1e9; for(var j = -9; j <= 9; j++) for(var i = -9; i <= 9; i++){ var X = x + i, Z = z + j; if(X < 0 || Z < 0 || X >= nx || Z >= D.ny || H0[Z * nx + X]) continue; var d = i * i + j * j + (cost[M0[Z * nx + X]] || 1) * 1.5; if(d < bd){ bd = d; best = Z * nx + X; } } return best; };
  var s = snap(a), t = snap(b); if(s < 0 || t < 0) return null;
  var put = function(k, v){ var i = heap.length; heap.push([v, k]); while(i){ var p = (i - 1) >> 1; if(heap[p][0] <= v) break; heap[i] = heap[p]; i = p; heap[i] = [v, k]; } };
  var get = function(){ var top = heap[0], x = heap.pop(); if(heap.length){ var i = 0; for(;;){ var c = i * 2 + 1; if(c >= heap.length) break; if(c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++; if(heap[c][0] >= x[0]) break; heap[i] = heap[c]; i = c; } heap[i] = x; } return top; };
  g[s] = 0; put(s, 0); var tx = t % nx, tz = Math.floor(t / nx);
  while(heap.length){
    var q = get(), k = q[1]; if(k === t) break;
    var x = k % nx, z = (k - x) / nx; if(q[0] > g[k] + Math.hypot(x - tx, z - tz) + .01) continue;
    for(var j = -1; j <= 1; j++) for(var i = -1; i <= 1; i++){
      var X = x + i, Z = z + j; if((!i && !j) || X < 0 || Z < 0 || X >= nx || Z >= D.ny) continue;
      var n = Z * nx + X; if(wall[n] || (i && j && (wall[z * nx + X] || wall[Z * nx + x]))) continue;
      var v = g[k] + (cost[M0[n]] || 1) * (i && j ? 1.414 : 1); if(v < g[n]){ g[n] = v; from[n] = k; put(n, v + Math.hypot(X - tx, Z - tz)); }
    }
  }
  if(from[t] < 0 && t !== s) return null;
  var p = []; for(k = t; k >= 0; k = from[k]) p.unshift([k % nx + .5, Math.floor(k / nx) + .5]);
  return p.map(function(c, i){ if(!i || i === p.length - 1) return c; var a = 0, b = 0, m = 0; for(var o = -2; o <= 2; o++){ var r = p[Math.max(0, Math.min(p.length - 1, i + o))]; a += r[0]; b += r[1]; m++; } return [a / m, b / m]; });
}

var API = {
  // Before the campus data is here: open the graphics and start on the shaders, all at once and in the background where the browser can.
  warm: function(canvas){
    if(gl && gl.canvas === canvas) return true; gl = canvas.getContext('webgl2', { antialias: true, alpha: true, premultipliedAlpha: true, powerPreference: 'low-power' }); if(!gl) return false;
    if(canvas.addEventListener) canvas.addEventListener('webglcontextlost', function(){ early = null; }); early = compile(); return true;
  },
  init: function(canvas, data, opt){
    cv = canvas; D = data; calm = opt.calm; onframe = opt.onframe;
    if(!this.warm(canvas)) return false;
    M0 = unrle(D.mat, D.nx * D.ny); H0 = unrle(D.hgt, D.nx * D.ny);   // 3 m cells: walking, names, picking
    M2 = unrle(D.mat2, D.nx * D.ny * 4); H2 = unrle(D.hgt2, D.nx * D.ny * 4);   // 1.5 m cells: what is drawn
    var extra = { skin: '#e2a06f', hair: '#3a2418', shirt: '#ffcf1a', jeans: '#2b4fd0', bag: '#e8362f', coin: '#ffc81f', coin2: '#fff2a8' }, rgb = function(h){ if(h.length < 7) h = '#ffffff'; var v = parseInt(h.slice(1), 16); return [(v >> 16) / 255, (v >> 8 & 255) / 255, (v & 255) / 255]; };
    kinds = new Uint8Array(256 * 4 * 4);
    var put = function(i, row, c, a){ kinds.set(c.map(function(v){ return Math.round(v * 255); }).concat(a), (row * 256 + i) * 4); };
    D.kinds.forEach(function(k, i){ put(i, 0, rgb(k[2]), k[4]); put(i, 1, rgb(k[3]), Math.round((k[7] || 1) * 255 / 4)); put(i, 2, rgb(k[5]), 255); put(i, 3, rgb(k[6]), 255); });
    EX.rim = 16 + Math.max(0, D.kinds.findIndex(function(q){ return q[0] === 'steel'; }));
    Object.keys(extra).forEach(function(k, i){ EX[k] = 16 + 184 + i; put(184 + i, 0, rgb(extra[k]), 1); });
    var setup = function(){
      var made = early || compile(); early = null;
      var link = function(v){ var L = made[v], p = L.p, u = {}; if(!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error([gl.getProgramInfoLog(p), gl.getShaderInfoLog(L.a), gl.getShaderInfoLog(L.b)].join(' '));
        for(var i = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) - 1; i >= 0; i--){ var n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n); } return { p: p, u: u }; };
      var main = link(VS); prog = main.p; U = main.u; skyP = link(QV); rainP = link(RV); landP = link(LV); signP = link(GV); starP = link(TV); bare = gl.createVertexArray();
      prime(prog, U); hi.links = null; hi.made = hi.fail = false; hi.T = null; hi.size = '';
      gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, 256, 4, 0, gl.RGBA, gl.UNSIGNED_BYTE, kinds); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST); lampMap(); if(starList){ night.pts = points(starList.pts, 5); night.lines = points(starList.lines, 5); }
      mesh(); signs(); texH = tex(0, H2); texS = tex(1, new Uint8Array(D.nx * D.ny * 4)); peak = HT.reduce(function(a, b){ return Math.max(a, b); }, 1); shadeKey = '';
      gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE);
    };
    setup(); ready = true; setLand(around); matrices();
    // A phone may drop the drawing context in the background: build it again when it comes back.
    cv.addEventListener('webglcontextlost', function(e){ e.preventDefault(); ready = false; });
    cv.addEventListener('webglcontextrestored', function(){ rings = []; setup(); ready = true; setLand(around); if(light) shade(light.dir); hiSwitch(); kick(); });
    return true;
  },
  size: function(w, h){ W = w; H = h; dpr = Math.min(window.devicePixelRatio || 1, soft && matchMedia('(pointer:coarse)').matches ? 1 : lean ? 1.6 : 2); cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); touch(); },
  light: function(l, w, bit){ light = l; wx = w; hi.slide = !!bit; if(soft !== !!bit && ready && !play){ soft = !!bit; if(window.devicePixelRatio > 1.25 && matchMedia('(pointer:coarse)').matches) this.size(W, H); } if(ready) shade(l.dir, bit); touch(); },
  land: addLand,
  stars: function(s){ starList = s; if(ready){ night.pts = points(s.pts, 5); night.lines = points(s.lines, 5); touch(); } },
  // Where a direction on the star sphere shows on screen, if it is up and in view.
  star: function(d){ var e = light.eq, v = [0, 1, 2].map(function(i){ return e[i] * d[0] + e[3 + i] * d[1] + e[6 + i] * d[2]; }), dot = function(a){ return a[0] * v[0] + a[1] * v[1] + a[2] * v[2]; }, f = dot(B.f); return f < .2 || v[1] < .08 || dot(light.moonAt) > .993 * Math.hypot(v[0], v[1], v[2]) ? null : { x: (dot(B.r) * B.fx / f + off.x + 1) / 2 * W, y: (1 - dot(B.u) * B.fy / f - off.y) / 2 * H, up: v[1], az: Math.atan2(v[0], -v[2]) }; },
  // 'auto' tests the device, 'on' and 'off' are the visitor's own choice. tell(state) hears: testing, on, plain, off, cannot.
  graphics: function(want, tell){ if(tell) hi.tell = tell; var o = hiLoad(); hi.want = want; hi.scale = want === 'auto' && o.scale || 1; hi.bad = 0; hi.ok = want === 'auto' && o.at > Date.now() - 30 * 864e5 ? o.ok : null; hiSwitch(); return hi; },
  lean: function(){ lean = true; },
  freeze: function(on){ held = on; if(!on) kick(); },   // the Android app is moving something: keep the last picture until it stops
  under: function(l){ under = l; },   // the cards over the campus: left, top, right, bottom
  rest: function(on){ resting = on; },   // an app covers most of the scene: draw it less often
  glow: function(id){ var g = id ? D.kinds.findIndex(function(k){ return k[0] === id; }) : -1; if(g !== glow){ glow = g; touch(); } },
  far: function(){ return fly ? fly.b.d : cam.d; },   // how far back the camera is, or will be once it arrives
  // to: {x,z,d,yaw,pitch,follow}, o: where the middle of the free part of the screen is (-1..1)
  look: function(to, o, ms){
    var b = { x: to.x == null ? cam.x : to.x, z: to.z == null ? cam.z : to.z, d: to.d || cam.d, yaw: to.yaw == null ? cam.yaw : to.yaw, pitch: to.pitch == null ? cam.pitch : to.pitch, h: to.h == null ? 1.5 : to.h, ox: o.x, oy: o.y, follow: to.follow };
    if(calm || !ms){ fly = null; cam.x = b.x; cam.z = b.z; cam.d = b.d; cam.yaw = b.yaw; cam.pitch = b.pitch; cam.h = b.h; off.x = b.ox; off.y = b.oy; return touch(); }
    fly = { a: { x: cam.x, z: cam.z, d: cam.d, yaw: cam.yaw, pitch: cam.pitch, h: cam.h, ox: off.x, oy: off.y }, b: b, t0: performance.now(), ms: ms, up: to.follow ? 0 : Math.min(60, Math.hypot(b.x - cam.x, b.z - cam.z) * .25) };
    last = performance.now(); kick();
  },
  turn: function(dy, dp){ fly = null; if(run) run.follow = false; cam.yaw += dy; cam.pitch = Math.max(room ? .1 : -1.2, Math.min(1.25, cam.pitch + dp)); touch(); },
  // Slide over the ground so the spot under the fingers stays under them. dx and dy are in screen pixels.
  pan: function(dx, dy){
    if(!ready || !B) return; fly = null; if(run) run.follow = false;
    var u = 2 * cam.d / (H * B.fy), a = -dx * u, b = -dy * u / Math.max(.35, Math.sin(cam.pitch)), c = Math.cos(cam.yaw), s = Math.sin(cam.yaw), lim = function(v, lo, hi){ return Math.max(lo, Math.min(hi, v)); };
    cam.x = lim(cam.x + c * a + s * b, room ? -5 : 0, room ? 50 : D.nx); cam.z = lim(cam.z - s * a + c * b, room ? -5 : 0, room ? 42 : D.ny); touch();
  },
  zoom: function(k){ fly = null; cam.d = room ? Math.max(24, Math.min(300, cam.d * k)) : stage ? Math.max(stage.d * .45, Math.min(stage.d * 3, cam.d * k)) : Math.max(22, Math.min(900, cam.d * k)); touch(); },
  // Fingers on the campus: what was under point a goes under point b, while the map grows k times, turns by dy and tilts by dp.
  hold: function(a, b, k, dy, dp){
    if(!ready || !B) return; matrices(); var g = ground(a.x, a.y);
    if(k !== 1) this.zoom(1 / k); if(dy || dp) this.turn(dy, dp); fly = null; if(run) run.follow = false; matrices();
    var h = g && ground(b.x, b.y); if(!h) return this.pan(b.x - a.x, b.y - a.y);
    cam.x = Math.max(room ? -5 : 0, Math.min(room ? 50 : D.nx, cam.x + g[0] - h[0])); cam.z = Math.max(room ? -5 : 0, Math.min(room ? 42 : D.ny, cam.z + g[1] - h[1])); touch();
  },
  ground: function(x, y){ if(!ready) return null; matrices(); return ground(x, y); },
  // Step into a place, or back out with null. The camera that looks at the campus is kept for the way out.
  rooms: function(){ return D && D.rooms; },
  room: function(id, k, o, pitch){
    if(id && !(D.rooms && D.rooms[id])) return false; if(!id && !room) return true;
    fly = null; if(!room) outside = Object.assign({}, cam); room = id || null;
    if(room){ var c = D.rooms[id].cam; cam.x = c[0]; cam.z = c[1]; cam.d = c[2] * k; cam.yaw = c[3]; cam.pitch = pitch || c[4]; off.x = o.x; off.y = o.y; } else Object.assign(cam, outside);
    touch(); return true;
  },
  stand: function(x, z){ var p = route([x, z], [x, z]); run = null; coins = []; me.on = true; me.x = p ? p[0][0] : x; me.z = p ? p[0][1] : z; me.a = cam.yaw; touch(); },
  go: function(x, z, done, still, slow){   // still: the camera stays where it is; slow: an easy pace that someone can follow turn by turn
    var p = me.on && route([me.x, me.z], [x, z]); if(!p || p.length < 3 || calm){ this.stand(x, z); if(done) done(); return false; }
    var ms = slow ? Math.max(4000, p.length * 150) : Math.max(1400, Math.min(5200, p.length * 26)); run = { p: p, s: 0, v: (p.length - 1) / ms, follow: !still, done: done };
    coins = []; for(var i = 8; i < p.length - 3; i += 6) coins.push({ x: p[i][0], z: p[i][1], i: i });
    last = performance.now(); kick(); return ms;
  },
  inside: function(){ me.on = false; touch(); },   // through the door
  // The walk between two spots, in blocks (3.07 m each).
  way: function(a, b){ var p = route(a, b), n = 0; if(!p) return null; for(var i = 1; i < p.length; i++) n += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); return n; },
  me: me, cam: cam, project: project, pick: pick, running: function(){ return !!run; }, following: function(){ return !!run && !!run.follow; },
  // Where to stand so the camera sees you: the first open ground in front of a building.
  front: function(x, z, yaw){ var free = 0; for(var s = 0; s < 60; s++){ var X = Math.floor(x + Math.sin(yaw) * s), Z = Math.floor(z + Math.cos(yaw) * s); if(X < 1 || Z < 1 || X >= D.nx - 1 || Z >= D.ny - 1) break; free = H0[Z * D.nx + X] ? 0 : free + 1; if(free === 5) return [X, Z]; } return [x, z]; },
  roof: function(x, z, r){ r = r || 4; var h = 0; for(var j = -r; j <= r; j++) for(var i = -r; i <= r; i++) h = Math.max(h, H0[Math.max(0, Math.min(D.ny - 1, (z + j) | 0)) * D.nx + Math.max(0, Math.min(D.nx - 1, (x + i) | 0))]); return h; },
  // Put people and things on the grass, or take them away with null. Someone who was already there stays where they are.
  stage: function(s){
    if(!s){ if(stage){ stage = null; touch(); } return; } var old = {}, now = performance.now(); (stage && stage.key === s.key ? stage.people : []).forEach(function(q){ old[q.id] = q; });
    s.people.forEach(function(q, i){ var o = old[q.id]; q.ph = i * 2.3; q.t0 = o ? o.t0 : now + (q.wait || 0); q.ms = o ? o.ms : q.ms || 1; q.hop = o && (!o.pick && q.pick || s.jump) && !calm ? now : o ? o.hop : 0; if(o && (o.x !== q.x || o.z !== q.z) && !calm){ q.from = [(o.at || [o.x])[0], (o.at || [0, 0, o.z])[2]]; q.t0 = now; q.ms = Math.max(350, Math.hypot(q.x - q.from[0], q.z - q.from[1]) * 620); } else if(o) q.from = o.from; });
    s.n = (stage ? stage.n : 0) + 1; stage = s; last = performance.now(); touch(); kick();
  },
  wear: function(c){ mine_ = c; touch(); },   // your own skin
  fit: function(w, h, o){ return H * F * Math.min(1, W / H / .8) / 2 / Math.min(o.w / w, o.h / h, w < 2 ? 520 : 260); },   // how far back to stand to see something this wide and high in a free part of the screen
  heads: function(){ return onStage() ? stage.people.map(function(q){ var p = q.at || [q.x, 0, q.z], t = q.look.tall || 1, a = project(p[0], p[1] + .66 * t, p[2]), b = project(p[0], p[1], p[2]); return { id: q.id, top: a, foot: b }; }) : []; },
  redraw: touch,
  still: function(){ if(!ready || !light || play || room) return ''; draw(true); return cv.toDataURL('image/jpeg', .85); },   // this very moment as a picture
  // On foot from (x, z), or back with null. What it returns is steered from outside: mx, my, run, jump, yaw, pitch, dist, first.
  play: function(x, z, yaw, y0){   // y0: stand exactly there, at that height, if nothing is in the way
    if(x == null){ if(play){ Object.assign(cam, play.was.cam); Object.assign(off, play.was.off); glow = play.was.glow; play = null; room = null; touch(); } return null; }
    if(!ready || room) return null; fly = null; run = null; coins = []; var same = y0 != null && !meet(x, z, GIRTH, y0 + STEP, y0 + TALL).hit, lift = same ? y0 + STEP : STEP, p = same ? null : route([x, z], [x, z]), g = p ? p[0] : [x, z];
    if(!same) for(var r = 0; r < 12 && meet(g[0], g[1], GIRTH, STEP, TALL).hit; r += .25) for(var a = 0; a < 6.28; a += .5){ var q = [g[0] + Math.cos(a) * r, g[1] + Math.sin(a) * r]; if(!meet(q[0], q[1], GIRTH, STEP, TALL).hit){ g = q; break; } }
    var y = meet(g[0], g[1], GIRTH, lift, lift + TALL - STEP).floor;
    play = { x: g[0], y: y, z: g[1], eyeY: y, vx: 0, vy: 0, vz: 0, a: yaw + Math.PI, yaw: yaw, pitch: .14, dist: 1.7, gap: 1.7, step: 0, pace: 0, wide: 0, air: false, ride: false, bike: null, room: null, out: null, mx: 0, my: 0, run: false, jump: false, first: false, was: { cam: Object.assign({}, cam), off: Object.assign({}, off), glow: glow } };
    glow = -1; last = performance.now(); kick(); return play;
  },
  // Through a door on foot, and back out to where you came from.
  enter: function(id, at){
    var P = play, R = D.rooms[id]; if(!P || !R || !R.door) return false; if(P.ride) this.ride(false); P.out = P.out || { x: P.x, y: P.y, z: P.z, yaw: P.yaw }; P.room = room = id;
    var d = R.door; P.x = d[0] / ROOMY; P.z = d[1] / ROOMY; P.y = d[2] / ROOMY; P.yaw = d[3]; P.pitch = .1; if(at && !meetIn(at.x, at.z, GIRTH, at.y + STEP, at.y + TALL).hit) Object.assign(P, at);
    P.eyeY = P.y; P.a = P.yaw + Math.PI; P.vx = P.vy = P.vz = 0; P.air = false; P.gap = .4; return true;
  },
  exit: function(){ var P = play; if(!P || !P.room) return; P.room = room = null; Object.assign(P, P.out); P.out = null; P.yaw += Math.PI; P.a = P.yaw + Math.PI; P.eyeY = P.y; P.vx = P.vy = P.vz = 0; P.air = false; P.gap = .4; },
  // Straight to a place, on foot: the open spot nearest its door that you can walk away from, looking at (fx, fz).
  tp: function(x, z, fx, fz){
    var P = play; if(!P) return false; if(P.room){ P.room = room = null; P.out = null; } else if(P.ride) this.ride(false);
    var clear = function(X, Z, y){ var m = meet(X, Z, GIRTH, y + STEP, y + TALL); return m.hit ? null : m.floor; };
    var roomy = function(X, Z, y){   // small steps from here, up and down kerbs, until about 25 m away: a closed yard never gets that far
      var S = .2, seen = {}, q = [[0, 0, y]], n = 0; seen['0,0'] = 1;
      while(n < q.length && n < 9000){ var c = q[n++]; if(Math.hypot(c[0], c[1]) * S > 8) return true; for(var w = 0; w < 4; w++){ var i = c[0] + (w === 0) - (w === 1), j = c[1] + (w === 2) - (w === 3), k = i + ',' + j; if(seen[k]) continue; var f = clear(X + i * S, Z + j * S, c[2]); if(f == null) continue; seen[k] = 1; q.push([i, j, f]); } }
      return false; };
    for(var r = 0, tried = 0; r < 16 && tried < 40; r += .25) for(var a = 0, step = r ? Math.min(.8, .5 / r) : 7; a < 6.28; a += step){
      var X = x + Math.cos(a) * r, Z = z + Math.sin(a) * r, y = clear(X, Z, 0); if(y == null) continue; tried++; if(!roomy(X, Z, y)){ r += .5; break; }
      P.x = X; P.z = Z; P.y = P.eyeY = y; P.yaw = Math.hypot(X - fx, Z - fz) > .5 ? Math.atan2(X - fx, Z - fz) : P.yaw; P.a = P.yaw + Math.PI; P.pitch = .1; P.vx = P.vy = P.vz = 0; P.air = false; P.gap = .4; last = performance.now(); return true;
    }
    return false;
  },
  // Get on a cycle, or off it and leave it standing there.
  ride: function(on){
    var P = play; if(!P || P.room || P.ride === on) return; P.ride = on; if(on){ P.bike = null; return; }
    P.bike = { x: P.x, y: P.y, z: P.z, a: P.a }; P.vx = P.vz = 0; for(var i = 0; i < 8; i++){ var w = P.a + Math.PI / 2 + i * .785, x = P.x + Math.sin(w) * .22, z = P.z + Math.cos(w) * .22; if(!meet(x, z, GIRTH, P.y + STEP, P.y + TALL).hit){ P.x = x; P.z = z; break; } }
  },
  cycles: function(){ return D.cycles || []; }, stairs: function(){ return D.flight; }, others: function(l){ others = l; }, shirt: function(k){ return 16 + Math.max(0, D.kinds.findIndex(function(q){ return q[0] === k; })); },
  over: function(q, up){ var k = play && play.room ? ROOMY : 1; return project(q.x * k, (q.y + up) * k, q.z * k); },
  // The campus from above, one dot to a block.
  plan: function(){
    var c = document.createElement('canvas'), g, m, i, tone = ['#8fae5e', '#8bb35c', '#ecd9a8', '#d8d0c0', '#ecdcc0', '#e6d2b8', '#cf9a7c', '#a8a868'], hex = function(h){ var v = parseInt(h.slice(1), 16); return [v >> 16, v >> 8 & 255, v & 255]; }; c.width = D.nx; c.height = D.ny; g = c.getContext('2d'); m = g.createImageData(D.nx, D.ny);
    for(i = 0; i < M0.length; i++){ var k = M0[i], t = hex(k < 16 ? tone[k] || tone[0] : D.kinds[k - 16][2].length > 6 ? D.kinds[k - 16][2] : '#ffffff'), s = H0[i] ? .86 : 1; m.data.set([t[0] * s, t[1] * s, t[2] * s, 255], i * 4); }
    g.putImageData(m, 0, 0); g.fillStyle = '#5f9a4a'; for(i = 0; i < D.trees.length; i += 3) g.fillRect(D.trees[i], D.trees[i + 1], 1, 1); return c;
  },
  // People photographed alone in studio light, on nothing, one picture each: { look,  arms, mood, turn: the body, head: [yaw, pitch, tilt], yaw, pitch: the camera, h: how high it aims, tall: how much it takes in }.
  portraits: function(list, w, h){
    if(!ready || !light) return []; var was = { cam: Object.assign({}, cam), off: Object.assign({}, off), light: light, wx: wx, W: W, H: H, dpr: dpr }, inn = room, foot = play, st = stage, out;
    room = play = stage = null; hi.still = true; W = w; H = h; dpr = 2; cv.width = w * 2; cv.height = h * 2; off.x = off.y = 0;
    light = Object.assign({}, light, { night: 0, amb: [.76, .75, .8], sun: [.4, .36, .29], dir: [Math.sin(-.6) * .78, .55, Math.cos(-.6) * .78] }); wx = { cloud: 0, rain: 0, fog: 0, wind: [0, 0], gust: 0, storm: false };
    // In the light of an hour of the day: its colours, but never so dark or so harsh that the face is lost.
    var studio = light, relight = function(l){ light = studio; if(l){ var m = function(v){ return (v[0] + v[1] + v[2]) / 3; }, s = m(l.amb) + m(l.sun) * .6, k = Math.max(.8, Math.min(1.08, s)) / Math.max(.05, s), even = function(v){ var g = m(v); return v.map(function(x){ return (x * .68 + g * .32) * k; }); }; light = Object.assign({}, studio, { amb: even(l.amb), sun: even(l.sun) }); } gl.uniform3fv(U.uAmb, light.amb); gl.uniform3fv(U.uSunC, light.sun); };
    try { out = list.map(function(o){ var c = o.look, pic = document.createElement('canvas'); pic.width = w * 2; pic.height = h * 2; cam.x = 449; cam.z = 224; cam.yaw = 0; cam.pitch = o.pitch || .04; cam.h = 60 + o.h * .19; cam.d = o.tall * .19 * F * Math.min(1, W / H / .8) / 2;
      matrices(); VP = lens(.06, 60); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, cv.width, cv.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enable(gl.DEPTH_TEST);
      gl.useProgram(prog); gl.bindVertexArray(vao); shared(prog, U); gl.uniform3fv(U.uEye, eye); gl.uniform1f(U.uD, 260); gl.uniformMatrix4fv(U.uVP, false, VP); gl.uniform1i(U.uGlow, -1); gl.uniform3fv(U.uSun, light.dir); gl.uniform1f(U.uRoom, 1); gl.uniform2f(U.uWind, 0, 0); gl.uniform2f(U.uBlow, 0, 0);
      relight(o.light); dress(place(449, 60, 224, cam.yaw + (o.turn || 0), .19), c, { t: 1, on: true, arms: o.arms || 'calm', mood: o.mood, head: o.head || [0, 0, 0] }); gl.uniform1f(U.uRoom, 0); pic.getContext('2d').drawImage(cv, 0, 0); return pic; });
    } finally { Object.assign(cam, was.cam); Object.assign(off, was.off); light = was.light; wx = was.wx; W = was.W; H = was.H; dpr = was.dpr; room = inn; play = foot; stage = st; hi.still = false; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); draw(true); }
    return out;
  },
  // Pictures of places, drawn by the same scene in the same instant, so the visitor never sees the camera leave.
  shots: function(list, l, w, h, high, sky){
    if(!ready || !light) return []; hi.still = !high;
    var inn = room, foot = play; room = play = null;
    var play_ = stage, h_ = cam.h; stage = null; cam.h = 1.5; var was = { cam: Object.assign({}, cam), off: Object.assign({}, off), light: light, wx: wx, W: W, H: H, dpr: dpr, on: me.on, coins: coins, glow: glow }, out;
    me.on = false; coins = []; glow = -1; light = l; wx = sky || { cloud: .1, rain: 0, fog: 0, wind: [0, 0], gust: 0, storm: false }; shade(l.dir); W = w; H = h; dpr = 2; cv.width = w * 2; cv.height = h * 2; off.x = off.y = 0;
    try { out = list.map(function(v){ if(v.light){ light = v.light; wx = v.sky; shade(light.dir); } ['x', 'z', 'd', 'yaw', 'pitch'].forEach(function(k){ if(v[k] != null) cam[k] = v[k]; }); draw(true); var c = document.createElement('canvas'); c.width = w * 2; c.height = h * 2; c.getContext('2d').drawImage(cv, 0, 0); return c; }); }
    finally { Object.assign(cam, was.cam); Object.assign(off, was.off); light = was.light; wx = was.wx; W = was.W; H = was.H; dpr = was.dpr; me.on = was.on; coins = was.coins; glow = was.glow; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); shade(light.dir); room = inn; play = foot; hi.still = false; stage = play_; cam.h = h_; draw(true); }
    return out;
  }
};
API.graphics.state = function(){ return hi.state; }; return API;
})();
