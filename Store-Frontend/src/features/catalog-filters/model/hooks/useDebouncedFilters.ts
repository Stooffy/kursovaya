import { useEffect, useState } from 'react';
import type { CatalogFiltersParams } from '../types';
import { useCatalogFiltersStore } from '../store/catalogFiltersStore';

const DEBOUNCE_MS = 1000;

const parseNum = (s: string): number | undefined => {
  const n = s.trim() ? Number(s) : undefined;
  return n !== undefined && Number.isFinite(n) ? n : undefined;
};

export type { CatalogFiltersParams };
export const useDebouncedFilters = (): CatalogFiltersParams => {
  const store = useCatalogFiltersStore();

  const [debounced, setDebounced] = useState<CatalogFiltersParams>({});

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebounced({
        priceMin: parseNum(store.priceMin),
        priceMax: parseNum(store.priceMax),
        materialCorpus: store.materialCorpus.length > 0 ? store.materialCorpus : undefined,
        materialFacade: store.materialFacade.length > 0 ? store.materialFacade : undefined,
        country: store.country.length > 0 ? store.country : undefined,
        heightMin: parseNum(store.heightMin),
        heightMax: parseNum(store.heightMax),
        widthMin: parseNum(store.widthMin),
        widthMax: parseNum(store.widthMax),
        depthMin: parseNum(store.depthMin),
        depthMax: parseNum(store.depthMax),
        weightMin: parseNum(store.weightMin),
        weightMax: parseNum(store.weightMax),
      });
    }, DEBOUNCE_MS);

    return () => clearTimeout(timer);
  }, [
    store.priceMin,
    store.priceMax,
    store.materialCorpus,
    store.materialFacade,
    store.country,
    store.heightMin,
    store.heightMax,
    store.widthMin,
    store.widthMax,
    store.depthMin,
    store.depthMax,
    store.weightMin,
    store.weightMax,
  ]);

  return debounced;
};
