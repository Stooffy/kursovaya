import { useQuery } from '@tanstack/react-query';
import { getCatalogFilterOptions } from '../../api/catalogFilterOptionsApi';

export const useCatalogFilterOptions = (categorySlug?: string) => {
  const query = useQuery({
    queryKey: ['catalog', 'filter-options', categorySlug],
    queryFn: () => getCatalogFilterOptions(categorySlug),
  });

  const data = query.data;

  return {
    materialCorpusOptions: data?.materialCorpus ?? [],
    materialFacadeOptions: data?.materialFacade ?? [],
    countryOptions: data?.country ?? [],
    isLoading: query.isLoading,
    isError: query.isError,
  };
};
