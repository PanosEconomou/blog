# Generates src/covers.mjs: 15 cover compositions in the brand's pieces (pills and discs, moss/fern/tints,
# a little ink), drawn in a 1600x900 box. Wide crops keep the band y 180..720, so the shapes live there.
import json, math, random
W, H = 1600, 900
T = 17  # the logo's slope

def pill(cx, cy, L, t, ang, c):
    return f'<rect class="{c}" x="{-L/2:.1f}" y="{-t/2:.1f}" width="{L:.1f}" height="{t:.1f}" rx="{t/2:.1f}" transform="translate({cx:.1f} {cy:.1f}) rotate({ang:.1f})"/>'
def disc(cx, cy, r, c):
    return f'<circle class="{c}" cx="{cx:.1f}" cy="{cy:.1f}" r="{r:.1f}"/>'
def on_top(cx, cy, L, t, ang, r, along):
    # centre of a ball of radius r resting on the pill's top edge, `along` units from its centre (+ = right end)
    a = math.radians(ang); ux, uy = math.cos(a), math.sin(a); nx, ny = math.sin(a), -math.cos(a)
    return cx + ux * along + nx * (t / 2 + r), cy + uy * along + ny * (t / 2 + r)

covers = []

# 1 marble run (the welcome cover, laid wide)
s = [pill(560, 330, 560, 96, 12, 'fern'), pill(950, 470, 560, 96, -12, 'moss'), pill(560, 610, 520, 96, 12, 'fern'), pill(1150, 690, 380, 56, 0, 'moss-tint')]
bx, by = on_top(560, 330, 560, 96, 12, 78, -180); s.append(disc(bx, by, 78, 'moss')); covers.append(s)

# 2 the logo, large and off-centre, with tint pills drifting off the edge
s = [pill(1260, 300, 700, 70, 0, 'fern-tint'), pill(1380, 420, 520, 70, 0, 'moss-tint'), pill(1300, 540, 600, 70, 0, 'fern-tint')]
s += [pill(560, 520, 620, 130, -T, 'fern')]; bx, by = on_top(560, 520, 620, 130, -T, 102, 120); s.append(disc(bx, by, 102, 'moss')); covers.append(s)

# 3 staggered stack bleeding right (the cover component)
s = [pill(1130, 250, 940, 150, 0, 'moss'), pill(1210, 430, 780, 150, 0, 'fern'), disc(640, 430, 75, 'moss-tint'), pill(930, 610, 560, 96, 0, 'fern-tint'), disc(1390, 640, 52, 'ink')]
covers.append(s)

# 4 seesaw: a plank balanced on a disc, a ball on the high end
s = [disc(800, 600, 95, 'fern-tint'), pill(800, 480, 1000, 64, -9, 'fern')]
bx, by = on_top(800, 480, 1000, 64, -9, 70, 400); s.append(disc(bx, by, 70, 'moss')); s.append(pill(800, 720, 520, 44, 0, 'moss-tint')); covers.append(s)

# 5 symmetry breaking: a ball on the very top of a hill, just off the middle
s = [pill(560, 560, 560, 84, -T, 'fern'), pill(1040, 560, 560, 84, T, 'fern'), pill(800, 720, 1100, 48, 0, 'moss-tint')]
s.append(disc(806, 377, 66, 'moss')); covers.append(s)

# 6 stairs going down, a ball in mid-air between two steps
s = []
for i in range(5): s.append(pill(330 + i * 250, 250 + i * 110, 260, 70, 0, 'fern' if i % 2 else 'moss'))
s.append(disc(1005, 330, 58, 'ink')); s.append(disc(1080, 360, 10, 'moss-tint')); s.append(disc(1130, 400, 8, 'moss-tint')); covers.append(s)

# 7 dominoes, tipping one after another
s = [pill(800, 715, 1300, 40, 0, 'moss-tint')]
for i in range(7):
    ang = 90 - max(0, min(70, (i - 1.5) * 26))
    x = 340 + i * 150; s.append(pill(x, 560 + (90 - ang) * 0.9, 300, 60, -ang, 'moss' if i % 2 else 'fern'))
s.append(disc(170, 470, 54, 'moss')); covers.append(s)

# 8 a field: short tilted pills turning around a disc (a vector field)
s = []; cx, cy = 820, 450
for gx in range(-5, 6):
    for gy in range(-2, 3):
        x, y = cx + gx * 140, cy + gy * 130
        if abs(gx) < 1 and abs(gy) < 1: continue
        ang = math.degrees(math.atan2(y - cy, x - cx)) + 90
        s.append(pill(x, y, 82, 26, ang, 'fern-tint' if (gx + gy) % 2 else 'moss-tint'))
s.append(disc(cx, cy, 70, 'moss')); covers.append(s)

# 9 a lattice with one odd site
s = []
for gx in range(9):
    for gy in range(4):
        x, y = 240 + gx * 140, 240 + gy * 140
        odd = (gx, gy) == (5, 1)
        s.append(disc(x + (18 if odd else 0), y - (14 if odd else 0), 36 if not odd else 44, 'moss' if odd else ('fern-tint' if (gx + gy) % 2 else 'moss-tint')))
covers.append(s)

# 10 a bridge: a long pill resting on two discs, a ball halfway
s = [disc(420, 560, 110, 'fern'), disc(1180, 560, 110, 'fern'), pill(800, 400, 1060, 70, 0, 'moss')]
s.append(disc(860, 400 - 35 - 64, 64, 'ink')); s.append(pill(800, 720, 1300, 40, 0, 'moss-tint')); covers.append(s)

# 11 a wave of discs
s = []
for i in range(13):
    x = 180 + i * 104; y = 450 + 170 * math.sin(i / 12 * 2 * math.pi + .4)
    s.append(disc(x, y, 34 + 8 * math.cos(i / 12 * 2 * math.pi), 'moss' if i % 3 == 0 else 'fern' if i % 3 == 1 else 'fern-tint'))
s.insert(0, pill(800, 450, 1400, 18, 0, 'moss-tint')); covers.append(s)

# 12 a pendulum: a rod hanging from a pin, the bob swung out, faint earlier positions
s = [pill(800, 200, 520, 34, 0, 'moss-tint')]
for k, ang in enumerate([-28, -14, 0]):
    a = math.radians(ang); L = 430; px, py = 800, 200
    bx, by = px + L * math.sin(a), py + L * math.cos(a)
    s.append(pill((px + bx) / 2, (py + by) / 2, L, 16, 90 - ang, 'fern-tint' if k < 2 else 'fern'))
    s.append(disc(bx, by, 62, 'moss-tint' if k < 2 else 'moss'))
s.append(disc(800, 200, 18, 'ink')); covers.append(s)

# 13 two balls about to meet on a track
s = [pill(800, 600, 1400, 60, 0, 'fern')]
s += [disc(520, 600 - 30 - 80, 80, 'moss'), disc(1080, 600 - 30 - 80, 80, 'ink')]
for i, w in enumerate([170, 120, 80]): s.append(pill(360 - i * 60 - w / 2, 490 - i * 0, w, 18, 0, 'moss-tint'))
covers.append(s)

# 14 a spring: a zigzag of short pills holding a ball up
s = [pill(800, 720, 700, 50, 0, 'moss-tint')]
for i in range(6):
    y = 660 - i * 62; s.append(pill(800, y, 300, 36, T if i % 2 else -T, 'fern' if i % 2 else 'moss'))
s.append(disc(800, 245, 74, 'moss')); covers.append(s)

# 15 a ramp into a loop, the ball at the top of the loop
s = [pill(520, 470, 700, 70, T + 8, 'fern'), disc(1150, 430, 210, 'fern-tint'), disc(1150, 430, 140, 'paper')]
s.append(disc(1150, 430 - 175, 58, 'moss')); s.append(pill(1000, 680, 700, 44, 0, 'moss-tint')); covers.append(s)

assert len(covers) == 15
js = "// Generated by tools/covers.py: 15 cover compositions (inner SVG, viewBox 0 0 1600 900).\n" \
     "// Classes map to theme colours in src/styles/blog.css, so covers follow dark mode.\n" \
     "export const covers = " + json.dumps([''.join(c) for c in covers], indent=0) + ";\n"
open('../src/covers.mjs', 'w').write(js)
print('ok')
