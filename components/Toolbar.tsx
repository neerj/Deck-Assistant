import React, { useCallback } from 'react';
import type { Slide, SlideElement, FontWeight, FontStyle, TextDecoration } from '../types';
import { 
    BoldIcon, ItalicIcon, UnderlineIcon, 
    AlignLeftIcon, AlignCenterIcon, AlignRightIcon,
    TextColorIcon, FillColorIcon,
    LayerForwardIcon, LayerBackwardIcon, LayerToFrontIcon, LayerToBackIcon
} from './Icons';

interface ToolbarProps {
    element: SlideElement;
    slide: Slide;
    onUpdateElement: (updatedElement: SlideElement) => void;
    onReorderElement: (elementId: string, direction: 'front' | 'back' | 'forward' | 'backward') => void;
}

const Toolbar: React.FC<ToolbarProps> = ({ element, slide, onUpdateElement, onReorderElement }) => {
    
    const handleStyleChange = useCallback((prop: keyof SlideElement['style'], value: any) => {
        const newElement = {
            ...element,
            style: { ...element.style, [prop]: value }
        };
        onUpdateElement(newElement);
    }, [element, onUpdateElement]);

    const toggleStyle = (prop: 'fontWeight' | 'fontStyle' | 'textDecoration', activeValue: FontWeight | FontStyle | TextDecoration, inactiveValue: FontWeight | FontStyle | TextDecoration) => {
        const currentValue = element.style[prop];
        handleStyleChange(prop, currentValue === activeValue ? inactiveValue : activeValue);
    };

    const isTextElement = element.type === 'text';

    const elementIndex = slide.elements.findIndex(el => el.id === element.id);
    const isFirstElement = elementIndex === 0;
    const isLastElement = elementIndex === slide.elements.length - 1;

    return (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-white rounded-lg shadow-lg z-30 p-1 flex items-center space-x-1 border border-gray-200">
             <div className="flex items-center space-x-px">
                <button onClick={() => onReorderElement(element.id, 'back')} disabled={isFirstElement} className="p-2 rounded-md hover:bg-gray-100 disabled:text-gray-300 disabled:cursor-not-allowed" title="Send to Back">
                    <LayerToBackIcon className="w-5 h-5"/>
                </button>
                <button onClick={() => onReorderElement(element.id, 'backward')} disabled={isFirstElement} className="p-2 rounded-md hover:bg-gray-100 disabled:text-gray-300 disabled:cursor-not-allowed" title="Send Backward">
                    <LayerBackwardIcon className="w-5 h-5"/>
                </button>
                <button onClick={() => onReorderElement(element.id, 'forward')} disabled={isLastElement} className="p-2 rounded-md hover:bg-gray-100 disabled:text-gray-300 disabled:cursor-not-allowed" title="Bring Forward">
                    <LayerForwardIcon className="w-5 h-5"/>
                </button>
                 <button onClick={() => onReorderElement(element.id, 'front')} disabled={isLastElement} className="p-2 rounded-md hover:bg-gray-100 disabled:text-gray-300 disabled:cursor-not-allowed" title="Bring to Front">
                    <LayerToFrontIcon className="w-5 h-5"/>
                </button>
            </div>
            <div className="h-6 w-px bg-gray-200 mx-1"></div>
            {isTextElement && (
                <>
                    <input
                        type="number"
                        value={element.style.fontSize || 16}
                        onChange={(e) => handleStyleChange('fontSize', parseInt(e.target.value, 10))}
                        className="w-16 p-1 border rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                    <div className="h-6 w-px bg-gray-200 mx-1"></div>
                    <div className="flex items-center space-x-px">
                        <button onClick={() => toggleStyle('fontWeight', 'bold', 'normal')} className={`p-2 rounded-md ${element.style.fontWeight === 'bold' ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-100'}`} title="Bold">
                            <BoldIcon className="w-5 h-5"/>
                        </button>
                        <button onClick={() => toggleStyle('fontStyle', 'italic', 'normal')} className={`p-2 rounded-md ${element.style.fontStyle === 'italic' ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-100'}`} title="Italic">
                            <ItalicIcon className="w-5 h-5"/>
                        </button>
                        <button onClick={() => toggleStyle('textDecoration', 'underline', 'none')} className={`p-2 rounded-md ${element.style.textDecoration === 'underline' ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-100'}`} title="Underline">
                            <UnderlineIcon className="w-5 h-5"/>
                        </button>
                    </div>
                    <div className="h-6 w-px bg-gray-200 mx-1"></div>
                    <div className="flex items-center space-x-px">
                        <button onClick={() => handleStyleChange('textAlign', 'left')} className={`p-2 rounded-md ${element.style.textAlign === 'left' ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-100'}`} title="Align Left">
                            <AlignLeftIcon className="w-5 h-5"/>
                        </button>
                        <button onClick={() => handleStyleChange('textAlign', 'center')} className={`p-2 rounded-md ${element.style.textAlign === 'center' ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-100'}`} title="Align Center">
                            <AlignCenterIcon className="w-5 h-5"/>
                        </button>
                         <button onClick={() => handleStyleChange('textAlign', 'right')} className={`p-2 rounded-md ${element.style.textAlign === 'right' ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-100'}`} title="Align Right">
                            <AlignRightIcon className="w-5 h-5"/>
                        </button>
                    </div>
                    <div className="h-6 w-px bg-gray-200 mx-1"></div>
                    <div className="relative p-2 rounded-md hover:bg-gray-100" title="Text Color">
                        <TextColorIcon className="w-5 h-5"/>
                        <input
                            type="color"
                            value={element.style.color || '#000000'}
                            onChange={(e) => handleStyleChange('color', e.target.value)}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        />
                    </div>
                </>
            )}
             <div className="relative p-2 rounded-md hover:bg-gray-100" title="Fill Color">
                <FillColorIcon className="w-5 h-5"/>
                <input
                    type="color"
                    value={element.style.backgroundColor || '#ffffff'}
                    onChange={(e) => handleStyleChange('backgroundColor', e.target.value)}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
            </div>
        </div>
    );
};

export default Toolbar;