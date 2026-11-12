#!/bin/bash
# turn-back (Mate) ab Frame 120 fortsetzen, bis Bio/Fairtrade-Logos (Etikett x = 739,5) frontal stehen.
D="$(cd "$(dirname "$0")" && pwd)"
OPT='{"col_x": 739.5}'
/bin/bash "$D/run.sh" tb-ext-bake "$OPT" && grep -q "tb-ext-bake fertig" "$D/../../renders/tb-ext-bake.log" && /bin/bash "$D/run.sh" sorten-ext "$OPT"
