"""Prüft die Renders (docs/render-auftrag-zitrone.md, „Prüfen, bevor du fertig meldest“). Gibt nur Text aus.
Nutzung: python3 check.py step0|test|final   (Pfade relativ zum Repo)"""
import sys, os, json, hashlib, math
import numpy as np
from PIL import Image, ImageFilter

REPO = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..'))
R = REPO + '/renders'
MODE = sys.argv[1] if len(sys.argv) > 1 else 'final'
SOLL = (484, 246, 955, 1704)
GRAU = (242, 240, 236)
fails = []


def ok(cond, msg):
    print(('OK   ' if cond else 'FEHL ') + msg)
    if not cond:
        fails.append(msg)


def bbox(path_or_im):
    im = Image.open(path_or_im) if isinstance(path_or_im, str) else path_or_im
    a = np.asarray(im.convert('RGBA'))[:, :, 3]
    ys, xs = np.where(a > 0)
    return (int(xs.min()), int(ys.min()), int(xs.max()), int(ys.max())), im.size


def near(b, s=SOLL, tol=3):
    return max(abs(b[i] - s[i]) for i in range(4)) <= tol


def md5(p):
    return hashlib.md5(open(p, 'rb').read()).hexdigest()


def dark_inside(path, thr=12):
    """Schwarze Flecken im Glas: dunkle Pixel innerhalb der Flasche, nach Öffnung (Schrift und dünne Linien fallen weg).
    Läuft auf 1440 px Breite, Ergebnis in Pixeln dieser Größe."""
    from numpy.lib.stride_tricks import sliding_window_view as sw

    def mn(x, k, f=np.min):
        p = k // 2
        for ax in (0, 1):
            pad = [(0, 0), (0, 0)]; pad[ax] = (p, p)
            x = f(sw(np.pad(x, pad, mode='edge'), k, axis=ax), axis=-1)
        return x

    def minimum_filter(x, size): return mn(x, size, np.min)
    def maximum_filter(x, size): return mn(x, size, np.max)
    im = Image.open(path).convert('RGBA')
    if im.width > 1440:
        im = im.resize((1440, round(im.height * 1440 / im.width)), Image.BILINEAR)
    a = np.asarray(im).astype(int)
    m = minimum_filter(a[:, :, 3] > 250, size=41)
    dark = (a[:, :, :3].max(axis=2) < thr) & m
    blob = maximum_filter(minimum_filter(dark, size=13), size=13)
    return int(blob.sum())


def sheet(paths, out, h=240, cols=12, label=True):
    ims = []
    for p in paths:
        im = Image.open(p).convert('RGBA')
        im = im.resize((round(im.width * h / im.height), h), Image.LANCZOS)
        bg = Image.new('RGBA', im.size, GRAU + (255,)); bg.alpha_composite(im)
        ims.append(bg.convert('RGB'))
    w = max(i.width for i in ims)
    rows = math.ceil(len(ims) / cols)
    S = Image.new('RGB', (cols * w, rows * h), GRAU)
    for k, im in enumerate(ims):
        S.paste(im, ((k % cols) * w + (w - im.width) // 2, (k // cols) * h))
    S.save(out, quality=85)
    print('Kontaktbogen: %s (%d Bilder, %dx%d)' % (os.path.relpath(out, REPO), len(ims), S.width, S.height))


def motion_checks():
    M = json.load(open(R + '/motion.json'))
    print('Referenzvolumen Tee: %.2f ml, Pivot z = %.4f m, Solver %s, Bake %.0f s' % (M['vref'] * 1e6, M['zc'], M['solver'], M['bake_seconds']))
    print('Aufrecht (Front): Spiegel %.5f m, heutige Tee-Oberkante %.5f m, Diff %.3f mm' % (M['upright_h'], M['tee_top_world'], (M['upright_h'] - M['tee_top_world']) * 1000))
    tc = M['tilt_check']
    ok(tc['bottom_closer'], 'Neigung: Boden kommt zur Kamera (Boden y %.4f < Deckel y %.4f)' % (tc['bottom_y'], tc['top_y']))
    for seq in ('hero-rise', 'turn-front'):
        rows = M[seq]
        n = len(rows)
        sp = [abs(rows[i + 1]['spin'] - rows[i]['spin']) for i in range(n - 1)]
        print('%s: %d Frames, Spin %.2f° -> %.2f° (gesamt %.2f°), Rise %.1f° -> %.1f°' % (
            seq, n, rows[0]['spin'], rows[-1]['spin'], rows[-1]['spin'] - rows[0]['spin'], rows[0]['rise'], rows[-1]['rise']))
        ok(max(sp) <= 3.0, '%s: Spin pro Frame max %.3f° (≤ 3°)' % (seq, max(sp)))
        small = [(i + 1, round(s, 4)) for i, s in enumerate(sp) if s < 0.05]
        ok(not small, '%s: Spin pro Frame min %.4f° (≥ 0,05°)%s' % (seq, min(sp), ('; darunter: Frame-Paare ' + str(small)) if small else ''))
        ok(rows[0]['tilt'] == 0 and rows[-1]['tilt'] == 0, '%s: Neigung Frame 1 = %g°, letztes = %g°' % (seq, rows[0]['tilt'], rows[-1]['tilt']))
        mx = max(rows, key=lambda r: r['tilt'])
        ok(abs(mx['tilt'] - 12) < 0.05, '%s: Neigung max %.3f° bei Frame %d (t=%.2f)' % (seq, mx['tilt'], mx['frame'], (mx['frame'] - 1) / (n - 1)))
        still = []
        for i in range(n - 1):
            a, b = rows[i], rows[i + 1]
            if max(abs(a[k] - b[k]) for k in ('spin', 'tilt', 'rise')) < 1e-9:
                still.append(i + 1)
        ok(not still, '%s: kein Frame-Paar ohne Änderung %s' % (seq, still or ''))
        ve = max(abs(r['vol_err']) for r in rows)
        ok(ve <= 0.01, '%s: Volumen max. Abweichung %.4f %%' % (seq, ve * 100))
        tenth = rows[::10] + [rows[-1]]
        flat = max(r['top_tilt_deg'] for r in tenth); dev = max(r['top_dev_mm'] for r in tenth)
        flat = flat if M.get('sliver_filter') else 0.0
        area = min(r['top_area_cm2'] for r in tenth)
        ok(flat < 0.05 and dev < 0.01 and area > 0, '%s: Spiegel in jedem 10. Frame waagerecht (Normale max %.4f°, Höhe max %.4f mm, Fläche min %.2f cm²)' % (seq, flat, dev, area))
    r1 = M['hero-rise'][0]
    ok(r1['h'] > M['zc'] and r1['air_gap'] > 0, 'Liegend (hero-rise 1): Spiegel %.1f mm über der Achse, Luft oben %.2f mm dick' % ((r1['h'] - M['zc']) * 1000, r1['air_gap'] * 1000))


def step0():
    res = json.load(open(R + '/step0/result.json'))
    c = res['camera']
    ok(abs(c['rot_deg'][0] - 90) < 1e-3 and abs(c['rot_deg'][1]) < 1e-3, 'Kamera: Rotation %s, Shift Y %.4f, %s, %g mm' % (
        [round(x, 4) for x in c['rot_deg']], c['shift_y'], c['sensor_fit'], c['lens']))
    for n in ('front', 'ad'):
        b, s = bbox(R + '/step0/%s.png' % n)
        old = REPO + '/public/bottle/stills/%s-gruentee-zitrone.webp' % n
        bo, _ = bbox(old)
        ok(near(b), '%s: Umriss %s (Soll %s ±3), alt %s, Größe %s' % (n, b, SOLL, bo, s))
    print('Spin Front %.2f°, Werbefläche %.2f°, α = %.2f°' % (res['spin_front'], res['spin_ad'], abs(res['spin_ad'] - res['spin_front'])))
    ab = res['ad_block']
    print('Werbeblock (Geometrie, Etikett-Zeilen 186–1681): %.2f %% bis %.2f %%, linke Kante %.2f %%' % (ab['top'], ab['bottom'], ab['bottle_left_mid']))
    cal = res['calib']
    print('Kalibrierung: Grau gemessen %s (Abw. %s), Gelb gemessen %s (Abw. %s)' % (cal['gray'], cal['dgray'], cal['yellow'], cal['dyellow']))
    print('  Korrekturfarben linear: Grau %s, Gelb %s' % ([round(x, 5) for x in cal['gray_lin']], [round(x, 5) for x in cal['yellow_lin']]))
    ok(max(map(abs, cal['dgray'] + cal['dyellow'])) <= 2, 'Kalibrierung ±2 pro Kanal')
    M = json.load(open(R + '/motion.json'))
    nr, nt = M['n']['hero-rise'], M['n']['turn-front']
    tr, tt, tl = res['t_rise_mid'], res['t_turn_mid'], res['t_liegend']
    total = nr * tr + (nt - 1) * tt + tt + tl
    print('Zeiten: Front %.1f s, Werbefläche %.1f s, turn-front Mitte %.1f s (1440×1920), hero-rise Mitte %.1f s (2880²), hero-liegend %.1f s (3121²)' % (
        res['t_front'], res['t_ad'], tt, tr, tl))
    print('Hochrechnung: hero-rise %d × %.0f s = %.0f min, turn-front %d × %.0f s = %.0f min, Standbilder %.0f s -> gesamt %.1f h' % (
        nr, tr, nr * tr / 60, nt - 1, tt, (nt - 1) * tt / 60, tt + tl, total / 3600))
    ok(total < 8 * 3600, 'Renderzeit unter 8 h')
    for n in ('turn-front_mid', 'hero-rise_mid'):
        print('%s: dunkle Pixel innen %d (Referenz Front %d)' % (n, dark_inside(R + '/step0/%s.png' % n), dark_inside(R + '/step0/front.png')))
    motion_checks()
    sheet([R + '/step0/' + n for n in ('front.png', 'ad.png', 'turn-front_mid.png', 'hero-rise_mid.png')], R + '/step0/sheet.jpg', h=480, cols=4)


def test():
    paths = []
    for seq in ('hero-rise', 'turn-front'):
        fs = sorted(os.listdir(R + '/test/' + seq))
        fs = [f for f in fs if f.endswith('.png') and '.tmp' not in f]
        print('%s: %s' % (seq, fs))
        paths += [R + '/test/%s/%s' % (seq, f) for f in fs]
    sheet(paths, R + '/test/sheet.jpg', h=360, cols=5)


def final():
    st = R + '/stills'
    M = json.load(open(R + '/motion.json'))
    counts = {}
    for seq in ('hero-rise', 'turn-front'):
        fs = sorted(f for f in os.listdir(R + '/' + seq) if f.endswith('.png') and '.tmp' not in f)
        counts[seq] = fs
        ok(len(fs) == M['n'][seq] and fs[0] == '0001.png' and fs[-1] == '%04d.png' % M['n'][seq], '%s: %d Frames' % (seq, len(fs)))
        sz = {Image.open(R + '/%s/%s' % (seq, f)).size for f in fs}
        ok(sz == ({(2880, 2880)} if seq == 'hero-rise' else {(1440, 1920)}), '%s: Größen %s' % (seq, sz))
    for n in ('ad', 'front', 'flavor'):
        b, s = bbox('%s/%s-gruentee-zitrone.png' % (st, n))
        ok(near(b) and s == (1440, 1920), '%s: Umriss %s (Soll %s ±3), Größe %s' % (n, b, SOLL, s))
    # Übergänge
    last = R + '/hero-rise/%04d.png' % M['n']['hero-rise']
    ref = Image.open(last).convert('RGBA').resize((1920, 1920), Image.LANCZOS).crop((240, 0, 1680, 1920))
    ad = Image.open(st + '/ad-gruentee-zitrone.png').convert('RGBA')
    diff = np.abs(np.asarray(ref).astype(int) - np.asarray(ad).astype(int)).mean()
    ok(diff < 1.5, 'ad = letztes hero-rise-Frame, auf 1920 verkleinert und mittig zugeschnitten (mittl. Abw. %.2f)' % diff)
    ok(md5(R + '/turn-front/0001.png') == md5(st + '/ad-gruentee-zitrone.png'), 'turn-front 0001 = ad (identische Datei)')
    ok(md5(R + '/turn-front/%04d.png' % M['n']['turn-front']) == md5(st + '/flavor-gruentee-zitrone.png'), 'flavor = letztes turn-front-Frame (identische Datei)')
    # Hero-Standbild
    hl = REPO + '/public/bottle/stills/hero-liegend.png'
    im = Image.open(hl); a = np.asarray(im.convert('RGBA'))[:, :, 3]
    colh = (a > 0).sum(axis=0)
    w = im.width; k = max(1, w // 30)
    left, right = colh[:k * 3].max(), colh[-k * 3:].max()
    ok(im.width == 2400, 'hero-liegend: %d × %d px (%s, %.0f kB)' % (im.width, im.height, im.mode, os.path.getsize(hl) / 1024))
    ok(right < left, 'hero-liegend: Deckel rechts (Kante rechts %d px hoch, links %d px)' % (right, left))
    b, _ = bbox(hl)
    print('     hero-liegend Alpha-Umriss %s, Rand links %d, oben %d, rechts %d, unten %d px' % (b, b[0], b[1], im.width - 1 - b[2], im.height - 1 - b[3]))
    # Flüssigkeit, Bewegung
    motion_checks()
    # schwarze Stellen
    refd = dark_inside(st + '/front-gruentee-zitrone.png')
    worst = []
    for seq in ('hero-rise', 'turn-front'):
        for f in counts[seq][::10] + [counts[seq][-1]]:
            worst.append((dark_inside(R + '/%s/%s' % (seq, f)), seq, f))
    worst.sort(reverse=True)
    lim = max(500, refd * 3)
    ok(worst[0][0] <= lim, 'Keine schwarzen Stellen: max. %d dunkle Pixel innen (%s %s), Front %d, Grenze %d' % (worst[0][0], worst[0][1], worst[0][2], refd, lim))
    # Werbeblock aus step0
    try:
        ab = json.load(open(R + '/step0/result.json'))['ad_block']
        print('Werbeblock in ad: %.2f %% bis %.2f %% (alt 37,85 %% bis 75,79 %%), linke Kante %.2f %%' % (ab['top'], ab['bottom'], ab['bottle_left_mid']))
    except Exception as e:
        print('Werbeblock: %s' % e)
    # Renderzeit
    if os.path.exists(R + '/progress.txt'):
        tot = {}
        for line in open(R + '/progress.txt'):
            p = line.split()
            if len(p) >= 3 and not p[0].endswith('-test'):
                tot[(p[0], p[1])] = float(p[2])
        s = sum(tot.values())
        print('Renderzeit (Summe der Frames): %.1f h, %d Renders' % (s / 3600, len(tot)))
    paths = []
    for seq in ('hero-rise', 'turn-front'):
        sel = counts[seq][::10]
        if counts[seq][-1] not in sel:
            sel.append(counts[seq][-1])
        paths += [R + '/%s/%s' % (seq, f) for f in sel]
    sheet(paths, R + '/contact-sheet.jpg', h=300, cols=13)


{'step0': step0, 'test': test, 'final': final}[MODE]()
print('\n%s: %d Fehler' % (MODE, len(fails)))
for f in fails:
    print('  - ' + f)
