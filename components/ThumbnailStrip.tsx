import React from 'react';
import type { Slide } from '../types';

interface ThumbnailStripProps {
    slides: Slide[];
    currentIndex: number;
    onSelectSlide: (index: number) => void;
}

const ThumbnailStrip: React.FC<ThumbnailStripProps> = ({ slides, currentIndex, onSelectSlide }) => {
    
    const getSlidePreviewContent = (slide: Slide) => {
        const textElements = slide.elements.filter(el => el.type === 'text');
        if (textElements.length === 0) return { title: 'Untitled', content: [] };

        const titleElement = textElements.reduce((prev, curr) => 
            (prev.style.fontSize || 0) > (curr.style.fontSize || 0) ? prev : curr
        );

        return { title: titleElement.content || 'Untitled' };
    };

    return (
        <footer className="bg-white border-t border-gray-200 p-4 w-full">
            <div className="flex items-center space-x-4 overflow-x-auto pb-2">
                {slides.map((slide, index) => {
                    const { title } = getSlidePreviewContent(slide);
                    const isSelected = currentIndex === index;
                    return (
                        <div key={slide.id} className="flex-shrink-0">
                            <button
                                onClick={() => onSelectSlide(index)}
                                className={`w-40 h-24 text-left p-1 rounded-md transition-all duration-200 border-2 ${
                                    isSelected ? 'border-blue-500 shadow-md' : 'border-gray-300 hover:border-blue-400'
                                }`}
                                aria-current={isSelected}
                            >
                                <div className="flex items-start space-x-2 w-full h-full">
                                    <span className={`text-xs font-medium ${isSelected ? 'text-blue-600' : 'text-gray-500'}`}>{index + 1}</span>
                                    <div className="flex-1 min-w-0 h-full bg-white rounded-sm p-1 border border-gray-200">
                                        <div className="text-[8px] leading-tight text-gray-800 truncate font-semibold">{title}</div>
                                        {/* Simplified preview for thumbnails */}
                                    </div>
                                </div>
                            </button>
                        </div>
                    );
                })}
            </div>
        </footer>
    );
};

export default ThumbnailStrip;