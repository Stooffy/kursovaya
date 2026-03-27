import type { CartItem } from '../model/types';
import { formatPrice } from '@/shared/utils/formatPrice';

interface CartItemCardProps {
  item: CartItem;
  onIncrement: (productId: number) => void;
  onDecrement: (productId: number) => void;
  onRemove: (productId: number) => void;
}

export const CartItemCard = ({ item, onIncrement, onDecrement, onRemove }: CartItemCardProps) => {
  const subtotal = item.price * item.quantity;

  return (
    <article className="rounded-2xl border border-gray-200 bg-white p-4 md:p-5 flex gap-4 items-start">
      <div className="w-24 h-20 rounded-lg bg-gray-100 overflow-hidden shrink-0">
        {item.imageUrl ? (
          <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" loading="lazy" />
        ) : null}
      </div>

      <div className="flex-1 min-w-0">
        <h3 className="text-base md:text-lg font-semibold text-gray-900 line-clamp-2">{item.name}</h3>
        <p className="mt-1 text-sm text-gray-600">{formatPrice(item.price)} ₽ за шт.</p>

        <div className="mt-3 flex items-center gap-2">
          <button
            type="button"
            onClick={() => onDecrement(item.productId)}
            className="w-8 h-8 rounded-md border border-gray-200 text-gray-800 hover:bg-gray-50"
          >
            −
          </button>
          <span className="min-w-8 text-center font-medium text-gray-900">{item.quantity}</span>
          <button
            type="button"
            onClick={() => onIncrement(item.productId)}
            className="w-8 h-8 rounded-md border border-gray-200 text-gray-800 hover:bg-gray-50"
          >
            +
          </button>

          <button
            type="button"
            onClick={() => onRemove(item.productId)}
            className="ml-3 text-sm text-red-600 hover:text-red-700"
          >
            Удалить
          </button>
        </div>
      </div>

      <div className="text-right shrink-0">
        <p className="text-sm text-gray-500">Сумма</p>
        <p className="text-lg font-bold text-gray-900">{formatPrice(subtotal)} ₽</p>
      </div>
    </article>
  );
};
