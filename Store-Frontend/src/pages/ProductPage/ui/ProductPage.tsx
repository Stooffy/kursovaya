import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useProduct, type ProductDetail } from '@/features/product-detail';
import { useAddToCart } from '@/features/add-to-cart';
import { useCart } from '@/features/cart-products';
import { formatPrice } from '@/shared/utils/formatPrice';

const hasSpecs = (p: ProductDetail) =>
  p.heightCm != null ||
  p.widthCm != null ||
  p.depthCm != null ||
  p.materialCorpus ||
  p.materialFacade ||
  p.weightKg != null ||
  p.country;

const quantityBtnClass =
  'w-11 h-11 flex items-center justify-center text-gray-600 hover:bg-accent-sage/40 hover:text-gray-900 transition-colors rounded-lg';

export const ProductPage = () => {
  const { id } = useParams<{ id: string }>();
  const productId = id ? parseInt(id, 10) : undefined;
  const { product, isLoading, isError } = useProduct(productId);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const { addCatalogItemToCart } = useAddToCart();
  const { items: cartItems, incrementItem, decrementItem } = useCart();
  const cartQuantity = product ? cartItems.find((i) => i.productId === product.id)?.quantity ?? 0 : 0;
  const galleryImages = product
    ? (product.imageUrls?.length ? product.imageUrls : (product.primaryImageUrl ? [product.primaryImageUrl] : []))
    : [];
  const hasGallery = galleryImages.length > 1;
  const activeImage = galleryImages[activeImageIndex] ?? null;

  useEffect(() => {
    setActiveImageIndex(0);
  }, [product?.id]);

  const goPrevImage = () => {
    if (!galleryImages.length) return;
    setActiveImageIndex((prev) => (prev <= 0 ? galleryImages.length - 1 : prev - 1));
  };

  const goNextImage = () => {
    if (!galleryImages.length) return;
    setActiveImageIndex((prev) => (prev >= galleryImages.length - 1 ? 0 : prev + 1));
  };

  if (isLoading) {
    return (
      <main className="min-h-screen bg-gray-50/50 py-8 md:py-12">
        <div className="px-4 max-w-6xl mx-auto">
          <div className="animate-pulse flex flex-col md:flex-row gap-8">
            <div className="md:w-1/2 aspect-[4/3] bg-gray-200 rounded-2xl" />
            <div className="md:w-1/2 space-y-4">
              <div className="h-8 bg-gray-200 rounded w-3/4" />
              <div className="h-4 bg-gray-200 rounded w-1/2" />
              <div className="h-24 bg-gray-200 rounded" />
            </div>
          </div>
        </div>
      </main>
    );
  }

  if (isError || !product) {
    return (
      <main className="min-h-screen bg-gray-50/50 py-8 md:py-12">
        <div className="px-4 max-w-6xl mx-auto">
          <div className="rounded-2xl border border-red-200 bg-red-50 px-6 py-8 text-center">
            <p className="text-red-700 font-medium">Товар не найден</p>
            <Link
              to="/catalog"
              className="mt-4 inline-block rounded-lg bg-accent-pink px-4 py-2 text-sm font-medium text-gray-900 hover:opacity-90"
            >
              В каталог
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50/50 py-8 md:py-12">
      <div className="px-4 max-w-6xl mx-auto">
        <nav className="mb-6 text-sm">
          <Link to="/catalog" className="text-gray-500 hover:text-accent-sage transition-colors">
            Каталог
          </Link>
          <span className="mx-2 text-gray-400">/</span>
          <Link
            to={`/catalog/${product.category.slug}`}
            className="text-gray-500 hover:text-accent-sage transition-colors"
          >
            {product.category.name}
          </Link>
          <span className="mx-2 text-gray-400">/</span>
          <span className="text-gray-900 truncate max-w-[200px] inline-block align-bottom">
            {product.name}
          </span>
        </nav>

        <div className="flex flex-col md:flex-row gap-8 lg:gap-12">
          <div className="md:w-1/2 lg:w-[52%] shrink-0 space-y-4">
            <div
              className="relative aspect-square sm:aspect-[5/4] md:aspect-[4/3] rounded-2xl bg-white border border-gray-200 overflow-hidden shadow-sm"
              onTouchStart={(e) => setTouchStartX(e.changedTouches[0]?.clientX ?? null)}
              onTouchEnd={(e) => {
                if (!hasGallery || touchStartX == null) return;
                const touchEndX = e.changedTouches[0]?.clientX ?? touchStartX;
                const delta = touchEndX - touchStartX;
                if (Math.abs(delta) < 40) return;
                if (delta > 0) {
                  goPrevImage();
                } else {
                  goNextImage();
                }
                setTouchStartX(null);
              }}
            >
              {activeImage ? (
                <div className="w-full h-full p-3 sm:p-4 bg-gray-50/60">
                  <img
                    src={activeImage}
                    alt={`${product.name}${galleryImages.length > 1 ? ` (${activeImageIndex + 1}/${galleryImages.length})` : ''}`}
                    className="w-full h-full object-contain"
                  />
                </div>
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-400">
                  Нет фото
                </div>
              )}

              {hasGallery && (
                <>
                  <button
                    type="button"
                    onClick={goPrevImage}
                    aria-label="Предыдущее фото"
                    className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/90 border border-gray-200 text-gray-900 hover:bg-white transition-colors shadow-sm"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    onClick={goNextImage}
                    aria-label="Следующее фото"
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/90 border border-gray-200 text-gray-900 hover:bg-white transition-colors shadow-sm"
                  >
                    →
                  </button>
                  <div className="absolute bottom-2 right-2 rounded-md bg-black/60 px-2 py-1 text-xs text-white">
                    {activeImageIndex + 1}/{galleryImages.length}
                  </div>
                </>
              )}
            </div>
            {galleryImages.length > 1 && (
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                {galleryImages.map((imageUrl, index) => (
                  <button
                    key={`${imageUrl}-${index}`}
                    type="button"
                    onClick={() => setActiveImageIndex(index)}
                    className={`w-full aspect-[4/3] rounded-lg border overflow-hidden ${index === activeImageIndex ? 'border-gray-900 ring-1 ring-gray-900' : 'border-gray-200'}`}
                    aria-label={`Показать фото ${index + 1}`}
                  >
                    <div className="w-full h-full p-1.5 bg-gray-50">
                      <img
                        src={imageUrl}
                        alt={`${product.name} миниатюра ${index + 1}`}
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </button>
                ))}
              </div>
            )}

            {hasSpecs(product) && (
              <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
                <h2 className="text-sm font-semibold text-gray-900 mb-3">Характеристики</h2>
                <dl className="space-y-2 text-sm">
                  {product.heightCm != null && (
                    <div className="flex justify-between gap-4">
                      <dt className="text-gray-600">Высота</dt>
                      <dd className="font-medium text-gray-900">{product.heightCm} см</dd>
                    </div>
                  )}
                  {product.widthCm != null && (
                    <div className="flex justify-between gap-4">
                      <dt className="text-gray-600">Ширина</dt>
                      <dd className="font-medium text-gray-900">{product.widthCm} см</dd>
                    </div>
                  )}
                  {product.depthCm != null && (
                    <div className="flex justify-between gap-4">
                      <dt className="text-gray-600">Глубина</dt>
                      <dd className="font-medium text-gray-900">{product.depthCm} см</dd>
                    </div>
                  )}
                  {product.weightKg != null && (
                    <div className="flex justify-between gap-4">
                      <dt className="text-gray-600">Вес</dt>
                      <dd className="font-medium text-gray-900">{product.weightKg} кг</dd>
                    </div>
                  )}
                  {product.materialCorpus && (
                    <div className="flex justify-between gap-4">
                      <dt className="text-gray-600">Материал корпуса</dt>
                      <dd className="font-medium text-gray-900 text-right max-w-[60%]">
                        {product.materialCorpus}
                      </dd>
                    </div>
                  )}
                  {product.materialFacade && (
                    <div className="flex justify-between gap-4">
                      <dt className="text-gray-600">Материал фасада</dt>
                      <dd className="font-medium text-gray-900 text-right max-w-[60%]">
                        {product.materialFacade}
                      </dd>
                    </div>
                  )}
                  {product.country && (
                    <div className="flex justify-between gap-4">
                      <dt className="text-gray-600">Страна</dt>
                      <dd className="font-medium text-gray-900">{product.country}</dd>
                    </div>
                  )}
                </dl>
              </div>
            )}
          </div>

          <div className="md:w-1/2 lg:w-[55%] flex flex-col">
            <span className="inline-flex w-fit items-center rounded-full bg-accent-sage/40 px-3 py-1.5 text-sm text-gray-700 font-medium mb-4">
              {product.category.name}
            </span>

            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 leading-tight mb-4">
              {product.name}
            </h1>

            <p className="text-gray-600 leading-relaxed mb-6">
              {product.description || 'Описание появится в ближайшее время.'}
            </p>

            <div className="pt-6 border-t border-gray-200">
              <p className="text-3xl font-extrabold text-gray-900 mb-6">
                {formatPrice(product.price)} ₽
              </p>

              <div className="flex flex-wrap items-center gap-4">
                {cartQuantity > 0 ? (
                  <div className="flex items-center gap-1 rounded-xl border-2 border-accent-sage/50 bg-white overflow-hidden shadow-sm">
                    <button
                      type="button"
                      className={quantityBtnClass}
                      onClick={() => decrementItem(product.id)}
                      aria-label="Уменьшить количество"
                    >
                      −
                    </button>
                    <span className="min-w-[2.5rem] text-center text-base font-semibold text-gray-900">
                      {cartQuantity}
                    </span>
                    <button
                      type="button"
                      className={quantityBtnClass}
                      onClick={() => incrementItem(product.id)}
                      aria-label="Увеличить количество"
                    >
                      +
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    className="rounded-xl bg-accent-pink px-6 py-3 text-base font-semibold text-gray-900 hover:opacity-90 transition-opacity shadow-sm"
                    onClick={() => addCatalogItemToCart(product)}
                  >
                    В корзину
                  </button>
                )}
                {cartQuantity > 0 && (
                  <Link
                    to="/cart"
                    className="rounded-xl border-2 border-accent-sage/60 px-6 py-3 text-base font-medium text-gray-800 hover:bg-accent-sage/20 transition-colors"
                  >
                    В корзину →
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
