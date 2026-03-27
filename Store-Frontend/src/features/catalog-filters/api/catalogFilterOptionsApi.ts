import { client } from '@/shared/api/client';

export interface CatalogFilterOptions {
  materialCorpus: string[];
  materialFacade: string[];
  country: string[];
}

export const getCatalogFilterOptions = async (categorySlug?: string): Promise<CatalogFilterOptions> => {
  const { data } = await client.get<{ success: boolean; data: CatalogFilterOptions }>(
    '/catalog/filter-options',
    { params: { category: categorySlug || undefined } },
  );
  return data.data;
};
