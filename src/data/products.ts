import type { Product } from '../types/product';
import type { ProductCategory } from '../types/product';

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Urban Shadow Hoodie',
    slug: 'urban-shadow-hoodie',
    description: 'Premium heavyweight hoodie crafted for the streets. Features a kangaroo pocket, adjustable drawstring hood, and our signature urban graphics. Made from 100% cotton fleece for ultimate comfort and durability.',
    shortDescription: 'Premium heavyweight hoodie with urban graphics',
    price: 89.99,
    originalPrice: 119.99,
    category: 'hoodies' as ProductCategory,
    subcategory: 'pullover',
    gender: 'unisex',
    sizes: [
      { id: 's', name: 'Small', value: 'S', inStock: true },
      { id: 'm', name: 'Medium', value: 'M', inStock: true },
      { id: 'l', name: 'Large', value: 'L', inStock: true },
      { id: 'xl', name: 'X-Large', value: 'XL', inStock: false },
      { id: 'xxl', name: 'XX-Large', value: 'XXL', inStock: true }
    ],
    colors: [
      { id: 'black', name: 'Shadow Black', hex: '#000000' },
      { id: 'charcoal', name: 'Urban Charcoal', hex: '#36454F' },
      { id: 'forest', name: 'Forest Green', hex: '#228B22' }
    ],
    images: [
      { id: '1', url: '/website/images/products/hoodies/urban-shadow-black-1.jpg', alt: 'Urban Shadow Hoodie Front', isPrimary: true, colorId: 'black' },
      { id: '2', url: '/website/images/products/hoodies/urban-shadow-black-2.jpg', alt: 'Urban Shadow Hoodie Back', isPrimary: false, colorId: 'black' },
      { id: '3', url: '/website/images/products/hoodies/urban-shadow-charcoal-1.jpg', alt: 'Urban Shadow Hoodie Charcoal', isPrimary: false, colorId: 'charcoal' }
    ],
    rating: 4.8,
    reviewCount: 127,
    inStock: true,
    stockCount: 45,
    tags: ['streetwear', 'premium', 'bestseller', 'winter'],
    brand: 'SWP',
    isNew: false,
    isFeatured: true,
    isBestSeller: true,
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-09-15T10:00:00Z'
  },
  {
    id: '2',
    name: 'Street Rebel Baggy Jeans',
    slug: 'street-rebel-baggy-jeans',
    description: 'Relaxed fit baggy jeans with a modern street aesthetic. Features distressed detailing, cargo pockets, and signature SWP embroidery. Made from premium denim blend for comfort and style.',
    shortDescription: 'Relaxed fit baggy jeans with distressed detailing',
    price: 129.99,
    category: 'baggy-jeans' as ProductCategory,
    gender: 'unisex',
    sizes: [
      { id: '28', name: '28', value: '28', inStock: true },
      { id: '30', name: '30', value: '30', inStock: true },
      { id: '32', name: '32', value: '32', inStock: true },
      { id: '34', name: '34', value: '34', inStock: true },
      { id: '36', name: '36', value: '36', inStock: false }
    ],
    colors: [
      { id: 'indigo', name: 'Classic Indigo', hex: '#4B0082' },
      { id: 'black-wash', name: 'Black Wash', hex: '#2F2F2F' },
      { id: 'vintage-blue', name: 'Vintage Blue', hex: '#6495ED' }
    ],
    images: [
      { id: '4', url: '/website/images/products/jeans/baggy-rebel-indigo-1.jpg', alt: 'Street Rebel Baggy Jeans Front', isPrimary: true, colorId: 'indigo' },
      { id: '5', url: '/website/images/products/jeans/baggy-rebel-indigo-2.jpg', alt: 'Street Rebel Baggy Jeans Detail', isPrimary: false, colorId: 'indigo' }
    ],
    rating: 4.6,
    reviewCount: 89,
    inStock: true,
    stockCount: 32,
    tags: ['baggy', 'streetwear', 'distressed', 'premium'],
    brand: 'SWP',
    isNew: true,
    isFeatured: false,
    isBestSeller: false,
    createdAt: '2024-08-20T10:00:00Z',
    updatedAt: '2024-09-10T10:00:00Z'
  },
  {
    id: '3',
    name: 'Urban Camo Tactical Jacket',
    slug: 'urban-camo-tactical-jacket',
    description: 'Military-inspired tactical jacket with modern urban camo pattern. Features multiple utility pockets, water-resistant coating, and adjustable fit. Perfect for street adventures.',
    shortDescription: 'Military-inspired tactical jacket with urban camo',
    price: 179.99,
    originalPrice: 229.99,
    category: 'camo' as ProductCategory,
    subcategory: 'jackets',
    gender: 'unisex',
    sizes: [
      { id: 's', name: 'Small', value: 'S', inStock: true },
      { id: 'm', name: 'Medium', value: 'M', inStock: true },
      { id: 'l', name: 'Large', value: 'L', inStock: false },
      { id: 'xl', name: 'X-Large', value: 'XL', inStock: true }
    ],
    colors: [
      { id: 'urban-camo', name: 'Urban Camo', hex: '#5D6D5D' },
      { id: 'desert-camo', name: 'Desert Camo', hex: '#C19A6B' }
    ],
    images: [
      { id: '6', url: '/website/images/products/camo/tactical-urban-1.jpg', alt: 'Urban Camo Tactical Jacket', isPrimary: true, colorId: 'urban-camo' },
      { id: '7', url: '/website/images/products/camo/tactical-urban-2.jpg', alt: 'Urban Camo Tactical Jacket Detail', isPrimary: false, colorId: 'urban-camo' }
    ],
    rating: 4.7,
    reviewCount: 56,
    inStock: true,
    stockCount: 18,
    tags: ['camo', 'tactical', 'military', 'streetwear'],
    brand: 'SWP',
    isNew: false,
    isFeatured: true,
    isBestSeller: false,
    createdAt: '2024-06-10T10:00:00Z',
    updatedAt: '2024-09-05T10:00:00Z'
  },
  {
    id: '4',
    name: 'Street Crown Snapback',
    slug: 'street-crown-snapback',
    description: 'Premium snapback cap with embroidered street crown logo. Features flat brim, structured crown, and adjustable snap closure. Made from high-quality cotton twill.',
    shortDescription: 'Premium snapback with embroidered street crown',
    price: 39.99,
    category: 'caps' as ProductCategory,
    gender: 'unisex',
    sizes: [
      { id: 'onesize', name: 'One Size', value: 'One Size', inStock: true }
    ],
    colors: [
      { id: 'black-gold', name: 'Black/Gold', hex: '#000000' },
      { id: 'white-black', name: 'White/Black', hex: '#FFFFFF' },
      { id: 'camo-green', name: 'Camo Green', hex: '#4F5D4F' }
    ],
    images: [
      { id: '8', url: '/website/images/products/caps/crown-snapback-black-1.jpg', alt: 'Street Crown Snapback Black', isPrimary: true, colorId: 'black-gold' },
      { id: '9', url: '/website/images/products/caps/crown-snapback-white-1.jpg', alt: 'Street Crown Snapback White', isPrimary: false, colorId: 'white-black' }
    ],
    rating: 4.5,
    reviewCount: 203,
    inStock: true,
    stockCount: 78,
    tags: ['cap', 'snapback', 'embroidered', 'streetwear'],
    brand: 'SWP',
    isNew: false,
    isFeatured: false,
    isBestSeller: true,
    createdAt: '2024-03-12T10:00:00Z',
    updatedAt: '2024-09-08T10:00:00Z'
  },
  {
    id: '5',
    name: 'Urban Slim Fit Jeans',
    slug: 'urban-slim-fit-jeans',
    description: 'Modern slim fit jeans with subtle street detailing. Features stretch denim construction, tapered leg, and signature SWP leather patch. Perfect for everyday street style.',
    shortDescription: 'Modern slim fit jeans with stretch construction',
    price: 79.99,
    category: 'jeans' as ProductCategory,
    gender: 'men',
    sizes: [
      { id: '28', name: '28', value: '28', inStock: true },
      { id: '30', name: '30', value: '30', inStock: true },
      { id: '32', name: '32', value: '32', inStock: true },
      { id: '34', name: '34', value: '34', inStock: false },
      { id: '36', name: '36', value: '36', inStock: true }
    ],
    colors: [
      { id: 'raw-indigo', name: 'Raw Indigo', hex: '#1E3A8A' },
      { id: 'black-denim', name: 'Black Denim', hex: '#1F2937' }
    ],
    images: [
      { id: '10', url: '/website/images/products/jeans/slim-urban-indigo-1.jpg', alt: 'Urban Slim Fit Jeans Indigo', isPrimary: true, colorId: 'raw-indigo' },
      { id: '11', url: '/website/images/products/jeans/slim-urban-black-1.jpg', alt: 'Urban Slim Fit Jeans Black', isPrimary: false, colorId: 'black-denim' }
    ],
    rating: 4.4,
    reviewCount: 167,
    inStock: true,
    stockCount: 54,
    tags: ['jeans', 'slim-fit', 'stretch', 'everyday'],
    brand: 'SWP',
    isNew: false,
    isFeatured: false,
    isBestSeller: false,
    createdAt: '2024-05-08T10:00:00Z',
    updatedAt: '2024-09-12T10:00:00Z'
  },
  {
    id: '6',
    name: 'Street Queen Oversized Hoodie',
    slug: 'street-queen-oversized-hoodie',
    description: 'Oversized hoodie designed for the street queens. Features dropped shoulders, extended length, and bold SWP graphics. Made from premium cotton blend for ultimate comfort.',
    shortDescription: 'Oversized hoodie with bold street queen graphics',
    price: 94.99,
    category: 'hoodies' as ProductCategory,
    subcategory: 'oversized',
    gender: 'women',
    sizes: [
      { id: 'xs', name: 'X-Small', value: 'XS', inStock: true },
      { id: 's', name: 'Small', value: 'S', inStock: true },
      { id: 'm', name: 'Medium', value: 'M', inStock: false },
      { id: 'l', name: 'Large', value: 'L', inStock: true },
      { id: 'xl', name: 'X-Large', value: 'XL', inStock: true }
    ],
    colors: [
      { id: 'blush-pink', name: 'Blush Pink', hex: '#FFC0CB' },
      { id: 'lavender', name: 'Street Lavender', hex: '#E6E6FA' },
      { id: 'cream', name: 'Cream White', hex: '#F5F5DC' }
    ],
    images: [
      { id: '12', url: '/website/images/products/hoodies/queen-oversized-pink-1.jpg', alt: 'Street Queen Hoodie Pink', isPrimary: true, colorId: 'blush-pink' },
      { id: '13', url: '/website/images/products/hoodies/queen-oversized-lavender-1.jpg', alt: 'Street Queen Hoodie Lavender', isPrimary: false, colorId: 'lavender' }
    ],
    rating: 4.9,
    reviewCount: 142,
    inStock: true,
    stockCount: 29,
    tags: ['hoodie', 'oversized', 'women', 'streetwear', 'queen'],
    brand: 'SWP',
    isNew: true,
    isFeatured: true,
    isBestSeller: false,
    createdAt: '2024-07-22T10:00:00Z',
    updatedAt: '2024-09-14T10:00:00Z'
  }
];

export const getProducts = (filters?: any): Promise<Product[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      let filteredProducts = [...mockProducts];
      
      if (filters?.gender && filters.gender !== 'unisex') {
        filteredProducts = filteredProducts.filter(p => 
          p.gender === filters.gender || p.gender === 'unisex'
        );
      }
      
      if (filters?.category) {
        filteredProducts = filteredProducts.filter(p => p.category === filters.category);
      }
      
      if (filters?.minRating) {
        filteredProducts = filteredProducts.filter(p => p.rating >= filters.minRating);
      }
      
      if (filters?.sortBy) {
        switch (filters.sortBy) {
          case 'price-low':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
          case 'price-high':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
          case 'rating':
            filteredProducts.sort((a, b) => b.rating - a.rating);
            break;
          case 'newest':
            filteredProducts.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
            break;
        }
      }
      
      resolve(filteredProducts);
    }, 500); // Simulate network delay
  });
};

export const getProductById = (id: string): Promise<Product | null> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const product = mockProducts.find(p => p.id === id);
      resolve(product || null);
    }, 300);
  });
};

export const getFeaturedProducts = (): Promise<Product[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const featured = mockProducts.filter(p => p.isFeatured);
      resolve(featured);
    }, 400);
  });
};

export const getBestSellers = (): Promise<Product[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const bestSellers = mockProducts.filter(p => p.isBestSeller);
      resolve(bestSellers);
    }, 400);
  });
};
