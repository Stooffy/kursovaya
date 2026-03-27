import { client } from '@/shared/api/client';
import type { CatalogCategory } from '@/entities';

interface GetCatalogCategoriesResponse {
  success: boolean;
  data: CatalogCategory[];
  message?: string;
}

export const getCatalogCategories = async () => {
  const { data } = await client.get<GetCatalogCategoriesResponse>('/catalog/categories');
  return data;
};
