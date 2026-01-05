import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import sql from 'mssql';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// SQL Server Configuration with Windows Authentication
const config = {
  server: process.env.DB_SERVER || '(localdb)\\MSSQLLocalDB',
  database: process.env.DB_DATABASE || 'stock',
  port: parseInt(process.env.DB_PORT || '1433'),
  authentication: {
    type: 'ntlm',
    options: {
      domain: '',
      userName: '',
      password: '',
    },
  },
  options: {
    encrypt: false,
    trustServerCertificate: true,
  },
};

// For Windows Authentication (Trusted Connection), use Windows NTLM
// If DB_TRUSTED_CONNECTION is true, use integrated security
const sqlConfig: any = {
  server: process.env.DB_SERVER || '(localdb)\\MSSQLLocalDB',
  database: process.env.DB_DATABASE || 'stock',
  port: parseInt(process.env.DB_PORT || '1433'),
  options: {
    encrypt: false,
    trustServerCertificate: true,
    integratedSecurity: true,
  },
};

let pool: sql.ConnectionPool | null = null;

// Initialize database connection
async function initializeDatabase() {
  try {
    pool = new sql.ConnectionPool(sqlConfig);
    await pool.connect();
    console.log('✅ Connected to SQL Server database');
    return pool;
  } catch (error) {
    console.error('❌ Database connection error:', error);
    throw error;
  }
}

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Backend is running', timestamp: new Date() });
});

// Get all products
app.get('/api/products', async (req, res) => {
  try {
    if (!pool) {
      return res.status(500).json({ error: 'Database connection not available' });
    }
    const result = await pool.request().query('SELECT * FROM Products ORDER BY createdAt DESC');
    res.json(result.recordset);
  } catch (error: any) {
    console.error('Error fetching products:', error.message);
    res.status(500).json({ error: 'Failed to fetch products', details: error.message });
  }
});

// Get product by ID
app.get('/api/products/:id', async (req, res) => {
  try {
    if (!pool) {
      return res.status(500).json({ error: 'Database connection not available' });
    }
    const { id } = req.params;
    const result = await pool
      .request()
      .input('id', sql.NVarChar, id)
      .query('SELECT * FROM Products WHERE id = @id');
    
    if (result.recordset.length === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json(result.recordset[0]);
  } catch (error: any) {
    console.error('Error fetching product:', error.message);
    res.status(500).json({ error: 'Failed to fetch product', details: error.message });
  }
});

// Create product
app.post('/api/products', async (req, res) => {
  try {
    if (!pool) {
      return res.status(500).json({ error: 'Database connection not available' });
    }
    const {
      name,
      category,
      type,
      brand,
      size,
      color,
      quantity,
      costPrice,
      sellingPrice,
      sku,
      season,
      notes,
      image,
    } = req.body;

    // Validation
    if (!name || !sku) {
      return res.status(400).json({ error: 'Missing required fields: name, sku' });
    }

    const id = Date.now().toString();
    const now = new Date();

    await pool
      .request()
      .input('id', sql.NVarChar, id)
      .input('name', sql.NVarChar, name)
      .input('category', sql.NVarChar, category)
      .input('type', sql.NVarChar, type)
      .input('brand', sql.NVarChar, brand)
      .input('size', sql.NVarChar, size)
      .input('color', sql.NVarChar, color)
      .input('quantity', sql.Int, quantity)
      .input('costPrice', sql.Decimal(10, 2), costPrice)
      .input('sellingPrice', sql.Decimal(10, 2), sellingPrice)
      .input('sku', sql.NVarChar, sku)
      .input('season', sql.NVarChar, season)
      .input('notes', sql.NVarChar, notes || null)
      .input('image', sql.NVarChar, image || null)
      .input('createdAt', sql.DateTime, now)
      .input('updatedAt', sql.DateTime, now)
      .query(`
        INSERT INTO Products 
        (id, name, category, type, brand, size, color, quantity, costPrice, sellingPrice, sku, season, notes, image, createdAt, updatedAt)
        VALUES (@id, @name, @category, @type, @brand, @size, @color, @quantity, @costPrice, @sellingPrice, @sku, @season, @notes, @image, @createdAt, @updatedAt)
      `);

    res.status(201).json({
      id,
      name,
      category,
      type,
      brand,
      size,
      color,
      quantity,
      costPrice,
      sellingPrice,
      sku,
      season,
      notes,
      image,
      createdAt: now,
      updatedAt: now,
    });
  } catch (error: any) {
    console.error('Error creating product:', error.message);
    res.status(500).json({ error: 'Failed to create product', details: error.message });
  }
});

// Update product
app.put('/api/products/:id', async (req, res) => {
  try {
    if (!pool) {
      return res.status(500).json({ error: 'Database connection not available' });
    }
    const { id } = req.params;
    const data = req.body;

    // Build dynamic update query
    const fields = Object.keys(data);
    const updates = fields.map((field) => `${field} = @${field}`).join(', ');

    if (updates.length === 0) {
      return res.status(400).json({ error: 'No fields to update' });
    }

    const request = pool.request();
    request.input('id', sql.NVarChar, id);
    request.input('updatedAt', sql.DateTime, new Date());

    fields.forEach((field) => {
      const value = data[field];
      request.input(field, value);
    });

    const result = await request.query(`
      UPDATE Products 
      SET ${updates}, updatedAt = @updatedAt 
      WHERE id = @id
      SELECT * FROM Products WHERE id = @id
    `);

    if (result.recordset.length === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json(result.recordset[0]);
  } catch (error: any) {
    console.error('Error updating product:', error.message);
    res.status(500).json({ error: 'Failed to update product', details: error.message });
  }
});

// Delete product
app.delete('/api/products/:id', async (req, res) => {
  try {
    if (!pool) {
      return res.status(500).json({ error: 'Database connection not available' });
    }
    const { id } = req.params;

    const result = await pool
      .request()
      .input('id', sql.NVarChar, id)
      .query('DELETE FROM Products WHERE id = @id');

    if (result.rowsAffected[0] === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json({ message: 'Product deleted successfully' });
  } catch (error: any) {
    console.error('Error deleting product:', error.message);
    res.status(500).json({ error: 'Failed to delete product', details: error.message });
  }
});

// Error handler
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'Internal server error', message: err.message });
});

// Start server
async function start() {
  try {
    await initializeDatabase();
    app.listen(PORT, () => {
      console.log(`\n🚀 Server running on http://localhost:${PORT}`);
      console.log(`📊 API base URL: http://localhost:${PORT}/api`);
      console.log(`🏥 Health check: http://localhost:${PORT}/health\n`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

start();
