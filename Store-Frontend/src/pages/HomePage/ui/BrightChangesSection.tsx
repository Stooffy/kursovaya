import { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useBrightChangesItems } from '@/features/catalog-list';
import { useAddToCart } from '@/features/add-to-cart';
import { useCart } from '@/features/cart-products';
import type { CatalogItem } from '@/entities';
import { formatPrice } from '@/shared/utils/formatPrice';

const DESKTOP_VISIBLE_COUNT = 4;
const TABLET_VISIBLE_COUNT = 2;
const MOBILE_VISIBLE_COUNT = 1;
const AUTO_PLAY_MS = 5000;
const PAUSE_AFTER_INTERACTION_MS = 10_000;

const DESKTOP_CARD_HEIGHT = 380;
const MOBILE_CARD_HEIGHT = 340;

interface ProductCardProps {
  item: CatalogItem;
  cartQuantity: number;
  cardWidthPercent: number;
  onAddToCart: (item: CatalogItem) => void;
  onIncrement: (item: CatalogItem) => void;
  onDecrement: (item: CatalogItem) => void;
}

const ProductCard = ({ item, cartQuantity, cardWidthPercent, onAddToCart, onIncrement, onDecrement }: ProductCardProps) => (
  <article className="flex-shrink-0 px-1.5 sm:px-2 md:px-3 h-[var(--card-height)] flex flex-col" style={{ width: `${cardWidthPercent}%` }}>
    <div className="h-full rounded-2xl border border-gray-200 bg-white shadow-sm hover:shadow-lg hover:border-accent-sage/50 transition-all duration-300 flex flex-col overflow-hidden">
      <Link to={`/product/${item.id}`} className="block aspect-[4/3] flex-shrink-0 bg-gray-100 overflow-hidden group">
        {item.primaryImageUrl ? (
          <img
            src={item.primaryImageUrl}
            alt={item.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">
            Нет фото
          </div>
        )}
      </Link>
      <div className="p-4 flex flex-col flex-1 min-h-0">
        <span className="inline-flex self-start rounded-full bg-accent-pink px-2.5 py-1 text-xs text-gray-900 font-medium mb-2 shrink-0">
          {item.category.name}
        </span>
        <Link to={`/product/${item.id}`} className="group/title block flex-shrink-0">
          <h3 className="text-base font-semibold text-gray-900 line-clamp-2 group-hover/title:text-accent-sage transition-colors">
            {item.name}
          </h3>
        </Link>
        <div className="mt-auto pt-3 flex items-center justify-between gap-2 shrink-0">
          <p className="text-lg font-bold text-gray-900">{formatPrice(item.price)} ₽</p>
          {cartQuantity > 0 ? (
            <div
              className="flex items-center gap-0.5 rounded-lg border border-gray-200 bg-gray-50 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-accent-sage/40 hover:text-gray-900 transition-colors"
                onClick={(e) => { e.preventDefault(); e.stopPropagation(); onDecrement(item); }}
                aria-label="Уменьшить количество"
              >
                −
              </button>
              <span className="min-w-[1.75rem] text-center text-sm font-medium text-gray-900">
                {cartQuantity}
              </span>
              <button
                type="button"
                className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-accent-sage/40 hover:text-gray-900 transition-colors"
                onClick={(e) => { e.preventDefault(); e.stopPropagation(); onIncrement(item); }}
                aria-label="Увеличить количество"
              >
                +
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="rounded-lg bg-accent-pink px-3 py-1.5 text-sm font-medium text-gray-900 hover:opacity-90 transition-opacity"
              onClick={(e) => { e.preventDefault(); e.stopPropagation(); onAddToCart(item); }}
            >
              В корзину
            </button>
          )}
        </div>
      </div>
    </div>
  </article>
);

const SNAP_DURATION_MS = 400;

export const BrightChangesSection = () => {
  const [position, setPosition] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [visibleCount, setVisibleCount] = useState(DESKTOP_VISIBLE_COUNT);
  const trackRef = useRef<HTMLDivElement>(null);
  const positionRef = useRef(position);
  const pauseUntilRef = useRef(0);
  positionRef.current = position;

  const { items, isLoading, isError } = useBrightChangesItems();
  const { addCatalogItemToCart } = useAddToCart();
  const { items: cartItems, incrementItem, decrementItem } = useCart();
  const totalSlides = Math.max(0, items.length - visibleCount + 1);
  const cardWidthPercent = 100 / visibleCount;
  const cardHeight = visibleCount === MOBILE_VISIBLE_COUNT ? MOBILE_CARD_HEIGHT : DESKTOP_CARD_HEIGHT;

  useEffect(() => {
    const updateVisibleCount = () => {
      if (window.innerWidth < 640) {
        setVisibleCount(MOBILE_VISIBLE_COUNT);
        return;
      }
      if (window.innerWidth < 1024) {
        setVisibleCount(TABLET_VISIBLE_COUNT);
        return;
      }
      setVisibleCount(DESKTOP_VISIBLE_COUNT);
    };

    updateVisibleCount();
    window.addEventListener('resize', updateVisibleCount);
    return () => window.removeEventListener('resize', updateVisibleCount);
  }, []);

  useEffect(() => {
    setPosition((prev) => {
      if (totalSlides <= 1) return 0;
      return Math.min(prev, totalSlides - 1);
    });
  }, [totalSlides]);

  const updatePositionFromClientX = useCallback(
    (clientX: number) => {
      const track = trackRef.current;
      if (!track || totalSlides <= 1) return;
      const rect = track.getBoundingClientRect();
      const x = Math.max(0, Math.min(rect.width, clientX - rect.left));
      const raw = (x / rect.width) * (totalSlides - 1);
      setPosition(Math.max(0, Math.min(totalSlides - 1, raw)));
    },
    [totalSlides]
  );

  useEffect(() => {
    if (totalSlides <= 1) return;
    const timer = setInterval(() => {
      if (Date.now() < pauseUntilRef.current) return;
      setPosition((p) => (p >= totalSlides - 1 ? 0 : p + 1));
    }, AUTO_PLAY_MS);
    return () => clearInterval(timer);
  }, [totalSlides]);

  useEffect(() => {
    if (!isDragging) return;
    const handleMove = (e: MouseEvent) => updatePositionFromClientX(e.clientX);
    const handleUp = () => {
      setIsDragging(false);
      pauseUntilRef.current = Date.now() + PAUSE_AFTER_INTERACTION_MS;
      const current = positionRef.current;
      const nearest = Math.max(0, Math.min(totalSlides - 1, Math.round(current)));
      setPosition(nearest);
    };
    window.addEventListener('mousemove', handleMove);
    window.addEventListener('mouseup', handleUp);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseup', handleUp);
    };
  }, [isDragging, totalSlides, updatePositionFromClientX]);

  if (isLoading) {
    return (
      <section className="py-16 md:py-20 border-b border-gray-100">
        <div className="px-4 max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight mb-3">
              Для ярких перемен
            </h2>
            <p className="text-gray-600 text-base md:text-lg">
              Товары с выразительными цветами и необычными решениями
            </p>
          </div>
          <div className="flex gap-4 overflow-hidden">
            {Array.from({ length: visibleCount }).map((_, i) => (
              <div key={i} className="flex-shrink-0 aspect-[3/4] rounded-2xl bg-gray-100 animate-pulse" style={{ width: `${cardWidthPercent}%` }} />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (isError || items.length === 0) {
    return null;
  }

  const handleTrackClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (totalSlides <= 1) return;
    if ((e.target as HTMLElement).closest('[data-thumb]')) return;
    pauseUntilRef.current = Date.now() + PAUSE_AFTER_INTERACTION_MS;
    const rect = trackRef.current?.getBoundingClientRect();
    if (rect) {
      const x = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
      const raw = (x / rect.width) * (totalSlides - 1);
      const nearest = Math.max(0, Math.min(totalSlides - 1, Math.round(raw)));
      setPosition(nearest);
    }
  };

  const handleThumbMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    pauseUntilRef.current = Date.now() + PAUSE_AFTER_INTERACTION_MS;
    setIsDragging(true);
  };

  const handlePrev = () => {
    if (totalSlides <= 1) return;
    pauseUntilRef.current = Date.now() + PAUSE_AFTER_INTERACTION_MS;
    setPosition((p) => (p <= 0 ? totalSlides - 1 : p - 1));
  };

  const handleNext = () => {
    if (totalSlides <= 1) return;
    pauseUntilRef.current = Date.now() + PAUSE_AFTER_INTERACTION_MS;
    setPosition((p) => (p >= totalSlides - 1 ? 0 : p + 1));
  };

  return (
    <section className="py-16 md:py-20 border-b border-gray-100">
      <div className="px-4 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight mb-3">
            Для ярких перемен
          </h2>
          <p className="text-gray-600 text-base md:text-lg">
            Товары с выразительными цветами и необычными решениями
          </p>
        </div>

        <div className="relative max-w-6xl mx-auto">
          {totalSlides > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Предыдущий слайд"
                className="absolute left-[-52px] top-1/2 -translate-y-1/2 z-10 hidden md:flex items-center justify-center w-11 h-11 rounded-full border border-gray-300 bg-white/90 backdrop-blur text-gray-900 hover:bg-white hover:shadow-md active:scale-95 transition-all"
              >
                <span className="text-xl leading-none">‹</span>
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Следующий слайд"
                className="absolute right-[-52px] top-1/2 -translate-y-1/2 z-10 hidden md:flex items-center justify-center w-11 h-11 rounded-full border border-gray-300 bg-white/90 backdrop-blur text-gray-900 hover:bg-white hover:shadow-md active:scale-95 transition-all"
              >
                <span className="text-xl leading-none">›</span>
              </button>
            </>
          )}
          <div className="overflow-hidden py-4">
            <div
              className="flex items-stretch"
              style={{
                transform: `translateX(-${position * cardWidthPercent}%)`,
                transition: isDragging ? 'none' : `transform ${SNAP_DURATION_MS}ms ease-out`,
                ['--card-height' as string]: `${cardHeight}px`,
              }}
            >
              {items.map((item) => (
                <ProductCard
                  key={item.id}
                  item={item}
                  cartQuantity={cartItems.find((ci) => ci.productId === item.id)?.quantity ?? 0}
                  cardWidthPercent={cardWidthPercent}
                  onAddToCart={addCatalogItemToCart}
                  onIncrement={(i) => incrementItem(i.id)}
                  onDecrement={(i) => decrementItem(i.id)}
                />
              ))}
            </div>
          </div>
          {totalSlides > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Предыдущий слайд"
                className="absolute left-2 top-1/2 -translate-y-1/2 z-10 md:hidden flex items-center justify-center w-10 h-10 rounded-full border border-gray-300 bg-white/90 text-gray-900 shadow-sm active:scale-95 transition-transform"
              >
                <span className="text-lg leading-none">‹</span>
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Следующий слайд"
                className="absolute right-2 top-1/2 -translate-y-1/2 z-10 md:hidden flex items-center justify-center w-10 h-10 rounded-full border border-gray-300 bg-white/90 text-gray-900 shadow-sm active:scale-95 transition-transform"
              >
                <span className="text-lg leading-none">›</span>
              </button>
            </>
          )}

          {totalSlides > 1 && (
            <div
              ref={trackRef}
              role="slider"
              aria-valuemin={0}
              aria-valuemax={totalSlides - 1}
              aria-valuenow={Math.round(position)}
              aria-label="Ползунок карусели"
              tabIndex={0}
              onClick={handleTrackClick}
              onKeyDown={(e) => {
                if (e.key === 'ArrowLeft') {
                  pauseUntilRef.current = Date.now() + PAUSE_AFTER_INTERACTION_MS;
                  setPosition((p) => (p <= 0 ? totalSlides - 1 : p - 1));
                }
                if (e.key === 'ArrowRight') {
                  pauseUntilRef.current = Date.now() + PAUSE_AFTER_INTERACTION_MS;
                  setPosition((p) => (p >= totalSlides - 1 ? 0 : p + 1));
                }
              }}
              className="group w-full h-px mt-8 bg-gray-300 cursor-pointer relative select-none"
            >
              <div
                data-thumb
                onMouseDown={handleThumbMouseDown}
                className="absolute top-1/2 -translate-y-1/2 h-px group-hover:h-[5px] group-hover:rounded-full bg-black cursor-grab active:cursor-grabbing hover:bg-gray-800 transition-all duration-200 min-w-[24px]"
                style={{
                  width: `${totalSlides > 1 ? 100 / totalSlides : 100}%`,
                  left: totalSlides > 1
                    ? `${(position / (totalSlides - 1)) * (100 - 100 / totalSlides)}%`
                    : '0%',
                  transition: isDragging ? 'none' : `left ${SNAP_DURATION_MS}ms ease-out`,
                }}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
