import { client } from '@/shared/api/client';
import type { ProductDetail } from '../model/types';

interface GetProductResponse {
  success: boolean;
  data: ProductDetail;
  message?: string;
}

export const getProduct = async (id: number) => {
  const { data } = await client.get<GetProductResponse>(`/catalog/${id}`);
  return data;
};
