import React from 'react';
import { SparklesIcon } from './Icons';

const Placeholder: React.FC = () => {
    return (
        <div className="flex flex-col items-center justify-center h-full text-center text-gray-500">
            <SparklesIcon className="w-16 h-16 text-blue-500 mb-4" />
            <h2 className="text-2xl font-bold text-gray-800">Welcome to the AI Deck Creator</h2>
            <p className="mt-2 max-w-md">
                Describe the presentation you want to create in the message box below, and watch the magic happen.
            </p>
        </div>
    );
};

export default Placeholder;