#!/bin/sh
# Remakes assets/plants.webp from Touchbar Claude's source. Set APP to its Sources folder.
set -e
cd "$(dirname "$0")/.."
APP=${APP:-../touchbar-claude-src/touchbar-claude/Sources}
TMP=$(mktemp -d)
cp tools/plant.swift "$TMP/main.swift"
swiftc -O -o "$TMP/gen" "$TMP/main.swift" $APP/Mascot.swift $APP/Plant.swift $APP/Details.swift -framework Cocoa
"$TMP/gen" "$TMP"
cwebp -quiet -lossless -z 9 "$TMP/plants.png" -o assets/plants.webp
