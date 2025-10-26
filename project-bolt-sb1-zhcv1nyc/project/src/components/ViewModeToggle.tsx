import { LayoutGrid, List } from 'lucide-react';

interface ViewModeToggleProps {
  viewMode: 'card' | 'list';
  onViewModeChange: (mode: 'card' | 'list') => void;
}

export function ViewModeToggle({ viewMode, onViewModeChange }: ViewModeToggleProps) {
  return (
    <div className="flex items-center gap-2 bg-white rounded-lg shadow-sm border border-gray-200 p-1">
      <button
        onClick={() => onViewModeChange('card')}
        className={`flex items-center gap-2 px-4 py-2 rounded-md transition-colors ${
          viewMode === 'card'
            ? 'bg-blue-600 text-white'
            : 'text-gray-600 hover:bg-gray-100'
        }`}
        aria-label="Vue en cartes"
      >
        <LayoutGrid className="w-5 h-5" />
        <span className="font-medium">Cartes</span>
      </button>
      <button
        onClick={() => onViewModeChange('list')}
        className={`flex items-center gap-2 px-4 py-2 rounded-md transition-colors ${
          viewMode === 'list'
            ? 'bg-blue-600 text-white'
            : 'text-gray-600 hover:bg-gray-100'
        }`}
        aria-label="Vue en liste"
      >
        <List className="w-5 h-5" />
        <span className="font-medium">Liste</span>
      </button>
    </div>
  );
}
