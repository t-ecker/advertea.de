"""Render-Pipeline Flasche Grüntee Zitrone (docs/render-auftrag-zitrone.md).

Aufruf (macOS):
  Blender -b "flasche Render/advertea_flasche_v2.blend" --python scripts/render/render.py -- <modus> ['{json}']
Modi:
  bake   Rig + Keyframes + Tee-Spiegel (Bisektion) -> renders/motion.json, renders/rig.blend
  step0  Farbkalibrierung, Front/Werbefläche 1440x1920, Testframes (Zeit) -> renders/step0/
  test   5 Schlüsselframes je Sequenz in 25 % -> renders/test/
  full   alle Frames + front-Standbild + hero-liegend (roh). Überspringt vorhandene Dateien.
Die .blend wird nie überschrieben.
"""
import bpy, bmesh, math, json, sys, os, time
from mathutils import Vector, Matrix
from bpy_extras.object_utils import world_to_camera_view

REPO = '/Users/tomecker/Desktop/advertea/website1'
OUT = REPO + '/renders'
PLATES = REPO + '/scripts/render/plates'
argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
MODE = argv[0] if argv else 'bake'
OPT = json.loads(argv[1]) if len(argv) > 1 else {}

S = bpy.context.scene
D = bpy.data
GRAY = (242, 240, 236)       # #F2F0EC
YELLOW = (253, 213, 6)       # #FDD506
ALPHA = 120.2                # Front -> Werbefläche (Grad), Drehung negativ um z
RISE_RES = 2880              # hero-rise Quadrat
TURN_RES = (1440, 1920)
LIEGEND_RES = 3121
TURN_BASE = 1000             # turn-front liegt in der Szene bei Frame 1001..
os.makedirs(OUT, exist_ok=True)


def s2l(c):
    c = c / 255.0
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def nframes(total):
    return max(120, math.ceil(total * 1.11 / 3) + 1)


N_RISE = nframes(ALPHA)
N_TURN = nframes(360 - ALPHA)


def log(msg):
    print('[render.py]', msg, flush=True)


# ---------------------------------------------------------------- Bewegung
def ramp(t):
    """Position 0..1: Geschwindigkeit per Smoothstep in den ersten/letzten 10 % hoch/runter."""
    V = 1 / 0.9
    def head(x):  # Integral von smoothstep, x in 0..1
        return x ** 3 - x ** 4 / 2
    if t <= 0.1:
        return V * 0.1 * head(t / 0.1)
    if t >= 0.9:
        return 1 - V * 0.1 * head((1 - t) / 0.1)
    return V * (0.05 + (t - 0.1))


def tilt_curve(u):
    return 12.0 * (1 - math.cos(2 * math.pi * u)) / 2


def poses():
    out = {'hero-rise': [], 'turn-front': []}
    for i in range(1, N_RISE + 1):
        t = (i - 1) / (N_RISE - 1)
        p = ramp(t)
        out['hero-rise'].append(dict(frame=i, scene_frame=i, spin=-ALPHA * p,
                                     rise=90.0 * (1 - p), tilt=tilt_curve(t ** 1.357)))
    tot = 360 - ALPHA
    for i in range(1, N_TURN + 1):
        t = (i - 1) / (N_TURN - 1)
        p = ramp(t)
        out['turn-front'].append(dict(frame=i, scene_frame=TURN_BASE + i, spin=-ALPHA - tot * p,
                                      rise=0.0, tilt=tilt_curve(t)))
    return out


# ---------------------------------------------------------------- Szene
def setup_render():
    c = S.cycles
    c.samples = 256
    c.seed = 0
    c.use_animated_seed = False
    c.transmission_bounces = max(c.transmission_bounces, 12)
    c.max_bounces = max(c.max_bounces, 16)
    c.film_transparent_glass = False
    c.device = 'GPU'
    S.render.film_transparent = True
    S.render.use_motion_blur = False
    S.render.resolution_percentage = 100
    st = S.render.image_settings
    st.file_format = 'PNG'; st.color_mode = 'RGBA'; st.color_depth = '8'
    try:
        prefs = bpy.context.preferences.addons['cycles'].preferences
        prefs.compute_device_type = 'METAL'
        prefs.get_devices()
        for d in prefs.devices:
            d.use = (d.type == 'METAL')
        log('Geräte: ' + ', '.join(d.name for d in prefs.devices if d.use))
    except Exception as e:
        log('Gerätewahl: %s' % e)
    cam = D.objects['Kamera_Vorne']
    S.camera = cam
    cam.data.sensor_fit = 'VERTICAL'
    D.objects['Boden_Schattenfaenger'].hide_render = True


def build_rig():
    fl = D.objects['Flasche']
    col = fl.users_collection[0]
    # Flaschenmitte in lokalen Koordinaten (Glas + Deckel)
    zs = []
    for n in ('Glas', 'Deckel'):
        o = D.objects[n]
        zs += [(o.matrix_local @ Vector(c)).z for c in o.bound_box]
    zc_local = (min(zs) + max(zs)) / 2
    zc = zc_local * fl.scale.z
    rise = D.objects.new('Rise', None); col.objects.link(rise)
    tilt = D.objects.new('Tilt', None); col.objects.link(tilt)
    rise.location = (0, 0, zc)
    tilt.parent = rise; tilt.matrix_parent_inverse = Matrix(); tilt.location = (0, 0, 0)
    fl.parent = tilt; fl.matrix_parent_inverse = Matrix(); fl.location = (0, 0, -zc)
    for o in (rise, tilt, fl):
        o.rotation_mode = 'XYZ'; o.rotation_euler = (0, 0, 0)
    return rise, tilt, fl, zc


# Innenprofil (r, z) in mm, lokale Flaschenkoordinaten.
TEE_PROFILE = [(0, 9.4), (28.1, 9.75), (29.04, 10.46), (29.72, 11.35), (30.15, 12.39), (30.3, 13.48),
               (30.3, 151.2), (30.26, 153.16), (30.14, 155.11), (29.93, 157.05), (29.64, 158.96),
               (29.27, 160.84), (28.83, 162.68), (28.30, 164.47), (27.69, 166.21), (27.01, 167.88),
               (26.25, 169.48), (25.41, 171.0), (24.55, 172.36)]
GLASS_INNER = [(23.49, 173.6), (22.46, 174.84), (21.35, 175.98), (20.18, 177.01), (18.95, 177.93),
               (17.64, 178.73), (16.27, 179.42), (14.83, 179.98), (13.31, 180.43), (11.69, 180.75),
               (9.92, 180.94), (7.7, 181.0), (7.7, 183.0), (9.5, 183.6), (9.5, 184.6), (8.1, 185.2),
               (8.1, 196.6), (8.06, 196.91), (7.94, 197.2), (7.75, 197.45), (7.5, 197.64),
               (7.21, 197.76), (6.7, 197.8), (0, 197.8)]


def inner_profile():
    """Tee-Profil (liegt schon 0,1 mm in der Glaswand) + Glas-Innenwand darüber, 0,1 mm nach außen versetzt."""
    pts = TEE_PROFILE + GLASS_INNER
    out = list(TEE_PROFILE)
    n0 = len(TEE_PROFILE)
    for i in range(n0, len(pts) - 1):
        a, b = pts[i - 1], pts[i + 1]
        dr, dz = b[0] - a[0], b[1] - a[1]
        L = math.hypot(dr, dz)
        nr, nz = dz / L, -dr / L
        out.append((pts[i][0] + 0.1 * nr, pts[i][1] + 0.1 * nz))
    out.append((0, 197.8 + 0.1))
    return [(r / 1000, z / 1000) for r, z in out]


def build_liquid(fl):
    prof = inner_profile()
    seg = 192
    bm = bmesh.new()
    bot = bm.verts.new((0, 0, prof[0][1]))
    top = bm.verts.new((0, 0, prof[-1][1]))
    rings = []
    for r, z in prof[1:-1]:
        rings.append([bm.verts.new((r * math.cos(2 * math.pi * k / seg), r * math.sin(2 * math.pi * k / seg), z))
                      for k in range(seg)])
    for k in range(seg):
        k2 = (k + 1) % seg
        bm.faces.new((bot, rings[0][k2], rings[0][k]))
        for j in range(len(rings) - 1):
            bm.faces.new((rings[j][k], rings[j][k2], rings[j + 1][k2], rings[j + 1][k]))
        bm.faces.new((top, rings[-1][k], rings[-1][k2]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = D.meshes.new('Tee_Spiegel')
    bm.to_mesh(me); bm.free()
    for p in me.polygons:
        p.use_smooth = True
    liq = D.objects.new('Tee_Spiegel', me)
    fl.users_collection[0].objects.link(liq)
    liq.parent = fl; liq.matrix_parent_inverse = Matrix()
    me.materials.append(D.materials['Tee'])
    D.objects['Tee'].hide_render = True
    D.objects['Tee'].hide_viewport = True
    # welt-ausgerichteter Quader, Oberkante = Spiegelhöhe h
    cb = bmesh.new(); bmesh.ops.create_cube(cb, size=1.0)
    cme = D.meshes.new('Spiegel_Quader'); cb.to_mesh(cme); cb.free()
    cme.materials.append(D.materials['Tee'])
    cube = D.objects.new('Spiegel_Quader', cme)
    fl.users_collection[0].objects.link(cube)
    cube.hide_render = True; cube.display_type = 'WIRE'
    mod = liq.modifiers.new('Spiegel', 'BOOLEAN')
    mod.operation = 'INTERSECT'
    solvers = [e.identifier for e in mod.bl_rna.properties['solver'].enum_items]
    mod.solver = 'MANIFOLD' if 'MANIFOLD' in solvers and OPT.get('solver') != 'EXACT' else 'EXACT'
    mod.object = cube
    log('Boolean-Solver: ' + mod.solver)
    return liq, cube, mod.solver


def mesh_volume_world(obj, evaluated=True):
    dg = bpy.context.evaluated_depsgraph_get()
    dg.update()
    ev = obj.evaluated_get(dg) if evaluated else obj
    me = ev.to_mesh()
    bm = bmesh.new(); bm.from_mesh(me); bm.transform(ev.matrix_world)
    v = abs(bm.calc_volume())
    zs = [x.co.z for x in bm.verts]
    bm.free(); ev.to_mesh_clear()
    return v, (min(zs) if zs else 0), (max(zs) if zs else 0)


def set_pose(rig, p):
    rise, tilt, fl = rig
    rise.rotation_euler = (0, math.radians(p['rise']), 0)
    tilt.rotation_euler = (math.radians(-p['tilt']), 0, 0)   # Boden kommt zur Kamera
    fl.rotation_euler = (0, 0, math.radians(p['spin']))


def solve_level(liq, cube, vref):
    S.view_layers[0].update()
    mw = liq.matrix_world
    zs = [(mw @ v.co).z for v in liq.data.vertices]
    lo, hi = min(zs), max(zs)
    zmax = hi
    for _ in range(34):
        h = (lo + hi) / 2
        cube.location = (0, 0, h - 0.5)
        v, _, _ = mesh_volume_world(liq)
        if v < vref:
            lo = h
        else:
            hi = h
    h = (lo + hi) / 2
    cube.location = (0, 0, h - 0.5)
    v, _, _ = mesh_volume_world(liq)
    return h, v, zmax


def top_flatness(liq, h):
    dg = bpy.context.evaluated_depsgraph_get()
    ev = liq.evaluated_get(dg); me = ev.to_mesh(); mw = ev.matrix_world
    area = 0.0; dev = 0.0; ndev = 0.0
    for p in me.polygons:
        ws = [(mw @ me.vertices[i].co) for i in p.vertices]
        if p.area > 1e-9 and all(abs(w.z - h) < 1e-6 for w in ws):  # Splitterflächen (< 0,001 mm²) haben keine sinnvolle Normale
            n = (mw.to_3x3() @ p.normal).normalized()
            area += p.area
            dev = max(dev, max(abs(w.z - h) for w in ws))
            ndev = max(ndev, math.degrees(math.acos(min(1.0, abs(n.z)))))
    ev.to_mesh_clear()
    return area, dev, ndev


def apply_keys(rig, cube, motion):
    rise, tilt, fl = rig
    for seq in ('hero-rise', 'turn-front'):
        for p in motion[seq]:
            f = p['scene_frame']
            set_pose(rig, p)
            cube.location = (0, 0, p['h'] - 0.5)
            rise.keyframe_insert('rotation_euler', index=1, frame=f)
            tilt.keyframe_insert('rotation_euler', index=0, frame=f)
            fl.keyframe_insert('rotation_euler', index=2, frame=f)
            cube.keyframe_insert('location', index=2, frame=f)
    for o in (rise, tilt, fl, cube):
        for fc in o.animation_data.action.fcurves if hasattr(o.animation_data.action, 'fcurves') else []:
            for kp in fc.keyframe_points:
                kp.interpolation = 'LINEAR'
    try:
        for o in (rise, tilt, fl, cube):
            for layer in o.animation_data.action.layers:
                for strip in layer.strips:
                    for cb in strip.channelbags:
                        for fc in cb.fcurves:
                            for kp in fc.keyframe_points:
                                kp.interpolation = 'LINEAR'
    except Exception:
        pass


# ---------------------------------------------------------------- Platte
PLATE = {}


def setup_plate(calib):
    mat = D.materials['Hintergrundplatte']
    nt = mat.node_tree; N = nt.nodes; L = nt.links
    em = N['Platte Emission']
    tc = N.new('ShaderNodeTexCoord'); tc.name = 'Platte Fenster'
    img = N.new('ShaderNodeTexImage'); img.name = 'Platte Bild'
    img.extension = 'EXTEND'; img.interpolation = 'Linear'
    L.new(tc.outputs['Window'], img.inputs['Vector'])
    sep = N.new('ShaderNodeSeparateColor'); L.new(img.outputs['Color'], sep.inputs['Color'])
    mr = N.new('ShaderNodeMapRange'); mr.name = 'Platte Gelbanteil'; mr.clamp = True
    mr.inputs['From Min'].default_value = s2l(GRAY[2])
    mr.inputs['From Max'].default_value = s2l(YELLOW[2])
    mr.inputs['To Min'].default_value = 0.0
    mr.inputs['To Max'].default_value = 1.0
    L.new(sep.outputs['Blue'], mr.inputs['Value'])
    mix = N.new('ShaderNodeMix'); mix.name = 'Platte Farbe'; mix.data_type = 'RGBA'
    fac = mix.inputs[0]
    a = [i for i in mix.inputs if i.name == 'A' and i.type == 'RGBA'][0]
    b = [i for i in mix.inputs if i.name == 'B' and i.type == 'RGBA'][0]
    res = [o for o in mix.outputs if o.type == 'RGBA'][0]
    for l in list(em.inputs['Color'].links):
        L.remove(l)
    L.new(res, em.inputs['Color'])
    PLATE.update(nt=nt, img=img, mr=mr, fac=fac, a=a, b=b)
    set_plate_colors(calib['gray_lin'], calib['yellow_lin'])


def set_plate_colors(g, y):
    PLATE['a'].default_value = (*g, 1.0)
    PLATE['b'].default_value = (*y, 1.0)


def plate_gray():
    for l in list(PLATE['fac'].links):
        PLATE['nt'].links.remove(l)
    PLATE['fac'].default_value = 0.0


def plate_const(f):
    plate_gray(); PLATE['fac'].default_value = f


def plate_tex(path):
    im = D.images.load(path, check_existing=True)
    im.colorspace_settings.name = 'sRGB'
    PLATE['img'].image = im
    if not PLATE['fac'].links:
        PLATE['nt'].links.new(PLATE['mr'].outputs['Result'], PLATE['fac'])


def load_calib():
    p = OUT + '/calib.json'
    if os.path.exists(p):
        return json.load(open(p))
    return dict(gray_lin=[s2l(c) for c in GRAY], yellow_lin=[s2l(c) for c in YELLOW], measured=None)


# ---------------------------------------------------------------- Rendern
def region(rx, ry, margin=0.012):
    S.render.resolution_x = rx; S.render.resolution_y = ry
    cam = S.camera
    xs, ys = [], []
    for n in ('Glas', 'Deckel', 'Etikett'):
        o = D.objects[n]
        for c in o.bound_box:
            v = world_to_camera_view(S, cam, o.matrix_world @ Vector(c))
            xs.append(v.x); ys.append(v.y)
    return (max(0, min(xs) - margin), max(0, min(ys) - margin), min(1, max(xs) + margin), min(1, max(ys) + margin))


def render_to(path, rx, ry, border=None, crop=False):
    S.render.resolution_x = rx; S.render.resolution_y = ry
    S.render.resolution_percentage = int(OPT.get('pct', 100)) if MODE == 'test' else 100
    if border:
        S.render.use_border = True; S.render.use_crop_to_border = crop
        S.render.border_min_x, S.render.border_min_y, S.render.border_max_x, S.render.border_max_y = border
    else:
        S.render.use_border = False
    os.makedirs(os.path.dirname(path), exist_ok=True)
    tmp = path[:-4] + '.tmp.png'
    S.render.filepath = tmp
    t = time.time()
    bpy.ops.render.render(write_still=True)
    os.replace(tmp, path)
    return time.time() - t


def fresh(path):
    """Datei existiert und ist neuer als motion.json (alte Renders zählen nicht, Löschen ist gesperrt)."""
    m = OUT + '/motion.json'
    return os.path.exists(path) and os.path.getsize(path) > 0 and (
        not os.path.exists(m) or os.path.getmtime(path) >= os.path.getmtime(m))


def progress(seq, frame, sec):
    with open(OUT + '/progress.txt', 'a') as f:
        f.write('%s %s %.1f %s\n' % (seq, frame, sec, time.strftime('%H:%M:%S')))


def render_seq_frame(seq, i, path):
    S.frame_set(i if seq == 'hero-rise' else TURN_BASE + i)
    if seq == 'hero-rise':
        plate_gray()
        return render_to(path, RISE_RES, RISE_RES, region(RISE_RES, RISE_RES))
    plate_tex('%s/turn-front/f_%03d.png' % (PLATES, round((i - 1) * 119 / (N_TURN - 1)) + 1))
    return render_to(path, *TURN_RES, region(*TURN_RES))


# ---------------------------------------------------------------- Ablauf
def scene_prepare(need_motion=True):
    setup_render()
    rise, tilt, fl, zc = build_rig()
    liq, cube, solver = build_liquid(fl)
    rig = (rise, tilt, fl)
    calib = load_calib()
    setup_plate(calib)
    motion = None
    if need_motion and os.path.exists(OUT + '/motion.json'):
        motion = json.load(open(OUT + '/motion.json'))
        apply_keys(rig, cube, motion)
    return rig, liq, cube, zc, solver, calib, motion


def mode_bake():
    rig, liq, cube, zc, solver, calib, _ = scene_prepare(need_motion=False)
    # Referenzvolumen: heutiges Objekt Tee (Welt)
    tee = D.objects['Tee']
    S.view_layers[0].update()
    vref, _, _ = mesh_volume_world(tee, evaluated=False)
    t0 = time.time()
    P = poses()
    motion = {'sliver_filter': True, 'vref': vref, 'zc': zc, 'solver': solver, 'alpha': ALPHA, 'n': {'hero-rise': N_RISE, 'turn-front': N_TURN}}
    # Kontrolle: aufrecht bei Front, Spiegel wie heute?
    set_pose(rig, dict(spin=0, tilt=0, rise=0))
    h0, v0, _ = solve_level(liq, cube, vref)
    motion['upright_h'] = h0
    motion['tee_top_world'] = 0.1725 * rig[2].scale.z
    for seq in ('hero-rise', 'turn-front'):
        rows = []
        for p in P[seq]:
            set_pose(rig, p)
            h, v, zmax = solve_level(liq, cube, vref)
            area, dev, ndev = top_flatness(liq, h)
            p = dict(p, h=h, vol=v, vol_err=(v - vref) / vref, air_gap=zmax - h,
                     top_area_cm2=area * 1e4, top_dev_mm=dev * 1000, top_tilt_deg=ndev)
            rows.append(p)
        motion[seq] = rows
        log('%s fertig (%.0f s)' % (seq, time.time() - t0))
    # Neigungsrichtung prüfen: bei maximaler Neigung liegt der Boden näher an der Kamera
    pm = max(motion['turn-front'], key=lambda r: r['tilt'])
    set_pose(rig, pm); S.view_layers[0].update()
    fl = rig[2]
    b = fl.matrix_world @ Vector((0, 0, 0)); t = fl.matrix_world @ Vector((0, 0, 0.199))
    motion['tilt_check'] = dict(bottom_y=b.y, top_y=t.y, bottom_closer=b.y < t.y)
    motion['bake_seconds'] = time.time() - t0
    json.dump(motion, open(OUT + '/motion.json', 'w'), indent=1)
    apply_keys(rig, cube, motion)
    S.frame_set(1)
    bpy.ops.wm.save_as_mainfile(filepath=OUT + '/rig.blend', copy=True)
    log('bake fertig')


def ad_block_projection(rig):
    """Werbeblock (Etikett-Zeilen 186..1681 von 2010) an der zur Kamera zeigenden Stelle in Bild-% (1440x1920)."""
    S.render.resolution_x, S.render.resolution_y = TURN_RES
    fl = rig[2]; cam = S.camera
    phi = math.radians(30.2)  # lokale Richtung, die bei Spin -120,2° zur Kamera zeigt
    r = 0.03325
    out = {}
    for name, row in (('top', 186), ('bottom', 1681)):
        z = (12.8 + (1 - row / 2010) * 132.0) / 1000
        best = None
        for k in range(-40, 41):  # Extremum entlang der Kante suchen
            a = phi + math.radians(k)
            w = fl.matrix_world @ Vector((r * math.cos(a), r * math.sin(a), z))
            y = (1 - world_to_camera_view(S, cam, w).y) * 100
            if best is None or (name == 'top' and y < best) or (name == 'bottom' and y > best):
                best = y
        out[name] = best
    # linke Flaschenkante (Glas außen r=33 mm, Höhe Bauch)
    xs = []
    for k in range(360):
        a = math.radians(k)
        w = fl.matrix_world @ Vector((0.033 * math.cos(a), 0.033 * math.sin(a), 0.08))
        xs.append(world_to_camera_view(S, cam, w).x * 100)
    out['bottle_left_mid'] = min(xs)
    return out


def mode_step0():
    rig, liq, cube, zc, solver, calib, motion = scene_prepare()
    d = OUT + '/step0'
    os.makedirs(d, exist_ok=True)
    res = {}
    cam = D.objects['Kamera_Vorne']
    res['camera'] = dict(rot_deg=[math.degrees(a) for a in cam.rotation_euler], shift_y=cam.data.shift_y,
                         sensor_fit=cam.data.sensor_fit, lens=cam.data.lens)
    # Farbkalibrierung
    plate = D.objects['Hintergrundplatte']
    plate.visible_camera = True
    hidden = []
    for o in S.objects:
        if o.parent and o.parent.name == 'Flasche' and not o.hide_render:
            o.hide_render = True; hidden.append(o)
    S.cycles.use_denoising = False
    samples = S.cycles.samples; S.cycles.samples = 32
    g = list(calib['gray_lin']); y = list(calib['yellow_lin'])
    hist = []
    for it in range(6):
        set_plate_colors(g, y)
        meas = {}
        for name, f in (('gray', 0.0), ('yellow', 1.0)):
            plate_const(f)
            p = '%s/calib_%s_%d.png' % (d, name, it)
            render_to(p, 144, 192)
            im = D.images.load(p); px = list(im.pixels); w, h = im.size
            acc = [0, 0, 0]; n = 0
            for yy in range(h // 2 - 4, h // 2 + 5):
                for xx in range(w // 2 - 4, w // 2 + 5):
                    i = (yy * w + xx) * 4
                    for c in range(3):
                        acc[c] += px[i + c]
                    n += 1
            meas[name] = [round(a / n * 255, 2) for a in acc]
            D.images.remove(im)
        dg_ = [meas['gray'][c] - GRAY[c] for c in range(3)]
        dy_ = [meas['yellow'][c] - YELLOW[c] for c in range(3)]
        hist.append(dict(gray_lin=list(g), yellow_lin=list(y), gray=meas['gray'], yellow=meas['yellow'], dgray=dg_, dyellow=dy_))
        if max(map(abs, dg_ + dy_)) <= 0.6:
            break
        for c in range(3):
            if meas['gray'][c] > 0:
                g[c] *= s2l(GRAY[c]) / s2l(meas['gray'][c])
            if meas['yellow'][c] > 0:
                y[c] = min(y[c] * s2l(YELLOW[c]) / s2l(meas['yellow'][c]), 10)
    best = hist[-1]
    calib = dict(gray_lin=best['gray_lin'], yellow_lin=best['yellow_lin'], measured=best, iterations=hist)
    json.dump(calib, open(OUT + '/calib.json', 'w'), indent=1)
    set_plate_colors(calib['gray_lin'], calib['yellow_lin'])
    res['calib'] = best
    plate.visible_camera = False
    for o in hidden:
        o.hide_render = False
    S.cycles.use_denoising = True; S.cycles.samples = samples
    # Front und Werbefläche, Pose über das Rig (Rise 0, Tilt 0)
    S.frame_set(TURN_BASE + N_TURN)  # Front
    plate_tex(PLATES + '/grau.png')
    res['t_front'] = render_to(d + '/front.png', *TURN_RES)
    S.frame_set(N_RISE)              # Werbefläche
    res['spin_front'] = 0.0
    res['spin_ad'] = math.degrees(rig[2].rotation_euler.z)
    res['ad_block'] = ad_block_projection(rig)
    plate_gray()
    res['t_ad'] = render_to(d + '/ad.png', *TURN_RES)
    # Testframes mit Zeit
    mid = (N_TURN + 1) // 2
    res['t_turn_mid'] = render_seq_frame('turn-front', mid, d + '/turn-front_mid.png')
    res['t_rise_mid'] = render_seq_frame('hero-rise', (N_RISE + 1) // 2, d + '/hero-rise_mid.png')
    S.frame_set(1)
    res['t_liegend'] = render_to(d + '/liegend.png', LIEGEND_RES, LIEGEND_RES, region(LIEGEND_RES, LIEGEND_RES, 0.01), crop=True)
    json.dump(res, open(d + '/result.json', 'w'), indent=1)
    log('step0 fertig')


def mode_render(test):
    rig, liq, cube, zc, solver, calib, motion = scene_prepare()
    base = OUT + ('/test' if test else '')
    keys = OPT.get('frames', [1, 30, 60, 90, 120]) if test else None
    for seq, n in (('hero-rise', N_RISE), ('turn-front', N_TURN)):
        frames = keys if test else list(range(1 if seq == 'hero-rise' else 2, n + 1))
        for i in frames:
            p = '%s/%s/%04d.png' % (base, seq, i)
            if fresh(p):
                continue
            sec = render_seq_frame(seq, i, p)
            progress(seq + ('-test' if test else ''), i, sec)
    if test:
        log('test fertig'); return
    # front-Standbild: Pose wie letztes turn-front-Frame, graue Platte
    p = OUT + '/stills/front-gruentee-zitrone.png'
    if not fresh(p):
        S.frame_set(TURN_BASE + N_TURN)
        plate_tex(PLATES + '/grau.png')
        progress('front', 1, render_to(p, *TURN_RES, region(*TURN_RES)))
    # hero-liegend roh: Pose Frame 1 von hero-rise, 3121², eng zugeschnitten
    p = OUT + '/hero-liegend-raw.png'
    if not fresh(p):
        S.frame_set(1)
        plate_gray()
        progress('hero-liegend', 1, render_to(p, LIEGEND_RES, LIEGEND_RES, region(LIEGEND_RES, LIEGEND_RES, 0.01), crop=True))
    log('full fertig')


if MODE == 'bake':
    mode_bake()
elif MODE == 'step0':
    mode_step0()
elif MODE == 'test':
    mode_render(True)
elif MODE == 'full':
    mode_render(False)
