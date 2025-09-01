import React, { useState } from 'react';
import { 
    TextIcon, ShapesIcon, ObjectsIcon, 
    RectangleIcon, EllipseIcon, TriangleIcon 
} from './Icons';

type ActiveTab = 'text' | 'shapes' | 'objects';

interface AddElementPanelProps {
    onAddText: () => void;
    onAddShape: (shapeType: 'rectangle' | 'ellipse' | 'triangle') => void;
    onAddObject: (objectType: 'collage-maker' | 'word-cloud') => void;
    onClose: () => void;
}

const AddElementPanel: React.FC<AddElementPanelProps> = ({
    onAddText,
    onAddShape,
    onAddObject
}) => {
    const [activeTab, setActiveTab] = useState<ActiveTab>('shapes');

    const CategoryButton: React.FC<{
        label: string;
        icon: React.ReactNode;
        tabName: ActiveTab;
    }> = ({ label, icon, tabName }) => (
        <button
            onClick={() => setActiveTab(tabName)}
            className={`flex items-center w-full text-left px-3 py-2 text-sm rounded-md transition-colors ${
                activeTab === tabName
                    ? 'bg-blue-100 text-blue-700 font-semibold'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
            }`}
        >
            {icon}
            <span className="ml-3">{label}</span>
        </button>
    );

    const ItemButton: React.FC<{
        label: string;
        icon: React.ReactNode;
        onClick: () => void;
    }> = ({ label, icon, onClick }) => (
        <button
            onClick={onClick}
            className="flex flex-col items-center justify-center p-2 space-y-1 w-24 h-24 text-center text-sm text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
        >
            <div className="w-10 h-10 flex items-center justify-center">{icon}</div>
            <span>{label}</span>
        </button>
    );

    return (
        <div className="absolute top-full right-0 mt-2 w-96 h-auto bg-white rounded-lg shadow-2xl border border-gray-200 z-20 flex overflow-hidden">
            <div className="w-1/3 bg-gray-50 border-r border-gray-200 p-2 space-y-1">
                <CategoryButton label="Text" icon={<TextIcon className="w-5 h-5 -rotate-90"/>} tabName="text"/>
                <CategoryButton label="Shapes" icon={<ShapesIcon className="w-5 h-5"/>} tabName="shapes"/>
                <CategoryButton label="Objects" icon={<ObjectsIcon className="w-5 h-5"/>} tabName="objects"/>
            </div>
            <div className="w-2/3 p-3">
                {activeTab === 'text' && (
                    <div className="grid grid-cols-2 gap-2">
                         <ItemButton label="Text Box" icon={<TextIcon className="w-10 h-10 text-gray-600 -rotate-90" />} onClick={onAddText}/>
                    </div>
                )}
                {activeTab === 'shapes' && (
                    <div className="grid grid-cols-2 gap-2">
                        <ItemButton label="Rectangle" icon={<RectangleIcon className="w-10 h-10 text-gray-600"/>} onClick={() => onAddShape('rectangle')}/>
                        <ItemButton label="Ellipse" icon={<EllipseIcon className="w-10 h-10 text-gray-600"/>} onClick={() => onAddShape('ellipse')}/>
                        <ItemButton label="Triangle" icon={<TriangleIcon className="w-10 h-10 text-gray-600"/>} onClick={() => onAddShape('triangle')}/>
                    </div>
                )}
                {activeTab === 'objects' && (
                    <div className="grid grid-cols-2 gap-2">
                         <ItemButton label="Collage" icon={<ObjectsIcon className="w-10 h-10 text-gray-600"/>} onClick={() => onAddObject('collage-maker')}/>
                         <ItemButton label="Word Cloud" icon={<ObjectsIcon className="w-10 h-10 text-gray-600"/>} onClick={() => onAddObject('word-cloud')}/>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AddElementPanel;