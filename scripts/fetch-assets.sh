#!/usr/bin/env sh
set -e
mkdir -p src/assets/images public/assets/aistudio
BASE_REL="https://github.com/dhkarem58-commits/al-idah-wal-tashil-siyam/releases/download/assets"
if [ ! -f src/assets/images/crescent_sighting_horizon_1796330181343.jpg ]; then
  curl -sSL -o src/assets/images/crescent_sighting_horizon_1796330181343.jpg "$BASE_REL/crescent_sighting_horizon_1796330181343.jpg"
fi
if [ ! -f public/assets/aistudio/_______________________________________________c762ad4a.pdf ]; then
  curl -sSL -o public/assets/aistudio/_______________________________________________c762ad4a.pdf "$BASE_REL/_______________________________________________c762ad4a.pdf"
fi
