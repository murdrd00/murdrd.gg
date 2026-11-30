#!/bin/sh
# Remakes the site's Touch Bar frames from Touchbar Claude's source. Set APP to its Sources folder.
set -e
cd "$(dirname "$0")/.."
APP=${APP:-../touchbar-claude-src/touchbar-claude/Sources}
TMP=$(mktemp -d); trap 'rm -rf "$TMP"' EXIT
cp tools/clawd.swift "$TMP/main.swift"
swiftc -O -o "$TMP/gen" "$TMP/main.swift" $APP/Mascot.swift $APP/Plant.swift $APP/Details.swift -framework Cocoa
"$TMP/gen" assets
cwebp -quiet -lossless -z 9 assets/clawd-frames.png -o assets/clawd-frames.webp
cwebp -quiet -lossless -z 9 assets/clawd-text.png -o assets/clawd-text.webp
rm assets/clawd-frames.png assets/clawd-text.png
