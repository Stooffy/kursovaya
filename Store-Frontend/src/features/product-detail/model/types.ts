import type { CatalogItem } from '@/entities';

export interface ProductDetail extends CatalogItem {
  heightCm: number | null;
  widthCm: number | null;
  depthCm: number | null;
  materialCorpus: string | null;
  materialFacade: string | null;
  weightKg: number | null;
  country: string | null;
  imageUrls: string[];
}
