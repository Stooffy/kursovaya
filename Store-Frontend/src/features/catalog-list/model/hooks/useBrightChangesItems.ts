import { useQuery } from '@tanstack/react-query';
import { getCatalogItems } from '../../api/catalogApi';

const MAX_ITEMS = 12;

export const useBrightChangesItems = () => {
  const query = useQuery({
    queryKey: ['catalog', 'bright-changes', 1, MAX_ITEMS],
    queryFn: () => getCatalogItems({ page: 1, perPage: MAX_ITEMS }),
    staleTime: 1000 * 60 * 5,
  });

  return {
    items: query.data?.data ?? [],
    isLoading: query.isLoading,
    isError: query.isError,
  };
};
