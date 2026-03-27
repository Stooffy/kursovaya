import { Link } from 'react-router-dom';
import type { CatalogItem } from '../model/types';
import { formatPrice } from '@/shared/utils/formatPrice';

interface CatalogItemCardProps {
  item: CatalogItem;
  cartQuantity?: number;
  onAddToCart?: (item: CatalogItem) => void;
  onIncrement?: (item: CatalogItem) => void;
  onDecrement?: (item: CatalogItem) => void;
}

export const CatalogItemCard = ({
  item,
  cartQuantity = 0,
  onAddToCart,
  onIncrement,
  onDecrement,
}: CatalogItemCardProps) => {
  return (
    <article className="rounded-2xl border-2 border-accent-pink/50 bg-white overflow-hidden h-full flex flex-col shadow-sm hover:border-accent-pink hover:shadow-lg hover:shadow-accent-pink/20 transition-all duration-200">
      <Link to={`/product/${item.id}`} className="block aspect-[4/3] bg-gray-100 overflow-hidden group p-3">
        {item.primaryImageUrl ? (
          <img
            src={item.primaryImageUrl}
            alt={item.name}
            className="w-full h-full object-contain group-hover:scale-[1.01] transition-transform duration-300"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">Нет фото</div>
        )}
      </Link>

      <div className="p-5 flex flex-col flex-1 min-h-0">
        <div className="mb-3">
          <span className="inline-flex items-center rounded-full bg-accent-sage/30 px-2.5 py-1 text-xs text-gray-700">
            {item.category.name}
          </span>
        </div>

        <Link to={`/product/${item.id}`} className="group/title block">
          <h3 className="text-lg font-semibold text-gray-900 line-clamp-2 h-[3em] group-hover/title:text-accent-sage transition-colors">
            {item.name}
          </h3>
        </Link>

        <p className="mt-2 text-sm text-gray-600 line-clamp-3 flex-1 min-h-0">
          {item.description || 'Описание появится в ближайшее время.'}
        </p>

        <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between gap-3 shrink-0">
          <p className="text-xl font-extrabold text-gray-900">{formatPrice(item.price)} ₽</p>
          {cartQuantity > 0 ? (
            <div className="flex items-center gap-1 rounded-lg border border-gray-200 bg-gray-50 overflow-hidden">
              <button
                type="button"
                className="w-9 h-9 flex items-center justify-center text-gray-600 hover:bg-accent-sage/40 hover:text-gray-900 transition-colors"
                onClick={() => onDecrement?.(item)}
                aria-label="Уменьшить количество"
              >
                −
              </button>
              <span className="min-w-[2rem] text-center text-sm font-medium text-gray-900">
                {cartQuantity}
              </span>
              <button
                type="button"
                className="w-9 h-9 flex items-center justify-center text-gray-600 hover:bg-accent-sage/40 hover:text-gray-900 transition-colors"
                onClick={() => onIncrement?.(item)}
                aria-label="Увеличить количество"
              >
                +
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="rounded-lg bg-accent-pink px-3 py-2 text-sm font-medium text-gray-900 hover:opacity-90 transition-opacity"
              onClick={() => onAddToCart?.(item)}
            >
              В корзину
            </button>
          )}
        </div>
      </div>
    </article>
  );
};
