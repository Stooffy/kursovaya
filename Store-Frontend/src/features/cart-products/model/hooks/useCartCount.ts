import { useCartStore } from '@/features/cart-products/model/store/cartStore';

export const useCartCount = () => {
  return useCartStore((state) => state.items.reduce((sum, item) => sum + item.quantity, 0));
};
