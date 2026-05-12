# Run PlacementSafe AI Quickly

## Linux / macOS
```bash
chmod +x start-dev.sh
./start-dev.sh
```

## Windows PowerShell
```powershell
powershell -ExecutionPolicy Bypass -File .\start-dev.ps1
```

## Requirements
- Node.js 18+
- Python 3.11+
- MongoDB running locally or update `backend/.env` to use MongoDB Atlas

## Notes
- The scripts auto-copy `.env.example` files if `.env` files are missing.
- First startup may take time because dependencies install automatically.
- MongoDB still needs to be running separately unless you use Docker or Atlas.
