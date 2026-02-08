import { useQuery } from '@tanstack/react-query';
import type { UseQueryResult } from '@tanstack/react-query';
import type { Product } from '../types/product';
import type { ProductFilters } from '../types/product';
import { productsApi } from '../api/products';

export const productKeys = {
  all: ['products'] as const,
  lists: () => [...productKeys.all, 'list'] as const,
  list: (filters?: ProductFilters) => [...productKeys.lists(), { filters }] as const,
  details: () => [...productKeys.all, 'detail'] as const,
  detail: (id: string) => [...productKeys.details(), id] as const,
  featured: () => [...productKeys.all, 'featured'] as const,
  bestSellers: () => [...productKeys.all, 'bestSellers'] as const,
  search: (query: string) => [...productKeys.all, 'search', query] as const,
  category: (category: string, gender?: string) => [...productKeys.all, 'category', category, gender] as const,
  gender: (gender: string) => [...productKeys.all, 'gender', gender] as const,
};

export const useProducts = (filters?: ProductFilters): UseQueryResult<Product[], Error> => {
  return useQuery({
    queryKey: productKeys.list(filters),
    queryFn: () => productsApi.getProducts(filters),
  });
};

export const useProduct = (id: string): UseQueryResult<Product | null, Error> => {
  return useQuery({
    queryKey: productKeys.detail(id),
    queryFn: () => productsApi.getProduct(id),
    enabled: !!id,
  });
};

export const useFeaturedProducts = (): UseQueryResult<Product[], Error> => {
  return useQuery({
    queryKey: productKeys.featured(),
    queryFn: () => productsApi.getFeaturedProducts(),
  });
};

export const useBestSellers = (): UseQueryResult<Product[], Error> => {
  return useQuery({
    queryKey: productKeys.bestSellers(),
    queryFn: () => productsApi.getBestSellers(),
  });
};

export const useSearchProducts = (query: string): UseQueryResult<Product[], Error> => {
  return useQuery({
    queryKey: productKeys.search(query),
    queryFn: () => productsApi.searchProducts(query),
    enabled: query.length > 2,
  });
};

export const useProductsByCategory = (
  category: string, 
  gender?: 'men' | 'women' | 'unisex'
): UseQueryResult<Product[], Error> => {
  return useQuery({
    queryKey: productKeys.category(category, gender),
    queryFn: () => productsApi.getProductsByCategory(category, gender),
    enabled: !!category,
  });
};

export const useProductsByGender = (gender: 'men' | 'women' | 'unisex'): UseQueryResult<Product[], Error> => {
  return useQuery({
    queryKey: productKeys.gender(gender),
    queryFn: () => productsApi.getProductsByGender(gender),
    enabled: !!gender,
  });
};
