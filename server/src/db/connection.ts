import sql, { ConnectionPool } from 'mssql';

let pool: ConnectionPool | null = null;

const config = {
  server: process.env.DB_SERVER || 'localhost',
  database: process.env.DB_DATABASE || 'stock',
  port: parseInt(process.env.DB_PORT || '1433'),
  authentication: {
    type: 'default',
    options: {
      userName: process.env.DB_USER || undefined,
      password: process.env.DB_PASSWORD || undefined,
    },
  },
  options: {
    encrypt: false,
    trustServerCertificate: true,
    integratedSecurity: process.env.DB_TRUSTED_CONNECTION === 'true',
  },
};

// For Windows Authentication, remove the authentication object
if (process.env.DB_TRUSTED_CONNECTION === 'true') {
  delete (config as any).authentication;
  (config as any).authentication = {
    type: 'ntlm',
    options: {
      domain: process.env.DB_DOMAIN || '',
    },
  };
}

export async function connectToDatabase(): Promise<ConnectionPool> {
  try {
    if (!pool) {
      pool = new sql.ConnectionPool(config);
      await pool.connect();
      console.log('Connected to SQL Server database');
    }
    return pool;
  } catch (error) {
    console.error('Database connection error:', error);
    throw error;
  }
}

export async function closeDatabase(): Promise<void> {
  if (pool) {
    await pool.close();
    pool = null;
    console.log('Database connection closed');
  }
}

export async function getPool(): Promise<ConnectionPool> {
  if (!pool) {
    return connectToDatabase();
  }
  return pool;
}
