# Stock Management System - Setup Guide

This document provides step-by-step instructions to set up and run the Stock Management System with a Node.js backend, React frontend, and Tauri desktop integration.

## 📋 Prerequisites

Before starting, ensure you have the following installed:

- **Node.js** (v18.x or higher) - [Download](https://nodejs.org/)
- **npm** or **yarn** - Comes with Node.js
- **SQL Server** (Express or Developer Edition) - [Download](https://www.microsoft.com/sql-server/sql-server-downloads)
  - Or SQL Server LocalDB (comes with Visual Studio)
  - Your `stock.mdf` database file
- **Rust** (for Tauri) - [Install Rust](https://www.rust-lang.org/tools/install)
- **Git** (optional, for version control)

### For Tauri Desktop Build:

- **Windows Development Kit** (for building Windows .exe)
- **WebView2 Runtime** (for Windows)

## 🗂️ Project Structure

```
├── src/                        # React frontend source
│   ├── components/            # React components
│   ├── pages/                 # Page components
│   ├── services/              # API service layer
│   └── context/               # React context (ProductContext)
├── server/                    # Express backend
│   ├── src/
│   │   ├── index.ts          # Server entry point
│   │   ├── app.ts            # Express app setup
│   │   ├── db/               # Database connection
│   │   ├── models/           # TypeScript types
│   │   ├── controllers/      # Business logic
│   │   └── routes/           # API routes
│   ├── package.json
│   ├── tsconfig.json
│   └── .env                  # Database credentials
├── src-tauri/                 # Tauri configuration
│   ├── tauri.conf.json       # Tauri config
│   ├── src/
│   │   └── main.rs           # Rust app entry point
│   └── Cargo.toml            # Rust dependencies
├── .env                       # Frontend API URL
└── package.json              # Root package.json
```

## 🚀 Quick Start

### 1. Initial Setup

```bash
# Install all dependencies (root and server)
npm run setup
```

This will:
- Install frontend dependencies
- Install backend dependencies in the `server/` directory

### 2. Configure Database Connection

Edit `server/.env` with your SQL Server credentials:

```env
# Express Server
PORT=3001

# SQL Server Connection (Windows Authentication)
DB_SERVER=localhost
DB_DATABASE=stock
DB_USER=
DB_PASSWORD=
DB_TRUSTED_CONNECTION=true
DB_PORT=1433

# Environment
NODE_ENV=development
```

**For Windows Authentication:**
- Leave `DB_USER` and `DB_PASSWORD` empty
- Set `DB_TRUSTED_CONNECTION=true`

**For SQL Server Authentication:**
- Enter your username and password
- Set `DB_TRUSTED_CONNECTION=false`

### 3. Configure Frontend API URL

The frontend is already configured to use `http://localhost:3001/api` via `.env` file:

```env
VITE_API_URL=http://localhost:3001/api
```

If your backend runs on a different port, update this value.

## ▶️ Running the Application

### Option A: Development Mode (Frontend Only)

Run the frontend Vite dev server:

```bash
npm run dev
```

- Opens at: `http://localhost:5173`
- Backend must be running separately (see Option B)

### Option B: Development Mode (Backend Only)

Start the Express backend with auto-reload:

```bash
npm run dev:backend:watch
```

- Backend runs at: `http://localhost:3001`
- API available at: `http://localhost:3001/api`

### Option C: Development Mode (Frontend + Backend Together)

Run both frontend and backend concurrently:

```bash
npm run dev:all
```

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:3001/api`

This is the recommended way for full-stack development.

### Backend-Only Commands

If you need to work only on the backend:

```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Run with auto-reload (watch mode)
npm run dev:watch

# Run without watch
npm run dev

# Build TypeScript to JavaScript
npm run build

# Start compiled backend
npm start
```

## 🏗️ Building the Application

### Build Frontend

```bash
npm run build
```

Outputs to `dist/` directory.

### Build Backend

```bash
cd server
npm run build
```

Outputs to `server/dist/` directory.

## 🖥️ Desktop Application (Tauri)

### Development with Tauri

```bash
npm run tauri:dev
```

This will:
1. Start the React frontend dev server
2. Launch the Tauri window
3. Connect to the backend (ensure backend is running)

### Build Tauri .exe

```bash
npm run tauri:build
```

This will:
1. Build the React frontend (`npm run build`)
2. Compile the Rust Tauri application
3. Create an installer (.msi) and portable executable (.exe)

**Output location:** `src-tauri/target/release/bundle/`

### Tauri Configuration

The Tauri configuration is in `src-tauri/tauri.conf.json`:

- **Frontend dist path:** `../dist` (built React app)
- **Dev URL:** `http://localhost:5173` (Vite dev server)
- **Window size:** 1280x720 pixels (resizable)

## 🔌 API Endpoints

The backend provides the following REST API endpoints:

### Products API

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | Get all products |
| GET | `/api/products/:id` | Get product by ID |
| POST | `/api/products` | Create new product |
| PUT | `/api/products/:id` | Update product |
| DELETE | `/api/products/:id` | Delete product |
| GET | `/health` | Health check endpoint |

### Example Requests

```bash
# Get all products
curl http://localhost:3001/api/products

# Get product by ID
curl http://localhost:3001/api/products/1

# Create product
curl -X POST http://localhost:3001/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "T-Shirt",
    "category": "Men",
    "type": "T-shirt",
    "brand": "Brand X",
    "size": "M",
    "color": "Blue",
    "quantity": 10,
    "costPrice": 10.00,
    "sellingPrice": 25.00,
    "sku": "TS-001",
    "season": "All-season"
  }'

# Update product
curl -X PUT http://localhost:3001/api/products/1 \
  -H "Content-Type: application/json" \
  -d '{"quantity": 20}'

# Delete product
curl -X DELETE http://localhost:3001/api/products/1
```

## 🗄️ Database Setup

### Creating the SQL Server Database

1. Open **SQL Server Management Studio**
2. Connect to your SQL Server instance
3. Create a new database named `stock`
4. Create the `Products` table:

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

CREATE INDEX idx_products_category ON Products(category);
CREATE INDEX idx_products_sku ON Products(sku);
```

### Using Existing .mdf File

If you have an existing `stock.mdf` file:

1. Attach the database in SQL Server Management Studio:
   - Right-click **Databases** → **Attach**
   - Select your `stock.mdf` file
   - Click **OK**

2. Verify the `Products` table exists with the schema above

## 🐛 Troubleshooting

### Backend Connection Issues

**Error: "Failed to connect to database"**

- Verify SQL Server is running
- Check `server/.env` has correct database credentials
- Ensure database name matches

### Frontend Can't Reach Backend

**Error: "Failed to fetch products"**

- Ensure backend is running on port 3001
- Check `VITE_API_URL` in `.env` matches backend URL
- Verify CORS is enabled (it is by default)

### Tauri Build Fails

**Error: "WebView2 not found"**

- Download and install WebView2 Runtime: https://developer.microsoft.com/en-us/microsoft-edge/webview2/

**Error: "Rust not found"**

- Install Rust: https://www.rust-lang.org/tools/install

### Port Already in Use

**Error: "Port 3001/5173 already in use"**

```bash
# On Windows (PowerShell)
Get-Process -Id (Get-NetTCPConnection -LocalPort 3001).OwningProcess | Stop-Process

# On macOS/Linux
lsof -i :3001 | grep LISTEN | awk '{print $2}' | xargs kill -9
```

Or change the port in `server/.env`:

```env
PORT=3002
```

And update `VITE_API_URL` in `.env`:

```env
VITE_API_URL=http://localhost:3002/api
```

## 📚 Additional Resources

- **Express.js Docs:** https://expressjs.com/
- **React Docs:** https://react.dev/
- **Tauri Docs:** https://tauri.app/
- **TypeScript Docs:** https://www.typescriptlang.org/
- **SQL Server Docs:** https://learn.microsoft.com/en-us/sql/

## 📝 Common Commands Reference

```bash
# Setup
npm run setup                    # Install all dependencies

# Development
npm run dev                      # Frontend only (port 5173)
npm run dev:backend             # Backend only (port 3001)
npm run dev:backend:watch       # Backend with auto-reload
npm run dev:all                 # Frontend + Backend together

# Building
npm run build                   # Build frontend
cd server && npm run build      # Build backend

# Desktop App
npm run tauri:dev              # Run desktop app in dev mode
npm run tauri:build            # Build desktop .exe installer

# Other
npm run lint                    # Run ESLint
npm run preview                # Preview built frontend
```

## 🎯 Next Steps

1. ✅ Complete initial setup with `npm run setup`
2. ✅ Configure `server/.env` with your database connection
3. ✅ Run `npm run dev:all` to start both frontend and backend
4. ✅ Open `http://localhost:5173` in your browser
5. ✅ Test the application by adding/editing/deleting products
6. ✅ When ready, run `npm run tauri:build` to create the desktop .exe

## 📞 Support

If you encounter issues:

1. Check the [Troubleshooting](#-troubleshooting) section
2. Verify all prerequisites are installed
3. Check that all environment variables are correctly configured
4. Review console logs for error messages

---

**Last Updated:** January 2025
**Version:** 1.0.0
