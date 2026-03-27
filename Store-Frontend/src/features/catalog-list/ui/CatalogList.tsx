import { CatalogItemCard } from '@/entities';
import { useAddToCart } from '@/features/add-to-cart';
import { useCart } from '@/features/cart-products';
import { CatalogSort } from '@/features/catalog-sort';
import { useCatalogList } from '@/features/catalog-list/model/hooks/useCatalogList';

interface CatalogListProps {
  categorySlug?: string;
}

export const CatalogList = ({ categorySlug }: CatalogListProps) => {
  const { addCatalogItemToCart } = useAddToCart();
  const { items: cartItems, incrementItem, decrementItem } = useCart();
  const {
    items,
    page,
    totalPages,
    totalItems,
    isLoading,
    isFetching,
    isError,
    setPage,
  } = useCatalogList(categorySlug);

  if (isLoading) {
    return <p className="text-gray-600">Загрузка каталога...</p>;
  }

  if (isError) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-red-700">
        Не удалось загрузить каталог. Попробуйте обновить страницу.
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-700">
        Каталог пока пуст.
      </div>
    );
  }

  return (
    <div>
      <div className="mb-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <p className="text-sm text-gray-600">Всего товаров: {totalItems}</p>
        <div className="flex items-center gap-3">
          <CatalogSort />
          {isFetching ? <p className="text-sm text-gray-500">Обновление...</p> : null}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
        {items.map((item) => {
          const cartQuantity = cartItems.find((ci) => ci.productId === item.id)?.quantity ?? 0;
          return (
            <CatalogItemCard
              key={item.id}
              item={item}
              cartQuantity={cartQuantity}
              onAddToCart={addCatalogItemToCart}
              onIncrement={() => incrementItem(item.id)}
              onDecrement={() => decrementItem(item.id)}
            />
          );
        })}
      </div>

      <div className="mt-8 flex items-center justify-center gap-3">
        <button
          type="button"
          className="rounded-lg border border-gray-200 px-4 py-2 text-sm text-gray-800 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
          onClick={() => setPage(page - 1)}
          disabled={page <= 1}
        >
          Назад
        </button>

        <span className="text-sm text-gray-700">
          Страница {page}{totalPages > 0 ? ` из ${totalPages}` : ''}
        </span>

        <button
          type="button"
          className="rounded-lg border border-gray-200 px-4 py-2 text-sm text-gray-800 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
          onClick={() => setPage(page + 1)}
          disabled={totalPages > 0 ? page >= totalPages : true}
        >
          Вперёд
        </button>
      </div>
    </div>
  );
};
