import { Link, useParams } from 'react-router-dom';
import { CatalogFilters } from '@/features/catalog-filters';
import { CatalogList } from '@/features/catalog-list';
import { useCatalogCategories } from '@/features/catalog-categories';

export const CategoryCatalogPage = () => {
  const { categorySlug = '' } = useParams();
  const { categories } = useCatalogCategories();
  const categoryName = categories.find((category) => category.slug === categorySlug)?.name || categorySlug;

  return (
    <section className="min-h-screen max-w-7xl mx-auto px-4 py-10 md:py-12">
      <div className="mb-8 md:mb-10">
        <Link
          to="/catalog"
          className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50 hover:border-accent-sage/50 transition-colors"
        >
          ← Все категории
        </Link>

        <h1 className="mt-4 text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
          {categoryName}
        </h1>
        <p className="mt-3 text-gray-600 text-base md:text-lg">
          Товары выбранной категории с фото и ценой.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <CatalogFilters categorySlug={categorySlug} />
        <div className="flex-1 min-w-0">
          <CatalogList categorySlug={categorySlug} />
        </div>
      </div>
    </section>
  );
};
