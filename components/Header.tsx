
import React, { useState, useRef, useEffect } from 'react';
import { 
    ComputerDesktopIcon, DownloadIcon,
    ThemeIcon, ColorPaletteIcon, ChevronDownIcon,
    PdfFileIcon, PptxFileIcon, GoogleSlidesIcon,
    ArrowUturnLeftIcon
} from './Icons';

interface HeaderProps {
    onOpenThemeSelector: () => void;
    onOpenColorSelector: () => void;
    onDownloadPDF: () => void;
    onDownloadPPTX: () => void;
    onOpenInGoogleSlides: () => void;
    isDownloading: boolean;
    onUndo: () => void;
    isUndoDisabled: boolean;
}

const Header: React.FC<HeaderProps> = ({ 
    onOpenThemeSelector, 
    onOpenColorSelector,
    onDownloadPDF,
    onDownloadPPTX,
    onOpenInGoogleSlides,
    isDownloading,
    onUndo,
    isUndoDisabled
}) => {
    const [isDownloadMenuOpen, setDownloadMenuOpen] = useState(false);
    const downloadMenuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (downloadMenuRef.current && !downloadMenuRef.current.contains(event.target as Node)) {
                setDownloadMenuOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <header className="flex items-center justify-between p-3 border-b border-gray-200 bg-white shadow-sm z-40">
            <div className="flex items-center">
                 <ComputerDesktopIcon className="w-6 h-6 mr-2 text-blue-600" />
                 <h1 className="text-lg font-semibold">AI Deck Creator</h1>
            </div>

            <div className="flex items-center space-x-2">
                 <button 
                    onClick={onUndo} 
                    disabled={isUndoDisabled}
                    className="p-2 rounded-md hover:bg-gray-100 disabled:text-gray-300 disabled:cursor-not-allowed" 
                    title="Undo last action"
                 >
                    <ArrowUturnLeftIcon className="w-5 h-5 text-gray-600" />
                 </button>
                 <button onClick={onOpenThemeSelector} className="p-2 rounded-md hover:bg-gray-100" title="Change Theme">
                    <ThemeIcon className="w-5 h-5 text-gray-600" />
                 </button>
                 <button onClick={onOpenColorSelector} className="p-2 rounded-md hover:bg-gray-100" title="Change Colors">
                    <ColorPaletteIcon className="w-5 h-5 text-gray-600" />
                 </button>
                 <div className="h-6 w-px bg-gray-200 mx-1"></div>
                 <div className="relative" ref={downloadMenuRef}>
                    <button
                        onClick={() => setDownloadMenuOpen(!isDownloadMenuOpen)}
                        disabled={isDownloading}
                        className="flex items-center bg-blue-600 text-white font-semibold px-4 py-2 rounded-lg hover:bg-blue-500 transition-colors text-sm disabled:bg-gray-400"
                    >
                        {isDownloading ? (
                            <>
                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Exporting...
                            </>
                        ) : (
                            <>
                                <DownloadIcon className="w-5 h-5 mr-2" />
                                Export
                                <ChevronDownIcon className="w-4 h-4 ml-2" />
                            </>
                        )}
                    </button>
                    {isDownloadMenuOpen && (
                        <div className="absolute top-full right-0 mt-2 w-64 bg-white rounded-md shadow-lg border border-gray-200 z-50 overflow-hidden animate-fade-in-fast">
                            <ul>
                                <li>
                                    <button onClick={() => { onDownloadPDF(); setDownloadMenuOpen(false); }} className="w-full text-left flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-gray-100 transition-colors">
                                        <PdfFileIcon className="w-5 h-5 mr-3 text-red-500" /> Download as PDF
                                    </button>
                                </li>
                                <li>
                                    <button onClick={() => { onDownloadPPTX(); setDownloadMenuOpen(false); }} className="w-full text-left flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-gray-100 transition-colors">
                                        <PptxFileIcon className="w-5 h-5 mr-3 text-orange-500" /> Download as PPTX
                                    </button>
                                </li>
                                <li>
                                    <button onClick={() => { onOpenInGoogleSlides(); setDownloadMenuOpen(false); }} className="w-full text-left flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-gray-100 transition-colors">
                                        <GoogleSlidesIcon className="w-5 h-5 mr-3 text-yellow-500" /> Open in Google Slides
                                    </button>
                                </li>
                            </ul>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Header;