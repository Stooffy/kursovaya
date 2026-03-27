import type { CatalogItem } from '@/entities';
import { useCartStore } from '@/features/cart-products/model/store/cartStore';

export const useAddToCart = () => {
  const addItem = useCartStore((state) => state.addItem);

  const addCatalogItemToCart = (item: CatalogItem) => {
    addItem({
      productId: item.id,
      name: item.name,
      price: item.price,
      imageUrl: item.primaryImageUrl,
    });
  };

  return {
    addCatalogItemToCart,
  };
};
