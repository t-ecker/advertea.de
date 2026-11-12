"""Leitet flavor-mate-blutorange ab (docs/render-auftrag-sorten.md, geändert):
 stills/flavor-mate-blutorange.png = Kopie von turn-back/0001.png (1440 × 1920)
 back-mate-blutorange wird in render.py (sorten-full) eigens in 2160 × 2880 gerendert."""
import os, shutil
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../renders'))
os.makedirs(R + '/stills', exist_ok=True)
shutil.copyfile(R + '/turn-back/0001.png', R + '/stills/flavor-mate-blutorange.png')
print('flavor-mate-blutorange = Kopie von turn-back/0001.png')
