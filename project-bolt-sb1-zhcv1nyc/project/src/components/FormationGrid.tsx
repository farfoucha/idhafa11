import { FormationCard } from './FormationCard';
import type { FormationWithDetails } from '../types';

interface FormationGridProps {
  formations: FormationWithDetails[];
  loading: boolean;
  onFormationClick: (formation: FormationWithDetails) => void;
}

export function FormationGrid({ formations, loading, onFormationClick }: FormationGridProps) {
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement des formations...</p>
        </div>
      </div>
    );
  }

  if (formations.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <p className="text-xl text-gray-600 mb-2">Aucune formation trouvée</p>
          <p className="text-gray-500">Essayez de sélectionner une autre catégorie</p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {formations.map((formation) => (
        <FormationCard
          key={formation.id}
          formation={formation}
          onViewDetails={() => onFormationClick(formation)}
        />
      ))}
    </div>
  );
}
