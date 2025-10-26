import { X, Clock, BookOpen, Tag, Calendar, Award, Info } from 'lucide-react';
import type { FormationWithDetails } from '../types';

interface FormationDetailModalProps {
  formation: FormationWithDetails;
  isOpen: boolean;
  onClose: () => void;
}

export function FormationDetailModal({
  formation,
  isOpen,
  onClose,
}: FormationDetailModalProps) {
  if (!isOpen) return null;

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
        <span className="px-3 py-1 text-sm bg-green-100 text-green-800 rounded-full font-medium">
          En cours
        </span>
      );
    }
    return (
      <span className="px-3 py-1 text-sm bg-blue-100 text-blue-800 rounded-full font-medium">
        Prévue
      </span>
    );
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    });
  };

  return (
    <>
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity"
        onClick={onClose}
      />
      <div className="fixed inset-0 z-50 overflow-y-auto">
        <div className="flex min-h-full items-center justify-center p-4">
          <div className="relative bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 transition-colors z-10"
            >
              <X className="w-6 h-6 text-gray-500" />
            </button>

            <div className="relative h-80 overflow-hidden rounded-t-lg">
              <img
                src={formation.image_url || 'https://images.pexels.com/photos/5905709/pexels-photo-5905709.jpeg?auto=compress&cs=tinysrgb&w=1200'}
                alt={formation.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="flex gap-2 mb-3">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getLevelColor(formation.level)}`}>
                    {formation.level}
                  </span>
                  {getStatusBadge(formation.status)}
                </div>
                <h2 className="text-3xl font-bold text-white mb-2">
                  {formation.title}
                </h2>
                <div className="flex items-center gap-3 text-white text-sm">
                  {formation.categories && (
                    <span className="font-medium">
                      {formation.categories.name}
                    </span>
                  )}
                  {formation.themes && (
                    <>
                      <span>•</span>
                      <span>{formation.themes.name}</span>
                    </>
                  )}
                </div>
              </div>
            </div>

            <div className="p-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <Clock className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Durée</p>
                    <p className="font-semibold text-gray-900">{formation.duration}h</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="p-3 bg-green-50 rounded-lg">
                    <BookOpen className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Type</p>
                    <p className="font-semibold text-gray-900">{formation.type}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="p-3 bg-yellow-50 rounded-lg">
                    <Award className="w-5 h-5 text-yellow-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Niveau</p>
                    <p className="font-semibold text-gray-900">{formation.level}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="p-3 bg-red-50 rounded-lg">
                    <Tag className="w-5 h-5 text-red-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Prix</p>
                    <p className="font-semibold text-gray-900">{formation.price.toFixed(2)}€</p>
                  </div>
                </div>
              </div>

              {formation.scheduled_date && (
                <div className="mb-6 p-4 bg-blue-50 rounded-lg flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-blue-600" />
                  <div>
                    <p className="text-sm font-medium text-blue-900">Date prévue</p>
                    <p className="text-blue-700">{formatDate(formation.scheduled_date)}</p>
                  </div>
                </div>
              )}

              <div className="mb-8">
                <div className="flex items-center gap-2 mb-4">
                  <Info className="w-5 h-5 text-gray-700" />
                  <h3 className="text-xl font-bold text-gray-900">Description</h3>
                </div>
                <p className="text-gray-600 leading-relaxed whitespace-pre-line">
                  {formation.description || 'Aucune description disponible.'}
                </p>
              </div>

              <div className="border-t pt-6">
                <div className="flex flex-col sm:flex-row gap-4">
                  <button className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
                    S'inscrire maintenant
                  </button>
                  <button
                    onClick={onClose}
                    className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                  >
                    Fermer
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
