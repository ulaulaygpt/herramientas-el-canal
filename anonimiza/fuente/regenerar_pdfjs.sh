#!/bin/sh
# ANONIMIZA · © 2026 Manuel Barrera Anglada · SPDX-License-Identifier: EUPL-1.2
# Regenera vendor/pdf.iife.js y vendor/pdf.worker.iife.js desde pdfjs-dist.
set -e
cd "$(dirname "$0")"
npm install --ignore-scripts=false --no-package-lock
for p in pdf pdf.worker; do
  node_modules/.bin/esbuild node_modules/pdfjs-dist/legacy/build/$p.min.mjs --bundle --format=iife --minify \
    --legal-comments=inline --charset=utf8 --target=es2022 --define:import.meta.url='"file:///pdfjs/"' \
    --log-level=warning --outfile=vendor/$p.iife.js
done
