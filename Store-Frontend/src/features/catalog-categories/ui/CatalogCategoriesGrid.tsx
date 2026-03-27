import { Link } from 'react-router-dom';
import { CatalogCategoryCard } from '@/entities';
import { useCatalogCategories } from '@/features/catalog-categories/model/hooks/useCatalogCategories';

export const CatalogCategoriesGrid = () => {
  const { categories, isLoading, isError } = useCatalogCategories();

  if (isLoading) {
    return <p className="text-gray-600">Загрузка категорий...</p>;
  }

  if (isError) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-red-700">
        Не удалось загрузить категории.
      </div>
    );
  }

  if (categories.length === 0) {
    return (
      <div className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-700">
        Категории пока не добавлены.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
      {categories.map((category) => (
        <Link key={category.id} to={`/catalog/${category.slug}`}>
          <CatalogCategoryCard category={category} />
        </Link>
      ))}
    </div>
  );
};
