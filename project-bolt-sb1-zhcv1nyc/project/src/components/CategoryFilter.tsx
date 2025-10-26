import { useState, useMemo } from 'react';
import { Search, ChevronDown } from 'lucide-react';
import type { Category } from '../types';

export interface FilterState {
  category: string | null;
  status: string | null;
  level: string | null;
  type: string | null;
}

interface CategoryFilterProps {
  categories: Category[];
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
}

export function CategoryFilter({
  categories,
  filters,
  onFiltersChange,
}: CategoryFilterProps) {
  const [categorySearch, setCategorySearch] = useState('');
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);

  const filteredCategories = useMemo(() => {
    if (!categorySearch) return categories;
    return categories.filter(cat =>
      cat.name.toLowerCase().includes(categorySearch.toLowerCase())
    );
  }, [categories, categorySearch]);

  const selectedCategoryName = useMemo(() => {
    if (!filters.category) return '';
    return categories.find(c => c.id === filters.category)?.name || '';
  }, [filters.category, categories]);

  const handleCategorySelect = (categoryId: string | null) => {
    onFiltersChange({ ...filters, category: categoryId });
    setShowCategoryDropdown(false);
    setCategorySearch('');
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Filtres</h2>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Catégorie
        </label>
        <div className="relative">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher une catégorie..."
              value={showCategoryDropdown ? categorySearch : selectedCategoryName}
              onChange={(e) => setCategorySearch(e.target.value)}
              onFocus={() => setShowCategoryDropdown(true)}
              className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          </div>
          {showCategoryDropdown && (
            <>
              <div
                className="fixed inset-0 z-10"
                onClick={() => {
                  setShowCategoryDropdown(false);
                  setCategorySearch('');
                }}
              />
              <div className="absolute z-20 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-auto">
                <button
                  onClick={() => handleCategorySelect(null)}
                  className={`w-full text-left px-4 py-2 hover:bg-gray-50 ${
                    filters.category === null ? 'bg-blue-50 text-blue-700 font-medium' : ''
                  }`}
                >
                  Toutes les catégories
                </button>
                {filteredCategories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => handleCategorySelect(category.id)}
                    className={`w-full text-left px-4 py-2 hover:bg-gray-50 ${
                      filters.category === category.id ? 'bg-blue-50 text-blue-700 font-medium' : ''
                    }`}
                  >
                    {category.name}
                  </button>
                ))}
                {filteredCategories.length === 0 && (
                  <div className="px-4 py-3 text-sm text-gray-500">
                    Aucune catégorie trouvée
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          État de formation
        </label>
        <div className="space-y-2">
          <label className="flex items-center">
            <input
              type="radio"
              name="status"
              checked={filters.status === null}
              onChange={() => onFiltersChange({ ...filters, status: null })}
              className="w-4 h-4 text-blue-600 focus:ring-blue-500"
            />
            <span className="ml-2 text-sm text-gray-700">Tous</span>
          </label>
          <label className="flex items-center">
            <input
              type="radio"
              name="status"
              checked={filters.status === 'en cours'}
              onChange={() => onFiltersChange({ ...filters, status: 'en cours' })}
              className="w-4 h-4 text-blue-600 focus:ring-blue-500"
            />
            <span className="ml-2 text-sm text-gray-700">En cours</span>
          </label>
          <label className="flex items-center">
            <input
              type="radio"
              name="status"
              checked={filters.status === 'prévue'}
              onChange={() => onFiltersChange({ ...filters, status: 'prévue' })}
              className="w-4 h-4 text-blue-600 focus:ring-blue-500"
            />
            <span className="ml-2 text-sm text-gray-700">Prévue</span>
          </label>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Niveau
        </label>
        <div className="space-y-2">
          <label className="flex items-center">
            <input
              type="radio"
              name="level"
              checked={filters.level === null}
              onChange={() => onFiltersChange({ ...filters, level: null })}
              className="w-4 h-4 text-blue-600 focus:ring-blue-500"
            />
            <span className="ml-2 text-sm text-gray-700">Tous</span>
          </label>
          <label className="flex items-center">
            <input
              type="radio"
              name="level"
              checked={filters.level === 'Débutant'}
              onChange={() => onFiltersChange({ ...filters, level: 'Débutant' })}
              className="w-4 h-4 text-blue-600 focus:ring-blue-500"
            />
            <span className="ml-2 text-sm text-gray-700">Débutant</span>
          </label>
          <label className="flex items-center">
            <input
              type="radio"
              name="level"
              checked={filters.level === 'Intermédiaire'}
              onChange={() => onFiltersChange({ ...filters, level: 'Intermédiaire' })}
              className="w-4 h-4 text-blue-600 focus:ring-blue-500"
            />
            <span className="ml-2 text-sm text-gray-700">Intermédiaire</span>
          </label>
          <label className="flex items-center">
            <input
              type="radio"
              name="level"
              checked={filters.level === 'Avancé'}
              onChange={() => onFiltersChange({ ...filters, level: 'Avancé' })}
              className="w-4 h-4 text-blue-600 focus:ring-blue-500"
            />
            <span className="ml-2 text-sm text-gray-700">Avancé</span>
          </label>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Type
        </label>
        <div className="space-y-2">
          <label className="flex items-center">
            <input
              type="radio"
              name="type"
              checked={filters.type === null}
              onChange={() => onFiltersChange({ ...filters, type: null })}
              className="w-4 h-4 text-blue-600 focus:ring-blue-500"
            />
            <span className="ml-2 text-sm text-gray-700">Tous</span>
          </label>
          <label className="flex items-center">
            <input
              type="radio"
              name="type"
              checked={filters.type === 'Continue'}
              onChange={() => onFiltersChange({ ...filters, type: 'Continue' })}
              className="w-4 h-4 text-blue-600 focus:ring-blue-500"
            />
            <span className="ml-2 text-sm text-gray-700">Continue</span>
          </label>
          <label className="flex items-center">
            <input
              type="radio"
              name="type"
              checked={filters.type === 'A la carte'}
              onChange={() => onFiltersChange({ ...filters, type: 'A la carte' })}
              className="w-4 h-4 text-blue-600 focus:ring-blue-500"
            />
            <span className="ml-2 text-sm text-gray-700">À la carte</span>
          </label>
        </div>
      </div>

      <button
        onClick={() => onFiltersChange({ category: null, status: null, level: null, type: null })}
        className="w-full px-4 py-2 text-sm text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
      >
        Réinitialiser les filtres
      </button>
    </div>
  );
}
