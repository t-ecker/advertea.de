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


# ================================================================ Sorten (docs/render-auftrag-sorten.md)
# Neue Modi, ändern nichts an Zitrone (eigene motion-turnback.json, calib-<sorte>.json, progress-sorten.txt):
#   tb-bake       Winkel beta aus UV + Bewegung/Spiegel turn-back -> renders/motion-turnback.json
#   sorten-step0  Zitrone-Front (Rig-Check), Kalibrierung je Sorte, Fronts auf Grau, Testframe -> renders/sorten-step0/
#   sorten-test   Schlüsselframes turn-back + Standbilder in 25 % -> renders/sorten-test/
#   sorten-full   Standbilder + alle turn-back-Frames (überspringt aktuelle Dateien)
SRC = '/Users/tomecker/Desktop/advertea/flasche Render'
FLAVORS = {
    'kamille-pfirsich': dict(color=(247, 190, 148), label='label_kamille_pfirsich.png',
                             absorption=(0.938, 0.834, 0.553), density=60.0, mat='Tee Kamille & Pfirsich'),
    'mate-blutorange': dict(color=(228, 87, 46), label='label_mate_blutorange.png',
                            absorption=(0.833, 0.609, 0.360), density=120.0, mat='Tee Mate & Blutorange'),  # Runde 3: noch dunkler
}
for _k, _f in FLAVORS.items():  # Absorption-Farbe per JSON überschreibbar (Freigabe-Runden)
    if _k in OPT.get('absorption', {}):
        _f['absorption'] = tuple(OPT['absorption'][_k])
TB_RES = (1440, 1920)          # turn-back (Auftragsänderung: nicht mehr 2160)
TB_HD = (2160, 2880)           # nur back-mate-blutorange
TB_BASE = 2000                 # turn-back liegt in der Szene bei Frame 2001..
SUF = ('-' + OPT['variant']) if OPT.get('variant') else ''   # Variante, z. B. bio: eigene Dateien, nichts wird überschrieben
TB_MOTION = OUT + '/motion-turnback%s.json' % SUF
LABEL_COL_NUTRI = float(OPT.get('col_x', 531.0))  # Ziel-Spalte (Pixel x von 3200): 531 = Mitte Nährwert-Spalte, 739,5 = Mitte Bio/Fairtrade-Logos


def progress2(seq, frame, sec):
    with open(OUT + '/progress-sorten.txt', 'a') as f:
        f.write('%s %s %.1f %s\n' % (seq, frame, sec, time.strftime('%H:%M:%S')))


def png_size(path):
    with open(path, 'rb') as f:
        h = f.read(24)
    return (int.from_bytes(h[16:20], 'big'), int.from_bytes(h[20:24], 'big'))


def fresh3(path, ref, size):
    """wie fresh2, aber auch die Bildgröße muss stimmen (alte 2160er-Frames werden neu gerendert)"""
    return fresh2(path, ref) and png_size(path) == tuple(size)


def fresh2(path, ref):
    return os.path.exists(path) and os.path.getsize(path) > 0 and (
        not os.path.exists(ref) or os.path.getmtime(path) >= os.path.getmtime(ref))


def render_to2(path, rx, ry, border=None, pct=100):
    S.render.resolution_x = rx; S.render.resolution_y = ry
    S.render.resolution_percentage = pct
    if border:
        S.render.use_border = True; S.render.use_crop_to_border = False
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


def measure_beta(fl_front_mw):
    """Spin, bei dem die Mitte der Nährwert-Spalte auf der Längsachse im Bild liegt. fl_front_mw = matrix_world der
    Flasche bei Spin -360 (Front). Rechnet die Drehung selbst, damit keine Animation dazwischenfunkt."""
    S.render.resolution_x, S.render.resolution_y = TURN_RES
    cam = S.camera
    u = LABEL_COL_NUTRI / 3200
    th = math.radians(90 + 360 * u)          # UV: u = 0 bei 90°, steigend (am Etikett-Mesh gemessen)
    r, z = 0.03325, 0.08
    camloc = cam.matrix_world.translation
    def dx(s):
        R = Matrix.Rotation(math.radians(s + 360), 4, 'Z')
        p = fl_front_mw @ R @ Vector((r * math.cos(th), r * math.sin(th), z))
        a = fl_front_mw @ Vector((0, 0, z))
        front = (p - camloc).length < (a - camloc).length
        return world_to_camera_view(S, cam, p).x - world_to_camera_view(S, cam, a).x, front
    best = None
    s = -360.0
    while s >= -720.0:
        d, front = dx(s)
        if front and (best is None or abs(d) < abs(best[1])):
            best = (s, d)
        s -= 0.5
    lo, hi = best[0] - 0.5, best[0] + 0.5
    dlo = dx(lo)[0]
    for _ in range(50):
        m = (lo + hi) / 2
        dm = dx(m)[0]
        if (dm > 0) == (dlo > 0):
            lo, dlo = m, dm
        else:
            hi = m
    sp = (lo + hi) / 2
    return dict(spin_nutri=sp, beta=-360 - sp, beta_uv_analytic=(90 + 360 * u + 90) % 360,
                u=u, theta_deg=math.degrees(th))


def tb_poses(beta):
    n = nframes(beta)
    rows = []
    for i in range(1, n + 1):
        t = (i - 1) / (n - 1)
        rows.append(dict(frame=i, scene_frame=TB_BASE + i, spin=-360.0 - beta * ramp(t), rise=0.0, tilt=tilt_curve(t)))
    return rows


def mode_tb_bake():
    rig, liq, cube, zc, solver, calib, _ = scene_prepare(need_motion=False)
    tee = D.objects['Tee']
    S.view_layers[0].update()
    vref, _, _ = mesh_volume_world(tee, evaluated=False)
    set_pose(rig, dict(spin=-360.0, tilt=0, rise=0)); S.view_layers[0].update()
    bm = measure_beta(rig[2].matrix_world.copy())
    beta = bm['beta']
    t0 = time.time()
    rows = []
    for p in tb_poses(beta):
        set_pose(rig, p)
        h, v, zmax = solve_level(liq, cube, vref)
        area, dev, ndev = top_flatness(liq, h)
        rows.append(dict(p, h=h, vol=v, vol_err=(v - vref) / vref, air_gap=zmax - h,
                         top_area_cm2=area * 1e4, top_dev_mm=dev * 1000, top_tilt_deg=ndev))
    pm = max(rows, key=lambda r: r['tilt'])
    set_pose(rig, pm); S.view_layers[0].update()
    fl = rig[2]
    b = fl.matrix_world @ Vector((0, 0, 0)); t = fl.matrix_world @ Vector((0, 0, 0.199))
    M = dict(sliver_filter=True, vref=vref, zc=zc, solver=solver, beta=beta, beta_info=bm, n=len(rows),
             tilt_check=dict(bottom_y=b.y, top_y=t.y, bottom_closer=b.y < t.y),
             bake_seconds=time.time() - t0, rows=rows)
    json.dump(M, open(TB_MOTION, 'w'), indent=1)
    log('tb-bake fertig: beta %.3f°, %d Frames' % (beta, len(rows)))


def apply_keys_tb(rig, cube, rows):
    rise, tilt, fl = rig
    for p in rows:
        f = p['scene_frame']
        set_pose(rig, p)
        cube.location = (0, 0, p['h'] - 0.5)
        rise.keyframe_insert('rotation_euler', index=1, frame=f)
        tilt.keyframe_insert('rotation_euler', index=0, frame=f)
        fl.keyframe_insert('rotation_euler', index=2, frame=f)
        cube.keyframe_insert('location', index=2, frame=f)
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


def flavor_calib_path(key):
    return OUT + '/calib-%s.json' % key


def load_flavor_calib(key, calib):
    p = flavor_calib_path(key)
    if os.path.exists(p):
        return json.load(open(p))
    return dict(gray_lin=list(calib['gray_lin']), flavor_lin=[s2l(c) for c in FLAVORS[key]['color']], measured=None)


FLAVOR_STATE = {}


def use_flavor(key, liq, cube, fcal):
    f = FLAVORS[key]
    # Etikett: Material „Etikett“, Knoten „Bildtexturen“ – nur die Bilddatei tauschen
    node = D.materials['Etikett'].node_tree.nodes['Bildtexturen']
    old_cs = node.image.colorspace_settings.name if node.image else 'sRGB'
    im = D.images.load(SRC + '/' + f['label'], check_existing=True)
    im.colorspace_settings.name = old_cs
    if node.image is not None:
        im.alpha_mode = node.image.alpha_mode
    node.image = im
    # Tee: Kopie des Materials, nur Absorptionsfarbe
    m = D.materials.get(f['mat'])
    if m is None:
        m = D.materials['Tee'].copy(); m.name = f['mat']
        m.node_tree.nodes['Tee Absorption'].inputs['Color'].default_value = (*f['absorption'], 1.0)
        m.node_tree.nodes['Tee Absorption'].inputs['Density'].default_value = f['density']
    liq.data.materials[0] = m
    cube.data.materials[0] = m
    # Platte: zweite Farbe = Sortenfarbe
    PLATE['mr'].inputs['From Max'].default_value = s2l(f['color'][2])
    set_plate_colors(fcal['gray_lin'], fcal['flavor_lin'])
    FLAVOR_STATE['key'] = key


def calibrate_flavor(key, calib, d):
    target = FLAVORS[key]['color']
    plate = D.objects['Hintergrundplatte']
    plate.visible_camera = True
    hidden = []
    for o in S.objects:
        if o.parent and o.parent.name == 'Flasche' and not o.hide_render:
            o.hide_render = True; hidden.append(o)
    S.cycles.use_denoising = False
    samples = S.cycles.samples; S.cycles.samples = 32
    PLATE['mr'].inputs['From Max'].default_value = s2l(target[2])
    g = list(calib['gray_lin']); y = [s2l(c) for c in target]
    hist = []
    for it in range(8):
        set_plate_colors(g, y)
        meas = {}
        for name, fac, tgt in (('gray', 0.0, GRAY), ('flavor', 1.0, target)):
            plate_const(fac)
            p = '%s/calib_%s_%s_%d.png' % (d, key, name, it)
            render_to2(p, 144, 192)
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
        dy_ = [meas['flavor'][c] - target[c] for c in range(3)]
        hist.append(dict(gray_lin=list(g), flavor_lin=list(y), gray=meas['gray'], flavor=meas['flavor'], dgray=dg_, dflavor=dy_))
        if max(map(abs, dg_ + dy_)) <= 0.6:
            break
        for c in range(3):
            if meas['gray'][c] > 0:
                g[c] *= s2l(GRAY[c]) / s2l(meas['gray'][c])
            if meas['flavor'][c] > 0:
                y[c] = min(y[c] * s2l(target[c]) / s2l(meas['flavor'][c]), 10)
    best = min(hist, key=lambda r: max(map(abs, r['dgray'] + r['dflavor'])))
    fc = dict(gray_lin=best['gray_lin'], flavor_lin=best['flavor_lin'], target=list(target), measured=best, iterations=hist)
    json.dump(fc, open(flavor_calib_path(key), 'w'), indent=1)
    plate.visible_camera = False
    for o in hidden:
        o.hide_render = False
    S.cycles.use_denoising = True; S.cycles.samples = samples
    return fc


def tb_plate(i, n):
    return '%s/turn-back/f_%03d.png' % (PLATES, round((i - 1) * 119 / (n - 1)) + 1)


def render_tb_frame(i, n, path, pct=100):
    S.frame_set(TB_BASE + i)
    plate_tex(tb_plate(i, n))
    return render_to2(path, *TB_RES, region(*TB_RES), pct)


def render_still(key, kind, path, pct=100):
    S.frame_set(TURN_BASE + N_TURN)   # Pose = letztes Frame von turn-front
    plate_tex(PLATES + ('/grau.png' if kind == 'front' else '/flavor-%s.png' % key))
    return render_to2(path, *TURN_RES, region(*TURN_RES), pct)


def sorten_prepare():
    rig, liq, cube, zc, solver, calib, motion = scene_prepare()
    tb = json.load(open(TB_MOTION))
    apply_keys_tb(rig, cube, tb['rows'])
    return rig, liq, cube, calib, tb


def mode_sorten_step0():
    rig, liq, cube, calib, tb = sorten_prepare()
    d = OUT + OPT.get('out', '/sorten-step0')
    os.makedirs(d, exist_ok=True)
    res = dict(beta=tb['beta'], beta_info=tb['beta_info'], n=tb['n'])
    # 1. Rig-Check: Zitrone-Front mit Original-Etikett und -Tee
    S.frame_set(TURN_BASE + N_TURN)
    res['front_pose'] = dict(spin=math.degrees(rig[2].rotation_euler.z), tilt=math.degrees(rig[1].rotation_euler.x),
                             rise=math.degrees(rig[0].rotation_euler.y), h=cube.location.z + 0.5)
    plate_tex(PLATES + '/grau.png')
    res['t_zitrone'] = render_to2(d + '/front-zitrone.png', *TURN_RES, region(*TURN_RES))
    # 5. Kalibrierung je Sorte, 2./4. Front auf Grau mit neuem Etikett und Teefarbe
    res['calib'] = {}
    for key in FLAVORS:
        fc = calibrate_flavor(key, calib, d) if not OPT.get('skip_calib') else load_flavor_calib(key, calib)
        res['calib'][key] = fc.get('measured')
        use_flavor(key, liq, cube, fc)
        res['t_front_' + key] = render_still(key, 'front', '%s/front-%s.png' % (d, key))
        res['absorption_' + key] = list(FLAVORS[key]['absorption']) + [FLAVORS[key]['density']]
    # 6. Testframe: Mitte von turn-back, 2160x2880 (Mate)
    if not OPT.get('skip_tb'):
        n = tb['n']; mid = (n + 1) // 2
        res['tb_mid'] = mid
        res['t_tb_mid'] = render_tb_frame(mid, n, d + '/turn-back_mid.png')
    json.dump(res, open(d + '/result.json', 'w'), indent=1)
    log('sorten-step0 fertig')


def mode_sorten_render(test):
    rig, liq, cube, calib, tb = sorten_prepare()
    n = tb['n']
    pct = int(OPT.get('pct', 25)) if test else 100
    base = OUT + ('/sorten-test' if test else '')
    sub = '/sorten-test' if test else ''
    # Standbilder (bei einer Variante nicht nötig)
    for key in (FLAVORS if not SUF else ()):
        use_flavor(key, liq, cube, load_flavor_calib(key, calib))
        kinds = ('flavor', 'front') if key == 'kamille-pfirsich' else ('front',)
        for kind in kinds:
            p = '%s/stills/%s-%s.png' % (base, kind, key)
            if fresh2(p, TB_MOTION):
                continue
            progress2(kind + '-' + key + ('-test' if test else ''), 1, render_still(key, kind, p, pct))
    # turn-back (Mate ist nach der Schleife aktiv)
    frames = OPT.get('frames', [1, 30, 60, 90, n]) if test else list(range(1, n + 1))
    for i in frames:
        p = '%s/turn-back%s/%04d.png' % (base, SUF, i)
        if fresh3(p, TB_MOTION, [round(x * pct / 100) for x in TB_RES]):
            continue
        progress2('turn-back' + SUF + ('-test' if test else ''), i, render_tb_frame(i, n, p, pct))
    # back-mate-blutorange: Pose letztes Frame, einmal extra in 2160 x 2880, Platte f_120
    p = '%s/stills-hd/back-mate-blutorange%s.png' % (base, SUF)
    if not fresh3(p, TB_MOTION, [round(x * pct / 100) for x in TB_HD]):
        S.frame_set(TB_BASE + n)
        plate_tex(tb_plate(n, n))
        progress2('back-mate-blutorange' + SUF + ('-test' if test else ''), 1, render_to2(p, *TB_HD, region(*TB_HD), pct))
    log('sorten-%s fertig' % ('test' if test else 'full'))



# ---------------------------------------------------------------- turn-back fortsetzen (Mate): ab Frame 120 weiter, bis Bio/Fairtrade frontal
# Aufruf mit OPT {"col_x": 739.5}. Eigene Datei motion-turnback-ext.json, Frames turn-back/0121.., back-mate-blutorange-bio.png.
TB_EXT = OUT + '/motion-turnback-ext.json'


def mode_tb_ext_bake():
    rig, liq, cube, zc, solver, calib, _ = scene_prepare(need_motion=False)
    tee = D.objects['Tee']
    S.view_layers[0].update()
    vref, _, _ = mesh_volume_world(tee, evaluated=False)
    set_pose(rig, dict(spin=-360.0, tilt=0, rise=0)); S.view_layers[0].update()
    bm = measure_beta(rig[2].matrix_world.copy())        # Ziel: Mitte der Logos (col_x) auf der Bildachse
    main = json.load(open(OUT + '/motion-turnback.json'))
    last = main['rows'][-1]
    start, target = last['spin'], bm['spin_nutri']
    delta = start - target
    vmax = max(abs(main['rows'][i + 1]['spin'] - main['rows'][i]['spin']) for i in range(len(main['rows']) - 1))
    m = max(2, math.ceil(delta / 0.9 / vmax)) + 1          # gleiche Höchstgeschwindigkeit wie turn-back
    rows = []
    for j in range(1, m):
        t = j / (m - 1)
        p = dict(frame=last['frame'] + j, scene_frame=last['scene_frame'] + j, spin=start - delta * ramp(t), rise=0.0, tilt=0.0)
        set_pose(rig, p)
        h, v, zmax = solve_level(liq, cube, vref)
        area, dev, ndev = top_flatness(liq, h)
        rows.append(dict(p, h=h, vol=v, vol_err=(v - vref) / vref, air_gap=zmax - h,
                         top_area_cm2=area * 1e4, top_dev_mm=dev * 1000, top_tilt_deg=ndev))
    json.dump(dict(vref=vref, start_spin=start, target_spin=target, delta=delta, vmax=vmax, beta_total=-360 - target,
                   target_info=bm, rows=rows), open(TB_EXT, 'w'), indent=1)
    log('tb-ext-bake fertig: %.3f° weiter, Frames %d..%d' % (delta, rows[0]['frame'], rows[-1]['frame']))


def mode_sorten_ext():
    rig, liq, cube, calib, tb = sorten_prepare()
    ext = json.load(open(TB_EXT))
    apply_keys_tb(rig, cube, ext['rows'])
    use_flavor('mate-blutorange', liq, cube, load_flavor_calib('mate-blutorange', calib))
    plate = PLATES + '/turn-back/f_120.png'   # nach Frame 120 bleibt der Hintergrund grau
    for r in ext['rows']:
        p = '%s/turn-back/%04d.png' % (OUT, r['frame'])
        if fresh3(p, TB_EXT, TB_RES):
            continue
        S.frame_set(r['scene_frame']); plate_tex(plate)
        progress2('turn-back-ext', r['frame'], render_to2(p, *TB_RES, region(*TB_RES)))
    p = OUT + '/stills-hd/back-mate-blutorange-bio.png'
    if not fresh3(p, TB_EXT, TB_HD):
        S.frame_set(ext['rows'][-1]['scene_frame']); plate_tex(plate)
        progress2('back-mate-blutorange-bio', 1, render_to2(p, *TB_HD, region(*TB_HD)))
    log('sorten-ext fertig')


def mode_sorten_ad():
    """Werbeseite wie ad-gruentee-zitrone: Pose letztes hero-rise-Frame (Spin -120,2°, Rise 0, Tilt 0), Grau.
    -> renders/stills/ad-<sorte>.png (1440 x 1920) und renders/stills-hd/ad-<sorte>.png (2160 x 2880)."""
    rig, liq, cube, zc, solver, calib, motion = scene_prepare()
    for key in FLAVORS:
        use_flavor(key, liq, cube, load_flavor_calib(key, calib))
        for res, sub in ((TURN_RES, 'stills'),):   # nur 1440 x 1920 (keine HD-Version nötig)
            p = '%s/%s/ad-%s.png' % (OUT, sub, key)
            if os.path.exists(p) and os.path.getsize(p) > 0:
                continue
            S.frame_set(N_RISE)
            plate_gray()
            progress2('ad-%s-%s' % (key, sub), 1, render_to2(p, *res, region(*res)))
    log('sorten-ad fertig')


if MODE == 'bake':
    mode_bake()
elif MODE == 'step0':
    mode_step0()
elif MODE == 'test':
    mode_render(True)
elif MODE == 'full':
    mode_render(False)
elif MODE == 'tb-bake':
    mode_tb_bake()
elif MODE == 'sorten-step0':
    mode_sorten_step0()
elif MODE == 'sorten-test':
    mode_sorten_render(True)
elif MODE == 'sorten-full':
    mode_sorten_render(False)
elif MODE == 'tb-ext-bake':
    mode_tb_ext_bake()
elif MODE == 'sorten-ext':
    mode_sorten_ext()
elif MODE == 'sorten-ad':
    mode_sorten_ad()
