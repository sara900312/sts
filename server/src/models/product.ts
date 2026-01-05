export interface Product {
  id: string;
  name: string;
  category: string;
  type: string;
  brand: string;
  size: string;
  color: string;
  quantity: number;
  costPrice: number;
  sellingPrice: number;
  sku: string;
  season: string;
  notes?: string;
  image?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateProductInput {
  name: string;
  category: string;
  type: string;
  brand: string;
  size: string;
  color: string;
  quantity: number;
  costPrice: number;
  sellingPrice: number;
  sku: string;
  season: string;
  notes?: string;
  image?: string;
}

export interface UpdateProductInput {
  name?: string;
  category?: string;
  type?: string;
  brand?: string;
  size?: string;
  color?: string;
  quantity?: number;
  costPrice?: number;
  sellingPrice?: number;
  sku?: string;
  season?: string;
  notes?: string;
  image?: string;
}
