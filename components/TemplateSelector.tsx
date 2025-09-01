import React, { useState, useMemo } from 'react';
import type { SlideTemplate, TemplateLibrary } from '../types';

interface TemplateSelectorProps {
    isOpen: boolean;
    onClose: () => void;
    onSelectTemplate: (template: SlideTemplate) => void;
    templates: TemplateLibrary;
}

const TemplateSelector: React.FC<TemplateSelectorProps> = ({ isOpen, onClose, onSelectTemplate, templates }) => {
    const categoryKeys = Object.keys(templates);
    const [activeCategoryKey, setActiveCategoryKey] = useState(categoryKeys[0]);
    const [activeNodeCount, setActiveNodeCount] = useState<number | null>(null);

    const activeCategory = templates[activeCategoryKey];

    const availableNodeCounts = useMemo(() => {
        if (!activeCategory) return [];
        const counts = new Set(
            activeCategory.templates.map(t => t.nodeCount).filter(n => n)
        );
        return Array.from(counts).sort((a, b) => a! - b!);
    }, [activeCategory]);

    const filteredTemplates = useMemo(() => {
        if (!activeCategory) return [];
        if (activeNodeCount === null) return activeCategory.templates;
        return activeCategory.templates.filter(
            t => t.nodeCount === activeNodeCount
        );
    }, [activeCategory, activeNodeCount]);

    const handleCategoryClick = (key: string) => {
        setActiveCategoryKey(key);
        setActiveNodeCount(null); // Reset node filter when category changes
    };

    if (!isOpen) return null;

    return (
        <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={onClose}
        >
            <div 
                className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl h-[85vh] flex overflow-hidden"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Sidebar */}
                <aside className="w-1/4 xl:w-1/5 bg-gray-50 border-r border-gray-200 p-4 overflow-y-auto">
                    <h2 className="text-lg font-bold text-gray-800 mb-4 px-2">Slide Types</h2>
                    <nav className="space-y-1">
                        {categoryKeys.map((key) => {
                            const category = templates[key];
                            const Icon = category.icon;
                            const isActive = key === activeCategoryKey;
                            return (
                                <button
                                    key={key}
                                    onClick={() => handleCategoryClick(key)}
                                    className={`w-full flex items-center text-left px-3 py-2.5 text-sm font-medium rounded-lg transition-colors ${
                                        isActive
                                            ? 'bg-blue-100 text-blue-700'
                                            : 'text-gray-600 hover:bg-gray-200 hover:text-gray-900'
                                    }`}
                                >
                                    <Icon className={`w-5 h-5 mr-3 ${isActive ? 'text-blue-600' : 'text-gray-500'}`} />
                                    <span>{category.name}</span>
                                </button>
                            );
                        })}
                    </nav>
                </aside>
                
                {/* Main Content */}
                <main className="flex-1 flex flex-col">
                    <header className="p-6 border-b border-gray-200">
                        <h2 className="text-2xl font-bold text-gray-900">{activeCategory.name}</h2>
                        <p className="text-gray-500 mt-1">Select a layout to add to your presentation.</p>
                        
                        {availableNodeCounts.length > 0 && (
                            <div className="mt-4 flex items-center space-x-2">
                                <span className="text-sm font-medium text-gray-600">Filter by items:</span>
                                <div className="flex items-center bg-gray-100 rounded-lg p-1">
                                    <button 
                                        onClick={() => setActiveNodeCount(null)}
                                        className={`px-3 py-1 text-sm rounded-md transition-colors ${activeNodeCount === null ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:bg-white/60'}`}
                                    >
                                        All
                                    </button>
                                    {availableNodeCounts.map(count => (
                                        <button 
                                            key={count} 
                                            onClick={() => setActiveNodeCount(count!)}
                                            className={`px-3 py-1 text-sm rounded-md transition-colors ${activeNodeCount === count ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:bg-white/60'}`}
                                        >
                                            {count}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </header>

                    <div className="flex-1 p-6 overflow-y-auto bg-gray-100/50">
                        {filteredTemplates.length > 0 ? (
                            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
                                {filteredTemplates.map((template) => (
                                    <button
                                        key={template.name}
                                        onClick={() => onSelectTemplate(template)}
                                        className="group text-left"
                                    >
                                        <div className="aspect-video w-full bg-white rounded-lg border-2 border-gray-200 group-hover:border-blue-500 group-hover:shadow-lg transition-all p-2 flex items-center justify-center">
                                            <div className="w-full h-full border border-dashed border-gray-300 rounded-sm flex flex-col items-center justify-center text-gray-400 text-xs p-2">
                                                <p className="font-semibold text-gray-600 text-center">{template.name}</p>
                                            </div>
                                        </div>
                                        <div className="mt-2 px-1">
                                            <p className="text-sm font-semibold text-gray-800">{template.name}</p>
                                            <p className="text-xs text-gray-500">{template.description}</p>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        ) : (
                             <div className="flex items-center justify-center h-full text-center text-gray-500">
                                <p>No templates match the selected filter.</p>
                            </div>
                        )}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default TemplateSelector;