"""Prüft die Sorten-Renders (docs/render-auftrag-sorten.md). Gibt nur Text aus, baut Kontaktbögen als Datei.
Nutzung: python3 check_sorten.py step0|test|final"""
import sys, os, json, hashlib, math
import numpy as np
from PIL import Image
# Hilfsfunktionen aus check.py übernehmen, ohne dessen Prüfung auszuführen (Datei bleibt unverändert)
_src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'check.py')).read()
_src = _src[:_src.index("\n{'step0': step0")].replace("MODE = sys.argv[1]", "_MODE_CHECK = sys.argv[1]")
_ns = {'__file__': os.path.join(os.path.dirname(os.path.abspath(__file__)), 'check.py')}
exec(compile(_src, 'check.py', 'exec'), _ns)
bbox, near, md5, dark_inside, sheet, ok, fails = (_ns[k] for k in ('bbox', 'near', 'md5', 'dark_inside', 'sheet', 'ok', 'fails'))
SOLL, GRAU, REPO, R = _ns['SOLL'], _ns['GRAU'], _ns['REPO'], _ns['R']

MODE = sys.argv[1] if len(sys.argv) > 1 else 'final'
KEYS = ('kamille-pfirsich', 'mate-blutorange')


def motion_tb():
    M = json.load(open(R + '/motion-turnback.json'))
    rows = M['rows']; n = len(rows)
    bi = M['beta_info']
    print('β = %.3f° (Spin Nährwerte %.3f°; UV analytisch %.3f°, u = %.5f), N = %d Frames' % (M['beta'], bi['spin_nutri'], bi['beta_uv_analytic'], bi['u'], n))
    print('Referenzvolumen %.2f ml, Pivot z = %.4f m, Solver %s, Bake %.0f s' % (M['vref'] * 1e6, M['zc'], M['solver'], M['bake_seconds']))
    ok(n == max(120, math.ceil(M['beta'] * 1.11 / 3) + 1), 'Frames N = %d nach Formel' % n)
    ok(M['tilt_check']['bottom_closer'], 'Neigung: Boden kommt zur Kamera')
    sp = [abs(rows[i + 1]['spin'] - rows[i]['spin']) for i in range(n - 1)]
    print('Spin %.3f° -> %.3f° (gesamt %.3f°)' % (rows[0]['spin'], rows[-1]['spin'], rows[-1]['spin'] - rows[0]['spin']))
    ok(max(sp) <= 3.0, 'Spin pro Frame max %.3f° (≤ 3°)' % max(sp))
    small = [(i + 1, round(s, 4)) for i, s in enumerate(sp) if s < 0.05]
    ok(not small, 'Spin pro Frame min %.4f° (≥ 0,05°)%s' % (min(sp), ('; darunter Frame-Paare ' + str(small)) if small else ''))
    ok(rows[0]['tilt'] == 0 and rows[-1]['tilt'] == 0, 'Neigung Frame 1 = %g°, letztes = %g°' % (rows[0]['tilt'], rows[-1]['tilt']))
    mx = max(rows, key=lambda r: r['tilt'])
    ok(abs(mx['tilt'] - 12) < 0.05, 'Neigung max %.3f° bei Frame %d' % (mx['tilt'], mx['frame']))
    still = [i + 1 for i in range(n - 1) if max(abs(rows[i][k] - rows[i + 1][k]) for k in ('spin', 'tilt', 'rise')) < 1e-9]
    ok(not still, 'kein Frame-Paar ohne Änderung %s' % (still or ''))
    ve = max(abs(r['vol_err']) for r in rows)
    ok(ve <= 0.01, 'Volumen max. Abweichung %.5f %%' % (ve * 100))
    tenth = rows[::10] + [rows[-1]]
    flat = max(r['top_tilt_deg'] for r in tenth); dev = max(r['top_dev_mm'] for r in tenth); area = min(r['top_area_cm2'] for r in tenth)
    ok(flat < 0.05 and dev < 0.01 and area > 0, 'Spiegel in jedem 10. Frame waagerecht (Normale max %.4f°, Höhe max %.5f mm, Fläche min %.2f cm²)' % (flat, dev, area))
    Z = json.load(open(R + '/motion.json'))['turn-front'][-1]
    r0 = rows[0]
    ok(abs(r0['spin'] - Z['spin']) < 1e-9 and r0['tilt'] == Z['tilt'] == 0 and abs(r0['h'] - Z['h']) < 1e-6,
       'Frame 1 = Pose letztes turn-front-Frame (Spin %.1f°, Spiegel-Diff %.4f mm)' % (r0['spin'], (r0['h'] - Z['h']) * 1000))
    return M


def calib_line(key, m):
    print('Kalibrierung %s: Grau gemessen %s (Abw. %s), Sorte gemessen %s (Abw. %s)' % (key, m['gray'], [round(x, 2) for x in m['dgray']], m['flavor'], [round(x, 2) for x in m['dflavor']]))
    print('  Korrekturfarben linear: Grau %s, Sorte %s' % ([round(x, 5) for x in m['gray_lin']], [round(x, 5) for x in m['flavor_lin']]))
    ok(max(map(abs, m['dgray'] + m['dflavor'])) <= 2, 'Kalibrierung %s ±2 pro Kanal' % key)


def step0():
    d = R + '/sorten-step0'
    res = json.load(open(d + '/result.json'))
    print('Front-Pose: %s' % {k: round(v, 5) for k, v in res['front_pose'].items()})
    b, s = bbox(d + '/front-zitrone.png')
    bo, _ = bbox(REPO + '/public/bottle/stills/front-gruentee-zitrone.webp')
    ok(near(b), 'Rig-Check Zitrone-Front: Umriss %s (Soll %s ±3), public %s, Größe %s' % (b, SOLL, bo, s))
    a = np.asarray(Image.open(d + '/front-zitrone.png').convert('RGBA')).astype(int)
    z = np.asarray(Image.open(R + '/stills/front-gruentee-zitrone.png').convert('RGBA')).astype(int)
    print('     Abweichung zum Roh-Render stills/front-gruentee-zitrone.png: mittel %.3f, max %d' % (np.abs(a - z).mean(), np.abs(a - z).max()))
    for key in KEYS:
        b, s = bbox('%s/front-%s.png' % (d, key))
        ok(near(b), 'Front %s: Umriss %s, Größe %s, %.1f s, Absorption %s' % (key, b, s, res['t_front_' + key], res['absorption_' + key]))
        calib_line(key, res['calib'][key])
    M = motion_tb()
    if 't_tb_mid' in res:
        n = M['n']; tt = res['t_tb_mid']; tf = res['t_front_mate-blutorange']
        total = n * tt + 3 * tf
        print('Testframe turn-back %d (2160×2880): %.1f s; Standbilder je %.1f s' % (res['tb_mid'], tt, tf))
        print('Hochrechnung: %d × %.0f s + 3 × %.0f s = %.2f h' % (n, tt, tf, total / 3600))
        ok(total < 8 * 3600, 'Renderzeit unter 8 h')
        b, s = bbox(d + '/turn-back_mid.png')
        print('turn-back Mitte: Umriss %s, Größe %s, dunkle Pixel innen %d (Zitrone-Front %d)' % (b, s, dark_inside(d + '/turn-back_mid.png'), dark_inside(d + '/front-zitrone.png')))
    sheet([d + '/front-zitrone.png'] + ['%s/front-%s.png' % (d, k) for k in KEYS], d + '/sheet.jpg', h=1100, cols=3)


def test():
    d = R + '/sorten-test'
    paths = sorted('%s/stills/%s' % (d, f) for f in os.listdir(d + '/stills') if f.endswith('.png') and '.tmp' not in f)
    paths += sorted('%s/turn-back/%s' % (d, f) for f in os.listdir(d + '/turn-back') if f.endswith('.png') and '.tmp' not in f)
    for p in paths:
        print(os.path.relpath(p, R), Image.open(p).size, bbox(p)[0])
    sheet(paths, d + '/sheet.jpg', h=480, cols=4)


def final():
    M = json.load(open(R + '/motion-turnback.json')); n = M['n']
    st, hd, tb = R + '/stills', R + '/stills-hd', R + '/turn-back'
    fs = sorted(f for f in os.listdir(tb) if f.endswith('.png') and '.tmp' not in f)
    ok(len(fs) == n and fs[0] == '0001.png' and fs[-1] == '%04d.png' % n, 'turn-back: %d Frames' % len(fs))
    ok({Image.open(tb + '/' + f).size for f in fs} == {(1440, 1920)}, 'turn-back: alle 1440 × 1920')
    for name in ('flavor-kamille-pfirsich', 'front-kamille-pfirsich', 'flavor-mate-blutorange', 'front-mate-blutorange', 'flavor-gruentee-zitrone'):
        b, s = bbox('%s/%s.png' % (st, name))
        ok(near(b) and s == (1440, 1920), '%s: Umriss %s (Soll %s ±3), Größe %s' % (name, b, SOLL, s))
    fb = [bbox('%s/flavor-%s.png' % (st, k))[0] for k in ('gruentee-zitrone',) + KEYS]
    spread = max(max(x[i] for x in fb) - min(x[i] for x in fb) for i in range(4))
    ok(spread <= 3, 'flavor-Bilder deckungsgleich: max. Abstand der Umrisse %d px %s' % (spread, fb))
    # Übergänge
    ok(md5(tb + '/0001.png') == md5(st + '/flavor-mate-blutorange.png'), 'flavor-mate = Frame 1 (identische Datei)')
    bs = Image.open(hd + '/back-mate-blutorange.png').convert('RGBa').resize((1440, 1920), Image.LANCZOS).convert('RGBA')
    la = Image.open(tb + '/%04d.png' % n).convert('RGBA')
    dif = np.abs(np.asarray(bs).astype(int) - np.asarray(la).astype(int))
    ok(dif.mean() < 1.5 and near(bbox(bs)[0], bbox(la)[0], 1), 'back-mate verkleinert = letztes Frame (mittl. Abw. %.3f, Umriss %s vs %s)' % (dif.mean(), bbox(bs)[0], bbox(la)[0]))
    # back: Umriss, Glasboden
    bk = hd + '/back-mate-blutorange.png'
    b, s = bbox(bk)
    k = 1920 / 2880
    print('back-mate-blutorange: Größe %s, Alpha-Umriss %s; auf 1920 Höhe (1280 × 1920): (%.1f, %.1f)–(%.1f, %.1f)' % (s, b, b[0] * k, b[1] * k, b[2] * k, b[3] * k))
    ok(s == (2160, 2880), 'back-mate: 2160 × 2880')
    print('     Glasboden (unterste Alpha-Zeile): %d von 2880, auf 1920: %.1f' % (b[3], b[3] * k))
    a = np.asarray(Image.open(bk).convert('RGBA'))[:, :, 3]
    cols = np.where(a[int(b[1] + 0.55 * (b[3] - b[1]))] > 0)[0]
    print('     Mitte der Flasche (Bauch): x = %.1f von 2160, Bildmitte 1080' % ((cols.min() + cols.max()) / 2))
    motion_tb()
    refd = dark_inside(st + '/front-mate-blutorange.png')
    worst = sorted(((dark_inside(tb + '/' + f), f) for f in fs[::10] + [fs[-1]]), reverse=True)
    lim = max(500, refd * 3)
    ok(worst[0][0] <= lim, 'Keine schwarzen Stellen: max. %d dunkle Pixel innen (%s), Front %d, Grenze %d' % (worst[0][0], worst[0][1], refd, lim))
    if os.path.exists(R + '/progress-sorten.txt'):
        tot = {}
        for line in open(R + '/progress-sorten.txt'):
            p = line.split()
            if len(p) >= 3 and not p[0].endswith('-test'):
                tot[(p[0], p[1])] = float(p[2])
        tbs = [v for (q, f), v in tot.items() if q == 'turn-back']
        print('Renderzeit: %.2f h gesamt, %d Renders, turn-back im Mittel %.1f s/Frame' % (sum(tot.values()) / 3600, len(tot), np.mean(tbs) if tbs else 0))
    sel = fs[::10] + ([fs[-1]] if fs[-1] not in fs[::10] else [])
    stills = ['%s/%s.png' % (st, x) for x in ('flavor-gruentee-zitrone', 'flavor-kamille-pfirsich', 'flavor-mate-blutorange',
                                              'front-kamille-pfirsich', 'front-mate-blutorange')] + [bk]
    sheet([tb + '/' + f for f in sel] + stills, R + '/contact-sheet-sorten.jpg', h=300, cols=10)
    # 100-%-Ausschnitt der Nährwert-Spalte zur Sichtprüfung
    im = Image.open(bk).convert('RGBA')
    cx = (b[0] + b[2]) // 2
    crop = im.crop((cx - 380, int(b[1] + 0.32 * (b[3] - b[1])), cx + 380, int(b[1] + 0.92 * (b[3] - b[1]))))
    bg = Image.new('RGBA', crop.size, GRAU + (255,)); bg.alpha_composite(crop)
    bg.convert('RGB').save(R + '/back-naehrwerte-100.jpg', quality=90)
    print('Ausschnitt 100 %%: renders/back-naehrwerte-100.jpg (%d × %d)' % crop.size)


{'step0': step0, 'test': test, 'final': final}[MODE]()
print('\n%s: %d Fehler' % (MODE, len(fails)))
for f in fails:
    print('  - ' + f)
