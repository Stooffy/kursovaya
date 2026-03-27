import { CartItemCard } from '@/entities/cart-item';
import { useCart } from '@/features/cart-products/model/hooks/useCart';

export const CartItemsList = () => {
  const { items, incrementItem, decrementItem, removeItem, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-700">
        Корзина пуста. Добавьте товары из каталога.
      </div>
    );
  }

  return (
    <div>
      <div className="mb-4 flex items-center justify-between gap-3">
        <p className="text-sm text-gray-600">Товаров в корзине: {items.length}</p>
        <button
          type="button"
          onClick={clearCart}
          className="text-sm text-gray-700 hover:text-gray-900"
        >
          Очистить корзину
        </button>
      </div>

      <div className="space-y-3">
        {items.map((item) => (
          <CartItemCard
            key={item.productId}
            item={item}
            onIncrement={incrementItem}
            onDecrement={decrementItem}
            onRemove={removeItem}
          />
        ))}
      </div>
    </div>
  );
};
