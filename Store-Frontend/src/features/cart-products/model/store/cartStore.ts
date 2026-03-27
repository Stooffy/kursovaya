import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem } from '@/entities/cart-item';

interface AddCartItemPayload {
  productId: number;
  name: string;
  price: number;
  imageUrl: string | null;
}

interface CartState {
  items: CartItem[];
  addItem: (item: AddCartItemPayload) => void;
  incrementItem: (productId: number) => void;
  decrementItem: (productId: number) => void;
  removeItem: (productId: number) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      addItem: (item) =>
        set((state) => {
          const existing = state.items.find((cartItem) => cartItem.productId === item.productId);

          if (existing) {
            return {
              items: state.items.map((cartItem) =>
                cartItem.productId === item.productId
                  ? { ...cartItem, quantity: cartItem.quantity + 1 }
                  : cartItem,
              ),
            };
          }

          return {
            items: [...state.items, { ...item, quantity: 1 }],
          };
        }),
      incrementItem: (productId) =>
        set((state) => ({
          items: state.items.map((cartItem) =>
            cartItem.productId === productId
              ? { ...cartItem, quantity: cartItem.quantity + 1 }
              : cartItem,
          ),
        })),
      decrementItem: (productId) =>
        set((state) => ({
          items: state.items
            .map((cartItem) =>
              cartItem.productId === productId
                ? { ...cartItem, quantity: Math.max(0, cartItem.quantity - 1) }
                : cartItem,
            )
            .filter((cartItem) => cartItem.quantity > 0),
        })),
      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter((cartItem) => cartItem.productId !== productId),
        })),
      clearCart: () => set({ items: [] }),
    }),
    {
      name: 'store-cart',
      partialize: (state) => ({ items: state.items }),
    },
  ),
);
