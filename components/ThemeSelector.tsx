
import React from 'react';
import { themes } from '../lib/themes';
import type { Theme } from '../types';

interface ThemeSelectorProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTheme: (theme: Theme) => void;
}

const ThemeSelector: React.FC<ThemeSelectorProps> = ({ isOpen, onClose, onSelectTheme }) => {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 bg-transparent z-40" 
      onClick={onClose}
      aria-modal="true"
    >
      <div
        className="absolute top-16 right-16 mt-2 w-96 bg-white rounded-lg shadow-2xl border border-gray-200 p-4 transform transition-all duration-200 ease-out origin-top-right"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
      >
        <h3 className="text-lg font-bold text-gray-800 mb-4 px-2">Select a Theme</h3>
        <div className="grid grid-cols-2 gap-3">
          {themes.map(theme => {
             const TitleFont = theme.fonts.title.replace(' ', '-').toLowerCase();
             const BodyFont = theme.fonts.body.replace(' ', '-').toLowerCase();

            return (
                <button 
                    key={theme.name} 
                    onClick={() => onSelectTheme(theme)} 
                    className="flex flex-col text-left p-3 border border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all"
                >
                  <div 
                    className="font-bold text-lg"
                    style={{ fontFamily: theme.fonts.title, color: theme.styles.titleColor }}
                   >
                     {theme.name}
                   </div>
                  <p 
                    className="text-sm mt-1"
                    style={{ fontFamily: theme.fonts.body, color: theme.styles.bodyColor }}
                  >
                    A quick brown fox jumps over the lazy dog.
                  </p>
                  <div className="flex items-center space-x-2 mt-3">
                    <div className="w-5 h-5 rounded-full" style={{backgroundColor: theme.styles.backgroundColor, border: '1px solid #ddd'}}></div>
                    <div className="w-5 h-5 rounded-full" style={{backgroundColor: theme.styles.titleColor}}></div>
                    <div className="w-5 h-5 rounded-full" style={{backgroundColor: theme.styles.bodyColor}}></div>
                    <div className="w-5 h-5 rounded-full" style={{backgroundColor: theme.styles.accentColor}}></div>
                  </div>
                </button>
            )
          })}
        </div>
      </div>
    </div>
  );
};

export default ThemeSelector;
