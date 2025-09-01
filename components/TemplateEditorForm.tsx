import React, { useState, useEffect } from 'react';
import type { SlideTemplate } from '../types';
import Modal from './Modal';

interface TemplateEditorFormProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (
        formData: Omit<SlideTemplate, 'elements'> & { elementsJson: string }, 
        originalName: string | null,
        categoryKey: string
    ) => void;
    templateData: { template: SlideTemplate; categoryKey: string } | null;
    categoryKey: string;
}

const TemplateEditorForm: React.FC<TemplateEditorFormProps> = ({ isOpen, onClose, onSave, templateData, categoryKey }) => {
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [tags, setTags] = useState('');
    const [nodeCount, setNodeCount] = useState<number | undefined>(undefined);
    const [elementsJson, setElementsJson] = useState('[]');
    const [originalName, setOriginalName] = useState<string | null>(null);

    useEffect(() => {
        if (isOpen && templateData) {
            const { template } = templateData;
            setName(template.name);
            setOriginalName(template.name);
            setDescription(template.description);
            setTags(template.tags.join(', '));
            setNodeCount(template.nodeCount);
            setElementsJson(JSON.stringify(template.elements, null, 2));
        } else if (isOpen) {
            // Reset for new template
            setName('');
            setOriginalName(null);
            setDescription('');
            setTags('');
            setNodeCount(undefined);
            setElementsJson('[]');
        }
    }, [isOpen, templateData]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave({
            name,
            description,
            tags: tags.split(',').map(t => t.trim()).filter(Boolean),
            nodeCount,
            elementsJson
        }, originalName, categoryKey);
    };

    if (!isOpen) return null;

    return (
        <div 
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={onClose}
        >
            <div 
                className="bg-white rounded-lg shadow-xl w-full max-w-2xl transform transition-transform"
                onClick={(e) => e.stopPropagation()}
            >
                <form onSubmit={handleSubmit}>
                    <div className="p-6">
                        <h2 className="text-2xl font-bold mb-4">{originalName ? 'Edit Template' : 'Add New Template'}</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
                                <input type="text" id="name" value={name} onChange={e => setName(e.target.value)} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
                            </div>
                            <div>
                                <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description</label>
                                <input type="text" id="description" value={description} onChange={e => setDescription(e.target.value)} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
                            </div>
                             <div>
                                <label htmlFor="tags" className="block text-sm font-medium text-gray-700">Tags (comma-separated)</label>
                                <input type="text" id="tags" value={tags} onChange={e => setTags(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
                            </div>
                             <div>
                                <label htmlFor="nodeCount" className="block text-sm font-medium text-gray-700">Node Count (optional)</label>
                                <input type="number" id="nodeCount" value={nodeCount || ''} onChange={e => setNodeCount(e.target.value ? parseInt(e.target.value) : undefined)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
                            </div>
                        </div>
                        <div className="mt-4">
                            <label htmlFor="elementsJson" className="block text-sm font-medium text-gray-700">Elements JSON</label>
                            <textarea
                                id="elementsJson"
                                value={elementsJson}
                                onChange={e => setElementsJson(e.target.value)}
                                rows={12}
                                required
                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 font-mono text-xs focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                                placeholder="Paste an array of SlideElement objects here..."
                            />
                        </div>
                    </div>
                    <div className="bg-gray-50 px-6 py-3 flex justify-end space-x-3 rounded-b-lg">
                        <button type="button" onClick={onClose} className="px-4 py-2 bg-white text-gray-700 rounded-md border border-gray-300 hover:bg-gray-50 font-semibold">
                            Cancel
                        </button>
                         <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 font-semibold">
                            Save Template
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default TemplateEditorForm;