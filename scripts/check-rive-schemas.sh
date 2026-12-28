#!/bin/sh
# Fails if any .riv.d.ts is out of date (someone changed a .riv but didn't regenerate).
set -e
npx rive-gen-types --all assets/rive
if [ -n "$(git status --porcelain -- 'assets/rive/*.riv.d.ts')" ]; then
  echo "Rive schemas are out of date. Run: npm run rive:types and commit the result."
  git status --porcelain -- 'assets/rive/*.riv.d.ts'
  exit 1
fi
echo "Rive schemas are up to date."
