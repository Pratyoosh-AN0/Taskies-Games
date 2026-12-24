#!/bin/sh
cd "$(dirname "$0")"
command -v node >/dev/null || { echo "This needs Node.js from https://nodejs.org"; read _; exit 1; }
node server.js
