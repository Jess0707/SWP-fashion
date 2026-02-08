import type { Product } from '../types/product';
import type { ProductFilters } from '../types/product';
import { getProducts, getProductById, getFeaturedProducts, getBestSellers } from '../data/products';

export const productsApi = {
  getProducts: async (filters?: ProductFilters): Promise<Product[]> => {
    try {
      const products = await getProducts(filters);
      return products;
    } catch (error) {
      throw new Error('Failed to fetch products');
    }
  },

  getProduct: async (id: string): Promise<Product | null> => {
    try {
      const product = await getProductById(id);
      return product;
    } catch (error) {
      throw new Error(`Failed to fetch product with ID: ${id}`);
    }
  },

  getFeaturedProducts: async (): Promise<Product[]> => {
    try {
      const products = await getFeaturedProducts();
      return products;
    } catch (error) {
      throw new Error('Failed to fetch featured products');
    }
  },

  getBestSellers: async (): Promise<Product[]> => {
    try {
      const products = await getBestSellers();
      return products;
    } catch (error) {
      throw new Error('Failed to fetch best selling products');
    }
  },

  searchProducts: async (query: string): Promise<Product[]> => {
    try {
      const allProducts = await getProducts();
      const filtered = allProducts.filter(product => 
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.description.toLowerCase().includes(query.toLowerCase()) ||
        product.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
      );
      return filtered;
    } catch (error) {
      throw new Error('Failed to search products');
    }
  },

  getProductsByCategory: async (category: string, gender?: 'men' | 'women' | 'unisex'): Promise<Product[]> => {
    try {
      const filters: ProductFilters = { category: category as any };
      if (gender) {
        filters.gender = gender;
      }
      const products = await getProducts(filters);
      return products;
    } catch (error) {
      throw new Error(`Failed to fetch products for category: ${category}`);
    }
  },

  getProductsByGender: async (gender: 'men' | 'women' | 'unisex'): Promise<Product[]> => {
    try {
      const filters: ProductFilters = { gender };
      const products = await getProducts(filters);
      return products;
    } catch (error) {
      throw new Error(`Failed to fetch products for gender: ${gender}`);
    }
  }
};
