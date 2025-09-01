

import React, { useState, useRef, useEffect } from 'react';
import type { AddElementType } from '../types';
import AddElementPanel from './AddElementPanel';
import { TrashIcon, AddElementIcon } from './Icons';

interface SlideControlsProps {
    slideId: string;
    onDeleteSlide: (id: string) => void;
    onAddElement: (type: AddElementType, options?: { shapeType?: 'rectangle' | 'ellipse' | 'triangle' }) => void;
    onOpenModal: (modal: 'collage-maker' | 'word-cloud') => void;
}

const SlideControls: React.FC<SlideControlsProps> = ({ slideId, onDeleteSlide, onAddElement, onOpenModal }) => {
    const [isAddPanelOpen, setAddPanelOpen] = useState(false);
    const panelRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (panelRef.current && !panelRef.current.contains(event.target as Node)) {
                setAddPanelOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleAddText = () => {
        onAddElement('text');
        setAddPanelOpen(false);
    };

    const handleAddShape = (shapeType: 'rectangle' | 'ellipse' | 'triangle') => {
        onAddElement('shape', { shapeType });
        setAddPanelOpen(false);
    };

    const handleAddObject = (modalType: 'collage-maker' | 'word-cloud') => {
        onOpenModal(modalType);
        setAddPanelOpen(false);
    };

    return (
        <div className="absolute top-2 right-2 flex items-center space-x-2 bg-white/80 backdrop-blur-sm p-1.5 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10">
            <div className="relative" ref={panelRef}>
                <button 
                    onClick={() => setAddPanelOpen(!isAddPanelOpen)}
                    className="flex items-center p-2 rounded-full hover:bg-gray-200" title="Add Element">
                    <AddElementIcon className="w-5 h-5 text-gray-700" />
                </button>
                {isAddPanelOpen && (
                    <AddElementPanel
                        onAddShape={handleAddShape}
                        onAddText={handleAddText}
                        onAddObject={handleAddObject}
                        onClose={() => setAddPanelOpen(false)}
                    />
                )}
            </div>
            <button onClick={() => onDeleteSlide(slideId)} className="p-2 rounded-full hover:bg-gray-200" title="Delete Slide">
                <TrashIcon className="w-5 h-5 text-red-500" />
            </button>
        </div>
    );
};

export default SlideControls;