import { CatalogCategoriesGrid } from '@/features/catalog-categories';

export const CatalogPage = () => {
  return (
    <section className="min-h-screen max-w-7xl mx-auto px-4 py-10 md:py-12">
      <div className="mb-10 md:mb-12">
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">Каталог мебели</h1>
        <p className="mt-3 text-gray-600 text-base md:text-lg">
          Выберите категорию и перейдите к списку товаров.
        </p>
      </div>

      <CatalogCategoriesGrid />
    </section>
  );
};
