#!/bin/bash
# Variante „bio“: turn-back endet mit den Bio/Fairtrade-Logos frontal (Etikett x = 739,5). Eigene Dateien, überschreibt nichts.
D="$(cd "$(dirname "$0")" && pwd)"
OPT='{"variant": "bio", "col_x": 739.5}'
/bin/bash "$D/run.sh" tb-bake "$OPT" && grep -q "tb-bake fertig" "$D/../../renders/tb-bake.log" && /bin/bash "$D/run.sh" sorten-full "$OPT"
