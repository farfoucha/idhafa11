export interface FilterState {
  theme: string | null;
  status: string | null;
  level: string | null;
  type: string | null;
}

interface FilterSidebarProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
}

export function FilterSidebar({
  filters,
  onFiltersChange,
}: FilterSidebarProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Filtres</h2>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          État de formation
        </label>
        <div className="space-y-2">
          <label className="flex items-center cursor-pointer">
            <input
              type="radio"
              name="status"
              checked={filters.status === null}
              onChange={() => onFiltersChange({ ...filters, status: null })}
              className="w-4 h-4 text-blue-600 focus:ring-blue-500"
            />
            <span className="ml-2 text-sm text-gray-700">Tous</span>
          </label>
          <label className="flex items-center cursor-pointer">
            <input
              type="radio"
              name="status"
              checked={filters.status === 'en cours'}
              onChange={() => onFiltersChange({ ...filters, status: 'en cours' })}
              className="w-4 h-4 text-blue-600 focus:ring-blue-500"
            />
            <span className="ml-2 text-sm text-gray-700">En cours</span>
          </label>
          <label className="flex items-center cursor-pointer">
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
          <label className="flex items-center cursor-pointer">
            <input
              type="radio"
              name="level"
              checked={filters.level === null}
              onChange={() => onFiltersChange({ ...filters, level: null })}
              className="w-4 h-4 text-blue-600 focus:ring-blue-500"
            />
            <span className="ml-2 text-sm text-gray-700">Tous</span>
          </label>
          <label className="flex items-center cursor-pointer">
            <input
              type="radio"
              name="level"
              checked={filters.level === 'Débutant'}
              onChange={() => onFiltersChange({ ...filters, level: 'Débutant' })}
              className="w-4 h-4 text-blue-600 focus:ring-blue-500"
            />
            <span className="ml-2 text-sm text-gray-700">Débutant</span>
          </label>
          <label className="flex items-center cursor-pointer">
            <input
              type="radio"
              name="level"
              checked={filters.level === 'Intermédiaire'}
              onChange={() => onFiltersChange({ ...filters, level: 'Intermédiaire' })}
              className="w-4 h-4 text-blue-600 focus:ring-blue-500"
            />
            <span className="ml-2 text-sm text-gray-700">Intermédiaire</span>
          </label>
          <label className="flex items-center cursor-pointer">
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
          <label className="flex items-center cursor-pointer">
            <input
              type="radio"
              name="type"
              checked={filters.type === null}
              onChange={() => onFiltersChange({ ...filters, type: null })}
              className="w-4 h-4 text-blue-600 focus:ring-blue-500"
            />
            <span className="ml-2 text-sm text-gray-700">Tous</span>
          </label>
          <label className="flex items-center cursor-pointer">
            <input
              type="radio"
              name="type"
              checked={filters.type === 'Continue'}
              onChange={() => onFiltersChange({ ...filters, type: 'Continue' })}
              className="w-4 h-4 text-blue-600 focus:ring-blue-500"
            />
            <span className="ml-2 text-sm text-gray-700">Continue</span>
          </label>
          <label className="flex items-center cursor-pointer">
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
        onClick={() => onFiltersChange({ theme: null, status: null, level: null, type: null })}
        className="w-full px-4 py-2 text-sm text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
      >
        Réinitialiser les filtres
      </button>
    </div>
  );
}
