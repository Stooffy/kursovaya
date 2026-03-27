import { useCatalogFilterOptions } from '../model/hooks/useCatalogFilterOptions';
import { useCatalogFiltersStore } from '../model/store/catalogFiltersStore';

const checkboxClass =
  'appearance-none w-4 h-4 rounded border-2 border-gray-300 bg-white checked:bg-accent-sage checked:border-accent-sage focus:ring-2 focus:ring-accent-sage/50 focus:ring-offset-0 cursor-pointer';

const inputClass =
  'w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent-pink/50 focus:border-accent-pink/50';

interface CatalogFiltersProps {
  categorySlug?: string;
}

export const CatalogFilters = ({ categorySlug }: CatalogFiltersProps) => {
  const {
    priceMin,
    priceMax,
    materialCorpus,
    materialFacade,
    country,
    heightMin,
    heightMax,
    widthMin,
    widthMax,
    depthMin,
    depthMax,
    weightMin,
    weightMax,
    setPriceMin,
    setPriceMax,
    toggleMaterialCorpus,
    toggleMaterialFacade,
    toggleCountry,
    setHeightMin,
    setHeightMax,
    setWidthMin,
    setWidthMax,
    setDepthMin,
    setDepthMax,
    setWeightMin,
    setWeightMax,
    reset,
  } = useCatalogFiltersStore();

  const {
    materialCorpusOptions,
    materialFacadeOptions,
    countryOptions,
  } = useCatalogFilterOptions(categorySlug);

  return (
    <aside className="w-full lg:w-72 flex-shrink-0">
      <div className="rounded-2xl border-2 border-accent-pink/50 bg-white p-5 space-y-6">
        <h3 className="font-semibold text-gray-900">Фильтры</h3>

        {/* Цена */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Цена, ₽</label>
          <div className="flex gap-2">
            <input
              type="number"
              placeholder="От"
              min={0}
              value={priceMin}
              onChange={(e) => setPriceMin(e.target.value)}
              className={inputClass}
            />
            <input
              type="number"
              placeholder="До"
              min={0}
              value={priceMax}
              onChange={(e) => setPriceMax(e.target.value)}
              className={inputClass}
            />
          </div>
        </div>

        {/* Материал корпуса */}
        {materialCorpusOptions.length > 0 && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Материал корпуса</label>
            <div className="space-y-2">
              {materialCorpusOptions.map((opt) => (
                <label key={opt} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={materialCorpus.includes(opt)}
                    onChange={() => toggleMaterialCorpus(opt)}
                    className={checkboxClass}
                  />
                  <span className="text-sm text-gray-700">{opt}</span>
                </label>
              ))}
            </div>
          </div>
        )}

        {/* Материал фасада */}
        {materialFacadeOptions.length > 0 && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Материал фасада</label>
            <div className="space-y-2">
              {materialFacadeOptions.map((opt) => (
                <label key={opt} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={materialFacade.includes(opt)}
                    onChange={() => toggleMaterialFacade(opt)}
                    className={checkboxClass}
                  />
                  <span className="text-sm text-gray-700">{opt}</span>
                </label>
              ))}
            </div>
          </div>
        )}

        {/* Страна */}
        {countryOptions.length > 0 && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Страна</label>
            <div className="space-y-2">
              {countryOptions.map((opt) => (
                <label key={opt} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={country.includes(opt)}
                    onChange={() => toggleCountry(opt)}
                    className={checkboxClass}
                  />
                  <span className="text-sm text-gray-700">{opt}</span>
                </label>
              ))}
            </div>
          </div>
        )}

        {/* Габариты */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Габариты, см</label>
          <div className="space-y-2">
            <div>
              <span className="text-xs text-gray-500">Высота</span>
              <div className="flex gap-2 mt-0.5">
                <input
                  type="number"
                  placeholder="От"
                  min={0}
                  value={heightMin}
                  onChange={(e) => setHeightMin(e.target.value)}
                  className={inputClass}
                />
                <input
                  type="number"
                  placeholder="До"
                  min={0}
                  value={heightMax}
                  onChange={(e) => setHeightMax(e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>
            <div>
              <span className="text-xs text-gray-500">Ширина</span>
              <div className="flex gap-2 mt-0.5">
                <input
                  type="number"
                  placeholder="От"
                  min={0}
                  value={widthMin}
                  onChange={(e) => setWidthMin(e.target.value)}
                  className={inputClass}
                />
                <input
                  type="number"
                  placeholder="До"
                  min={0}
                  value={widthMax}
                  onChange={(e) => setWidthMax(e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>
            <div>
              <span className="text-xs text-gray-500">Глубина</span>
              <div className="flex gap-2 mt-0.5">
                <input
                  type="number"
                  placeholder="От"
                  min={0}
                  value={depthMin}
                  onChange={(e) => setDepthMin(e.target.value)}
                  className={inputClass}
                />
                <input
                  type="number"
                  placeholder="До"
                  min={0}
                  value={depthMax}
                  onChange={(e) => setDepthMax(e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Вес */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Вес, кг</label>
          <div className="flex gap-2">
            <input
              type="number"
              placeholder="От"
              min={0}
              step={0.1}
              value={weightMin}
              onChange={(e) => setWeightMin(e.target.value)}
              className={inputClass}
            />
            <input
              type="number"
              placeholder="До"
              min={0}
              step={0.1}
              value={weightMax}
              onChange={(e) => setWeightMax(e.target.value)}
              className={inputClass}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={reset}
          className="w-full rounded-xl bg-accent-pink px-4 py-2.5 text-sm font-semibold text-gray-900 hover:opacity-90 transition-opacity"
        >
          Сбросить
        </button>
      </div>
    </aside>
  );
};
