import React, { useState } from 'react';
import { SparklesIcon, SendIcon } from './Icons';

interface PromptInputProps {
    onSubmit: (prompt: string) => void;
    isLoading: boolean;
}

const PromptInput: React.FC<PromptInputProps> = ({ onSubmit, isLoading }) => {
    const [prompt, setPrompt] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (prompt.trim() && !isLoading) {
            onSubmit(prompt);
            setPrompt('');
        }
    };

    return (
        <footer className="bg-white border-t border-gray-200 p-4">
            <form onSubmit={handleSubmit} className="max-w-4xl mx-auto">
                <div className="relative">
                    <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                         <SparklesIcon className="w-5 h-5 text-gray-400" />
                    </div>
                    <input
                        type="text"
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        disabled={isLoading}
                        placeholder="Message Copilot... e.g., 'Create a pitch deck for a new AI startup'"
                        className="w-full bg-gray-100 border border-gray-300 rounded-full py-3 pl-11 pr-14 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow"
                    />
                    <button
                        type="submit"
                        disabled={isLoading || !prompt.trim()}
                        className="absolute inset-y-0 right-0 flex items-center justify-center w-12 h-full text-white bg-blue-600 rounded-full transform transition-all duration-200 hover:bg-blue-500 disabled:bg-gray-400 disabled:cursor-not-allowed"
                        aria-label="Generate deck"
                    >
                        <SendIcon className="w-5 h-5"/>
                    </button>
                </div>
            </form>
        </footer>
    );
};

export default PromptInput;