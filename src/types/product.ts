export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  price: number;
  originalPrice?: number;
  category: ProductCategory;
  subcategory?: string;
  gender: 'men' | 'women' | 'unisex';
  sizes: Size[];
  colors: ProductColor[];
  images: ProductImage[];
  rating: number;
  reviewCount: number;
  inStock: boolean;
  stockCount: number;
  tags: string[];
  brand: string;
  isNew?: boolean;
  isFeatured?: boolean;
  isBestSeller?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ProductImage {
  id: string;
  url: string;
  alt: string;
  isPrimary: boolean;
  colorId?: string;
}

export interface ProductColor {
  id: string;
  name: string;
  hex: string;
  image?: string;
}

export interface Size {
  id: string;
  name: string;
  value: string;
  inStock: boolean;
}

export type ProductCategory = 
  | 'hoodies'
  | 'jeans'
  | 'baggy-jeans'
  | 'camo'
  | 'caps'
  | 'jackets'
  | 'sweaters'
  | 'tees'
  | 'shorts'
  | 'accessories';

export interface CartItem {
  productId: string;
  product: Product;
  quantity: number;
  selectedSize: Size;
  selectedColor: ProductColor;
  addedAt: string;
}

export interface FilterOptions {
  categories: ProductCategory[];
  priceRange: {
    min: number;
    max: number;
  };
  sizes: string[];
  colors: string[];
  rating: number;
  gender: ('men' | 'women' | 'unisex')[];
  inStock: boolean;
  brands: string[];
}

export interface ProductFilters {
  category?: ProductCategory;
  gender?: 'men' | 'women' | 'unisex';
  minPrice?: number;
  maxPrice?: number;
  sizes?: string[];
  colors?: string[];
  minRating?: number;
  inStock?: boolean;
  brands?: string[];
  sortBy?: 'price-low' | 'price-high' | 'rating' | 'newest' | 'bestseller';
  search?: string;
}

export interface Review {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  rating: number;
  title: string;
  comment: string;
  verified: boolean;
  helpful: number;
  createdAt: string;
  images?: string[];
}

export interface WishlistItem {
  productId: string;
  addedAt: string;
}
