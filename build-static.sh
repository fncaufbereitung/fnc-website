#!/usr/bin/env sh
set -eu
mkdir -p dist/static
cp templates/index.html dist/index.html
cp robots.txt sitemap.xml dist/
for file in site.css site.js logo.jpeg car7.jpeg car8.jpeg car9.jpeg car11.jpeg car12.jpeg car14.jpeg car15.jpeg car17.jpeg; do
  cp "static/$file" dist/static/
done

for slug in fahrzeugpflege innenreinigung autopolitur komplettaufbereitung gewerbekunden leasingrueckgabe; do
  mkdir -p "dist/$slug"
  cp "templates/$slug.html" "dist/$slug/index.html"
done
