# Команды для PowerShell. Выбери свой компьютер и открой два окна.
# Сначала запусти backend, затем frontend. Оставь оба окна открытыми.
# npm.cmd install нужен при первом запуске каждой части и после изменения зависимостей.

# ДОМ — окно 1, PostgreSQL и backend
$env:Path = "$HOME\OneDrive\Рабочий стол\node\node-v24.21.0-win-x64;" + $env:Path
Set-Location "$HOME\OneDrive\Рабочий стол\3152235253\backend" -ErrorAction Stop
$pg = "$HOME\Documents\Codex\2026-11-30\new-chat-3\work\lesson-postgres"
& "$pg\bin\pg_ctl.exe" -D "$pg\notesapp-data" status
if ($LASTEXITCODE -eq 3) {
    & "$pg\bin\pg_ctl.exe" -D "$pg\notesapp-data" -l "$pg\notesapp-postgres.log" -o "-h 127.0.0.1 -p 5432" -w start
}
npm.cmd install
node main.js

# ДОМ — окно 2, frontend
$env:Path = "$HOME\OneDrive\Рабочий стол\node\node-v24.21.0-win-x64;" + $env:Path
Set-Location "$HOME\OneDrive\Рабочий стол\3152235253\frontend" -ErrorAction Stop
npm.cmd install
npm.cmd run dev

# УЧЁБА — окно 1, backend
# Сначала запусти PostgreSQL. База notes и таблица notes должны быть созданы по backend/init.sql.
$env:Path = "$HOME\Desktop\notes\node-v24.21.0-win-x64;" + $env:Path
Set-Location "$HOME\Desktop\notes\bladee\backend" -ErrorAction Stop
node -v
npm.cmd -v
npm.cmd install
node main.js

# УЧЁБА — окно 2, frontend
$env:Path = "$HOME\Desktop\notes\node-v24.21.0-win-x64;" + $env:Path
Set-Location "$HOME\Desktop\notes\bladee\frontend" -ErrorAction Stop
node -v
npm.cmd -v
npm.cmd install
npm.cmd run dev

# Проверка backend — http://127.0.0.1:3000/notes (для пустой базы ответ [])
# Сайт — открой адрес из строки Local во втором окне, обычно http://localhost:5173/
# Для остановки нажми Ctrl+C в каждом окне.
