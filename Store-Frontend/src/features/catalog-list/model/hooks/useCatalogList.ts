import { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useCatalogFiltersStore } from '@/features/catalog-filters/model/store/catalogFiltersStore';
import { useDebouncedFilters } from '@/features/catalog-filters/model/hooks/useDebouncedFilters';
import { useCatalogSortStore } from '@/features/catalog-sort/model/store/catalogSortStore';
import { getCatalogItems } from '@/features/catalog-list/api/catalogApi';
import { useCatalogPaginationStore } from '@/features/catalog-list/model/store/catalogPaginationStore';

export const useCatalogList = (categorySlug?: string) => {
  const { page, perPage, setPage } = useCatalogPaginationStore();
  const filters = useDebouncedFilters();
  const sortBy = useCatalogSortStore((state) => state.sortBy);
  const resetFilters = useCatalogFiltersStore((state) => state.reset);

  useEffect(() => {
    setPage(1);
    resetFilters();
  }, [categorySlug, setPage, resetFilters]);

  useEffect(() => {
    setPage(1);
  }, [filters, setPage]);

  useEffect(() => {
    setPage(1);
  }, [sortBy, setPage]);

  const query = useQuery({
    queryKey: ['catalog', categorySlug || 'all', page, perPage, filters, sortBy],
    queryFn: () => getCatalogItems({ page, perPage, categorySlug, filters, sortBy }),
    placeholderData: (previousData) => previousData,
  });

  const meta = query.data?.meta;
  const totalPages = meta?.total_pages ?? 0;

  useEffect(() => {
    if (totalPages > 0 && page > totalPages) {
      setPage(totalPages);
    }
  }, [page, setPage, totalPages]);

  return {
    items: query.data?.data ?? [],
    page,
    perPage,
    totalPages,
    totalItems: meta?.total ?? 0,
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    setPage,
  };
};
