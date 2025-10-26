import { FormationListItem } from './FormationListItem';
import type { FormationWithDetails } from '../types';

interface FormationListProps {
  formations: FormationWithDetails[];
  loading: boolean;
  onFormationClick: (formation: FormationWithDetails) => void;
}

export function FormationList({ formations, loading, onFormationClick }: FormationListProps) {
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
    <div className="space-y-4">
      {formations.map((formation) => (
        <FormationListItem
          key={formation.id}
          formation={formation}
          onViewDetails={() => onFormationClick(formation)}
        />
      ))}
    </div>
  );
}
