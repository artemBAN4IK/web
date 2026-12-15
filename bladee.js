backend
$env:Path = "$HOME\OneDrive\Рабочий стол\node\node-v24.21.0-win-x64;" + $env:Path
Set-Location "$HOME\OneDrive\Рабочий стол\3152235253\backend" -ErrorAction Stop
$pg = "$HOME\Documents\Codex\2026-11-30\new-chat-3\work\lesson-postgres"
& "$pg\bin\pg_ctl.exe" -D "$pg\notesapp-data" status
if ($LASTEXITCODE -eq 3) {
    & "$pg\bin\pg_ctl.exe" -D "$pg\notesapp-data" -l "$pg\notesapp-postgres.log" -o "-h 127.0.0.1 -p 5432" -w start
}
npm.cmd install
node main.js

frontend
$env:Path = "$HOME\OneDrive\Рабочий стол\node\node-v24.21.0-win-x64;" + $env:Path
Set-Location "$HOME\OneDrive\Рабочий стол\3152235253\frontend" -ErrorAction Stop
npm.cmd install
npm.cmd run dev -- --host 127.0.0.1

backend
$env:Path = "$HOME\Desktop\notes\node-v24.21.0-win-x64;" + $env:Path
Set-Location "$HOME\Desktop\notes\backend" -ErrorAction Stop
node -v
npm.cmd -v
npm.cmd install --registry=https://registry.npmmirror.com
npm.cmd install
node main.js

frontend
$env:Path = "$HOME\Desktop\notes\node-v24.21.0-win-x64;" + $env:Path
Set-Location "$HOME\Desktop\notes\frontend" -ErrorAction Stop
node -v
npm.cmd -v
npm.cmd install
npm.cmd run dev -- --host 127.0.0.1
