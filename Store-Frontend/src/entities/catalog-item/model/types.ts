export interface CatalogItemCategory {
  id: number;
  name: string;
  slug: string;
}

export interface CatalogItem {
  id: number;
  name: string;
  description: string | null;
  price: number;
  category: CatalogItemCategory;
  primaryImageUrl: string | null;
}

export interface CatalogMeta {
  page: number;
  per_page: number;
  total: number;
  total_pages: number;
  category?: string | null;
}
