#!/bin/zsh
cd "$(dirname "$0")" || exit 1
echo 'gAIn • http://localhost:4173/ • Zatrzymaj serwer klawiszami Ctrl+C'
exec /usr/bin/python3 -m http.server 4173 --bind 127.0.0.1 --directory docs
