# Architecture Documentation

## System Overview

This Stock Management System is built as a **three-layer architecture**:

```
┌─────────────────────────────────────────────────────────┐
│                   Desktop Application                    │
│              (Tauri - Windows .exe)                      │
└─────────────────────┬───────────────────────────────────┘
                      │
┌─────────────────────▼───────────────────────────────────┐
│           React Frontend (Vite + TypeScript)            │
│  ┌─────────────────────────────────────────────────────┐│
│  │  Pages (Dashboard, Products, Add, Edit)             ││
│  │  Components (ProductCard, ProductForm, etc)         ││
│  │  Context (ProductContext - State Management)        ││
│  │  Services (apiClient - HTTP Layer)                  ││
│  └─────────────────────────────────────────────────────┘│
└─────────────────────┬───────────────────────────────────┘
                      │
                 HTTP/REST
             (http://localhost:3001/api)
                      │
┌─────────────────────▼───────────────────────────────────┐
│         Express Backend (Node.js + TypeScript)           │
│  ┌─────────────────────────────────────────────────────┐│
│  │  Routes (/api/products)                             ││
│  │  Controllers (Product business logic)               ││
│  │  Models (Type definitions)                          ││
│  │  Database Connection (SQL Server)                   ││
│  └─────────────────────────────────────────────────────┘│
└─────────────────────┬───────────────────────────────────┘
                      │
              ODBC Driver / mssql
                      │
┌─────────────────────▼───────────────────────────────────┐
│           SQL Server Database                           │
│  ┌─────────────────────────────────────────────────────┐│
│  │  Products Table                                     ││
│  │  (id, name, category, quantity, prices, etc)       ││
│  └─────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────┘
```

## Layer Details

### 1. Frontend Layer (React + Vite)

**Location:** `src/`

**Key Components:**
- **Pages**: Dashboard, Products, ProductDetails, AddProduct, EditProduct
- **Components**: ProductCard, ProductForm, ProductTable, ProductFilters
- **Context**: ProductContext - Manages product state and API calls
- **Services**: apiClient - HTTP client for backend communication

**Key Features:**
- Real-time state management with React Context
- Responsive UI with Tailwind CSS
- Form validation with react-hook-form
- Toast notifications with Sonner
- Async operations (loading states, error handling)

**API Communication:**
```
Frontend Components
       ↓
useProducts() Hook
       ↓
ProductContext
       ↓
apiClient (src/services/api.ts)
       ↓
HTTP Request to Backend
```

### 2. Backend Layer (Express + Node.js)

**Location:** `server/src/`

**Structure:**
```
server/src/
├── index.ts              # Entry point, server startup
├── app.ts                # Express app setup, middleware
├── routes/
│   └── products.ts       # API route handlers
├── controllers/
│   └── productController.ts    # Business logic
├── models/
│   └── product.ts        # TypeScript types/interfaces
├── db/
│   └── connection.ts     # Database connection pool
└── types.d.ts            # Module declarations
```

**Request Flow:**
```
HTTP Request
    ↓
Express Middleware (CORS, JSON parsing)
    ↓
Routes (productRouter)
    ↓
Route Handlers (router.get, router.post, etc)
    ↓
Controllers (productController methods)
    ↓
Database Connection
    ↓
SQL Server Query
    ↓
Response (JSON)
```

**API Endpoints:**

| Method | Path | Controller | Action |
|--------|------|-----------|--------|
| GET | `/api/products` | getAllProducts() | Fetch all products |
| GET | `/api/products/:id` | getProductById() | Fetch single product |
| POST | `/api/products` | createProduct() | Add new product |
| PUT | `/api/products/:id` | updateProduct() | Update existing product |
| DELETE | `/api/products/:id` | deleteProduct() | Delete product |
| GET | `/health` | Built-in | Health check |

### 3. Database Layer (SQL Server)

**Tables:**

#### Products Table
```sql
Products
├── id (NVARCHAR(50), PRIMARY KEY)        -- Unique identifier
├── name (NVARCHAR(255))                  -- Product name
├── category (NVARCHAR(100))              -- Category (Men, Women, Kids, Accessories)
├── type (NVARCHAR(100))                  -- Type (T-shirt, Jeans, etc)
├── brand (NVARCHAR(100))                 -- Brand name
├── size (NVARCHAR(50))                   -- Size (XS, S, M, L, XL, etc)
├── color (NVARCHAR(100))                 -- Color
├── quantity (INT)                        -- Stock quantity
├── costPrice (DECIMAL(10,2))             -- Cost to purchase
├── sellingPrice (DECIMAL(10,2))          -- Price to sell
├── sku (NVARCHAR(100), UNIQUE)           -- Stock Keeping Unit
├── season (NVARCHAR(50))                 -- Season (All-season, Summer, Winter)
├── notes (NVARCHAR(MAX))                 -- Additional notes
├── image (NVARCHAR(MAX))                 -- Image URL/data
├── createdAt (DATETIME)                  -- Creation timestamp
└── updatedAt (DATETIME)                  -- Last update timestamp

Indexes:
├── PRIMARY KEY (id)
├── UNIQUE (sku)
├── Regular Index on category
└── Regular Index on sku
```

### 4. Desktop Layer (Tauri)

**Location:** `src-tauri/`

**Configuration:**
- `tauri.conf.json` - Application metadata and window settings
- `Cargo.toml` - Rust dependencies
- `src/main.rs` - Rust application entry point

**How it Works:**
1. Tauri wraps the React application in a native window
2. Uses WebView2 (Windows) to render the frontend
3. Frontend communicates with the backend via HTTP (same as web version)
4. Backend can be packaged with the app or run separately

**Window Configuration:**
- Size: 1280x720 (resizable)
- Min size: 900x600
- Window title: "Stock Management System"

## Data Flow Examples

### Getting Products

```
User navigates to Products page
    ↓
useProducts() hook runs (from ProductProvider)
    ↓
Calls refreshProducts() → apiClient.getProducts()
    ↓
fetch('http://localhost:3001/api/products')
    ↓
Express server receives GET /api/products
    ↓
productsRouter calls route handler
    ↓
Handler calls productController.getAllProducts()
    ↓
Controller executes: SELECT * FROM Products
    ↓
Database returns product array
    ↓
Controller returns array to route handler
    ↓
Route handler sends JSON response
    ↓
Frontend receives JSON, parses it
    ↓
ProductContext state updated
    ↓
Components re-render with new products
```

### Adding a Product

```
User fills form and clicks "Add Product"
    ↓
handleSubmit() triggered
    ↓
Calls await addProduct(formData)
    ↓
apiClient.createProduct(formData)
    ↓
fetch with POST method and JSON body
    ↓
Express receives POST /api/products
    ↓
Middleware parses JSON body
    ↓
Route handler validates data
    ↓
Controller executes INSERT query
    ↓
Database generates ID, stores product
    ↓
Controller returns new product object
    ↓
Frontend updates ProductContext state
    ↓
Toast notification shown
    ↓
Navigation to Products page
    ↓
Products list includes new product
```

## Technology Stack

### Frontend
- **React 18.3** - UI library
- **Vite 5.4** - Build tool (fast dev server)
- **TypeScript 5.8** - Type safety
- **Tailwind CSS 3.4** - Utility-first styling
- **shadcn/ui** - Component library
- **React Router 6.30** - Client-side routing
- **React Hook Form 7.61** - Form management
- **React Query 5.83** - Data fetching (optional, can be added)

### Backend
- **Node.js 20+** - JavaScript runtime
- **Express 4.18** - Web framework
- **TypeScript 5.3** - Type safety
- **mssql 10.0** - SQL Server driver
- **dotenv 16.3** - Environment variables
- **CORS 2.8** - Cross-Origin Resource Sharing
- **ts-node 10.9** - TypeScript executor
- **nodemon 3.0** - Auto-reload during development

### Desktop
- **Tauri 1.5** - Desktop framework
- **Rust** - Tauri backend
- **WebView2** - Windows rendering engine

### Database
- **SQL Server** - Relational database
- **ODBC Driver** - Database driver

## Development Workflow

### 1. Setting up the Development Environment

```bash
npm run setup                    # Install dependencies
cd server && npm install         # Ensure server deps
```

### 2. Running for Development

```bash
# Terminal 1 - Backend
npm run dev:backend:watch

# Terminal 2 - Frontend
npm run dev

# Or combined:
npm run dev:all
```

### 3. Making Changes

**Frontend Changes:**
- Edit files in `src/`
- Vite hot-reloads automatically
- No need to restart

**Backend Changes:**
- Edit files in `server/src/`
- Nodemon automatically restarts the server
- Changes apply immediately

**Database Schema Changes:**
- Update `Products` table in SQL Server
- Modify backend models/controllers accordingly
- Frontend may need UI updates

### 4. Testing

**Manual Testing:**
- Use the frontend UI to test CRUD operations
- Check browser console for errors
- Check backend terminal for API logs

**Automated Testing (Optional):**
- Add Jest/Vitest for frontend unit tests
- Add Jest for backend API tests
- Can be implemented if needed

### 5. Building for Production

**Frontend Build:**
```bash
npm run build    # Creates optimized dist/ folder
```

**Backend Build:**
```bash
cd server && npm run build    # Creates dist/ folder
```

**Desktop Build:**
```bash
npm run tauri:build    # Creates .exe installer
```

## Security Considerations

1. **CORS**: Currently allows localhost - update for production
2. **SQL Injection**: Using parameterized queries (safe)
3. **Validation**: Request validation on API endpoints
4. **Environment Variables**: Sensitive data in .env files (not in Git)
5. **Error Handling**: Generic error messages in API responses
6. **HTTPS**: Not enabled in dev, should be for production

## Performance Considerations

1. **Database Queries**: No pagination yet (can add for large datasets)
2. **Frontend State**: Using Context API (suitable for this scale)
3. **Build Size**: Optimized with tree-shaking and code splitting
4. **Network**: HTTP/1.1 (HTTP/2 for production)

## Scalability Notes

### When to Scale Up

**Add pagination:**
- If products exceed 1000 items
- Implement offset/limit in GET `/api/products`

**Add caching:**
- Implement Redis for frequently accessed data
- Cache product list in frontend with React Query

**Add authentication:**
- Add user login/registration
- Implement JWT or session-based auth
- Add role-based access control

**Upgrade database:**
- Scale SQL Server (more resources)
- Add read replicas for performance
- Implement connection pooling (already done)

**Add testing:**
- Unit tests for controllers
- Integration tests for API endpoints
- E2E tests for frontend

## Deployment Options

### Web Deployment
- Frontend: Netlify, Vercel, or AWS S3
- Backend: Heroku, Railway, or AWS EC2/Lambda
- Database: Azure SQL Database or AWS RDS

### Desktop Deployment
- Package with backend as service
- Single executable with bundled backend
- Auto-updates via Tauri

---

**Last Updated:** January 2025
**Architecture Version:** 1.0
