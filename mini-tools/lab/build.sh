#!/bin/sh
set -eu
cd "$(dirname "$0")"
T="${T:-$PWD/../../node_modules/three}"
dest=../../mini/lab
cp "$T/LICENSE" "$dest/THREE-LICENSE.txt"
NODE_PATH="$(dirname "$T")" node -e 'require("esbuild").buildSync({entryPoints:["viewer.js"],nodePaths:[process.env.NODE_PATH],external:["../../mini/characters.js","../../mini/keyframes.js","../../mini/movements.js"].map(p=>require("path").resolve(p)),bundle:true,minify:true,target:"es2020",format:"esm",outfile:"../../mini/lab/viewer.js"})'
cp studio.js "$dest/studio.js"
