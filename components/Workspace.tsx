

import React, { useEffect } from 'react';
import type { Slide, SlideElement, AddElementType } from '../types';
import EditorCanvas from './Canvas'; 
import Toolbar from './Toolbar';
import ThumbnailStrip from './ThumbnailStrip';
import Placeholder from './Placeholder';

interface WorkspaceProps {
    slides: Slide[];
    currentSlideIndex: number;
    selectedElement: SlideElement | undefined;
    selectedElementId: string | null;
    onSelectElement: (id: string | null) => void;
    onUpdateElement: (updatedElement: SlideElement) => void;
    onActiveSlideChange: (index: number) => void;
    onDeleteSlide: (id: string) => void;
    onAddElement: (type: AddElementType, options?: { shapeType?: 'rectangle' | 'ellipse' | 'triangle' }) => void;
    onReorderElement: (elementId: string, direction: 'front' | 'back' | 'forward' | 'backward') => void;
    onOpenModal: (modal: 'collage-maker' | 'word-cloud') => void;
    error: string | null;
    isLoading: boolean;
    slideRefs: React.MutableRefObject<(HTMLDivElement | null)[]>;
}

const Workspace: React.FC<WorkspaceProps> = ({
    slides,
    currentSlideIndex,
    selectedElement,
    selectedElementId,
    onSelectElement,
    onUpdateElement,
    onActiveSlideChange,
    onDeleteSlide,
    onAddElement,
    onReorderElement,
    onOpenModal,
    error,
    isLoading,
    slideRefs,
}) => {
    
    useEffect(() => {
        slideRefs.current = slideRefs.current.slice(0, slides.length);
    }, [slides, slideRefs]);

    const handleSelectThumbnail = (index: number) => {
        slideRefs.current[index]?.scrollIntoView({
            behavior: 'smooth',
            block: 'center',
        });
    };
    
    const currentSlide = slides[currentSlideIndex];

    return (
        <div className="flex-1 flex flex-col relative bg-gray-200">
            {selectedElement && currentSlide && (
                <Toolbar
                    element={selectedElement}
                    slide={currentSlide}
                    onUpdateElement={onUpdateElement}
                    onReorderElement={onReorderElement}
                />
            )}

            {error && (
                <div className="flex-1 flex items-center justify-center p-4">
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-md text-center">
                        <strong className="font-bold">Error:</strong>
                        <span className="block sm:inline ml-2">{error}</span>
                    </div>
                </div>
            )}

            {!error && slides.length > 0 && (
                <EditorCanvas
                    slides={slides}
                    selectedElementId={selectedElementId}
                    onSelectElement={onSelectElement}
                    onUpdateElement={onUpdateElement}
                    onVisibleSlideChange={onActiveSlideChange}
                    slideRefs={slideRefs}
                    onDeleteSlide={onDeleteSlide}
                    onAddElement={onAddElement}
                    onOpenModal={onOpenModal}
                />
            )}

            {!error && slides.length === 0 && !isLoading && (
                <div className="flex-1 flex items-center justify-center">
                    <Placeholder />
                </div>
            )}

            {slides.length > 0 && (
                <ThumbnailStrip
                    slides={slides}
                    currentIndex={currentSlideIndex}
                    onSelectSlide={handleSelectThumbnail}
                />
            )}
        </div>
    );
};

export default Workspace;