#!/bin/bash
# Nutzung: run.sh <modus> ['{json}']  – startet Blender im Hintergrund, Log in renders/<modus>.log
BL="/Applications/Blender.app/Contents/MacOS/Blender"
REPO="/Users/tomecker/Desktop/advertea/website1"
BLEND="/Users/tomecker/Desktop/advertea/flasche Render/advertea_flasche_v2.blend"
cd "$REPO"
"$BL" -b "$BLEND" --python scripts/render/render.py -- "$@" > "renders/$1.log" 2>&1
echo "$? $(date +%s)" > "renders/$1.done"
