import { useState, useMemo } from 'react';
import { Search, ChevronDown } from 'lucide-react';
import type { Theme } from '../types';

interface ThemeFilterProps {
  themes: Theme[];
  selectedTheme: string | null;
  onThemeChange: (themeId: string | null) => void;
}

export function ThemeFilter({
  themes,
  selectedTheme,
  onThemeChange,
}: ThemeFilterProps) {
  const [themeSearch, setThemeSearch] = useState('');
  const [showThemeDropdown, setShowThemeDropdown] = useState(false);

  const filteredThemes = useMemo(() => {
    if (!themeSearch) return themes;
    return themes.filter(theme =>
      theme.name.toLowerCase().includes(themeSearch.toLowerCase())
    );
  }, [themes, themeSearch]);

  const selectedThemeName = useMemo(() => {
    if (!selectedTheme) return '';
    return themes.find(t => t.id === selectedTheme)?.name || '';
  }, [selectedTheme, themes]);

  const handleThemeSelect = (themeId: string | null) => {
    onThemeChange(themeId);
    setShowThemeDropdown(false);
    setThemeSearch('');
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Filtres</h2>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Formation
        </label>
        <div className="relative">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher une formation..."
              value={showThemeDropdown ? themeSearch : selectedThemeName}
              onChange={(e) => setThemeSearch(e.target.value)}
              onFocus={() => setShowThemeDropdown(true)}
              className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          </div>
          {showThemeDropdown && (
            <>
              <div
                className="fixed inset-0 z-10"
                onClick={() => {
                  setShowThemeDropdown(false);
                  setThemeSearch('');
                }}
              />
              <div className="absolute z-20 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-auto">
                <button
                  onClick={() => handleThemeSelect(null)}
                  className={`w-full text-left px-4 py-2 hover:bg-gray-50 ${
                    selectedTheme === null ? 'bg-blue-50 text-blue-700 font-medium' : ''
                  }`}
                >
                  Toutes les formations
                </button>
                {filteredThemes.map((theme) => (
                  <button
                    key={theme.id}
                    onClick={() => handleThemeSelect(theme.id)}
                    className={`w-full text-left px-4 py-2 hover:bg-gray-50 ${
                      selectedTheme === theme.id ? 'bg-blue-50 text-blue-700 font-medium' : ''
                    }`}
                  >
                    {theme.name}
                  </button>
                ))}
                {filteredThemes.length === 0 && (
                  <div className="px-4 py-3 text-sm text-gray-500">
                    Aucune formation trouvée
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
