# Places drawn again from Google Maps' view of 2026, one by one. Heights come from how long the shadows are, so they are close, not measured.
def on_the_ground(g):
    ground, R, build, kind = g['ground'], g['R'], g['build'], g['kind']; LAWN, ROAD, PATH = g['LAWN'], g['ROAD'], g['PATH']
    # The Central Research Facility: a tall pale block, a big metal-roofed hall beside it, lower concrete roofs in front, all in a paved yard.
    ground(LAWN, polys=[R(1980, 1086, 2086, 1203)]); ground(LAWN, polys=[R(1944, 1092, 1963, 1190)]); ground(ROAD, polys=[R(1964, 1086, 1980, 1204), R(2086, 1086, 2101, 1204)])
    ground(16 + kind('yard'), polys=[[(1986, 1092), (2078, 1092), (2078, 1188), (2085, 1200), (2074, 1200), (2069, 1191), (2011, 1191), (2014, 1202), (1986, 1202)]])
    ground(LAWN, polys=[R(1997, 1154, 2001, 1186)])
    for k, h, q in (('crfh', 3, R(2020, 1139, 2070, 1154)), ('crfh', 3, R(2040, 1105, 2070, 1154)), ('crf', 3, R(2002, 1153, 2052, 1178)), ('crf', 2, R(2050, 1158, 2059, 1178)), ('crf', 1, R(1994, 1134, 2009, 1153)), ('crf', 2, R(2008, 1139, 2021, 1153)), ('crf', 5, R(2008, 1109, 2040, 1140))): build(k, h, [q], pid='crf')

    # Round the Lecture Hall everything inside the loop road is paved, and the car parks west of it are striped concrete.
    np, mat, cover, hgt = g['np'], g['mat'], g['cover'], g['hgt']; soft = np.isin(mat, (g['GRASS'], LAWN, g['DRY'])) & (hgt == 0)
    mat[soft & (cover(polys=[[(1264, 873), (1299, 873), (1354, 917), (1386, 946), (1409, 962), (1421, 975), (1392, 1017), (1366, 1026), (1296, 1026), (1244, 972), (1238, 942), (1250, 917), (1257, 894)]]) > .5)] = 16 + kind('yard')
    mat[soft & (cover(polys=[R(1097, 880, 1212, 899), R(1044, 829, 1070, 873)]) > .5)] = 16 + kind('strips')

    # The Dining Complex stands in paving, with small green islands and a long lawn in front.
    D = lambda s: [R(1024.2 + .4609 * a, 1193.5 + .4609 * b, 1024.2 + .4609 * c, 1193.5 + .4609 * d) for a, b, c, d in (map(float, q.split(',')) for q in s.split())]
    mat[(mat != ROAD) & (hgt == 0) & (cover(polys=D('147,98,648,388 215,330,600,415')) > .5)] = 16 + kind('yard')
    m = (cover(polys=D('163,122,218,178 240,123,295,153 158,184,208,265 168,285,210,330 190,335,230,415 226,285,272,345 240,362,562,412 497,112,552,158 575,120,628,172 577,184,632,258 592,280,630,325 512,256,572,330 585,334,610,375')) > .5) & (hgt == 0); mat[m] = LAWN
    # Paving by the food court, the Workshops' front, and the strip west of the Super Academic Block where its cooling units stand.
    mat[soft & (cover(polys=[R(805, 946, 855, 969), R(855, 960, 864, 1027)]) > .5)] = 16 + kind('strips'); mat[soft & (cover(polys=[R(1094, 1193, 1312, 1206), R(1640, 990, 1672, 1108)]) > .5)] = 16 + kind('yard')

    # The car park in front of the hostels' mess: one wide sheet of concrete with dark seams. The Chemistry Block's, and the faculty flats'.
    for q in (R(523, 1007, 583, 1072), R(545, 1072, 573, 1086)): ground(16 + kind('yard'), polys=[q])
    mat[soft & (cover(polys=[R(1935, 590, 2100, 618), R(2166, 800, 2293, 818)]) > .5)] = 16 + kind('yard')
    mat[soft & (cover(polys=[R(2483, 755, 2510, 764)]) > .5)] = 16 + kind('pitch')

FLATS = lambda s: [(2202.7 + .576 * a, 138.9 + .576 * b, 2202.7 + .576 * c, 138.9 + .576 * d) for a, b, c, d in (map(float, q.split(',')) for q in s.split())]
FOOT = [[(1036, 1817), (1160, 1841), (1292, 1867)], [(1700.2, 276), (1700.2, 537)], [(1409, 452), (1409, 538)]]   # footpaths beside the roads: their edges come from these lines too
def over_the_ground(g):   # laid last, over what the older pictures showed
    R, mat, hgt, cover, kind = g['R'], g['mat'], g['hgt'], g['cover'], g['kind']; LAWN = g['LAWN']; yard = 16 + kind('yard'); np = g['np']
    on = lambda *q: (cover(polys=list(q)) > .5) & (hgt == 0)
    g['ground'](g['SAND'], polys=[[(1201, 419), (1222, 418), (1231, 425), (1266, 429), (1266, 434), (1214, 435)]]); mat[on(R(1217, 350, 1247, 371))] = 16 + kind('strips')   # a sand heap spread out, and a bare slab, on the Fest Ground
    m = (cover(lines=[(p, 6) for p in FOOT]) > .3) & (hgt == 0) & np.isin(mat, (g['GRASS'], LAWN, g['DRY'])); mat[m] = yard
    m = (cover(lines=[([(412, 1190), (411.5, 1179), (418, 1163), (474, 1103.4), (553.5, 1089), (647, 1097), (690, 1128), (703, 1163), (704, 1190), (412, 1190)], 13)]) > .5) & (hgt == 0) & ~np.isin(mat, (g['ROAD'], g['PLAZA'])); mat[m] = yard   # the lane round the big mess
    mat[on(R(390, 1080, 725, 1208)) & (mat == 16 + kind('pcross'))] = yard; mat[on(R(1555, 1224, 1765, 1252)) & np.isin(mat, [16 + kind(k) for k in ('pcream', 'pzig')])] = yard
    m = on(R(1726, 596, 1912, 608), *[R(x + a, y0, x + b, y1) for x in (2103, 2221, 2332) for a, b, y0, y1 in ((11, 34, 1373, 1385), (37, 56, 1366, 1385), (61, 83, 1373, 1385))]) & np.isin(mat, (g['GRASS'], LAWN, g['DRY'], g['ROAD'])); mat[m & (mat != g['ROAD'])] = yard   # cars by the Bose block; the yards in front of the south flats
    m = on(R(834.8, 423.6, 885, 519), R(781.5, 485.5, 803, 516)) & np.isin(mat, (g['GRASS'], LAWN, g['DRY'])); mat[m] = 16 + kind('strips')   # the AC Plant's yards
    m = on(R(1514, 267, 1580, 281)) & np.isin(mat, (g['GRASS'], LAWN, g['DRY'])); mat[m] = yard   # behind the gate: a paved bay, and the footpaths beside the avenue
    m = on(*[R(*q) for q in FLATS('290,215,560,234 290,326,560,352 290,446,560,470 290,562,560,590 635,562,840,590')]) & np.isin(mat, (g['GRASS'], LAWN, g['DRY'])); mat[m] = yard   # where the flats' cars stand
    m = on(R(2434, 1493, 2560, 1590)) & (mat == g['PLAZA']); mat[m] = yard
    m = on(R(644, 1228, 766, 1346), R(506, 1180, 614, 1199)); mat[m & (mat != g['ROAD'])] = yard
    # East of the Super Academic Block: plain paving with a few green islands, bicycle stands by the car park
    m = on(R(1920, 880, 1958, 1100)) & np.isin(mat, (g['PLAZA'], g['PATH'])); mat[m] = yard
    mat[on([(1926, 893), (1957, 893), (1958, 938), (1948, 936), (1930, 922)], [(1938, 960), (1958, 958), (1959, 984), (1946, 990), (1937, 984)])] = LAWN
    for q in (R(1975, 917, 1998, 946), R(1975, 1043, 1998, 1073)): mat[on(q)] = yard

# Trees the 2026 view shows and the older map missed: x, y, how wide. Those that would stand on a road or a wall are left out.
def trees():
    a = [(671.4 + .3226 * x, 450.3 + .3226 * y, r) for x, y, r in [(1022, 235, 10), (1066, 205, 11), (1105, 250, 10), (1062, 280, 9), (560, 555, 9), (605, 540, 10), (650, 560, 9), (690, 540, 8), (640, 600, 8), (130, 480, 8), (165, 510, 8), (235, 500, 7), (275, 505, 7), (375, 295, 5), (440, 280, 8), (490, 270, 8), (530, 285, 5), (575, 290, 5), (640, 275, 7), (675, 270, 7)] + [(x, 395, 8) for x in range(105, 390, 26)] + [(x, 388, 8) for x in range(560, 700, 26)] + [(x, 392, 5) for x in range(715, 1170, 34)]]
    b = [(2162.7 + .3226 * x, 689.4 + .3226 * y, r) for x, y, r in [(455, 180, 9), (500, 150, 7), (570, 160, 8), (632, 130, 8), (632, 170, 8), (430, 235, 8), (510, 235, 7), (580, 210, 8), (640, 270, 10), (660, 310, 10), (625, 325, 9), (460, 345, 8), (535, 345, 8), (582, 345, 7), (130, 370, 7), (300, 335, 6), (350, 370, 7), (750, 325, 9), (770, 400, 9), (830, 410, 9), (735, 95, 9), (760, 170, 9), (790, 250, 9), (690, 620, 9), (700, 680, 9), (400, 720, 9), (480, 720, 9), (220, 735, 8)] + [(832, y, 4) for y in (20, 55, 92, 128, 165, 200, 260, 318)]]
    c = [(298.6 + .3226 * x, 885.1 + .3226 * y, r) for x, y, r in [(340, 455, 8), (300, 470, 7), (372, 438, 7), (460, 300, 10), (440, 350, 10), (470, 400, 9), (690, 400, 4), (688, 450, 4), (690, 500, 4), (690, 550, 4), (745, 590, 4), (715, 605, 4), (870, 590, 6), (910, 600, 6), (950, 610, 6)]]
    d = [(2202.7 + .576 * x, 138.9 + .576 * y, r) for x, y, r in [(x, y, 6) for y in (208, 322, 440, 556) for x in range(282, 575, 26)] + [(x, y, 7) for x in (268, 570) for y in (150, 185, 270, 300, 385, 415, 500, 540)] + [(628, y, 8) for y in range(95, 470, 24)] + [(x, 92, 8) for x in range(235, 600, 24)] + [(x, 438, 8) for x in range(640, 860, 24)]
         + [(872, y, 8) for y in range(480, 620, 24)] + [(668, y, 4) for y in range(110, 400, 20)] + [(x, 404, 4) for x in range(680, 780, 24)] + [(735, 210, 9), (850, 118, 8), (970, 95, 11), (1040, 112, 9), (1072, 180, 10), (915, 310, 8), (970, 600, 12), (1110, 600, 9), (1165, 185, 9), (755, 60, 10), (70, 420, 11)] + [(x, y, 11) for x in range(950, 1178, 38) for y in (20, 55)]]
    e = [(x, y + q, 10) for x in (808, 826) for y, q in ((442, 0), (455, 3), (468, -2), (481, 2), (495, 0), (508, 1))] + [(892, 461, 11), (911, 453, 13), (908, 475, 11), (893, 496, 9), (773, 494, 9), (774, 511, 10), (816, 430, 8)]
    f = [(1696.7 + .3226 * x, 472 + .3226 * y, r) for x, y, r in [(185, 38, 7), (262, 22, 6), (320, 50, 10), (835, 50, 6), (108, 165, 7), (185, 165, 5), (232, 170, 8), (268, 168, 8), (300, 172, 7), (360, 165, 9), (412, 168, 5), (440, 168, 6), (490, 168, 5), (532, 168, 7), (598, 160, 10), (648, 162, 10), (740, 165, 5), (825, 160, 10), (873, 165, 6), (912, 165, 6), (955, 165, 5), (995, 165, 8), (1038, 165, 8), (1078, 155, 10), (1170, 150, 8)] + [(x, 108, 4) for x in range(262, 1170, 62)]]
    return a + b + c + d + e + f

np_range = lambda n: [q * 1.4 for q in range(int(n / 1.4) + 1)]

def hip(g, x0, y0, x1, y1, z, rise, over=1.2, k='sheetgrey'):   # a sheet roof that falls to all four sides
    X0, Y0, C, facet = g['X0'], g['Y0'], g['C'], g['facet']; P = lambda x, y, h: ((x - X0) / C, h, (y - Y0) / C)
    x0 -= over; y0 -= over; x1 += over; y1 += over; h = min(x1 - x0, y1 - y0) / 2; cx, cy = (x0 + x1) / 2, (y0 + y1) / 2; t = z + rise
    a, b = (P(cx, y0 + h, t), P(cx, y1 - h, t)) if y1 - y0 >= x1 - x0 else (P(x0 + h, cy, t), P(x1 - h, cy, t)); nw, ne, se, sw = P(x0, y0, z), P(x1, y0, z), P(x1, y1, z), P(x0, y1, z)
    for q in ((nw, sw, b, a), (ne, se, b, a), (nw, ne, a, a), (sw, se, b, b)) if y1 - y0 >= x1 - x0 else ((nw, ne, b, a), (sw, se, b, a), (nw, sw, a, a), (ne, se, b, b)): facet(k, list(q), (0, 1, 0))
    for u, v, o in ((nw, ne, (0, 0, -1)), (sw, se, (0, 0, 1)), (nw, sw, (-1, 0, 0)), (ne, se, (1, 0, 0))): facet('steel', [(u[0], z - .1, u[2]), (v[0], z - .1, v[2]), v, u], o)

def panels(g, x0, y0, x1, y1):   # rows of solar panels on short legs
    fine, hgt, X0, Y0, C = g['fine'], g['hgt'], g['X0'], g['Y0'], g['C']; y = y0
    while y + 2 < y1:
        z = {int(hgt[int((v - Y0) // C), int((u - X0) // C)]) for v in (y, y + 2) for u in (x0, (x0 + x1) / 2, x1)}
        if len(z) == 1 and min(z) > 1: z = float(min(z)); fine(x0, y + 1, x1, y + 2, z + .2, z + .24, 'solar'); fine(x0, y, x1, y + 1, z + .13, z + .17, 'solar'); [fine(q, y + .8, q + .2, y + 1.1, z, z + .2, 'steel') for q in (x0 + .5, x1 - .7)]
        y += 3.1

def ac_plant(g):   # Twelve big fans in three blocks on a steel frame along the west half of its roof, bare frames north of them, pipes between; beside it a yard and the transformers. From Google's 2026 picture; how high things stand is a guess.
    fine = g['fine']; Z = 1.
    fine(844.6, 438.5, 868.8, 508.3, Z, Z + .1, 'concrete')
    for y in (459.3, 475.8, 491.9):
        fine(848, y, 861.4, y + 13.2, Z + .3, Z + 1.05, 'lines'); fine(847.8, y + .6, 861.6, y + 12.6, Z + .42, Z + .8, 'steel')
        for a in (0, 6.6):
            for b in (0, 6.5): fine(848.9 + a, y + 1 + b, 853.9 + a, y + 5.9 + b, Z + 1.05, Z + 1.22, 'steel'); fine(849.5 + a, y + 1.6 + b, 853.3 + a, y + 5.3 + b, Z + 1.2, Z + 1.235, 'kdark'); fine(851.1 + a, y + 1.7 + b, 851.7 + a, y + 5.2 + b, Z + 1.235, Z + 1.25, 'steel'); fine(849.6 + a, y + 3.2 + b, 853.2 + a, y + 3.8 + b, Z + 1.235, Z + 1.25, 'steel')
        for x in (848.2, 860.8):
            for q in (.3, 12.4): fine(x, y + q, x + .5, y + q + .5, Z + .1, Z + .3, 'kdark')
    for x in (845.2, 849.6, 854, 858.4, 862.8): fine(x, 439.4, x + .4, 457.4, Z + .66, Z + .74, 'steel'); [fine(x, y, x + .4, y + .4, Z + .1, Z + .7, 'steel') for y in (439.4, 448, 457)]
    for y in (439.4, 443.8, 448.2, 452.6, 457): fine(845.2, y, 863.2, y + .4, Z + .6, Z + .66, 'steel')
    for x, w in ((864.4, .9), (866, .7)): fine(x, 441, x + w, 506, Z + .34, Z + .34 + w * .16, 'kblue' if w > .8 else 'steel')
    for y in range(462, 506, 6): fine(861.4, y, 866, y + .6, Z + .4, Z + .5, 'steel')
    for q in (859.5, 866.5, 873.5): fine(q, 426, q + 5.2, 432, .06, .72, 'steel'); fine(q + .8, 427, q + 4.4, 431, .72, .75, 'kdark')
    for y in (491.5, 501.5): fine(784.5, y, 797.5, y + 5, .06, .56, 'dstone'); fine(786, y + 1, 796, y + 4, .56, .7, 'steel'); [fine(787.5 + 3 * n, y + 2.2, 788.1 + 3 * n, y + 2.8, .7, .95, 'kdark') for n in range(3)]   # two transformers behind a fence
    g['barrier']([(781.5, 485.5), (803, 485.5), (803, 516), (781.5, 516), (781.5, 485.5)], (.3, .6), (.33, .63), 'steel', .06, (7, 0, .68, 'steel'), ((792, 516, 5),))

def cooler(g, x, y):   # one big cooling unit with its fan
    fine = g['fine']; fine(x, y, x + 4.2, y + 4.6, .12, .72, 'fan'); fine(x - .08, y + .4, x + 4.28, y + 4.2, .2, .5, 'kdark'); fine(x + .8, y + 1, x + 3.4, y + 3.6, .72, .77, 'kdark')

def on_the_roofs(g):   # what stands on flat concrete roofs: stair rooms, water tanks, rows of air conditioners, pipes. Where each one is, is made up.
    import random
    np, hgt, mat, fine, X0, Y0, C, names = g['np'], g['hgt'], g['mat'], g['fine'], g['X0'], g['Y0'], g['C'], g['names']; rnd = random.Random(7); n = 0
    flat = [16 + i for i, k in enumerate(names) if k[0] in ('cse', 'ee', 'me', 'chem', 'crf', 'satluj', 'beas', 'chenab', 'brahma', 'chint', 'raavi', 'mess1', 'mess2', 'home', 'visitor', 'util', 'lib') and k[3] not in ('#8d989d',)]
    free = np.isin(mat, flat) & (hgt >= 2); low = hgt * 4.
    for q in ((609, 790, 623, 843), (736, 787, 752, 842), (467, 809, 481, 846)): panels(g, *q)
    for d in g['decks']:
        a, b, c, e = int(d[0] // 4), int(d[1] // 4), int(np.ceil(d[2] / 4)), int(np.ceil(d[3] / 4)); w = low[max(b, 0):e, max(a, 0):c]
        if w.size and d[5] > w.min() + .5: free[max(b, 0):e, max(a, 0):c] = False
    for j, i in rnd.sample([(j, i) for j, i in zip(*np.nonzero(free))], int(free.sum())):
        if not free[j - 1:j + 2, i - 1:i + 2].all() or np.ptp(hgt[j - 1:j + 2, i - 1:i + 2]): continue
        if rnd.random() > .8: free[j, i] = False; continue
        free[j - 2:j + 3, i - 2:i + 3] = False; x, y, z, q = X0 + i * C, Y0 + j * C, float(hgt[j, i]), rnd.random(); n += 1
        if q < .22: fine(x - 1, y, x + 7, y + 6, z, z + .85, 'cream'); fine(x - 1.4, y - .4, x + 7.4, y + 6.4, z + .85, z + .92, 'concrete'); fine(x + 2, y + 5.95, x + 4, y + 6.1, z, z + .68, 'kdark')
        elif q < .5:
            for r in range(rnd.choice((1, 2, 2, 3))): u = x + r * 3.4 - 2; fine(u, y + 1, u + 2.6, y + 3.6, z + .16, z + .68, 'kdark' if q < .3 else 'lines'); fine(u + .7, y + 1.7, u + 1.9, y + 2.9, z + .68, z + .74, 'kdark'); fine(u + .1, y + 1.1, u + 2.5, y + 3.5, z, z + .16, 'concrete')
        elif q < .8:
            for r in range(rnd.choice((3, 4, 5))): v = y + r * 1.9 - 3; fine(x + 1, v, x + 1.7, v + 1.5, z + .08, z + .34, 'lines'); fine(x + 1.7, v + .25, x + 1.75, v + 1.2, z + .11, z + .31, 'kdark')
            fine(x + .5, y - 4, x + .65, y + 7, z + .04, z + .08, 'steel')
        else: fine(x - 5, y + 2, x + 9, y + 2.2, z + .06, z + .12, 'steel'); fine(x + 2, y - 4, x + 2.2, y + 8, z + .06, z + .12, 'steel')
    print('roof things', n)

def on_the_grass(g):
    fine, deck = g['fine'], g['deck']
    for q in ((1192, 1166, 1222, 1196), (1228, 1112, 1258, 1196), (1264, 1094, 1294, 1196)): hip(g, *q, 2.04, .62)
    for n in range(6):   # little round vents along the longest one
        for x in (1271.5, 1286): y = 1108 + n * 15; fine(x - .5, y - .5, x + .5, y + .5, 2.2, 2.62, 'steel')
    ac_plant(g); z = 2.1   # on the big mess's roof: two sunk strips, two stair rooms, the joint across it
    for q in ((489, 1156.7, 516, 1163), (600, 1154.5, 631, 1161.5)): fine(*q, z, z + .16, 'concrete'); fine(q[0] + .8, q[1] + .8, q[2] - .8, q[3] - .8, z + .16, z + .175, 'kdark')
    for q in ((496, 1140.5, 505, 1151.5), (508, 1144, 517, 1150), (606, 1140, 616, 1150)): fine(*q, z, z + .8, 'plaster'); fine(q[0] - .4, q[1] - .4, q[2] + .4, q[3] + .4, z + .8, z + .86, 'concrete')
    for x, k in ((1782, 'lines'), (1788, 'lines'), (1797, 'steel'), (1802, 'lines'), (1808, 'lines'), (1821, 'lines'), (1832, 'lines'), (1775, 'kdark')): g['car'](x, 597, k)
    for x, y, k in ((2121, 1375, 'lines'), (2172, 1375, 'steel'), (2239, 1375, 'lines'), (2290, 1375, 'lines'), (2297, 1375, 'kred'), (2350, 1375, 'steel'), (2399, 1375, 'lines')): g['car'](x, y, k)
    for q in ((838, 1150, 868, 1176), (926, 1150, 950, 1176), (996, 1150, 1021, 1176)): panels(g, *q)
    for n in range(7): cooler(g, 1649.5, 1007 + n * 8.2 + (n > 3) * 4); cooler(g, 1655.5, 1007 + n * 8.2 + (n > 3) * 4)
    for x, y, k in ((398, 338, 'lines'), (410, 338, 'steel'), (425, 338, 'lines'), (448, 338, 'kred'), (330, 338, 'lines'), (322, 458, 'lines'), (470, 458, 'lines'), (482, 458, 'steel'), (520, 458, 'lines'), (395, 574, 'lines'), (418, 574, 'lines'), (431, 574, 'steel'), (505, 574, 'lines'), (655, 574, 'lines'), (740, 574, 'steel'), (780, 574, 'lines')): g['car'](2202.7 + .576 * x, 138.9 + .576 * y - 5, k)
    fine(2803, 1608, 2832, 1637, 0, .16, 'slab'); fine(2809, 1614, 2826, 1631, .16, .2, 'pitch'); g['hut'](2786, 1657, 2826, 1675, 1, 'cream', 'sheetgrey'); g['hut'](2855, 1651, 2875, 1670, 1, 'cream', 'sheetgrey')
    import groundwork   # between the farmers' plots run low ridges with weeds on them
    for k, t, p in groundwork.FIELDS:
        a, b, c, d = p[0][0], p[0][1], p[2][0], p[2][1]
        for x0, y0, x1, y1 in ((a, b, c, b), (a, b, a, d)): fine(max(x0, g['X0']) - .5, max(y0, g['Y0']) - .5, x1 + .5, y1 + .5, 0, .07, 'ridge')
    for q in range(1, 7): fine(523 + q * 8.6 - .3, 1008, 523 + q * 8.6 + .3, 1071.6, 0, .03125, 'kdark')
    for n in range(4): fine(564, 955 + n * 7.4, 586, 959.4 + n * 7.4, 0, .66, 'sheetgrey'); fine(565, 954.7 + n * 7.4, 585, 955 + n * 7.4, .12, .5, 'kdark')
    for n in range(3): fine(782, 484 + n * 10.5, 800, 489.5 + n * 10.5, 0, .7, 'sheetgrey'); fine(783, 489.5 + n * 10.5, 799, 489.8 + n * 10.5, .12, .5, 'kdark')
    for x, k in ((2177, 'lines'), (2188, 'steel'), (2221, 'lines'), (2230, 'lines'), (2239, 'kred'), (2248, 'lines'), (2256, 'steel'), (2287, 'lines')): g['car'](x, 804, k)
    for x, y in ((1977, 919), (1977, 936), (1977, 1045), (1977, 1062)):   # stands with bicycles' wheels between low bars
        fine(x, y, x + 17, y + .3, .22, .26, 'steel'); [fine(x + q, y - .6, x + q + .12, y + .9, 0, .24, 'steel') for q in np_range(17)]
    b = g['barrier']; b([(1321, 1903), (1441, 1903), (1441, 2055), (1321, 2055), (1321, 1903)], (.3, .75, 1.2), (.33, .78, 1.23), 'kdark', .06, (10, 0, 1.25, 'steel'), ((1387, 1903, 7), (1441, 1976, 7), (1321, 1940, 6)))
    g['hut'](1489, 1908, 1507, 1919, .9, 'cream', 'lines')
    fine(2071.5, 1106, 2078, 1150, 0, .12, 'slab')   # three big air-cooling units on a plinth east of the hall
    for y in (1108, 1118.8, 1129.4):
        fine(2072, y, 2076.8, y + 5.4, .16, .8, 'lines'); fine(2071.9, y + .5, 2076.9, y + 4.9, .26, .56, 'kdark')
        for q in (.6, 3): fine(2073.2, y + q, 2075.6, y + q + 1.8, .8, .84, 'kdark')
    fine(1993.6, 1141.5, 1999.6, 1151, 0, .95, 'lines'); fine(1995, 1142.6, 1998.4, 1149.8, .95, .99, 'kdark')
    for x0, y0, x1, y1, z in ((2002, 1155, 2006, 1158, 3), (2012, 1156, 2014, 1161, 3), (2046, 1168, 2049, 1171, 3), (2030, 1134, 2033, 1137, 5), (2018, 1130, 2024, 1133, 5)): fine(x0, y0, x1, y1, z, z + .3, 'lines')
