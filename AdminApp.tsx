import React, { useState, useEffect } from 'react';
import type { TemplateLibrary, SlideTemplate } from './types';
import { getTemplates, saveTemplates, resetTemplates } from './lib/templateManager';
import { PlusIcon, TrashIcon, SparklesIcon, ArrowUturnLeftIcon } from './components/Icons';
import TemplateEditorForm from './components/TemplateEditorForm';

interface AdminAppProps {
    onNavigateToApp: () => void;
}

const AdminApp: React.FC<AdminAppProps> = ({ onNavigateToApp }) => {
    const [templateLibrary, setTemplateLibrary] = useState<TemplateLibrary | null>(null);
    const [selectedCategoryKey, setSelectedCategoryKey] = useState<string>('');
    const [isFormOpen, setFormOpen] = useState(false);
    const [editingTemplate, setEditingTemplate] = useState<{
        template: SlideTemplate;
        categoryKey: string;
    } | null>(null);

    useEffect(() => {
        const loadedTemplates = getTemplates();
        setTemplateLibrary(loadedTemplates);
        if (Object.keys(loadedTemplates).length > 0) {
            setSelectedCategoryKey(Object.keys(loadedTemplates)[0]);
        }
    }, []);

    const handleSaveChanges = (updatedLibrary: TemplateLibrary) => {
        saveTemplates(updatedLibrary);
        setTemplateLibrary(updatedLibrary);
    };

    const handleAddTemplate = () => {
        setEditingTemplate(null);
        setFormOpen(true);
    };

    const handleEditTemplate = (template: SlideTemplate, categoryKey: string) => {
        setEditingTemplate({ template, categoryKey });
        setFormOpen(true);
    };

    const handleDeleteTemplate = (templateName: string, categoryKey: string) => {
        if (!templateLibrary || !window.confirm(`Are you sure you want to delete the template "${templateName}"? This cannot be undone.`)) {
            return;
        }

        const newLibrary = {
            ...templateLibrary,
            [categoryKey]: {
                ...templateLibrary[categoryKey],
                templates: templateLibrary[categoryKey].templates.filter(t => t.name !== templateName)
            }
        };
        handleSaveChanges(newLibrary);
    };
    
    const handleSaveTemplate = (
        formData: Omit<SlideTemplate, 'elements'> & { elementsJson: string }, 
        originalName: string | null,
        categoryKey: string
    ) => {
        if (!templateLibrary) return;

        try {
            const elements = JSON.parse(formData.elementsJson);
            const newTemplate: SlideTemplate = {
                name: formData.name,
                description: formData.description,
                tags: formData.tags,
                nodeCount: formData.nodeCount,
                elements: elements,
            };

            const category = templateLibrary[categoryKey];
            let newTemplates;

            if (originalName) { // Editing existing
                newTemplates = category.templates.map(t => t.name === originalName ? newTemplate : t);
            } else { // Adding new
                 newTemplates = [...category.templates, newTemplate];
            }
            
            const newLibrary = {
                ...templateLibrary,
                [categoryKey]: {
                    ...category,
                    templates: newTemplates
                }
            };
            
            handleSaveChanges(newLibrary);
            setFormOpen(false);

        } catch (error) {
            alert("Error parsing template elements JSON. Please ensure it is valid JSON.");
            console.error(error);
        }
    };
    
    const handleResetTemplates = () => {
        if (window.confirm('Are you sure you want to reset all templates to their default state? All your custom changes will be permanently lost.')) {
            resetTemplates(); // Clears localStorage
            const reloadedTemplates = getTemplates(); // This will now load the defaults
            setTemplateLibrary(reloadedTemplates);
            setSelectedCategoryKey(Object.keys(reloadedTemplates)[0]);
        }
    };


    if (!templateLibrary) {
        return <div>Loading...</div>;
    }
    
    const selectedCategory = templateLibrary[selectedCategoryKey];

    return (
        <div className="flex h-screen bg-gray-100 font-sans">
            <aside className="w-64 bg-white border-r border-gray-200 p-4 flex flex-col">
                <div className="flex items-center mb-4">
                    <SparklesIcon className="w-6 h-6 mr-2 text-blue-600" />
                    <h1 className="text-xl font-bold">Template Admin</h1>
                </div>
                 <div className="mb-4">
                    <a 
                        href="/" 
                        onClick={(e) => { e.preventDefault(); onNavigateToApp(); }} 
                        className="text-sm font-semibold text-blue-600 hover:underline"
                    >
                        &larr; Back to Deck Creator
                    </a>
                </div>
                <nav className="space-y-1 flex-1">
                    {Object.keys(templateLibrary).map(key => {
                        const category = templateLibrary[key];
                        const Icon = category.icon || SparklesIcon; 
                        return (
                             <button
                                key={key}
                                onClick={() => setSelectedCategoryKey(key)}
                                className={`w-full flex items-center text-left px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                                    key === selectedCategoryKey
                                        ? 'bg-blue-100 text-blue-700'
                                        : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                                }`}
                            >
                                <Icon className="w-5 h-5 mr-3" />
                                <span>{category.name}</span>
                            </button>
                        )
                    })}
                </nav>
            </aside>
            <main className="flex-1 p-8 overflow-y-auto">
                {selectedCategory ? (
                    <>
                        <header className="flex justify-between items-center mb-6 pb-4 border-b border-gray-200">
                            <div>
                                <h2 className="text-3xl font-bold text-gray-800">{selectedCategory.name}</h2>
                                <p className="text-gray-500 mt-1">Manage templates for this category.</p>
                            </div>
                            <div className="flex items-center space-x-2">
                                <button
                                    onClick={handleResetTemplates}
                                    className="flex items-center bg-gray-200 text-gray-700 font-semibold px-4 py-2 rounded-lg hover:bg-red-100 hover:text-red-700 transition-colors"
                                >
                                    <ArrowUturnLeftIcon className="w-5 h-5 mr-2" />
                                    Reset to Defaults
                                </button>
                                <button 
                                    onClick={handleAddTemplate}
                                    className="flex items-center bg-blue-600 text-white font-semibold px-4 py-2 rounded-lg hover:bg-blue-500 transition-colors"
                                >
                                    <PlusIcon className="w-5 h-5 mr-2" />
                                    Add New Template
                                </button>
                            </div>
                        </header>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {selectedCategory.templates.map(template => (
                                <div key={template.name} className="bg-white rounded-lg shadow border border-gray-200 p-4 flex flex-col group">
                                    <div className="flex-1">
                                        <h3 className="font-bold text-lg text-gray-800">{template.name}</h3>
                                        <p className="text-sm text-gray-600 mt-1">{template.description}</p>
                                        <div className="mt-3 flex flex-wrap gap-2">
                                            {template.tags.map(tag => (
                                                <span key={tag} className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded-full">{tag}</span>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="mt-4 pt-4 border-t border-gray-200 flex justify-end items-center space-x-2">
                                         <button 
                                            onClick={() => handleDeleteTemplate(template.name, selectedCategoryKey)}
                                            className="p-2 text-gray-400 hover:text-red-500 transition-colors" title="Delete">
                                            <TrashIcon className="w-5 h-5" />
                                        </button>
                                        <button 
                                            onClick={() => handleEditTemplate(template, selectedCategoryKey)}
                                            className="text-sm font-semibold text-blue-600 hover:text-blue-800 px-3 py-1 rounded-md bg-blue-100 hover:bg-blue-200 transition-colors"
                                        >
                                            Edit
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                ) : (
                    <div className="text-center text-gray-500">
                        <p>Select a category to see its templates.</p>
                    </div>
                )}
            </main>

            <TemplateEditorForm
                isOpen={isFormOpen}
                onClose={() => setFormOpen(false)}
                onSave={handleSaveTemplate}
                templateData={editingTemplate}
                categoryKey={selectedCategoryKey}
            />
        </div>
    );
};

export default AdminApp;