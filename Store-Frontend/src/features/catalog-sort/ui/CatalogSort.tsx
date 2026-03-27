import { useState, useRef, useEffect } from 'react';
import type { CatalogSortBy } from '../model/store/catalogSortStore';
import { useCatalogSortStore } from '../model/store/catalogSortStore';

const SORT_OPTIONS: { value: CatalogSortBy; label: string }[] = [
  { value: 'price_asc', label: 'Сначала дешевле' },
  { value: 'price_desc', label: 'Сначала дороже' },
  { value: 'name_asc', label: 'По алфавиту' },
];

export const CatalogSort = () => {
  const { sortBy, setSortBy } = useCatalogSortStore();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const currentLabel = SORT_OPTIONS.find((o) => o.value === sortBy)?.label ?? SORT_OPTIONS[0].label;

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="flex items-center gap-3" ref={ref}>
      <span className="text-sm font-medium text-gray-600">Сортировка:</span>
      <div className="relative">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-5 py-2.5 text-sm font-medium text-gray-900 cursor-pointer transition-all duration-200 hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-300 focus:border-gray-500"
        >
          {currentLabel}
          <svg
            className={`w-4 h-4 text-gray-500 transition-transform ${open ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {open && (
          <div className="absolute top-full left-0 mt-1 min-w-full rounded-xl border border-gray-300 bg-white py-1 shadow-lg z-50">
            {SORT_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => {
                  setSortBy(opt.value);
                  setOpen(false);
                }}
                className={`w-full px-5 py-2.5 text-left text-sm font-medium transition-colors first:rounded-t-[10px] last:rounded-b-[10px] ${
                  opt.value === sortBy
                    ? 'bg-accent-pink/30 text-gray-900'
                    : 'text-gray-700 hover:bg-accent-sage/20 hover:text-gray-900'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
