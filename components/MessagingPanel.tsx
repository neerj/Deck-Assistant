import React, { useState, useRef, useEffect } from 'react';
import type { ChatMessage, GenerationState } from '../types';
import { SparklesIcon, SendIcon } from './Icons';

interface MessagingPanelProps {
    messages: ChatMessage[];
    onSubmit: (prompt: string) => void;
    isLoading: boolean;
    onNavigateToAdmin: () => void;
    onConfirmPlan: () => void;
    isConfirming: boolean;
    generationState: GenerationState;
    onAutoSelectLayout: () => void;
    onManualSelectLayout: () => void;
}

const MessagingPanel: React.FC<MessagingPanelProps> = ({ 
    messages, 
    onSubmit, 
    isLoading, 
    onNavigateToAdmin, 
    onConfirmPlan, 
    isConfirming,
    generationState,
    onAutoSelectLayout,
    onManualSelectLayout
}) => {
    const [prompt, setPrompt] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isLoading]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (prompt.trim() && !isLoading) {
            onSubmit(prompt);
            setPrompt('');
        }
    };

    const latestMessage = messages[messages.length - 1];
    const showConfirmation = isConfirming && latestMessage?.role === 'model' && latestMessage.plan;
    const showLayoutChoice = generationState === 'awaiting_layout_choice' && latestMessage?.role === 'model';

    return (
        <aside className="w-80 bg-white p-4 border-r border-gray-200 flex flex-col">
            <header className="mb-4">
                <h2 className="text-xl font-bold text-gray-800">AI Copilot</h2>
                <p className="text-sm text-gray-500">
                    {messages.length > 1 
                        ? "Refine your deck or ask for new slides." 
                        : "Describe the presentation you want to create."
                    }
                </p>
            </header>
            
            <div className="flex-1 overflow-y-auto pr-2 space-y-4">
                {messages.map((message, index) => (
                    <div key={index} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-xs md:max-w-sm rounded-lg px-4 py-2 text-sm whitespace-pre-wrap ${
                            message.role === 'user' 
                                ? 'bg-blue-600 text-white' 
                                : 'bg-gray-200 text-gray-800'
                        }`}>
                            {message.text}
                        </div>
                    </div>
                ))}
                {isLoading && (
                    <div className="flex justify-start">
                         <div className="bg-gray-200 text-gray-500 rounded-lg px-4 py-2 text-sm italic">
                            Copilot is typing...
                        </div>
                    </div>
                )}
                 <div ref={messagesEndRef} />
            </div>

            {showConfirmation && !isLoading && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                    <button
                        onClick={onConfirmPlan}
                        className="w-full bg-green-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-green-500 transition-colors text-sm"
                    >
                        Looks good, create it!
                    </button>
                    <p className="text-xs text-gray-500 text-center mt-2">Or, suggest changes in the input below.</p>
                </div>
            )}

            {showLayoutChoice && !isLoading && (
                <div className="mt-4 pt-4 border-t border-gray-200 space-y-2">
                    <button
                        onClick={onAutoSelectLayout}
                        className="w-full bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-500 transition-colors text-sm flex items-center justify-center space-x-2"
                    >
                        <SparklesIcon className="w-4 h-4" />
                        <span>Auto-select layout</span>
                    </button>
                    <button
                        onClick={onManualSelectLayout}
                        className="w-full bg-gray-200 text-gray-800 font-semibold py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors text-sm"
                    >
                        Choose layout manually
                    </button>
                </div>
            )}

            <div className="mt-4">
                <form onSubmit={handleSubmit}>
                    <div className="relative">
                         <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                             <SparklesIcon className="w-5 h-5 text-gray-400" />
                        </div>
                        <input
                            type="text"
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            disabled={isLoading || generationState === 'awaiting_layout_choice'}
                            placeholder={
                                isConfirming ? "e.g., Add a slide about costs" :
                                generationState === 'awaiting_layout_choice' ? "Make a choice above" :
                                "e.g., Add a slide about our team"
                            }
                            className="w-full bg-gray-100 border border-gray-300 rounded-full py-3 pl-11 pr-14 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow disabled:bg-gray-200"
                        />
                        <button
                            type="submit"
                            disabled={isLoading || !prompt.trim() || generationState === 'awaiting_layout_choice'}
                            className="absolute inset-y-0 right-0 flex items-center justify-center w-12 h-full text-white bg-blue-600 rounded-full transform transition-all duration-200 hover:bg-blue-500 disabled:bg-gray-400 disabled:cursor-not-allowed"
                            aria-label="Send message"
                        >
                            <SendIcon className="w-5 h-5"/>
                        </button>
                    </div>
                </form>
            </div>
            <footer className="mt-4 text-center">
                <button onClick={onNavigateToAdmin} className="text-xs text-gray-400 hover:text-gray-600 transition-colors" aria-label="Go to template admin panel">
                    Template Admin
                </button>
            </footer>
        </aside>
    );
};

export default MessagingPanel;