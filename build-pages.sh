#!/bin/sh
set -eu
mkdir -p site/data
cp index.html analytics.js style.css site/
cp -R img contest thanks site/
cp data/organizations.json site/data/
printf 'https://www.ampawssadors.com/* https://ampawssadors.com/:splat 301\n' > site/_redirects
