import { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { ThemeFilter } from './components/ThemeFilter';
import { FilterSidebar, type FilterState } from './components/FilterSidebar';
import { FormationGrid } from './components/FormationGrid';
import { FormationList } from './components/FormationList';
import { FormationDetailModal } from './components/FormationDetailModal';
import { ViewModeToggle } from './components/ViewModeToggle';
import { useFormations } from './hooks/useFormations';
import { useThemes } from './hooks/useThemes';
import type { FormationWithDetails } from './types';

function App() {
  const { formations, loading: loadingFormations } = useFormations();
  const { themes, loading: loadingThemes } = useThemes();
  const [viewMode, setViewMode] = useState<'card' | 'list'>('card');
  const [selectedTheme, setSelectedTheme] = useState<string | null>(null);
  const [selectedFormation, setSelectedFormation] = useState<FormationWithDetails | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filters, setFilters] = useState<FilterState>({
    theme: null,
    status: null,
    level: null,
    type: null,
  });

  const filteredFormations = useMemo(() => {
    return formations.filter((formation) => {
      if (selectedTheme && formation.theme_id !== selectedTheme) {
        return false;
      }
      if (filters.status && formation.status !== filters.status) {
        return false;
      }
      if (filters.level && formation.level !== filters.level) {
        return false;
      }
      if (filters.type && formation.type !== filters.type) {
        return false;
      }
      return true;
    });
  }, [formations, selectedTheme, filters]);

  const handleFormationClick = (formation: FormationWithDetails) => {
    setSelectedFormation(formation);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedFormation(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Découvrez nos formations
              </h2>
              <p className="text-gray-600">
                Choisissez parmi notre sélection de formations professionnelles
              </p>
            </div>
            <ViewModeToggle viewMode={viewMode} onViewModeChange={setViewMode} />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <aside className="lg:col-span-1 space-y-4">
            <ThemeFilter
              themes={themes}
              selectedTheme={selectedTheme}
              onThemeChange={setSelectedTheme}
            />
            <FilterSidebar
              filters={filters}
              onFiltersChange={setFilters}
            />
          </aside>

          <div className="lg:col-span-3">
            {viewMode === 'card' ? (
              <FormationGrid
                formations={filteredFormations}
                loading={loadingFormations || loadingThemes}
                onFormationClick={handleFormationClick}
              />
            ) : (
              <FormationList
                formations={filteredFormations}
                loading={loadingFormations || loadingThemes}
                onFormationClick={handleFormationClick}
              />
            )}
          </div>
        </div>
      </main>

      {selectedFormation && (
        <FormationDetailModal
          formation={selectedFormation}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
}

export default App;
