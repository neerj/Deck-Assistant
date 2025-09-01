
import React from 'react';
import { colorPalettes } from '../lib/themes';
import type { ColorPalette } from '../types';

interface ColorSelectorProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectColorPalette: (palette: ColorPalette) => void;
}

const ColorSelector: React.FC<ColorSelectorProps> = ({ isOpen, onClose, onSelectColorPalette }) => {
  if (!isOpen) return null;

  return (
     <div 
      className="fixed inset-0 bg-transparent z-40" 
      onClick={onClose}
      aria-modal="true"
    >
      <div
        className="absolute top-16 right-8 mt-2 w-72 bg-white rounded-lg shadow-2xl border border-gray-200 p-4 transform transition-all duration-200 ease-out origin-top-right"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
      >
        <h3 className="text-lg font-bold text-gray-800 mb-4">Select a Color Palette</h3>
        <div className="space-y-3">
          {colorPalettes.map(palette => (
            <button 
                key={palette.name} 
                onClick={() => onSelectColorPalette(palette)} 
                className="w-full flex items-center text-left p-3 border border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all"
            >
              <div className="flex-1">
                <p className="font-semibold text-gray-800">{palette.name}</p>
                 <div className="flex space-x-2 mt-2">
                    {Object.values(palette.colors).map((color, index) => (
                      <div 
                        key={index} 
                        style={{ backgroundColor: color }} 
                        className="w-6 h-6 rounded-full shadow-inner" 
                        title={color}
                      />
                    ))}
                  </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ColorSelector;
