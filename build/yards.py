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
    m = on(R(834.8, 423.6, 885, 519), R(781.5, 485.5, 803, 516)) & np.isin(mat, (g['GRASS'], LAWN, g['DRY'])); mat[m] = 16 + kind('yard')   # the AC Plant's yards
    m = on(R(1514, 267, 1580, 281)) & np.isin(mat, (g['GRASS'], LAWN, g['DRY'])); mat[m] = yard   # behind the gate: a paved bay, and the footpaths beside the avenue
    m = on(*[R(*q) for q in FLATS('290,215,560,234 290,326,560,352 290,446,560,470 290,562,560,590 635,562,840,590')]) & np.isin(mat, (g['GRASS'], LAWN, g['DRY'])); mat[m] = yard   # where the flats' cars stand
    m = on(R(2434, 1493, 2560, 1590)) & (mat == g['PLAZA']); mat[m] = yard
    m = on(R(644, 1228, 766, 1346), R(506, 1180, 614, 1199)); mat[m & (mat != g['ROAD'])] = yard
    # The bus stand by the Chemistry Block: plain concrete in bays, between narrow planted strips; and the small paved places in the green south of the departments
    m = on(R(841, 634, 944, 800)) & (mat == g['PLAZA']); mat[m] = yard
    for y in (662, 698, 734, 770): mat[on(R(848, y, 932, y + 6)) & (mat == yard)] = LAWN
    m = on(R(944, 713, 969, 723), *[R(*q) for q in ((1002, 817, 1018, 827), (1050, 815, 1066, 826), (1094, 815, 1110, 832), (1134, 815, 1149, 831), (2007, 792, 2023, 811), (2049, 791, 2062, 811))]) & np.isin(mat, (g['GRASS'], LAWN, g['DRY'])); mat[m] = yard
    grow = (g['GRASS'], LAWN, g['DRY'], 16 + kind('pcross'), 16 + kind('pzig'), g['PLAZA'], g['PATH']); strips = 16 + kind('strips'); lay = lambda k, *q: mat.__setitem__(on(*q) & np.isin(mat, grow), k)
    # Brahmaputra's cycles stand on concrete under the trees; rough green growth beyond the old wall to the west
    m = on([(348.7, 1114.6), (395.5, 1116), (387.4, 1147), (366.5, 1187), (340.6, 1187), (313, 1179), (337, 1137)]) & np.isin(mat, (g['GRASS'], LAWN, g['DRY'])); mat[m] = yard
    m = on([(-66, 935), (26, 936), (20, 1250), (14, 1352), (-66, 1308)]) & np.isin(mat, (g['GRASS'], LAWN, g['DRY'])); mat[m] = 16 + kind('wild')
    # The boys' hostels and Brahmaputra: slabs in the courts, the paved turning place on the hostel road with its round bed
    m = on([(170, 772), (182, 772), (183, 802), (171, 802)], R(497, 922, 548, 956), R(508, 961, 545, 968)) & np.isin(mat, (g['GRASS'], LAWN, g['DRY'], 16 + kind('pcross'))); mat[m] = yard
    mat[on([(527.6 + 13 * np.cos(q), 938.4 + 8 * np.sin(q)) for q in np.arange(0, 6.28, .4)]) & (mat == yard)] = LAWN
    station_ground(g); mat[on(R(1090, 1194, 1346, 1207)) & np.isin(mat, (g['GRASS'], LAWN, g['DRY'], g['PATH'], g['PLAZA']))] = yard   # and concrete in front of all the workshops
    for q in (R(1384, 895, 1400, 919), R(1408, 944, 1424, 962), R(1270, 1016, 1283, 1036)): mat[on(q) & np.isin(mat, (g['GRASS'], LAWN, g['DRY']))] = 16 + kind('strips')   # slabs on the Lecture Halls' lawns
    # The Super Academic Block's south front (Google at 75 m): paving, three lawns with curved corners, one under the stair tower
    m = on(R(1626, 1140, 1964, 1207)) & np.isin(mat, (g['GRASS'], LAWN, g['DRY'], g['PATH'], g['PLAZA'], 16 + kind('pcross'), 16 + kind('pzig'), 16 + kind('pstone'))); mat[m] = yard
    mat[on([(1683.6, 1179), (1688, 1170), (1696.5, 1164.6), (1746.5, 1160.7), (1757, 1164), (1761, 1172), (1761, 1188.8), (1756.2, 1201.7), (1686.8, 1204.9), (1682.5, 1195)], [(1800.4, 1177), (1806.4, 1168.4), (1820.2, 1162.4), (1844.4, 1161.5), (1844.4, 1176), (1873.8, 1176.2), (1898, 1199.5), (1803, 1204.7)],
        [(1906.6, 1171.9), (1910, 1161.5), (1925.6, 1149.4), (1949, 1148.6), (1962.8, 1162.4), (1963.3, 1198.7), (1960, 1203.9), (1929, 1204.7), (1922, 1197.8), (1911.8, 1184)]) & (mat != g['ROAD'])] = LAWN
    for q in (R(2154, 840, 2160, 1062),): mat[on(q) & (mat != g['ROAD'])] = yard   # the plain lane west of the residences
    lay2 = np.isin(mat, (g['GRASS'], LAWN, g['DRY'])); mat[on(R(2649, 878, 2666, 936)) & lay2] = 16 + kind('courtd')
    # The Director's house: the forecourt with its round bed, the garden walk. The Visitors' Hostel's turning circle, the flats' car park.
    ring_ = lambda x, y, r: [(x + r * np.cos(q), y + r * np.sin(q)) for q in np.arange(0, 6.28, .3)]
    lay(yard, R(2110, 409, 2132, 494), R(2128, 407, 2191, 426), R(2130, 474, 2164, 494)); mat[on(ring_(2134, 455, 11), R(2125, 433, 2145, 455)) & (hgt == 0)] = LAWN
    lay(yard, ring_(2157, 211, 16), R(2160, 205, 2246, 219), R(2174, 219, 2240, 236), R(2372, 204, 2520, 230), R(2247, 187, 2290, 204), R(2262, 204, 2275, 214)); mat[on(ring_(2157, 211, 4.6))] = LAWN
    m = on(R(2372, 256, 2515, 276)) & (mat == yard); mat[m] = LAWN   # grass and a hedge where a car park was drawn on the wrong side
    lay(g['DRY'], R(2470, 512, 2760, 850))
    # Round Chintpurni and its food places, from Google's 2026 pictures taken at 75 m: concrete right up to the hostel's walls with a few planted beds
    # on its east, one bare court, striped slabs in front of Burger House and down both sides of the lawn there, and dry ground to the south.
    lay(LAWN, R(560, 860, 910, 1034)); lay(g['DRY'], R(604, 862, 668, 892), R(660, 1032, 700, 1040))
    lay(yard, R(611, 909, 748, 1035), R(604, 892, 748, 909), R(667, 858, 707, 900), R(733, 1019, 806, 1027), R(802, 911, 806, 1027), R(847, 872, 895, 886), R(1335, 824, 1361, 837), [(408, 760), (423, 760), (424, 789), (409, 789)])
    mat[on(R(657, 950, 693, 990))] = LAWN; mat[on(R(794, 911, 803, 1020)) & (mat != g['ROAD'])] = LAWN
    lay(LAWN, R(725, 914, 734, 947), R(725, 972, 734, 997), R(725, 1002, 734, 1015), R(748, 909, 751, 1020))
    lay(strips, R(816, 889, 882, 899), R(804, 948, 856, 970), R(804, 970, 815, 1027), R(855, 966, 864, 1008), R(742, 1027, 840, 1037), R(870, 899, 881, 938), R(870, 928, 896, 962), R(826, 893, 843, 909), R(878, 980, 891, 1001), R(878, 1020, 895, 1036), R(866, 832, 891, 848), R(583, 1032, 598, 1042), R(1100, 866, 1252, 891), R(1262, 820, 1281, 838))
    lay(LAWN, R(847, 854, 864, 872), R(882, 901, 895, 928), R(881, 962, 896, 980), R(881, 1001, 896, 1020), R(865, 940, 876, 1022))
    mat[on([(592, 1052), (740, 1050), (725, 1066), (690, 1088), (600, 1080)]) & np.isin(mat, (g['GRASS'], LAWN))] = g['DRY']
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
    h = [(839.2 + .3226 * x, 624.2 + .3226 * y, r) for x, y, r in [(125, 130, 9), (120, 215, 10), (215, 130, 7), (290, 110, 11), (288, 200, 8), (210, 312, 13), (285, 318, 15), (125, 285, 9), (225, 430, 15), (292, 510, 15), (130, 440, 6), (112, 540, 7), (35, 440, 7), (45, 570, 10), (90, 575, 9), (165, 575, 8), (235, 580, 8), (360, 580, 10), (380, 180, 4), (378, 290, 4), (378, 350, 5), (375, 460, 4), (640, 560, 9), (925, 445, 6),
        (740, 575, 4), (870, 575, 4), (900, 575, 4), (180, 650, 4), (240, 650, 4), (315, 650, 4), (355, 650, 4), (460, 650, 4)]]
    i = [(1827.2 + .3226 * x, 646 + .3226 * y, r) for x, y, r in [(455, 365, 10), (825, 295, 8), (740, 440, 9), (540, 435, 6), (620, 435, 5), (880, 130, 10), (870, 230, 7), (872, 300, 8), (875, 370, 9), (878, 400, 7), (865, 490, 8), (390, 510, 14), (440, 600, 9), (560, 590, 10), (600, 605, 9), (780, 595, 13), (680, 620, 9), (1000, 180, 9), (1000, 250, 10), (1000, 320, 11), (960, 400, 13), (1000, 440, 12), (930, 470, 9), (1010, 640, 9), (900, 640, 12), (1090, 110, 14), (1140, 130, 13)]]
    j = [(212.8 + .3226 * x, 624.2 + .3226 * y, r) for x, y, r in [(110, 95, 9), (105, 135, 7), (108, 175, 6), (115, 230, 6), (118, 280, 6), (135, 350, 7), (142, 400, 9), (150, 440, 5), (155, 480, 7), (205, 485, 9), (218, 440, 6), (215, 385, 10), (225, 325, 9), (232, 270, 6), (235, 210, 5), (240, 160, 6), (243, 110, 10), (170, 95, 5), (450, 390, 9), (445, 430, 9), (440, 470, 10), (440, 520, 7), (430, 570, 7), (405, 620, 8), (120, 560, 5), (130, 640, 6), (575, 700, 9), (45, 270, 9),
        (20, 25, 6), (75, 30, 8), (150, 22, 9), (230, 30, 8), (300, 40, 7), (375, 30, 9)]]
    A, B, C_, D = [(lambda x, y, r, u=u, v=v: (u + .1728 * x, v + .1728 * y, r)) for u, v in ((529.4, 831.4), (719.4, 831.4), (529.4, 956.4), (719.4, 956.4))]   # places on the four 75 m pictures
    k = [A(*q) for q in [(290, 185, 9), (375, 185, 9), (515, 170, 10), (610, 240, 11), (650, 290, 8), (740, 225, 9), (545, 335, 7), (335, 400, 14), (120, 690, 10), (150, 740, 8), (1060, 135, 6), (1120, 120, 6), (1210, 150, 5), (1265, 300, 8), (110, 60, 10), (90, 150, 11), (150, 230, 12), (90, 290, 11), (780, 35, 9), (850, 60, 9), (1005, 60, 10), (465, 540, 4), (460, 650, 4), (460, 730, 4), (360, 540, 5), (365, 780, 5)]]
    k += [B(*q) for q in [(180, 300, 11), (190, 165, 6), (260, 185, 9), (320, 175, 9), (540, 290, 7), (525, 395, 10), (785, 310, 9), (970, 290, 8), (995, 340, 5), (990, 400, 5), (950, 480, 5), (945, 520, 5), (985, 500, 5), (880, 470, 4), (882, 545, 4), (880, 600, 4), (795, 600, 7), (830, 615, 7), (860, 730, 10), (800, 760, 7), (870, 790, 10), (985, 640, 5), (960, 790, 5), (990, 820, 5)] + [(x, y, 9) for x, y in ((445, 520), (470, 580), (440, 610), (475, 640), (445, 690), (450, 740))]]
    k += [C_(x, 478 if n % 2 else 505, 9) for n, x in enumerate(range(415, 890, 24))] + [C_(x, 475 if n % 2 else 500, 9) for n, x in enumerate(range(925, 1225, 24))] + [C_(*q) for q in [(485, 140, 8), (410, 300, 8), (370, 275, 5), (520, 640, 6), (530, 690, 6), (290, 690, 8), (310, 600, 4), (315, 545, 4), (400, 690, 6), (1155, 640, 5), (1120, 680, 5), (1070, 700, 5), (700, 770, 5), (760, 810, 7), (480, 720, 4), (570, 720, 4)]]
    k += [D(*q) for q in [(460, 160, 9), (440, 200, 9), (465, 250, 9), (450, 300, 9), (465, 345, 8), (400, 430, 7), (740, 400, 14), (800, 440, 15), (760, 490, 13), (860, 430, 14), (900, 390, 11), (830, 350, 11), (880, 480, 12), (870, 130, 6), (870, 220, 6), (885, 300, 5), (880, 170, 5), (950, 90, 5), (985, 60, 5), (960, 310, 5), (1000, 340, 5), (515, 520, 7), (520, 575, 8), (515, 680, 8), (520, 740, 8), (518, 800, 8)]]
    U, V = [(lambda x, y, r, u=u, v=v: (u + .2535 * x, v + .2535 * y, r)) for u, v in ((-31.3, 679.4), (229.7, 875))]
    l = [U(*q) for q in [(305, 235, 7), (275, 420, 9), (290, 445, 8), (275, 520, 8), (320, 600, 6), (235, 700, 8), (245, 770, 7), (80, 610, 11), (615, 320, 5), (615, 375, 5), (612, 435, 5), (605, 480, 4), (840, 430, 7), (860, 500, 6), (790, 290, 9), (530, 725, 6), (715, 745, 4), (785, 745, 4), (842, 735, 5), (880, 650, 5), (600, 690, 4), (545, 660, 4), (1140, 590, 6), (1145, 500, 5), (1085, 230, 7), (1115, 340, 5), (935, 705, 6), (595, 640, 4), (890, 700, 4), (360, 800, 7), (960, 790, 8), (875, 790, 6)]]
    G, H = [(lambda x, y, r, u=u, v=v: (u + .3226 * x, v + .3226 * y, r)) for u, v in ((-131.5, 1084.8), (260, 1063))]
    l += [G(*q) for q in [(715, 160, 11), (700, 510, 10), (925, 515, 9), (1210, 530, 7), (570, 460, 8), (572, 500, 8), (210, 350, 11), (330, 430, 11), (300, 480, 9), (260, 330, 8), (240, 250, 9), (400, 500, 8), (380, 560, 8), (290, 560, 7), (420, 330, 6), (430, 620, 8), (640, 220, 6), (760, 300, 7), (755, 380, 8), (770, 230, 6)]]
    l += [H(*q) for q in [(330, 440, 9), (350, 500, 9), (430, 500, 10), (400, 560, 10), (580, 480, 8), (620, 510, 10), (840, 480, 9), (890, 490, 10), (1040, 470, 12), (1010, 550, 13), (1060, 520, 12), (1185, 490, 10), (1165, 540, 8), (1240, 480, 9), (315, 560, 9), (440, 560, 10), (345, 185, 11), (385, 90, 9), (300, 220, 7), (355, 260, 10), (330, 290, 8), (260, 370, 6), (420, 240, 10), (470, 190, 9), (425, 290, 9), (415, 330, 9), (500, 240, 7), (360, 370, 8)]]
    l += [V(*q) for q in [(640, 700, 8), (700, 750, 8), (780, 640, 9), (690, 640, 7), (740, 700, 8), (670, 810, 7), (790, 760, 8), (735, 800, 7), (1120, 90, 8), (1190, 130, 9), (1205, 70, 8), (1060, 200, 8), (975, 345, 8), (1065, 340, 9), (870, 440, 13), (930, 440, 11), (850, 560, 9), (870, 590, 8), (1000, 490, 12), (960, 590, 9), (900, 650, 8), (820, 800, 9), (1150, 610, 6), (1185, 515, 6), (1145, 660, 5), (1145, 700, 5), (1145, 740, 5), (1175, 240, 7), (1230, 435, 4), (245, 590, 7), (540, 380, 4), (490, 395, 4), (440, 370, 4), (680, 490, 5), (740, 530, 5), (240, 400, 4), (205, 460, 4), (185, 530, 4), (150, 590, 4), (110, 650, 4)]]
    W = lambda x, y, r: (1247.9 + .3226 * x, 845.6 + .3226 * y, r)
    l += [W(*q) for q in [(390, 560, 14), (340, 575, 12), (445, 565, 11), (480, 650, 14), (400, 760, 15), (445, 720, 12), (365, 730, 11), (200, 745, 9), (165, 680, 7), (300, 120, 5), (270, 100, 4), (335, 140, 4), (560, 235, 4), (590, 200, 4), (800, 430, 5), (775, 545, 6), (775, 615, 5), (1135, 560, 7), (1135, 640, 7), (1135, 700, 7)]]
    E_ = lambda x, y, r: (1956.3 + .3226 * x, 802.2 + .3226 * y, r)
    l += [E_(*q) for q in [(500, 175, 11), (590, 325, 13), (575, 345, 9), (525, 385, 9), (560, 495, 11), (552, 640, 11), (560, 590, 10), (545, 680, 9), (600, 180, 8), (610, 215, 6), (655, 425, 8), (585, 720, 6), (620, 715, 6), (560, 130, 8), (470, 135, 9)]] + [(2104, y, 3) for y in range(886, 1060, 8)]
    F_ = lambda x, y, r: (2347.7 + .3226 * x, 802.2 + .3226 * y, r)
    l += [F_(*q) for q in [(795, 240, 14), (780, 270, 10), (915, 365, 9), (1015, 270, 10), (1015, 310, 10), (1025, 350, 11), (1020, 395, 11), (1105, 445, 7), (1108, 475, 6), (1155, 165, 7), (660, 315, 4)]]
    J_ = lambda x, y, r: (2235.9 + .3226 * x, 84.8 + .3226 * y, r); K_ = lambda x, y, r: (2093.8 + .2535 * x, 38.1 + .2535 * y, r); I_ = lambda x, y, r: (2347.7 + .3226 * x, 432.6 + .3226 * y, r)
    l += [J_(*q) for q in [(425, 140, 8), (410, 190, 5), (415, 255, 9), (598, 205, 6), (600, 238, 6), (670, 160, 9), (675, 195, 8), (765, 185, 7), (820, 190, 6), (710, 245, 6), (787, 250, 6), (520, 270, 8), (985, 180, 15), (985, 235, 16), (1240, 270, 10), (1250, 185, 12), (240, 110, 10), (170, 120, 8), (220, 65, 5), (640, 200, 3), (637, 240, 3), (485, 158, 3), (370, 158, 3), (833, 95, 4), (1130, 60, 5), (1072, 335, 4), (1125, 333, 4), (1160, 333, 5), (1202, 550, 9), (875, 455, 6), (920, 455, 5)]] + [J_(x, 312, 8) for x in range(400, 970, 34)]
    l += [K_(*q) for q in [(865, 330, 12), (790, 340, 9), (855, 262, 7), (985, 490, 7), (980, 560, 9), (1090, 520, 10), (1235, 530, 11), (1110, 370, 8), (1085, 425, 6), (885, 720, 11), (740, 715, 8), (585, 735, 9), (345, 750, 9), (335, 610, 7), (262, 470, 7), (520, 325, 5), (570, 345, 6), (720, 360, 6), (1200, 190, 5), (1095, 183, 5), (1090, 285, 5), (1218, 285, 6), (1187, 388, 4), (1037, 385, 4), (808, 235, 5), (760, 238, 4), (712, 240, 4), (668, 240, 4), (760, 185, 5), (563, 193, 4), (512, 193, 4), (465, 200, 3), (945, 235, 4), (185, 440, 4), (190, 490, 4), (192, 520, 5), (185, 575, 6), (220, 590, 5)]] + [K_(x, 325 + x % 3 * 6, 6) for x in range(150, 410, 24)]
    l += [I_(*q) for q in [(465, 262, 4), (527, 262, 3), (567, 262, 4), (606, 258, 3), (645, 265, 4), (408, 300, 6), (408, 338, 4), (320, 435, 9), (285, 400, 9), (265, 465, 8), (240, 500, 7), (888, 368, 6), (1055, 785, 10), (235, 610, 13), (215, 700, 13), (200, 770, 12), (290, 665, 7), (300, 628, 5), (320, 595, 4), (283, 742, 6)]]
    l += [(2131, 1138, 9), (2174, 1160, 8), (2179, 1095, 7), (2250, 248, 10), (2256, 240, 10), (2264, 240, 9), (2248, 266, 10), (2256, 272, 10), (2261, 258, 9), (2280, 236, 6), (1378, 1140, 9), (1396, 1105, 8), (1398, 1198, 8), (1400, 1188, 7), (666, 1267, 5), (680, 1331, 8), (672, 1336, 9)]
    return a + b + c + l + d + e + f + h + i + j + k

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

def hostel_roofs(g):   # the boys' hostels: rows of solar water heaters, each a tilted dark panel under a white tank, and the rim and tanks of the round block between the wings (Google's 2026 pictures)
    fine, hgt, X0, Y0, C, np = g['fine'], g['hgt'], g['X0'], g['Y0'], g['C'], g['np']; up = lambda x, y: float(hgt[int((y - Y0) // C), int((x - X0) // C)])
    for x0, y0, x1, y1 in [(a + 6, b, c + 6, d) for a, b, c, d in ((76, 692, 86, 734), (106, 692, 115, 727), (183, 692, 194, 734), (211, 692, 220, 727), (59, 824, 71, 868), (83, 819, 93, 868), (207, 818, 218, 868), (231, 823, 243, 868), (316, 669, 325, 731), (340, 685, 350, 731), (292, 841, 305, 862), (316, 841, 326, 862))]:
        y = y0
        while y + 4 < y1:
            z = {up(u, v) for u in (x0 - 2, (x0 + x1) / 2, x1 + 2) for v in (y - 1, y + 5)}
            if len(z) == 1 and min(z) > 2:
                z = min(z)
                for q in range(4): fine(x0, y + 1 + q * .7, x1, y + 1.7 + q * .7, z + .42 - q * .09, z + .46 - q * .09, 'solar')
                fine(x0 - .2, y + .1, x1 + .2, y + 1, z + .38, z + .6, 'lines')
                for u in (x0 + .5, x1 - .8): fine(u, y + .3, u + .3, y + .6, z, z + .38, 'steel')
            y += 6.1
    for cx, cy, a, b in ((158, 717, 15, 17), (390, 710, 14, 17), (676, 693, 15, 17)):   # the rim, a smooth curve
        z = up(cx, cy); t = np.linspace(np.pi * 1.02, np.pi * 1.98, 19); P = [(cx + a * np.cos(q), cy + b * np.sin(q)) for q in t]
        if z < 2: continue
        for p, r in zip(P, P[1:]):
            if up(*p) == z and up(*r) == z: g['beam'](p, r, 1.3, z, z + .3, 'cream')
        for n in range(7): fine(cx - 12.4 + n * 3.7, cy + 7, cx - 9.6 + n * 3.7, cy + 9.8, z + .1, z + .58, 'lines'); fine(cx - 11.6 + n * 3.7, cy + 7.8, cx - 10.4 + n * 3.7, cy + 9, z + .58, z + .63, 'slab')

def chint_roof(g):   # Chintpurni's roof, thing by thing from Google's 2026 pictures: low walls between its parts, stair rooms, tanks, rows of coolers
    fine, hgt, X0, Y0, C = g['fine'], g['hgt'], g['X0'], g['Y0'], g['C']; z = float(hgt[int((935 - Y0) // C), int((640 - X0) // C)]); A = lambda x, y: (529.4 + .1728 * x, 831.4 + .1728 * y); S = lambda x, y: (529.4 + .1728 * x, 956.4 + .1728 * y)
    def box(at, x0, y0, x1, y1, lo, hi, k): (a, b), (c, d) = at(x0, y0), at(x1, y1); fine(a, b, c, d, z + lo, z + hi, k)
    for at, q in ((A, (556, 618, 710, 625)), (A, (720, 592, 1000, 599)), (A, (706, 625, 713, 682)), (A, (1030, 690, 1036, 853)), (A, (948, 690, 954, 853)), (A, (1095, 535, 1101, 690)), (S, (706, 190, 714, 262)), (S, (944, 0, 950, 335)), (S, (1032, 0, 1038, 240)), (S, (563, 222, 700, 228)), (S, (650, 262, 656, 335)), (S, (955, 258, 1100, 264))): box(at, *q, 0, .22, 'cream')
    for at, q, h, k in ((A, (560, 588, 618, 621), .5, 'cream'), (A, (1010, 536, 1042, 592), .85, 'cream'), (A, (1042, 540, 1096, 572), .45, 'slab'), (A, (956, 600, 1000, 655), .7, 'slab'), (A, (884, 604, 906, 668), .55, 'cream'), (A, (620, 626, 690, 652), .4, 'slab'), (A, (1040, 640, 1092, 655), .5, 'lines'), (S, (617, 200, 702, 262), .7, 'slab'), (S, (613, 283, 653, 304), .5, 'lines'), (S, (660, 292, 690, 330), .6, 'lines'), (S, (958, 218, 1030, 258), .8, 'slab'), (S, (985, 303, 1022, 334), .6, 'lines'), (S, (1042, 280, 1098, 335), .55, 'cream')): box(at, *q, 0, h, k)
    for at, x, y, r, h in [(S, x, 206, 9, .45) for x in (574, 592, 610)] + [(S, x, y, 8, .4) for x in (938, 954) for y in (285, 303, 321)]: box(at, x - r, y - r, x + r, y + r, 0, h, 'kdark')
    for x in (690, 706):
        for y in range(540, 592, 11): box(A, x, y, x + 11, y + 7, .06, .4, 'lines'); box(A, x + 2, y + 1.5, x + 9, y + 5.5, .4, .43, 'kdark')
    box(A, 815, 556, 832, 590, 0, .5, 'kdark'); box(A, 818, 596, 830, 622, 0, .35, 'lines')

def pipeline(g):   # south of Chenab and Beas a pipe runs under a low mound of earth, with a concrete chamber now and then (Google's 2026 pictures)
    fine = g['fine']
    for a, b, y in ((2, 112, 905), (157, 255, 909.5), (255, 432, 910)):
        for q in range(int(a), int(b), 4): fine(q, y - .9 + (q // 4 % 3) * .25, q + 4, y + .8 + (q // 4 % 2) * .3, 0, .07 + .02 * (q // 4 % 3), 'dstone')
    for x, y in ((1, 905), (43, 905.6), (113, 909), (156, 910.5), (201.5, 909.7), (267, 909), (373.5, 909.5), (432, 911.7)): fine(x - 1.6, y - 1.6, x + 1.6, y + 1.6, 0, .19, 'slab'); fine(x - .9, y - .9, x + .9, y + .9, .19, .22, 'steel')

# The electricity substations, one compound each: where the ground is kept clear of trees
PENS = [(1405, 1090, 1462, 1184), (1886, 1249, 1962, 1356), (644, 1240, 754, 1338), (2112, 1060, 2176, 1174), (2440, 1500, 2550, 1580), (2240, 232, 2304, 346)]
BYHAND = [(2098, 832, 2153, 1062), (2600, 850, 2720, 1040)]   # trees here are only those listed below
CLEAR = [[(a, b), (c, b), (c, d), (a, d)] for a, b, c, d in PENS]
def station_ground(g):
    R, mat, hgt, cover, kind, np = g['R'], g['mat'], g['hgt'], g['cover'], g['kind'], g['np']; LAWN, DRY, yard, gravel = g['LAWN'], g['DRY'], 16 + kind('yard'), 16 + kind('courtd')
    def lay(k, *q): mat[(cover(polys=list(q)) > .5) & (hgt == 0) & (mat != g['ROAD'])] = k
    lay(LAWN, R(1405, 1088, 1462, 1186)); lay(yard, R(1405, 1088, 1418, 1184)); lay(gravel, R(1418, 1100, 1454, 1171))
    lay(DRY, R(1889, 1249, 1961, 1351)); lay(gravel, R(1902, 1276, 1917, 1325)); lay(yard, R(1942, 1275, 1960, 1311)); lay(16 + kind('bay'), R(1945, 1287, 1960, 1296))
    lay(yard, R(652, 1239, 752, 1335)); lay(DRY, R(661, 1284, 670, 1327), R(663, 1322, 733, 1328)); lay(gravel, R(685, 1311, 733, 1322))
    lay(yard, R(2110, 1060, 2177, 1173)); lay(gravel, R(2134, 1125, 2163, 1169))
    lay(gravel, R(2465, 1551, 2523, 1566)); lay(LAWN, R(2453, 1526, 2461, 1570), R(2461, 1566, 2523, 1570))
    lay(LAWN, R(2244, 238, 2297, 340)); lay(gravel, R(2264, 245, 2289, 275)); lay(yard, R(2287, 278, 2300, 332))

def genset(g, x, y, w=14, d=8, turn=False):   # a diesel generator in its blue-grey shed: teal roof, louvres at one end, a silencer and a pipe on top
    f = g['fine']; F = (lambda a, b, c, e, lo, hi, k: f(x + b, y + a, x + e, y + c, lo, hi, k)) if turn else (lambda a, b, c, e, lo, hi, k: f(x + a, y + b, x + c, y + e, lo, hi, k))
    F(-.6, -.6, w + .6, d + .6, 0, .08, 'slab'); F(0, 0, w, d, .08, .98, 'gshed'); F(-.2, -.2, w + .2, d + .2, .98, 1.05, 'steel'); F(-.1, .8, 0, d - .8, .2, .85, 'kdark'); F(w, .8, w + .1, d - .8, .2, .85, 'kdark')
    for q in range(3): F(2 + q * 3.6, d, 4.4 + q * 3.6, d + .1, .14, .88, 'steel')
    F(2.4, d / 2 - .7, 8.4, d / 2 + .7, 1.05, 1.36, 'steel'); F(8.4, d / 2 - .3, 9, d / 2 + .3, 1.05, 2.1, 'kdark')

def transformer(g, x, y, w=5, d=8):   # a tank with cooling fins and three bushings
    f = g['fine']; f(x - .4, y - .4, x + w + .4, y + d + .4, 0, .1, 'slab'); f(x + 1, y + .6, x + w - 1, y + d - .6, .1, .76, 'lines'); f(x + 1.2, y + 1, x + w - 1.2, y + 2, .88, 1.05, 'steel')
    for q in range(int(d - 1)): f(x, y + .7 + q, x + w, y + 1 + q, .2, .66, 'steel')
    for q in (.3, .5, .7): f(x + w / 2 - .25, y + d * q, x + w / 2 + .25, y + d * q + .5, .76, 1.02, 'dstone')

def stations(g):   # what stands in each compound, from Google's 2026 pictures taken at 75 m; heights are guesses from the shadows
    fine, bar = g['fine'], g['barrier']
    def pen(x0, y0, x1, y1, gate): bar([(x0, y0), (x1, y0), (x1, y1), (x0, y1), (x0, y0)], (.1, .35, .6), (.13, .38, .63), 'steel', .06, (6, 0, .68, 'steel'), (gate,))
    pen(1418, 1100, 1454, 1171, (1436, 1171, 6)); fine(1425, 1103.8, 1440, 1110, 0, 1.05, 'cream'); fine(1424.6, 1103.4, 1440.4, 1110.4, 1.05, 1.12, 'concrete')
    for y in (1113.6, 1125.8): genset(g, 1425.5, y, 14, 8)
    for y in (1141, 1154.5): genset(g, 1427, y, 13.5, 10)
    for y, d in ((1114.5, 9.6), (1127, 9.6), (1143.4, 5), (1155.8, 5)): transformer(g, 1444.2, y, 4.8, d)
    fine(1441.7, 1185, 1448, 1191.4, 0, .1, 'slab'); fine(1442.7, 1186, 1447, 1190.4, .1, .12, 'kdark')
    pen(1902, 1276.5, 1916, 1325, (1902, 1300, 5)); genset(g, 1904.5, 1279, 13, 7, True); genset(g, 1904.5, 1307, 13, 7, True); transformer(g, 1905, 1295, 5, 8)
    for x in (1907.2, 1909.2): fine(x, 1338, x + .8, 1338.8, 0, 7, 'steel')   # the twin exhaust stacks
    for z in (2, 4, 6): fine(1906.8, 1337.6, 1910.4, 1339.2, z, z + .08, 'kdark')
    fine(1906.4, 1337, 1910.8, 1339.8, 0, .2, 'slab')
    pen(685, 1311, 733, 1323, (733, 1317, 4)); genset(g, 693, 1313, 13, 7); genset(g, 713, 1313, 13, 7); transformer(g, 728, 1313, 4, 7)
    pen(2134.5, 1127.5, 2162, 1169, (2162, 1148, 6))
    for y in (1129.5, 1139, 1148.5, 1159): genset(g, 2138.5, y, 14, 6)
    for y in (1131, 1141, 1160): transformer(g, 2156.5, y, 4, 5)
    pen(2465, 1552, 2523, 1566, (2523, 1559, 4)); genset(g, 2482, 1555, 14, 7); genset(g, 2503.5, 1555, 14, 7); transformer(g, 2471, 1555, 5, 7)
    pen(2264.5, 245, 2289, 277, (2289, 252, 5)); genset(g, 2270, 256.5, 14, 6.5); genset(g, 2270, 266.5, 14, 6.5)

def sab_south(g):   # the round stair tower with its pinwheel top, the louvred ramp beside it, the plain annex at the corner and the rows of air conditioners by it. From Google's 2026 pictures; heights are guesses.
    fine, beam, np = g['fine'], g['beam'], g['np']; cx, cy, r, h = 1858.8, 1166.4, 8.8, 2.4
    for q in range(48):
        a, b = q * np.pi / 24, (q + 1) * np.pi / 24; beam((cx + r * np.cos(a), cy + r * np.sin(a)), (cx + r * np.cos(b), cy + r * np.sin(b)), .7, 0, h + .16, 'lines')
    for n in range(-11, 12):
        y = cy + n * .75; w = (r * r - (n * .75) ** 2) ** .5 if abs(n * .75) < r else 0; x = cx - w
        while x < cx + w - .1:   # a pinwheel of white and grey
            f = lambda u: 'lines' if (np.arctan2(y - cy, u - cx) + np.hypot(u - cx, y - cy) * .09) % (np.pi / 1.5) < np.pi / 3.2 else 'concrete'
            k = f(x + .3); e = x
            while e < cx + w - .1 and f(e + .3) == k: e += .75
            fine(x, y - .375, min(e, cx + w), y + .375, h, h + .1, k); x = e
    fine(1845, 1155.5, 1846.2, 1171, 0, 1.5, 'lines'); beam((1842, 1172.6), (1850.5, 1175.4), 1, 0, 1.2, 'lines'); beam((1866, 1175.2), (1874.4, 1172), 1, 0, 1.2, 'lines'); fine(1867.6, 1155.5, 1873.6, 1172, 0, .06, 'slab')
    A, B, C_, D = [np.array(q) for q in ((1879.3, 1156.4), (1896.3, 1155.1), (1898.9, 1165.3), (1882.4, 1171.9))]
    for t in np.linspace(0, 1, 8): beam(A + (B - A) * t, D + (C_ - D) * t, .8, 1.02, 1.2, 'lines')
    for p, q in ((A, B), (D, C_)): beam(p, q, 1, .96, 1.24, 'lines')
    for x, y in (A, B, C_, D): fine(x - .5, y - .5, x + .5, y + .5, 0, 1, 'lines')
    fine(1929.4, 1112, 1956, 1142.2, 0, 1.15, 'lines'); fine(1929.8, 1112.4, 1955.6, 1141.8, 1.15, 1.17, 'concrete')
    for q in ((1929.4, 1112, 1956, 1112.5), (1929.4, 1141.7, 1956, 1142.2), (1929.4, 1112, 1929.9, 1142.2), (1955.5, 1112, 1956, 1142.2)): fine(*q, 1.15, 1.3, 'lines')
    fine(1956, 1121, 1960, 1143, .82, .88, 'lines'); fine(1939, 1138, 1949, 1140.6, 1.17, 1.5, 'steel')
    for x in (1930.5, 1938, 1946): fine(x, 1142.2, x + 4.5, 1142.4, .3, .85, 'kblue')
    for y in np.arange(1066, 1110, 3.1):
        for x in (1922.6, 1926): fine(x, y, x + 2.2, y + 1.7, .04, .42, 'lines'); fine(x + .5, y + 1.7, x + 1.7, y + 1.75, .1, .36, 'kdark')

def ambulance(g):   # it waits across from the Medical Centre, its nose to the road (Yatharth)
    f, sign = g['fine'], g['sign']; x, y = 880, 956
    f(x, y, x + 8.4, y + 4.1, .13, .78, 'lines'); f(x + .2, y + .2, x + 7.6, y + 3.9, .78, .83, 'lines'); f(x + 8.4, y + .1, x + 10.4, y + 4, .13, .44, 'lines')
    f(x + 8.4, y + .35, x + 9.1, y + 3.75, .44, .72, 'kdark'); f(x + 10.4, y + .3, x + 10.6, y + 3.8, .11, .22, 'kdark'); f(x - .2, y + .2, x, y + 3.9, .11, .2, 'kdark')
    for q in (y - .06, y + 4.1): f(x, q, x + 8.4, q + .06, .32, .4, 'kred'); f(x + 8.4, q, x + 10.4, q + .06, .32, .4, 'kred'); f(x + 6.6, q, x + 8.2, q + .06, .48, .7, 'kdark'); f(x + 5.35, q, x + 5.6, q + .06, .46, .74, 'kred'); f(x + 4.9, q, x + 6.05, q + .06, .57, .63, 'kred')
    f(x - .06, y + 1.8, x, y + 2.3, .42, .72, 'kred'); f(x - .06, y + 1.2, x, y + 2.9, .53, .61, 'kred'); f(x + 10.4, y + .3, x + 10.46, y + .9, .27, .35, 'bulb'); f(x + 10.4, y + 3.2, x + 10.46, y + 3.8, .27, .35, 'bulb')
    f(x + 6.8, y + .7, x + 7.4, y + 1.9, .83, .92, 'kred'); f(x + 6.8, y + 2.2, x + 7.4, y + 3.4, .83, .92, 'kblue')
    for u in (x + 1.3, x + 7.9):
        for v in (y - .1, y + 3.5): f(u, v, u + 1.5, v + .7, 0, .24, 'kdark'); f(u + .45, v - .04 if v < y else v + .66, u + 1.05, v + .04 if v < y else v + .74, .08, .16, 'steel')
    for face, v in (('n', y - .02), ('s', y + 4.12)): sign(x + 2.5, v, .59, face, .78, .15, ['AMBULANCE'], '#ffffff', '#c8201c', to=32)

def visitors(g):   # the red roofs over the Visitors' Hostel's galleries, its flat concrete porch on the drive, and hedges by the Director's walk
    fine = g['fine']; h = float(g['hgt'][int((170 - g['Y0']) // g['C']), int((2220 - g['X0']) // g['C'])]) or 2
    for x0, x1, y0, y1 in ((2200, 2214.5, 183, 191), (2281, 2312, 180, 189)):
        fine(x0, y0, x1, y1, h, h + .12, 'maroon'); [fine(x, y0, x + .3, y1, h + .12, h + .15, 'kred') for x in range(int(x0) + 1, int(x1), 3)]
    for y in range(400, 470, 5): fine(2114.4, y, 2116.4, y + 3, 0, .3, 'hedge')
    for a, b in ((2134, 2222),):
        for x in range(a, b, 4): fine(x, 499, x + 4, 500.4, 0, .28, 'hedge')
    fine(2131, 478, 2156, 492, .86, .95, 'concrete')   # the car porch
    for x in (2131.4, 2143, 2155): fine(x, 478.4, x + .5, 478.9, 0, .86, 'steel'); fine(x, 491, x + .5, 491.5, 0, .86, 'steel')
    fine(2112, 490.5, 2118.5, 497, 0, .9, 'cream'); fine(2111.6, 490.1, 2118.9, 497.4, .9, .97, 'concrete')   # the guard's cabin

def nursery(g):   # north-east of the residences: the ribbed roof, the green sheet roof and the stakes of the kitchen garden (Google, 2026)
    fine, hgt, X0, Y0, C = g['fine'], g['hgt'], g['X0'], g['Y0'], g['C']; up = lambda x, y: float(hgt[int((y - Y0) // C), int((x - X0) // C)])
    z = up(2623, 880)
    if z: fine(2607, 858, 2639, 905, z, z + .08, 'concrete'); [fine(2607, y, 2639, y + .8, z + .08, z + .2, 'slab') for y in range(862, 905, 8)]
    z = up(2620, 925)
    if z: fine(2599, 907, 2640, 945, z, z + .1, 'gshed'); [fine(2599, y, 2640, y + .4, z + .1, z + .14, 'steel') for y in range(909, 944, 4)]
    for x in (2622, 2633, 2644.5):
        for y in range(944, 1025, 5): fine(x, y, x + .3, y + .3, 0, .55, 'wood'); fine(x - .5, y + .3, x + .8, y + 3.6, .02, .2 + (y % 3) * .06, 'hedge')
        fine(x + .1, 944, x + .2, 1024, .5, .52, 'steel')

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
    flat = [16 + i for i, k in enumerate(names) if k[0] in ('cse', 'ee', 'me', 'chem', 'crf', 'satluj', 'beas', 'chenab', 'brahma', 'raavi', 'mess1', 'mess2', 'home', 'visitor', 'util', 'lib') and k[3] not in ('#8d989d',)]
    free = np.isin(mat, flat) & (hgt >= 2); low = hgt * 4.
    for q in ((444, 650, 454, 718), (612, 654, 626, 678), (718, 654, 729, 677), (743, 811, 761, 836), (609, 790, 623, 843), (736, 787, 752, 842), (467, 809, 481, 846)): panels(g, *q)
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
    hostel_roofs(g); chint_roof(g); print('roof things', n)

def on_the_grass(g):
    fine, deck = g['fine'], g['deck']
    for q in ((1192, 1166, 1222, 1196), (1228, 1112, 1258, 1196), (1264, 1094, 1294, 1196)): hip(g, *q, 2.04, .62)
    for n in range(6):   # little round vents along the longest one
        for x in (1271.5, 1286): y = 1108 + n * 15; fine(x - .5, y - .5, x + .5, y + .5, 2.2, 2.62, 'steel')
    pipeline(g); stations(g); sab_south(g); nursery(g); visitors(g); ambulance(g); ac_plant(g); z = 2.1   # on the big mess's roof: two sunk strips, two stair rooms, the joint across it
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
