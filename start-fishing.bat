@echo off
cd /d "%~dp0"
echo Starting Can Thu Mien Que on http://localhost:8090 ...
start "" "http://localhost:8090"
python -m http.server 8090
