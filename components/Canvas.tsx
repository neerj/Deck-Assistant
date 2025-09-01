

import React, { useRef, useEffect } from 'react';
import type { Slide, SlideElement, AddElementType } from '../types';
import SlideElementComponent from './SlideElement';
import SlideControls from './SlideControls';

interface EditorCanvasProps {
    slides: Slide[];
    selectedElementId: string | null;
    onSelectElement: (id: string | null) => void;
    onUpdateElement: (updatedElement: SlideElement) => void;
    onVisibleSlideChange: (index: number) => void;
    slideRefs: React.MutableRefObject<(HTMLDivElement | null)[]>;
    onDeleteSlide: (id: string) => void;
    onAddElement: (type: AddElementType, options?: { shapeType?: 'rectangle' | 'ellipse' | 'triangle' }) => void;
    onOpenModal: (modal: 'collage-maker' | 'word-cloud') => void;
}

const EditorCanvas: React.FC<EditorCanvasProps> = ({ 
    slides, 
    selectedElementId, 
    onSelectElement, 
    onUpdateElement, 
    onVisibleSlideChange,
    slideRefs,
    onDeleteSlide,
    onAddElement,
    onOpenModal
}) => {
    
    const observerRef = useRef<IntersectionObserver | null>(null);

    useEffect(() => {
        if (observerRef.current) observerRef.current.disconnect();

        observerRef.current = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const index = parseInt(entry.target.getAttribute('data-slide-index') || '0', 10);
                        onVisibleSlideChange(index);
                    }
                });
            },
            { root: null, rootMargin: '0px', threshold: 0.5 }
        );

        slideRefs.current.forEach(ref => {
            if (ref) observerRef.current?.observe(ref);
        });

        return () => observerRef.current?.disconnect();
    }, [slides, onVisibleSlideChange, slideRefs]);

    const handleCanvasClick = (e: React.MouseEvent) => {
        if ((e.target as HTMLElement).hasAttribute('data-slide-background')) {
            onSelectElement(null);
        }
    };

    return (
        <main className="flex-1 p-8 md:p-12 lg:p-16 flex flex-col items-center bg-gray-200 overflow-y-auto">
            <div className="w-full max-w-4xl space-y-8">
                {slides.map((slide, index) => (
                    <div
                        key={slide.id}
                        ref={el => { slideRefs.current[index] = el; }}
                        data-slide-index={index}
                        className="rounded-lg shadow-lg flex flex-col relative overflow-hidden group"
                        style={{ aspectRatio: '16 / 9', backgroundColor: slide.backgroundColor || '#FFFFFF' }}
                        onClick={handleCanvasClick}
                        data-slide-background="true"
                    >
                        {slide.elements.map(element => (
                           <SlideElementComponent
                                key={element.id}
                                element={element}
                                isSelected={element.id === selectedElementId}
                                onSelect={onSelectElement}
                                onUpdate={onUpdateElement}
                           />
                        ))}
                        <SlideControls 
                            slideId={slide.id}
                            onDeleteSlide={onDeleteSlide}
                            onAddElement={onAddElement}
                            onOpenModal={onOpenModal}
                        />
                    </div>
                ))}
            </div>
        </main>
    );
};

export default EditorCanvas;