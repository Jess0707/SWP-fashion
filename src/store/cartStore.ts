import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import type { CartItem } from '../types/product';
import type { Product } from '../types/product';
import type { Size } from '../types/product';
import type { ProductColor } from '../types/product';

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  totalItems: number;
  totalPrice: number;
  
  addItem: (product: Product, size: Size, color: ProductColor, quantity?: number) => void;
  removeItem: (productId: string, sizeId: string, colorId: string) => void;
  updateQuantity: (productId: string, sizeId: string, colorId: string, quantity: number) => void;
  clearCart: () => void;
  toggleCart: () => void;
  setCartOpen: (open: boolean) => void;
  
  getItemCount: () => number;
  getTotalPrice: () => number;
  isItemInCart: (productId: string, sizeId: string, colorId: string) => boolean;
  getCartItem: (productId: string, sizeId: string, colorId: string) => CartItem | undefined;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      totalItems: 0,
      totalPrice: 0,

      addItem: (product, size, color, quantity = 1) => {
        const items = get().items;
        const existingItemIndex = items.findIndex(
          item => 
            item.productId === product.id && 
            item.selectedSize.id === size.id && 
            item.selectedColor.id === color.id
        );

        if (existingItemIndex > -1) {
          const updatedItems = [...items];
          updatedItems[existingItemIndex].quantity += quantity;
          set({ 
            items: updatedItems,
            totalItems: get().getItemCount(),
            totalPrice: get().getTotalPrice()
          });
        } else {
          const newItem: CartItem = {
            productId: product.id,
            product,
            quantity,
            selectedSize: size,
            selectedColor: color,
            addedAt: new Date().toISOString()
          };
          
          const updatedItems = [...items, newItem];
          set({ 
            items: updatedItems,
            totalItems: get().getItemCount(),
            totalPrice: get().getTotalPrice()
          });
        }
      },

      removeItem: (productId, sizeId, colorId) => {
        const items = get().items;
        const updatedItems = items.filter(
          item => !(
            item.productId === productId && 
            item.selectedSize.id === sizeId && 
            item.selectedColor.id === colorId
          )
        );
        
        set({ 
          items: updatedItems,
          totalItems: get().getItemCount(),
          totalPrice: get().getTotalPrice()
        });
      },

      updateQuantity: (productId, sizeId, colorId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId, sizeId, colorId);
          return;
        }

        const items = get().items;
        const updatedItems = items.map(item => {
          if (
            item.productId === productId && 
            item.selectedSize.id === sizeId && 
            item.selectedColor.id === colorId
          ) {
            return { ...item, quantity };
          }
          return item;
        });

        set({ 
          items: updatedItems,
          totalItems: get().getItemCount(),
          totalPrice: get().getTotalPrice()
        });
      },

      clearCart: () => {
        set({ 
          items: [],
          totalItems: 0,
          totalPrice: 0
        });
      },

      toggleCart: () => {
        set({ isOpen: !get().isOpen });
      },

      setCartOpen: (open) => {
        set({ isOpen: open });
      },

      getItemCount: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      },

      getTotalPrice: () => {
        return get().items.reduce((total, item) => total + (item.product.price * item.quantity), 0);
      },

      isItemInCart: (productId, sizeId, colorId) => {
        return get().items.some(
          item => 
            item.productId === productId && 
            item.selectedSize.id === sizeId && 
            item.selectedColor.id === colorId
        );
      },

      getCartItem: (productId, sizeId, colorId) => {
        return get().items.find(
          item => 
            item.productId === productId && 
            item.selectedSize.id === sizeId && 
            item.selectedColor.id === colorId
        );
      }
    }),
    {
      name: 'swp-cart-storage', // Storage key
      partialize: (state) => ({ 
        items: state.items,
        totalItems: state.totalItems,
        totalPrice: state.totalPrice
      }), // Only persist cart items, not UI state
    }
  )
);
