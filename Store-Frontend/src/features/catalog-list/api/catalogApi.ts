import { client } from '@/shared/api/client';
import type { CatalogItem, CatalogMeta } from '@/entities';
import type { CatalogSortBy } from '@/features/catalog-sort/model/store/catalogSortStore';
import type { CatalogFiltersParams } from '@/features/catalog-filters/model/types';

export type { CatalogFiltersParams };
export interface GetCatalogParams {
  page: number;
  perPage: number;
  categorySlug?: string;
  filters?: CatalogFiltersParams;
  sortBy?: CatalogSortBy;
}

interface GetCatalogResponse {
  success: boolean;
  data: CatalogItem[];
  meta: CatalogMeta;
  message?: string;
}

export const getCatalogItems = async ({
  page,
  perPage,
  categorySlug,
  filters,
  sortBy = 'price_asc',
}: GetCatalogParams) => {
  const params: Record<string, unknown> = {
    page,
    per_page: perPage,
    category: categorySlug || undefined,
    sort: sortBy,
  };

  if (filters) {
    if (filters.priceMin != null) params.price_min = filters.priceMin;
    if (filters.priceMax != null) params.price_max = filters.priceMax;
    if (filters.materialCorpus?.length) params.material_corpus = filters.materialCorpus.join(',');
    if (filters.materialFacade?.length) params.material_facade = filters.materialFacade.join(',');
    if (filters.country?.length) params.country = filters.country.join(',');
    if (filters.heightMin != null) params.height_min = filters.heightMin;
    if (filters.heightMax != null) params.height_max = filters.heightMax;
    if (filters.widthMin != null) params.width_min = filters.widthMin;
    if (filters.widthMax != null) params.width_max = filters.widthMax;
    if (filters.depthMin != null) params.depth_min = filters.depthMin;
    if (filters.depthMax != null) params.depth_max = filters.depthMax;
    if (filters.weightMin != null) params.weight_min = filters.weightMin;
    if (filters.weightMax != null) params.weight_max = filters.weightMax;
  }

  const { data } = await client.get<GetCatalogResponse>('/catalog', { params });

  return data;
};
