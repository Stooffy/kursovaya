import { create } from 'zustand';

export type CatalogSortBy = 'price_asc' | 'price_desc' | 'name_asc';

interface CatalogSortState {
  sortBy: CatalogSortBy;
  setSortBy: (sortBy: CatalogSortBy) => void;
}

export const useCatalogSortStore = create<CatalogSortState>((set) => ({
  sortBy: 'price_asc',
  setSortBy: (sortBy) => set({ sortBy }),
}));
