import { Router, Request, Response } from 'express';
import * as productController from '../controllers/productController.js';
import { CreateProductInput, UpdateProductInput } from '../models/product.js';

const router = Router();

// GET all products
router.get('/', async (req: Request, res: Response) => {
  try {
    const products = await productController.getAllProducts();
    res.json(products);
  } catch (error) {
    console.error('Error in GET /products:', error);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

// GET product by ID
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const product = await productController.getProductById(id);
    
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    
    res.json(product);
  } catch (error) {
    console.error('Error in GET /products/:id:', error);
    res.status(500).json({ error: 'Failed to fetch product' });
  }
});

// POST create product
router.post('/', async (req: Request, res: Response) => {
  try {
    const productData: CreateProductInput = req.body;
    
    // Validate required fields
    if (!productData.name || !productData.sku) {
      return res.status(400).json({ error: 'Missing required fields: name, sku' });
    }

    const newProduct = await productController.createProduct(productData);
    res.status(201).json(newProduct);
  } catch (error) {
    console.error('Error in POST /products:', error);
    res.status(500).json({ error: 'Failed to create product' });
  }
});

// PUT update product
router.put('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const productData: UpdateProductInput = req.body;

    const updatedProduct = await productController.updateProduct(id, productData);
    
    if (!updatedProduct) {
      return res.status(404).json({ error: 'Product not found' });
    }
    
    res.json(updatedProduct);
  } catch (error) {
    console.error('Error in PUT /products/:id:', error);
    res.status(500).json({ error: 'Failed to update product' });
  }
});

// DELETE product
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const deleted = await productController.deleteProduct(id);
    
    if (!deleted) {
      return res.status(404).json({ error: 'Product not found' });
    }
    
    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    console.error('Error in DELETE /products/:id:', error);
    res.status(500).json({ error: 'Failed to delete product' });
  }
});

export default router;
