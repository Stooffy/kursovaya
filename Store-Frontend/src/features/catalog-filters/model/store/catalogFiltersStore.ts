import { create } from 'zustand';

export interface CatalogFiltersState {
  priceMin: string;
  priceMax: string;
  materialCorpus: string[];
  materialFacade: string[];
  country: string[];
  heightMin: string;
  heightMax: string;
  widthMin: string;
  widthMax: string;
  depthMin: string;
  depthMax: string;
  weightMin: string;
  weightMax: string;
  setPriceMin: (v: string) => void;
  setPriceMax: (v: string) => void;
  toggleMaterialCorpus: (v: string) => void;
  toggleMaterialFacade: (v: string) => void;
  toggleCountry: (v: string) => void;
  setHeightMin: (v: string) => void;
  setHeightMax: (v: string) => void;
  setWidthMin: (v: string) => void;
  setWidthMax: (v: string) => void;
  setDepthMin: (v: string) => void;
  setDepthMax: (v: string) => void;
  setWeightMin: (v: string) => void;
  setWeightMax: (v: string) => void;
  reset: () => void;
}

const initialState = {
  priceMin: '',
  priceMax: '',
  materialCorpus: [] as string[],
  materialFacade: [] as string[],
  country: [] as string[],
  heightMin: '',
  heightMax: '',
  widthMin: '',
  widthMax: '',
  depthMin: '',
  depthMax: '',
  weightMin: '',
  weightMax: '',
};

export const useCatalogFiltersStore = create<CatalogFiltersState>((set) => ({
  ...initialState,
  setPriceMin: (priceMin) => set({ priceMin }),
  setPriceMax: (priceMax) => set({ priceMax }),
  toggleMaterialCorpus: (v) =>
    set((s) => ({
      materialCorpus: s.materialCorpus.includes(v)
        ? s.materialCorpus.filter((x) => x !== v)
        : [...s.materialCorpus, v],
    })),
  toggleMaterialFacade: (v) =>
    set((s) => ({
      materialFacade: s.materialFacade.includes(v)
        ? s.materialFacade.filter((x) => x !== v)
        : [...s.materialFacade, v],
    })),
  toggleCountry: (v) =>
    set((s) => ({
      country: s.country.includes(v) ? s.country.filter((x) => x !== v) : [...s.country, v],
    })),
  setHeightMin: (heightMin) => set({ heightMin }),
  setHeightMax: (heightMax) => set({ heightMax }),
  setWidthMin: (widthMin) => set({ widthMin }),
  setWidthMax: (widthMax) => set({ widthMax }),
  setDepthMin: (depthMin) => set({ depthMin }),
  setDepthMax: (depthMax) => set({ depthMax }),
  setWeightMin: (weightMin) => set({ weightMin }),
  setWeightMax: (weightMax) => set({ weightMax }),
  reset: () => set(initialState),
}));
