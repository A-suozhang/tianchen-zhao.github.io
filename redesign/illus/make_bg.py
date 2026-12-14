# Egg-page background in the Ghost in the Shell "Ending Blue" mood: a dense, misty megacity in
# monochrome blue, layered by depth (far = hazy, near = dark), sparse lit windows, a horizon glow,
# water reflections and film grain. Two palettes: dark (night blue) and light (pale cyanotype mist).
import os, random
OUT = os.path.join(os.path.dirname(__file__), '..', 'preview', 'assets', 'bg')
W, H = 1600, 1000

PAL = {
 'dark': dict(sky=['#02040d', '#06103a', '#173a9a', '#3d6fe0'], glow='#7fa2ff', glow_op=.55,
              layers=['#1c3a96', '#11286f', '#0a1a4c', '#050d2a'], fog='#2a4fc4', fog_op=.32,
              win='#9fc0ff', win2='#e6eeff', water='#040a22', refl='#5c84ff', grain=.10),
 'light': dict(sky=['#f4f6ff', '#e4eafc', '#c9d5f7', '#aabcf0'], glow='#ffffff', glow_op=.8,
               layers=['#dbe3fa', '#bfccf3', '#97abe8', '#6a83d6'], fog='#f3f6ff', fog_op=.7,
               win='#ffffff', win2='#2338d8', water='#c4d0f4', refl='#ffffff', grain=.06),
}

def city(p, seed):
    random.seed(seed)
    horizon = 640
    s = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" preserveAspectRatio="xMidYMax slice">',
         '<defs>',
         f'<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">'
         + ''.join(f'<stop offset="{o}" stop-color="{c}"/>' for o, c in zip([0, .38, .66, .8], p['sky'])) + '</linearGradient>',
         f'<radialGradient id="glow" cx="62%" cy="64%" r="45%"><stop offset="0" stop-color="{p["glow"]}" stop-opacity="{p["glow_op"]}"/><stop offset="1" stop-color="{p["glow"]}" stop-opacity="0"/></radialGradient>',
         f'<linearGradient id="fog" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{p["fog"]}" stop-opacity="0"/><stop offset=".6" stop-color="{p["fog"]}" stop-opacity="{p["fog_op"]}"/><stop offset="1" stop-color="{p["fog"]}" stop-opacity="0"/></linearGradient>',
         f'<linearGradient id="water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{p["water"]}" stop-opacity=".85"/><stop offset="1" stop-color="{p["water"]}"/></linearGradient>',
         f'<filter id="gr" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="{seed}"/><feColorMatrix values="0 0 0 0 .55  0 0 0 0 .65  0 0 0 0 1  0 0 0 {p["grain"]} 0"/></filter>',
         '<filter id="soft"><feGaussianBlur stdDeviation="1.4"/></filter>',
         '</defs>',
         f'<rect width="{W}" height="{H}" fill="url(#sky)"/>',
         f'<rect width="{W}" height="{H}" fill="url(#glow)"/>']
    # depth layers: (base line, min h, max h, width range, gap, window density)
    specs = [(horizon, 60, 300, (18, 46), 2, .0),
             (horizon + 30, 80, 380, (26, 64), 3, .04),
             (horizon + 70, 120, 470, (34, 90), 4, .08),
             (horizon + 120, 160, 560, (50, 130), 6, .12)]
    refl = []
    for li, (base, hmin, hmax, wr, gap, dens) in enumerate(specs):
        col = p['layers'][li]
        x = -random.randint(0, 40)
        s.append(f'<linearGradient id="L{li}" gradientUnits="userSpaceOnUse" x1="0" y1="{base - hmax}" x2="0" y2="{base + 40}"><stop offset="0" stop-color="{col}"/><stop offset=".7" stop-color="{col}"/><stop offset="1" stop-color="{p["fog"]}"/></linearGradient>')
        g = [f'<g fill="url(#L{li})">']
        wins = []
        while x < W:
            w = random.randint(*wr)
            # taller towers toward the glow centre for a skyline peak, plus random spikes
            peak = 1 - abs((x + w / 2) / W - .62) * 1.1
            h = random.randint(hmin, int(hmin + (hmax - hmin) * max(.25, peak)))
            if random.random() < .08: h = int(h * 1.45)
            top = base - h
            g.append(f'<rect x="{x}" y="{top}" width="{w}" height="{H - top}"/>')
            # stepped crown / setback
            if random.random() < .45 and w > 30:
                sw = int(w * random.uniform(.35, .65)); sx = x + (w - sw) // 2; sh = random.randint(10, 40)
                g.append(f'<rect x="{sx}" y="{top - sh}" width="{sw}" height="{sh + 1}"/>')
                top2 = top - sh
            else:
                top2 = top
            if random.random() < .3:  # antenna
                ax = x + w // 2
                g.append(f'<rect x="{ax}" y="{top2 - random.randint(18, 60)}" width="1.6" height="{random.randint(18, 60) + 2}"/>')
            if li >= 2 and w > 40:
                for rx in range(x + 6, x + w - 4, random.choice([6, 8, 12])):
                    wins.append(f'<rect x="{rx}" y="{top + 4}" width=".8" height="{base - top - 4}" fill="{p["win"]}" opacity=".07"/>')
            if dens:
                for wy in range(top + 8, base - 6, 9):
                    for wx in range(x + 4, x + w - 4, 7):
                        if random.random() < dens:
                            c = p['win2'] if random.random() < .06 else p['win']
                            op = random.uniform(.35, .95)
                            wins.append(f'<rect x="{wx}" y="{wy}" width="3" height="2" fill="{c}" opacity="{op:.2f}"/>')
            if li == 3 and random.random() < .5:
                refl.append((x + w / 2, w))
            x += w + random.randint(0, gap)
        g.append('</g>')
        s += g + wins
        # fog band between layers: the "Ending Blue" haze
        s.append(f'<rect x="0" y="{base - 150}" width="{W}" height="220" fill="url(#fog)"/>')
    # water: dark band with shimmering vertical reflections and horizontal ripples
    wl = horizon + 150
    s.append(f'<rect x="0" y="{wl}" width="{W}" height="{H - wl}" fill="url(#water)"/>')
    g = [f'<g filter="url(#soft)" fill="{p["refl"]}">']
    for cx, w in refl:
        for k in range(random.randint(3, 7)):
            y = wl + 6 + k * random.randint(10, 22)
            ww = w * random.uniform(.2, .7)
            g.append(f'<rect x="{cx - ww / 2:.0f}" y="{y}" width="{ww:.0f}" height="1.6" opacity="{random.uniform(.15, .5):.2f}"/>')
    g.append('</g>')
    s += g
    for k in range(14):
        y = wl + 8 + k * 14 + random.randint(-3, 3)
        s.append(f'<rect x="{random.randint(0, 600)}" y="{y}" width="{random.randint(300, 1000)}" height="1" fill="{p["refl"]}" opacity="{random.uniform(.05, .18):.2f}"/>')
    s.append(f'<rect width="{W}" height="{H}" filter="url(#gr)"/>')
    s.append('</svg>')
    return '\n'.join(s)

for name, p in PAL.items():
    with open(os.path.join(OUT, f'gits-{name}.svg'), 'w') as f:
        f.write(city(p, 7))
print('ok', [os.path.getsize(os.path.join(OUT, f'gits-{n}.svg')) for n in PAL])
