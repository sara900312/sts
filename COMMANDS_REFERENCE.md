# Commands Reference - Copy & Paste

## 🚀 First Time Setup

```bash
# From project root
npm install

# Then install backend
cd server && npm install

# Go back to root
cd ..
```

## ▶️ Start Services

### Backend Only (Auto-reload)
```bash
cd server
npm run dev:watch
```

### Frontend Only
```bash
npm run dev
```

### Backend + Frontend Together (Recommended)
```bash
npm run dev:all
```

### Desktop App (Tauri)
```bash
npm run tauri:dev
```

## 🏗️ Build & Deploy

### Build Frontend
```bash
npm run build
```

### Build Desktop .exe
```bash
npm run tauri:build
```

## 🧪 Test Backend

### Health Check
```bash
curl http://localhost:3001/health
```

### Get All Products
```bash
curl http://localhost:3001/api/products
```

### Create Product
```bash
curl -X POST http://localhost:3001/api/products \
  -H "Content-Type: application/json" \
  -d '{"name":"T-Shirt","category":"Men","type":"T-shirt","brand":"Brand","size":"M","color":"Blue","quantity":10,"costPrice":10,"sellingPrice":25,"sku":"TSH-001","season":"All-season"}'
```

### Update Product (replace ID)
```bash
curl -X PUT http://localhost:3001/api/products/1704416534123 \
  -H "Content-Type: application/json" \
  -d '{"quantity":20}'
```

### Delete Product (replace ID)
```bash
curl -X DELETE http://localhost:3001/api/products/1704416534123
```

## 🔧 Troubleshooting Commands

### Check Node/npm installed
```bash
node --version
npm --version
```

### Check LocalDB running
```bash
sqllocaldb info
```

### Start LocalDB
```bash
sqllocaldb start MSSQLLocalDB
```

### Check if port 3001 is in use
```bash
# Windows
netstat -ano | findstr :3001

# macOS/Linux
lsof -i :3001
```

### Clear npm cache
```bash
npm cache clean --force
```

### Reinstall backend dependencies
```bash
cd server
rm -r node_modules package-lock.json
npm install
```

## 📁 Important File Paths (for editing)

```
server/.env                 ← Edit database credentials here
.env                        ← Edit frontend API URL here
server/src/index.ts         ← Backend server code
src/services/api.ts         ← Frontend API client
src/context/ProductContext.tsx ← Frontend state management
```

## 📚 Documentation Files

```
BACKEND_SETUP.md       ← Detailed backend setup guide
COMMANDS_REFERENCE.md  ← This file (quick commands)
ARCHITECTURE.md        ← System architecture & design
QUICK_START.md         ← Quick start guide
SETUP_GUIDE.md         ← Complete setup guide
```

## 🎯 Typical Development Workflow

1. **Start Backend** (Terminal 1):
   ```bash
   cd server && npm run dev:watch
   ```

2. **Start Frontend** (Terminal 2):
   ```bash
   npm run dev
   ```

3. **Open Browser**:
   ```
   http://localhost:5173
   ```

4. **Edit Code**: Changes auto-reload in both backend and frontend

5. **Test API**: Use curl commands above or browser DevTools

## 🛠️ Configuration Files Quick Edit

### Edit Database Connection (server/.env)
```env
PORT=3001
DB_SERVER=(localdb)\MSSQLLocalDB
DB_DATABASE=stock
DB_TRUSTED_CONNECTION=true
DB_PORT=1433
NODE_ENV=development
```

### Edit Frontend API URL (.env)
```env
VITE_API_URL=http://localhost:3001/api
```

### Change Backend Port

Edit `server/.env`:
```env
PORT=3002
```

Edit `.env`:
```env
VITE_API_URL=http://localhost:3002/api
```

## 📦 Key Dependencies

| Package | Purpose |
|---------|---------|
| `express` | Backend web framework |
| `mssql` | SQL Server driver |
| `ts-node` | Run TypeScript directly |
| `nodemon` | Auto-reload on changes |
| `cors` | Allow frontend to call backend |
| `body-parser` | Parse JSON requests |

## 🐛 Debug Mode

### Backend Debug Logs
Enabled by default. Check console for SQL errors.

### Frontend Console
Open DevTools (F12) → Console tab → Check for API errors

### Network Tab
Check actual HTTP requests to backend API

---

**Bookmark this page for quick reference!** 🔖
