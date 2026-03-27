import { useQuery } from '@tanstack/react-query';
import { getCatalogCategories } from '@/features/catalog-categories/api/catalogCategoriesApi';

export const useCatalogCategories = () => {
  const query = useQuery({
    queryKey: ['catalog-categories'],
    queryFn: getCatalogCategories,
  });

  return {
    categories: query.data?.data ?? [],
    isLoading: query.isLoading,
    isError: query.isError,
  };
};
