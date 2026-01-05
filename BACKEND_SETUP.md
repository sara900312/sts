# Backend Setup - Windows Authentication & LocalDB

This guide follows the exact instructions to avoid installation errors with @types/mssql and other common issues.

## ✅ Pre-Setup Checklist

- [ ] Node.js v18+ installed (`node --version`)
- [ ] SQL Server LocalDB installed or SQL Server running
- [ ] `stock` database exists with `Products` table
- [ ] PowerShell or Command Prompt ready

## 🚀 Installation Steps

### 1. Install Backend Dependencies

**IMPORTANT: Do NOT install @types/mssql**

In the project root, navigate to the server folder:

```bash
cd server
```

Install the exact dependencies (they're already in `server/package.json`):

```bash
npm install
```

This will install:
- `mssql` (no @types/mssql!)
- `cors`
- `express`
- `body-parser`
- `typescript`
- `ts-node`
- `nodemon`
- Type definitions for Node, CORS, and Express

### 2. Verify Installation

Check that ts-node and nodemon are installed locally:

```bash
npm list ts-node nodemon
```

Should show version numbers, not "not installed".

### 3. Configure Database Connection

Edit `server/.env` with your SQL Server settings:

```env
PORT=3001
DB_SERVER=(localdb)\MSSQLLocalDB
DB_DATABASE=stock
DB_TRUSTED_CONNECTION=true
DB_PORT=1433
NODE_ENV=development
```

**Key points:**
- `DB_SERVER=(localdb)\MSSQLLocalDB` - for LocalDB (Windows Authentication)
- Leave `DB_USER` and `DB_PASSWORD` empty for Windows Authentication
- `DB_TRUSTED_CONNECTION=true` - enables integrated Windows security

### 4. Verify LocalDB is Running

```bash
sqllocaldb info
```

Should list available instances. If `MSSQLLocalDB` is there, it's ready.

## ▶️ Running the Backend

### Option A: Single Run (Development)

```bash
npm run dev
```

Expected output:
```
✅ Connected to SQL Server database
🚀 Server running on http://localhost:3001
📊 API base URL: http://localhost:3001/api
🏥 Health check: http://localhost:3001/health
```

### Option B: Auto-Reload Mode (Recommended for Development)

```bash
npm run dev:watch
```

This uses nodemon to auto-restart when you change TypeScript files.

Expected output:
```
[nodemon] watching extensions: ts
[nodemon] starting `ts-node src/index.ts`
✅ Connected to SQL Server database
🚀 Server running on http://localhost:3001
```

## 🧪 Test the Backend

### Test 1: Health Check

```bash
curl http://localhost:3001/health
```

Should return:
```json
{
  "status": "ok",
  "message": "Backend is running",
  "timestamp": "2025-01-05T..."
}
```

### Test 2: Get All Products

```bash
curl http://localhost:3001/api/products
```

Should return an array of products (or empty array if none exist).

### Test 3: Create a Product

```bash
curl -X POST http://localhost:3001/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test T-Shirt",
    "category": "Men",
    "type": "T-shirt",
    "brand": "Test Brand",
    "size": "M",
    "color": "Blue",
    "quantity": 10,
    "costPrice": 10.00,
    "sellingPrice": 25.00,
    "sku": "TEST-001",
    "season": "All-season"
  }'
```

Should return the created product with ID.

## 🔧 Running All Services Together

From the **project root** (not in server folder):

```bash
npm run dev:all
```

This runs:
- Backend: `http://localhost:3001`
- Frontend: `http://localhost:5173`

Open `http://localhost:5173` in your browser to test the full application.

## ❌ Common Errors & Fixes

### Error: "ETARGET: no matching version found for @types/mssql"

**Solution:** This is already fixed! We created `server/src/types.d.ts` instead.

### Error: "ts-node not found"

**Solution:** Reinstall node_modules:
```bash
cd server
rm -r node_modules package-lock.json
npm install
```

### Error: "Cannot find module 'mssql'"

**Solution:** Make sure you're in the `server` folder when running `npm run dev`:
```bash
cd server
npm run dev:watch
```

### Error: "Connection timeout to SQL Server"

**Possible causes:**
1. SQL Server is not running - check `sqllocaldb info`
2. Database name is wrong - check DB_DATABASE in `.env`
3. Server name is wrong - check DB_SERVER in `.env`

**Fix:**
```bash
# Start LocalDB
sqllocaldb start MSSQLLocalDB

# Or restart
sqllocaldb stop MSSQLLocalDB
sqllocaldb start MSSQLLocalDB
```

### Error: "nodemon is not recognized"

**Solution:** Run npm scripts instead of global commands:
```bash
# ❌ Wrong
nodemon --watch src...

# ✅ Correct
npm run dev:watch
```

### Error: "Port 3001 already in use"

**Solution:** Change port in `server/.env`:
```env
PORT=3002
```

Then update frontend `.env`:
```env
VITE_API_URL=http://localhost:3002/api
```

## 📂 Project Structure

```
server/
├── src/
│   ├── index.ts           ← Main Express server
│   └── types.d.ts         ← Module declaration (no @types/mssql!)
├── package.json           ← Dependencies (no @types/mssql)
├── tsconfig.json          ← TypeScript config
└── .env                   ← Database credentials (your config)
```

## 🗄️ Database Schema Required

Make sure the `Products` table exists in your `stock` database:

```sql
CREATE TABLE Products (
  id NVARCHAR(50) PRIMARY KEY,
  name NVARCHAR(255) NOT NULL,
  category NVARCHAR(100) NOT NULL,
  type NVARCHAR(100) NOT NULL,
  brand NVARCHAR(100) NOT NULL,
  size NVARCHAR(50) NOT NULL,
  color NVARCHAR(100) NOT NULL,
  quantity INT NOT NULL,
  costPrice DECIMAL(10, 2) NOT NULL,
  sellingPrice DECIMAL(10, 2) NOT NULL,
  sku NVARCHAR(100) UNIQUE NOT NULL,
  season NVARCHAR(50) NOT NULL,
  notes NVARCHAR(MAX),
  image NVARCHAR(MAX),
  createdAt DATETIME DEFAULT GETDATE(),
  updatedAt DATETIME DEFAULT GETDATE()
);
```

## 📊 API Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/api/products` | Get all products |
| GET | `/api/products/:id` | Get product by ID |
| POST | `/api/products` | Create product |
| PUT | `/api/products/:id` | Update product |
| DELETE | `/api/products/:id` | Delete product |
| GET | `/health` | Health check |

## ✨ Next Steps

1. ✅ Install dependencies: `npm install` (in server folder)
2. ✅ Configure `.env` with your database
3. ✅ Run `npm run dev:watch` in server folder
4. ✅ Run `npm run dev` in root folder (new terminal)
5. ✅ Open `http://localhost:5173` in browser
6. ✅ Test adding/editing/deleting products
7. ✅ When ready: `npm run tauri:build` for .exe

---

**All set!** The backend is ready with Windows Authentication and no @types/mssql issues. 🚀
