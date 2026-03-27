import { create } from 'zustand';

interface CatalogPaginationState {
  page: number;
  perPage: number;
  setPage: (page: number) => void;
}

const DEFAULT_PAGE = 1;
const DEFAULT_PER_PAGE = 12;

export const useCatalogPaginationStore = create<CatalogPaginationState>((set) => ({
  page: DEFAULT_PAGE,
  perPage: DEFAULT_PER_PAGE,
  setPage: (page) => set({ page: Math.max(1, page) }),
}));
