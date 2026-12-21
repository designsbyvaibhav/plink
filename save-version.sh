#!/bin/sh
# Keeps a copy of a screen as it is now. Run before changing it: sh save-version.sh home
set -eu
cd "$(dirname "$0")"
[ -f "$1-screen.html" ] || { echo "No $1-screen.html"; exit 1; }
n=1; while [ -e "versions/$1/$n" ]; do n=$((n + 1)); done
to="versions/$1/$n"
mkdir -p "$to"
cp design-system.css rules.js parts.js "$to/"
# The player stays shared, so old versions use the newest one
sed 's|src="versions-play.js"|src="../../../versions-play.js"|' "$1-screen.html" > "$to/$1-screen.html"
echo "Saved as $to. Now add the next version to the list in $1.html."
