import { Clock, BookOpen, Tag, Calendar } from 'lucide-react';
import type { FormationWithDetails } from '../types';

interface FormationListItemProps {
  formation: FormationWithDetails;
  onViewDetails: () => void;
}

export function FormationListItem({ formation, onViewDetails }: FormationListItemProps) {
  const getLevelColor = (level: string) => {
    switch (level.toLowerCase()) {
      case 'débutant':
        return 'bg-green-100 text-green-800';
      case 'intermédiaire':
        return 'bg-yellow-100 text-yellow-800';
      case 'avancé':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusBadge = (status: string) => {
    if (status === 'en cours') {
      return (
        <span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full font-medium">
          En cours
        </span>
      );
    }
    return (
      <span className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full font-medium">
        Prévue
      </span>
    );
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', { day: '2-digit', month: 'long', year: 'numeric' });
  };

  return (
    <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden border border-gray-200">
      <div className="flex flex-col sm:flex-row">
        <div className="relative w-full sm:w-64 h-48 sm:h-auto flex-shrink-0">
          <img
            src={formation.image_url || 'https://images.pexels.com/photos/5905709/pexels-photo-5905709.jpeg?auto=compress&cs=tinysrgb&w=800'}
            alt={formation.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-4 right-4 flex flex-col gap-2 items-end">
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getLevelColor(formation.level)}`}>
              {formation.level}
            </span>
            {getStatusBadge(formation.status)}
          </div>
        </div>

        <div className="flex-1 p-6">
          <div className="flex flex-col h-full">
            <div className="flex items-center gap-2 mb-2">
              {formation.categories && (
                <span className="text-sm text-blue-600 font-medium">
                  {formation.categories.name}
                </span>
              )}
              {formation.themes && (
                <>
                  <span className="text-gray-400">•</span>
                  <span className="text-sm text-gray-600">
                    {formation.themes.name}
                  </span>
                </>
              )}
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-3">
              {formation.title}
            </h3>

            <p className="text-gray-600 text-sm mb-4 flex-grow">
              {formation.description}
            </p>

            <div className="flex items-center justify-between flex-wrap gap-4 pt-4 border-t border-gray-100">
              <div className="flex items-center gap-6 text-sm text-gray-600 flex-wrap">
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>{formation.duration}h</span>
                </div>
                <div className="flex items-center gap-1">
                  <BookOpen className="w-4 h-4" />
                  <span>{formation.type}</span>
                </div>
                {formation.scheduled_date && (
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span className="text-xs">{formatDate(formation.scheduled_date)}</span>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Tag className="w-5 h-5 text-gray-400" />
                  <span className="text-2xl font-bold text-gray-900">
                    {formation.price.toFixed(2)}€
                  </span>
                </div>
                <button
                  onClick={onViewDetails}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                  Voir détails
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
