import { useQuery } from '@tanstack/react-query';
import type { ProductDetail } from '../types';
import { getProduct } from '../../api/productApi';

export const useProduct = (productId: number | undefined) => {
  const query = useQuery({
    queryKey: ['product', productId],
    queryFn: () => getProduct(productId!),
    enabled: typeof productId === 'number' && productId > 0,
  });

  return {
    product: query.data?.data as ProductDetail | undefined,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
  };
};
