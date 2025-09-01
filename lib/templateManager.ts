import type { TemplateLibrary, TemplateCategory } from '../types';
import { templates as defaultTemplates } from './templates';

const STORAGE_KEY = 'ai-deck-templates';

// A type for the library without non-serializable icons
type StorableTemplateLibrary = Record<string, Omit<TemplateCategory, 'icon'>>;

/**
 * Retrieves the template library, prioritizing data from localStorage and falling back to defaults.
 */
export const getTemplates = (): TemplateLibrary => {
    try {
        const storedData = localStorage.getItem(STORAGE_KEY);
        if (storedData) {
            const storableLibrary: StorableTemplateLibrary = JSON.parse(storedData);
            const inMemoryLibrary: TemplateLibrary = {};
            
            // Restore the library with icons from the default set
            for (const key in defaultTemplates) {
                if (storableLibrary[key]) {
                    inMemoryLibrary[key] = {
                        ...storableLibrary[key],
                        icon: defaultTemplates[key].icon,
                    };
                } else {
                    // if a default category is not in storage, add it.
                    inMemoryLibrary[key] = defaultTemplates[key];
                }
            }
            // Add any new categories from defaults that might not be in storage
             for (const key in defaultTemplates) {
                if (!inMemoryLibrary[key]) {
                    inMemoryLibrary[key] = defaultTemplates[key];
                }
            }
            return inMemoryLibrary;
        }
    } catch (error) {
        console.error("Failed to load templates from localStorage, falling back to defaults.", error);
    }
    // Fallback to default templates
    return defaultTemplates;
};

/**
 * Saves the provided template library to localStorage after stripping non-serializable icons.
 */
export const saveTemplates = (library: TemplateLibrary): void => {
    try {
        const storableLibrary: StorableTemplateLibrary = {};
        
        // Create a storable version without icons
        for (const key in library) {
            const { icon, ...rest } = library[key];
            storableLibrary[key] = rest;
        }
        
        localStorage.setItem(STORAGE_KEY, JSON.stringify(storableLibrary));
    } catch (error) {
        console.error("Failed to save templates to localStorage", error);
    }
};

/**
 * Removes the custom templates from localStorage, allowing the app to fall back to defaults.
 */
export const resetTemplates = (): void => {
    try {
        localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
        console.error("Failed to reset templates in localStorage", error);
    }
};
