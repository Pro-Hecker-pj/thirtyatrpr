"""The insides of a few places, cut open like a doll's house: no roof, and no walls on the south and east where the camera stands.
Built from what two campus tours and the public photos show. One block here is about 60 cm, so a person is 2.6 blocks tall.
Each room: r = its boxes in quarter blocks (x0, z0, x1, z1, bottom, top, look), me = where the student is and which way they face,
cam = where the camera looks and from how far."""
import math

NEW = dict(rpanel=['', '#7a5546', '#7a5546', 1, '#fff', '#fff'], rslate=['', '#2f4a40', '#2f4a40', 1, '#fff', '#fff'], rwood=['', '#a9743f', '#a9743f', 12, '#fff', '#fff'], rfloor=['', '#c99a63', '#c99a63', 1, '#fff', '#fff'], rseat=['', '#8a2433', '#a02c3d', 1, '#fff', '#fff'], rorange=['', '#e07b2c', '#e07b2c', 12, '#fff', '#fff'],
           rblue=['', '#2c4f9a', '#2c4f9a', 12, '#fff', '#fff'], rred=['', '#b3262c', '#b3262c', 12, '#fff', '#fff'], rboard=['', '#2f6b4f', '#2f6b4f', 1, '#fff', '#fff'], rcub=['', '#4f86c6', '#6b9cd6', 1, '#fff', '#fff'],
           rback=['', '#6f7680', '#6f7680', 1, '#fff', '#fff'], rwall=['', '#efe9dc', '#d8d0c0', 1, '#fff', '#fff'], rskin=['', '#d9a47a', '#33241c', 1, '#fff', '#fff'], rtile=['', '#dcd5c6', '#dcd5c6', 5, '#fff', '#fff'], rmos=['', '#2f7fc4', '#5aa9e0', 1, '#fff', '#fff'])


def build(kind):
    out = {}; r = []
    def b(x0, z0, x1, z1, lo, hi, k): r.append([round(v * 4) for v in (x0, z0, x1, z1, lo, hi)] + [kind(k)])
    def pupil(x, y, z, k): b(x - .5, z - .25, x + .5, z + .5, y, y + 1.25, k); b(x - .375, z - .25, x + .375, z + .5, y + 1.25, y + 2, 'rskin')
    def shell(w, d, h, wall, floor): b(0, 0, w, d, -.5, 0, floor); b(-.75, -.75, w, 0, -.5, h, wall); b(-.75, 0, 0, d, -.5, h, wall)
    def done(i, name, me, cam, door, w, d, h, top, wall='rwall', at=None):
        # `shut` closes the doll's house for the game, where you stand in it: the south and east walls, a ceiling (none over the open
        # courtyard) and the way out. door = its side ('s' or 'e'), where along it, and the floor there.
        n = len(r); side, q, y = door
        b(0, d, w + .75, d + .75, -.5, top, wall); b(w, -.75, w + .75, d, -.5, top, wall)
        if top > h: b(-.75, -.75, w, 0, h, top, wall); b(-.75, 0, 0, d, h, top, wall)
        if i != 'sab': b(-.75, -.75, w + .75, d + .75, top, top + .5, 'lines')
        put = (lambda u0, u1, t, lo, hi, k: b(u0, d - t, u1, d, lo, hi, k)) if side == 's' else (lambda u0, u1, t, lo, hi, k: b(w - t, u0, w, u1, lo, hi, k))
        put(q - 2, q - 1.5, .5, y, y + 4.5, 'wood'); put(q + 1.5, q + 2, .5, y, y + 4.5, 'wood'); put(q - 1.5, q + 1.5, .5, y + 4, y + 4.5, 'wood'); put(q - 1.5, q + 1.5, .25, y, y + 4, 'rwood')
        put(q - .25, q, .5, y + 1.75, y + 2, 'steel'); put(q - 1, q + 1, .25, y + 4.75, y + 5.5, 'kgreen')
        spot = [q, d - 1.6, y, 0] if side == 's' else [w - 1.6, q, y, 1.571]
        out[i] = dict(name=name, r=[v for e in r[:n] for v in e], shut=[v for e in r[n:] for v in e], me=me, cam=cam, door=spot, size=[w, d], open=int(i == 'sab')); r.clear()
    shirts = ('kblue', 'lines', 'kgreen', 'kyellow', 'steel', 'kred', 'teal')

    # A ground-floor lecture hall (SRC-0xx): rows of curved wooden desks sloping down to a long board, with the two projector screens
    # above it, and orange curtains down the side.
    shell(40, 31, 12, 'rwall', 'rfloor'); b(8, 0, 32, .25, 2, 6.25, 'wood'); b(8.5, 0, 31.5, .5, 2.25, 6, 'rboard'); b(19.75, .25, 20.25, .75, 2.25, 6, 'wood')
    for x in (10, 21.5): b(x, 0, x + 8.5, .25, 7, 11, 'lines'); b(x - .25, 0, x + 8.75, .5, 11, 11.5, 'kdark')
    b(5, 3, 7.5, 5, 0, 2, 'wood'); b(27, 3, 33, 4.5, 0, 1.5, 'wood')
    for z in range(2, 30, 7): b(0, z, .5, z + 5, .5, 8.25, 'rorange')
    for n in range(5):
        y, ra = n * .75, 11 + n * 4
        if n: b(0, 5 + ra - 4.5, 40, 31, y - .75, y, 'rfloor')
    for n in range(5):
        y, ra = n * .75, 11 + n * 4
        for q in range(-18, 19):
            x = 20 + q; z = -1 + math.sqrt(max(0, (ra + 17) ** 2 - q * q)) - 17 + 5
            if abs(q) < 2 or z > 29: continue
            b(x, z, x + 1, z + .75, y, y + 1.5, 'wood'); b(x, z + 2.5, x + 1, z + 3, y + .75, y + 2, 'rorange' if q % 2 else 'kdark')
            if (q * 7 + n * 5) % 11 in (0, 3) and not (n == 2 and abs(q - 6) < 2): pupil(x + .5, y + .5, z + 1.75, shirts[(q + n * 3) % 7])
    ra = 19; done('lhc', 'Inside a ground-floor lecture hall', [26.5, 1.5, 4 - 17 + math.sqrt(36 ** 2 - 36) + 1.8, 3.14], [20, 14, 92, .5, .62], ('e', 2.6, 0), 40, 31, 12, 12)

    # A first-floor one (SRC-1xx), from Yatharth's photo: a flat floor, brown panelling under a beige wall, a long green board with the two
    # projector screens hanging from white cases over its ends, straight rows of wood-fronted desks and black chairs with open backs.
    shell(40, 31, 9.5, 'rwall', 'rtile'); b(0, 0, 40, .25, 0, 3, 'rpanel'); b(0, .25, .25, 31, 0, 3, 'rpanel')
    b(5, 0, 35, .5, 2, 6.5, 'steel'); b(5.25, .5, 34.75, .75, 2.25, 6.25, 'rslate'); b(5, .5, 35, 1, 2, 2.25, 'lines')
    for x in (4, 26.5):
        b(x, .75, x + 9.5, 1, 2.5, 7.25, 'lines'); b(x, .75, x + 9.5, 1, 7.25, 8.25, 'kdark'); b(x - .25, .5, x + 9.75, 1.25, 8.25, 8.75, 'lines'); b(x - .25, .75, x + 9.75, 1.25, 2.25, 2.5, 'lines')
        b(x + .5, 1, x + 7.5, 1.25, 6.5, 6.75, 'kblue')
        for q, w in enumerate((8, 6.5, 7.25, 4)): b(x + .75, 1, x + .75 + w, 1.25, 5.5 - q * .75, 5.75 - q * .75, 'steel')
    b(35.5, 3, 38.5, 5, 0, 1.75, 'rpanel'); b(35.25, 2.75, 38.75, 5.25, 1.75, 2, 'wood'); b(24, 2.5, 25.5, 4, .75, 1, 'kdark'); b(24, 2.25, 25.5, 2.5, 1, 2.75, 'kdark'); b(24.5, 3, 25, 3.5, 0, .75, 'kdark')
    for z in range(2, 30, 7): b(0, z, .25, z + 5, 3, 7.5, 'steel'); b(0, z + .5, .5, z + 4.5, 3.5, 7, 'glass')
    for n in range(6):
        z = 9 + n * 3.5
        for x0, x1 in ((3, 13.5), (15.5, 26), (28, 38.5)):
            b(x0, z, x1, z + 1, 1.25, 1.5, 'wood'); b(x0 + .25, z, x1 - .25, z + .25, .25, 1.25, 'rwood')
            for x in (x0, x1 - .25): b(x, z, x + .25, z + 1, 0, 1.25, 'kdark')
            for q in range(5):
                c = x0 + .5 + q * 2; b(c, z + 1.5, c + 1.5, z + 2.75, .75, 1, 'kdark'); b(c + .5, z + 1.75, c + 1, z + 2.25, 0, .75, 'kdark')
                b(c, z + 2.75, c + .25, z + 3, .75, 2.25, 'kdark'); b(c + 1.25, z + 2.75, c + 1.5, z + 3, .75, 2.25, 'kdark'); b(c, z + 2.75, c + 1.5, z + 3, 2.25, 2.5, 'kdark'); b(c + .5, z + 2.75, c + 1, z + 3, 1, 2, 'kdark')
                if (q * 3 + n * 5 + int(x0)) % 5 in (0, 2) and not (n == 2 and x0 == 15.5 and abs(q - 2) < 2): pupil(x0 + 1.25 + q * 2, 1, z + 1.75, shirts[(q + n * 3 + int(x0)) % 7])
    done('lhc1', 'Inside a first-floor lecture room', [20.75, 0, 17.8, 3.14], [20, 14, 92, .5, .62], ('e', 7.1, 0), 40, 31, 9.5, 9.5)

    # The Auditorium: maroon seats in rows that bend round the stage and step down to it, wood on walls that curve with them, a bow-fronted
    # wooden stage between red and blue curtains, curved cream bands of ceiling with spotlights (Yatharth: it is curved inside).
    shell(48, 40, 13, 'rwood', 'rseat'); CZ = -20
    lip = lambda x: 9 + 2.5 * (1 - ((x - 24) / 19) ** 2)          # the stage's front edge
    side = lambda z: 5 * ((z - 27) / 27) ** 2                       # how far the side walls come in
    row = lambda n, x: CZ + math.sqrt((33 + n * 3) ** 2 - (x - 24) ** 2)
    for x in range(5, 43): z = round(lip(x + .5) * 4) / 4; b(x, 0, x + 1, z, 0, 1.25, 'rfloor'); b(x, z, x + 1, z + .25, 0, 1.25, 'wood')
    for z in range(40):
        w = round(side(z + .5) * 4) / 4
        if w >= .25: b(0, z, w, z + 1, 0, 13, 'rwood')
    b(9, 0, 39, .5, 1.25, 11, 'rblue')
    for x0, x1 in ((5, 9), (39, 43)): b(x0, 0, x1, 1.5, 1.25, 11.5, 'rred')
    b(5, 1.5, 43, 2, 10, 12, 'rred'); b(18, .5, 30, .75, 3, 9.5, 'lines'); b(10, 5, 11.75, 6.5, 1.25, 3.5, 'wood')
    for n in range(4):
        for q in range(24):
            x = q * 2; z = 4 + n * 2.5 - ((x + 1 - 24) / 24) ** 2 * 3; h = 12.5 - abs(q - 11.5) * .1 + n * .5
            b(x, z, x + 2, z + 1.5, h, h + .5, 'cream')
            if q in (3, 9, 14, 20): b(x + .5, z + 1.5, x + 1.25, z + 1.75, h - .25, h + .25, 'bulb')
    for n in range(1, 9):
        for x in range(0, 48, 2): b(x, max(lip(x + 1) + 1, row(n, x + 1) - .5), x + 2, 40, n * .5 - .5, n * .5, 'rseat')
    for n in range(9):
        y = n * .5
        for q in range(-11, 12):
            x = 24 + q * 2 - .75; z = row(n, x + .75)
            if abs(q) == 5 or z < lip(x + .75) + 1.5 or x < side(z) + .5 or x + 1.5 > 47.5 - side(z): continue   # two aisles, and room by the walls
            b(x, z, x + 1.5, z + 1.25, y, y + .75, 'rseat'); b(x, z + 1.25, x + 1.5, z + 1.75, y, y + 2, 'maroon')
            if ((q + 11) * 5 + n * 7) % 9 in (0, 4) and not (n == 3 and abs(q - 2) < 2): pupil(x + .75, y + .75, z + .5, shirts[(q + n) % 7])
    done('aud', 'Inside the Auditorium', [28, 2.2, row(3, 28) + .6, 3.14], [24, 17, 112, .46, .6], ('s', 34, 4), 48, 40, 13, 14.75, 'rwood')

    # Nalanda Library, from the institute's own photos (Prathmesh Jamdade saw that the old one was wrong): pale polished stone, white walls,
    # low blue study cubicles back to back in long banks with orange chairs, steel shelves of books along the back, yellow window frames on one
    # side and blue ones on the other, white tables with dark blue chairs, round tables with red and cream armchairs, a touch screen by the door.
    shell(40, 30, 6.5, 'rwall', 'fan')
    books = ('kred', 'kblue', 'kgreen', 'kyellow', 'teal', 'maroon', 'wood', 'lines')
    def shelf(x0, z0, x1, z1, faces=(1,)):
        for x in [x0 + 4 * q for q in range(int((x1 - x0) / 4) + 1)]: b(x, z0, x + .25, z1, 0, 4.5, 'kdark')
        if len(faces) == 1: b(x0, z0, x1, z0 + .25, 0, 4.5, 'steel')
        for s in range(4):
            b(x0 + .25, z0 + .25, x1, z1, s + .25, s + .5, 'lines')
            for q in range(int((x1 - x0) / .5) - 1):
                g = (q * 5 + s * 3 + int(x0)) % 11
                if q % 8 == 7 or g == 10: continue
                h = s + 1 + (q * 3 + s) % 2 * .25
                for f in faces: b(x0 + .25 + q * .5, *((z0 + .25, x0 + .75 + q * .5, z1 - .25) if len(faces) == 1 else (z0 + .25, x0 + .75 + q * .5, z0 + 1) if f < 0 else (z1 - 1, x0 + .75 + q * .5, z1 - .25)), s + .5, h, books[g % 8])
        b(x0, z0, x1 + .25, z1, 4.25, 4.5, 'steel')
    def seat(x, z, k, back, legs='kdark'):       # back: which way its back is, 1 south, -1 north
        b(x, z, x + 1.25, z + 1.25, .75, 1, k); b(x + .5, z + .5, x + .75, z + .75, 0, .75, legs); b(x, *((z + 1, x + 1.25, z + 1.25) if back > 0 else (z, x + 1.25, z + .25)), 1, 2.25, k)
    shelf(1, 0, 25, 1.25)
    for x in (27, 33): b(x, 0, x + 5.5, .25, 2, 5.5, 'kyellow'); b(x + .25, 0, x + 2.5, .5, 2.25, 5.25, 'glass'); b(x + 3, 0, x + 5.25, .5, 2.25, 5.25, 'glass')
    for z in (3, 10.5, 18): b(0, z, .25, z + 6, 2, 5.5, 'rcub'); b(0, z + .25, .5, z + 2.75, 2.25, 5.25, 'glass'); b(0, z + 3.25, .5, z + 5.75, 2.25, 5.25, 'glass')
    for x, z, n, busy in ((3, 7, 5, (1, 4, 6, 8)), (3, 15.5, 5, (0, 3, 5, 9))):
        b(x, z, x + 4 * n + .25, z + .25, 0, 2.25, 'rcub'); b(x, z, x + 4 * n + .25, z + .25, 2.25, 2.5, 'mosaic2')
        for q in range(n + 1): b(x + 4 * q, z - 2.75, x + 4 * q + .25, z + 3, 0, 2.25, 'rcub'); b(x + 4 * q, z - 2.75, x + 4 * q + .25, z + 3, 2.25, 2.5, 'mosaic2')
        for q in range(n):
            c = x + 4 * q
            for d, side in enumerate((-1, 1)):
                b(c + .25, *((z - 1.5, c + 4, z) if side < 0 else (z + .25, c + 4, z + 1.75)), 1.25, 1.5, 'rcub'); b(c + .25, *((z - .5, c + 4, z) if side < 0 else (z + .25, c + 4, z + .75)), 2, 2.25, 'mosaic2')
                sz = z - 3.25 if side < 0 else z + 2.25; seat(c + 1.5, sz, 'rorange', side)
                if q * 2 + d in busy: pupil(c + 2.125, 1, sz + .5, shirts[(q * 2 + d + int(z)) % 7])
                elif (q + d) % 3 == 0: b(c + 1, *((z - 1.25, c + 1.75, z - .75) if side < 0 else (z + 1, c + 1.75, z + 1.5)), 1.5, 1.75, books[(q * 3 + d) % 8])
    for z in (6, 12.5, 19):                       # the long white tables by the yellow windows
        b(28.5, z, 38, z + 2.5, 1.25, 1.5, 'lines')
        for x in (28.75, 33, 37.5): b(x, z + .25, x + .25, z + 2.25, 0, 1.25, 'kdark')
        for q in range(4):
            seat(29 + q * 2.25, z - 1.5, 'rblue', -1); seat(29 + q * 2.25, z + 2.75, 'rblue', 1)
            if (q * 3 + int(z)) % 4 == 1: pupil(29.625 + q * 2.25, 1, z + 3.25, shirts[(q + int(z)) % 7]); b(29.25 + q * 2.25, z + 1.25, 30.25 + q * 2.25, z + 1.5, 1.5, 2.25, 'steel'); b(29.25 + q * 2.25, z + 1.5, 30.25 + q * 2.25, z + 2, 1.5, 1.75, 'kdark')
    for x in (4, 12):                             # round tables with armchairs
        b(x + .5, 24, x + 3, 27, 1.25, 1.5, 'lines'); b(x, 24.5, x + 3.5, 26.5, 1.25, 1.5, 'lines'); b(x + 1.5, 25.25, x + 2, 25.75, 0, 1.25, 'steel')
        for k, c0 in (('rred', x - 2), ('cream', x + 3.75)):
            b(c0, 24.75, c0 + 1.75, 26.5, .25, 1, k); b(c0, 24.5, c0 + 1.75, 24.75, .25, 1.5, k); b(c0, 26.5, c0 + 1.75, 26.75, .25, 1.5, k); w0 = c0 if k == 'rred' else c0 + 1.5; b(w0, 24.75, w0 + .25, 26.5, 1, 2.25, k)
    b(35.5, 26, 37.5, 27.75, .25, 3, 'steel'); b(35.75, 27.75, 37.25, 28, .75, 2.75, 'lines')   # the grey cabinet and the touch screen
    b(32.25, 26.25, 34.0, 28.0, 0, .25, 'kdark'); b(32.75, 26.75, 33.5, 27.5, .25, 2.25, 'kdark'); b(32.5, 26.75, 33.75, 27.25, 2.25, 3, 'kdark'); b(32.75, 27.25, 33.5, 27.5, 2.5, 3, 'rmos'); b(32.75, 27.5, 33.5, 27.75, 1.25, 1.75, 'lines')
    done('lib', 'Inside Nalanda Library', [25.6, 0, 21.5, 3.14], [20, 14, 88, .48, .66], ('s', 21, 0), 40, 30, 6.5, 6.5)

    # The messes have no inside here: what was drawn didn't look like them, so the student just goes in at the door (Yatharth).

    # SAB's courtyard: an oval pond edged in blue mosaic, round white columns, glass floors around it, the red ring over the middle.
    b(0, 0, 44, 34, -.5, 0, 'strips'); b(-1, -1, 44, 0, -.5, 15, 'sabin'); b(-1, 0, 0, 34, -.5, 15, 'sabin')
    for y in (4, 8, 12): b(0, 0, 44, 3, y, y + .5, 'lines'); b(0, 3, 3, 34, y, y + .5, 'lines'); b(3, 2.75, 44, 3, y + .5, y + 1.25, 'steel'); b(2.75, 3, 3, 34, y + .5, y + 1.25, 'steel')
    for x in range(4, 44, 8): b(x, 2, x + 1, 3, 0, 15, 'lines')
    for z in range(9, 34, 8): b(2, z, 3, z + 1, 0, 15, 'lines')
    for z in range(-34, 35):
        w = math.sqrt(max(0, 1 - (z / 34) ** 2)) * 12
        if w > .5: b(24 - w, 18.5 + z * .25, 24 + w, 18.75 + z * .25, 0, .5, 'rmos')
    for z in range(-30, 31):
        w = math.sqrt(max(0, 1 - (z / 30) ** 2)) * 11
        if w > .5: b(24 - w, 18.5 + z * .25, 24 + w, 18.75 + z * .25, .5, .75 if abs(z) > 26 else .5, 'rmos') if abs(z) > 26 else b(24 - w, 18.5 + z * .25, 24 + w, 18.75 + z * .25, .25, .55, 'pond')
    for q in range(28): t = q * math.pi / 14; b(24 + 5 * math.cos(t) - .5, 18.5 + 5 * math.sin(t) - .5, 24 + 5 * math.cos(t) + .5, 18.5 + 5 * math.sin(t) + .5, 13, 13.75, 'kred')
    for x, z in ((8, 7), (39, 7), (8, 30), (39, 30)): b(x - 1, z - 1, x + 1, z + 1, 0, .75, 'lines'); b(x - .75, z - .75, x + .75, z + .75, .75, 2.75, 'hedge')
    for x, z, k in ((10, 12, 0), (11.5, 12.5, 1), (33, 30, 2), (37, 14, 3), (15, 29, 4), (30, 6, 5)): b(x - .5, z - .25, x + .5, z + .25, 0, 1, 'kdark'); pupil(x, 1, z, shirts[k])
    done('sab', 'Inside the Super Academic Block', [27, 0, 29.5, .4], [22, 17, 100, .5, .55], ('s', 24, 0), 44, 34, 15, 15, 'sabin')
    return out
