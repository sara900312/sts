# Quick Start - Ready-to-Use Commands

This is your quick reference guide with the exact commands you need to run.

## 🎯 First Time Setup

Run this command once to install everything:

```bash
npm run setup
```

Then configure your database in `server/.env`:

```
DB_SERVER=localhost
DB_DATABASE=stock
DB_TRUSTED_CONNECTION=true
```

## ▶️ Start Backend

In your terminal, run:

```bash
npm run dev:backend:watch
```

Expected output:
```
🚀 Server is running on http://localhost:3001
📊 API base URL: http://localhost:3001/api
🏥 Health check: http://localhost:3001/health
```

## ▶️ Start Frontend

In a **new terminal**, run:

```bash
npm run dev
```

Expected output:
```
VITE v5.4.19  ready in xxx ms

➜  Local:   http://localhost:5173/
```

Open your browser to `http://localhost:5173`

## ▶️ Start Both Together (Recommended)

In one terminal, run:

```bash
npm run dev:all
```

This starts both backend (port 3001) and frontend (port 5173) at the same time.

## 🖥️ Build Desktop .exe

Once everything works, create the Windows executable:

```bash
npm run tauri:build
```

Your .exe installer will be in:
```
src-tauri/target/release/bundle/nsis/
```

## 📝 Common Issues & Solutions

### ❌ "Port 3001 already in use"

**Solution:** Change the port in `server/.env`:
```
PORT=3002
```

Then update `VITE_API_URL` in `.env`:
```
VITE_API_URL=http://localhost:3002/api
```

### ❌ "Can't connect to database"

**Solution:** Check `server/.env`:
```
DB_SERVER=localhost          ← Your server name
DB_DATABASE=stock            ← Database name
DB_TRUSTED_CONNECTION=true   ← For Windows auth
```

Verify SQL Server is running and the database exists.

### ❌ "Frontend can't reach backend"

**Solution:** Ensure both are running:
- Backend: `npm run dev:backend:watch` (port 3001)
- Frontend: `npm run dev` (port 5173)

Check the `.env` file has:
```
VITE_API_URL=http://localhost:3001/api
```

### ❌ "npm: command not found"

**Solution:** Install Node.js from https://nodejs.org/

## 🧪 Test Your Setup

1. **Backend is running:**
   ```bash
   curl http://localhost:3001/health
   ```
   Should return: `{"status":"ok","timestamp":"..."}`

2. **Frontend is running:**
   Open `http://localhost:5173` in browser

3. **Database works:**
   In the app, try adding a product. Check if it appears.

## 📁 Project Structure (What's What)

```
├── src/                    ← Frontend React code
├── server/                 ← Backend Express code
│   ├── src/               ← Backend source
│   └── .env               ← Your database credentials ⚙️
├── src-tauri/             ← Desktop app (Tauri)
├── .env                   ← Frontend API URL ⚙️
├── SETUP_GUIDE.md         ← Detailed guide
├── ARCHITECTURE.md        ← Technical details
└── QUICK_START.md         ← This file
```

⚙️ = File you need to configure

## 🔑 Key Environment Variables

### Frontend (.env)
```
VITE_API_URL=http://localhost:3001/api
```

### Backend (server/.env)
```
PORT=3001
DB_SERVER=localhost
DB_DATABASE=stock
DB_TRUSTED_CONNECTION=true
DB_PORT=1433
NODE_ENV=development
```

## 🚢 Production Deployment

When ready to deploy, follow [SETUP_GUIDE.md](SETUP_GUIDE.md) deployment section.

---

**That's it! Happy coding!** 🚀

For detailed instructions, see [SETUP_GUIDE.md](SETUP_GUIDE.md)

For technical details, see [ARCHITECTURE.md](ARCHITECTURE.md)
