$Root = Split-Path -Parent $MyInvocation.MyCommand.Path

if (!(Test-Path "$Root\backend\.env")) { Copy-Item "$Root\backend\.env.example" "$Root\backend\.env" }
if (!(Test-Path "$Root\ml-service\.env")) { Copy-Item "$Root\ml-service\.env.example" "$Root\ml-service\.env" }
if (!(Test-Path "$Root\frontend\.env")) { Copy-Item "$Root\frontend\.env.example" "$Root\frontend\.env" }

Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$Root\ml-service'; pip install -r requirements.txt; python -m uvicorn app.main:app --host 0.0.0.0 --port 8001"
Start-Sleep -Seconds 5
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$Root\backend'; pip install -r requirements.txt; python -m uvicorn app.main:app --host 0.0.0.0 --port 8000"
Start-Sleep -Seconds 5
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$Root\frontend'; npm install; npm run dev -- --host 0.0.0.0"

Write-Host "PlacementSafe AI services are starting in separate PowerShell windows."
Write-Host "Frontend: http://localhost:5173"
Write-Host "Backend:  http://localhost:8000/docs"
Write-Host "ML API:   http://localhost:8001/docs"
