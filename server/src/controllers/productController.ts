import { getPool } from '../db/connection.js';
import { Product, CreateProductInput, UpdateProductInput } from '../models/product.js';

export async function getAllProducts(): Promise<Product[]> {
  try {
    const pool = await getPool();
    const result = await pool.request().query('SELECT * FROM Products ORDER BY createdAt DESC');
    return result.recordset as Product[];
  } catch (error) {
    console.error('Error fetching products:', error);
    throw error;
  }
}

export async function getProductById(id: string): Promise<Product | null> {
  try {
    const pool = await getPool();
    const result = await pool
      .request()
      .input('id', id)
      .query('SELECT * FROM Products WHERE id = @id');
    
    if (result.recordset.length === 0) {
      return null;
    }
    return result.recordset[0] as Product;
  } catch (error) {
    console.error('Error fetching product by ID:', error);
    throw error;
  }
}

export async function createProduct(productData: CreateProductInput): Promise<Product> {
  try {
    const pool = await getPool();
    const id = Date.now().toString();
    const now = new Date();

    const result = await pool
      .request()
      .input('id', id)
      .input('name', productData.name)
      .input('category', productData.category)
      .input('type', productData.type)
      .input('brand', productData.brand)
      .input('size', productData.size)
      .input('color', productData.color)
      .input('quantity', productData.quantity)
      .input('costPrice', productData.costPrice)
      .input('sellingPrice', productData.sellingPrice)
      .input('sku', productData.sku)
      .input('season', productData.season)
      .input('notes', productData.notes || null)
      .input('image', productData.image || null)
      .input('createdAt', now)
      .input('updatedAt', now)
      .query(`
        INSERT INTO Products 
        (id, name, category, type, brand, size, color, quantity, costPrice, sellingPrice, sku, season, notes, image, createdAt, updatedAt)
        VALUES (@id, @name, @category, @type, @brand, @size, @color, @quantity, @costPrice, @sellingPrice, @sku, @season, @notes, @image, @createdAt, @updatedAt)
      `);

    return {
      id,
      ...productData,
      createdAt: now,
      updatedAt: now,
    };
  } catch (error) {
    console.error('Error creating product:', error);
    throw error;
  }
}

export async function updateProduct(id: string, productData: UpdateProductInput): Promise<Product | null> {
  try {
    const existingProduct = await getProductById(id);
    if (!existingProduct) {
      return null;
    }

    const pool = await getPool();
    const now = new Date();
    const updates: string[] = [];
    const request = pool.request().input('id', id).input('updatedAt', now);

    Object.entries(productData).forEach(([key, value]) => {
      request.input(key, value);
      updates.push(`${key} = @${key}`);
    });

    if (updates.length > 0) {
      await request.query(`
        UPDATE Products
        SET ${updates.join(', ')}, updatedAt = @updatedAt
        WHERE id = @id
      `);
    }

    return await getProductById(id);
  } catch (error) {
    console.error('Error updating product:', error);
    throw error;
  }
}

export async function deleteProduct(id: string): Promise<boolean> {
  try {
    const pool = await getPool();
    const result = await pool
      .request()
      .input('id', id)
      .query('DELETE FROM Products WHERE id = @id');
    
    return result.rowsAffected[0] > 0;
  } catch (error) {
    console.error('Error deleting product:', error);
    throw error;
  }
}
