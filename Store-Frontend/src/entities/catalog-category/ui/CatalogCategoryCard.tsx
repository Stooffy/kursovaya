import type { CatalogCategory } from '../model/types';

interface CatalogCategoryCardProps {
  category: CatalogCategory;
}

export const CatalogCategoryCard = ({ category }: CatalogCategoryCardProps) => {
  return (
    <article className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm hover:shadow-md hover:border-accent-sage/50 transition-all duration-300">
      <div className="aspect-[4/3] bg-gray-100 overflow-hidden">
        {category.imageUrl ? (
          <img
            src={category.imageUrl}
            alt={category.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="h-full w-full flex items-center justify-center text-gray-400">Нет фото</div>
        )}
      </div>

      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900">{category.name}</h3>
      </div>
    </article>
  );
};
