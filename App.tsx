import React, { useState, useCallback, useRef, useMemo } from 'react';
import type { Slide, SlideElement, Deck, ChatMessage, AddElementType, SlideTemplate, Theme, ColorPalette, DeckPlan } from './types';
import { generateDeck, refineDeck, planDeck, generateSlideContentForTemplate, generateSlideWithAutoLayout, reapplyTemplate } from './services/geminiService';
import MessagingPanel from './components/MessagingPanel';
import Workspace from './components/Workspace';
import LoadingOverlay from './components/LoadingOverlay';
import Modal from './components/Modal';
import Header from './components/Header';
import TemplateSelector from './components/TemplateSelector';
import ThemeSelector from './components/ThemeSelector';
import ColorSelector from './components/ColorSelector';
import { getTemplates } from './lib/templateManager';
import { getUniqueId } from './lib/utils';

type ModalType = 'collage-maker' | 'word-cloud';
type TemplateSelectorMode = {
  isOpen: boolean;
  targetSlideIndex?: number; // undefined for new slide, number for existing slide
}
type GenerationState = 'idle' | 'planning' | 'confirming' | 'generating' | 'editing' | 'awaiting_template' | 'awaiting_layout_choice';

const stripHtml = (html: string | undefined): string => {
    if (!html) return "";
    const doc = new DOMParser().parseFromString(html, 'text/html');
    return doc.body.textContent || "";
};

interface AppProps {
  onNavigateToAdmin: () => void;
}

const App: React.FC<AppProps> = ({ onNavigateToAdmin }) => {
  const [slides, setSlides] = useState<Slide[]>([]);
  const [history, setHistory] = useState<Slide[][]>([[]]);
  const [historyIndex, setHistoryIndex] = useState<number>(0);
  const [currentSlideIndex, setCurrentSlideIndex] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedElementId, setSelectedElementId] = useState<string | null>(null);
  const [activeModal, setActiveModal] = useState<ModalType | null>(null);
  const [templateSelector, setTemplateSelector] = useState<TemplateSelectorMode>({ isOpen: false });
  const [isThemeSelectorOpen, setThemeSelectorOpen] = useState(false);
  const [isColorSelectorOpen, setColorSelectorOpen] = useState(false);
  const [isDownloading, setIsDownloading] = useState<boolean>(false);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [templates] = useState(() => getTemplates());
  const allTemplates = useMemo(() => Object.values(templates).flatMap(category => category.templates), [templates]);
  const [generationState, setGenerationState] = useState<GenerationState>('idle');
  const [pendingPlan, setPendingPlan] = useState<DeckPlan | null>(null);

  const [messageHistory, setMessageHistory] = useState<ChatMessage[]>([
    { role: 'model', text: "Hello! Describe the presentation you'd like me to create." }
  ]);

  const updateSlidesWithHistory = useCallback((newSlides: Slide[]) => {
      setSlides(newSlides);

      // Slice history to remove any 'redo' states if we've undone
      const newHistory = history.slice(0, historyIndex + 1);
      
      // Add the new state
      newHistory.push(newSlides);

      setHistory(newHistory);
      setHistoryIndex(newHistory.length - 1);
  }, [history, historyIndex]);

  const handleUndo = useCallback(() => {
    if (historyIndex > 0) {
        const newIndex = historyIndex - 1;
        setHistoryIndex(newIndex);
        setSlides(history[newIndex]);
        setMessageHistory(prev => [...prev, { role: 'model', text: "Okay, I've undone the last change." }]);
    } else {
        setMessageHistory(prev => [...prev, { role: 'model', text: "There's nothing to undo." }]);
    }
    setIsLoading(false); // Ensure spinner is off
  }, [history, historyIndex]);


  const handleConfirmPlan = useCallback(async () => {
    if (!pendingPlan) return;

    setMessageHistory(prev => [...prev, { role: 'user', text: "Looks good, create it!" }]);
    setIsLoading(true);
    setError(null);
    setGenerationState('generating');

    try {
        const responseDeck = await generateDeck(pendingPlan.userPrompt, pendingPlan);
        updateSlidesWithHistory(responseDeck.slides);
        setCurrentSlideIndex(0);
        setPendingPlan(null);
        setGenerationState('editing');
        setMessageHistory(prev => [...prev, { role: 'model', text: "Great! I've created the first draft for you. What would you like to change or add?" }]);
    } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
        setError(errorMessage);
        setMessageHistory(prev => [...prev, { role: 'model', text: `I encountered an error: ${errorMessage}` }]);
        setGenerationState('idle');
    } finally {
        setIsLoading(false);
    }
  }, [pendingPlan, updateSlidesWithHistory]);

  const handleAutoSelectLayout = useCallback(async () => {
    if (!pendingPlan) return;

    setMessageHistory(prev => [...prev, { role: 'user', text: "Auto-select layout." }]);
    setIsLoading(true);
    setError(null);
    setGenerationState('generating');

    try {
        const newSlide = await generateSlideWithAutoLayout(pendingPlan, allTemplates);
        
        const insertAtIndex = currentSlideIndex + 1;
        const newSlides = [...slides.slice(0, insertAtIndex), newSlide, ...slides.slice(insertAtIndex)];
        updateSlidesWithHistory(newSlides);
        setCurrentSlideIndex(insertAtIndex);

        setPendingPlan(null);
        setGenerationState('editing');
        setMessageHistory(prev => [...prev, { role: 'model', text: "I've created a draft for this slide. Let me know if you'd like to add more details or make any changes." }]);
    } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
        setError(errorMessage);
        setMessageHistory(prev => [...prev, { role: 'model', text: `I encountered an error: ${errorMessage}` }]);
        setGenerationState(slides.length > 0 ? 'editing' : 'idle');
    } finally {
        setIsLoading(false);
    }
  }, [pendingPlan, slides, currentSlideIndex, allTemplates, updateSlidesWithHistory]);

  const handleManualSelectLayout = useCallback(() => {
    setMessageHistory(prev => [...prev, { role: 'user', text: "I'll choose the layout." }]);
    setGenerationState('awaiting_template');
    setTemplateSelector({ isOpen: true, targetSlideIndex: undefined });
  }, []);


  const handleSendMessage = useCallback(async (prompt: string) => {
    setMessageHistory(prev => [...prev, { role: 'user', text: prompt }]);
    setIsLoading(true);
    setError(null);
    setSelectedElementId(null);
    
    // Handle conversational undo
    if (prompt.trim().toLowerCase().match(/^(undo|revert|go back)/)) {
        handleUndo();
        return;
    }

    try {
      // If idle, or editing but slides are cleared, start a new plan
      if (generationState === 'idle' || (generationState === 'editing' && slides.length === 0)) {
        setGenerationState('planning');
        const plan = await planDeck(prompt);
        
        if (plan.type === 'deck') {
          setPendingPlan(plan);
          setGenerationState('confirming');
          const planText = `I can create a ${plan.type} for you titled "${plan.title}". Here's the outline I'm thinking of:\n\n${plan.outline.map(item => `• ${item}`).join('\n')}\n\nDoes this look right? You can suggest changes or I can go ahead and create it.`;
          setMessageHistory(prev => [...prev, { role: 'model', text: planText, plan }]);
        } else { // It's a single slide request
          setPendingPlan(plan);
          setGenerationState('awaiting_layout_choice');
          setMessageHistory(prev => [...prev, { role: 'model', text: `Sure, I can create a slide for "${plan.title}". I can automatically pick the best layout for you, or you can choose one yourself.` }]);
          setIsLoading(false); // Wait for user choice
          return; // Exit early
        }
      
      // If confirming, user is providing feedback on the plan
      } else if (generationState === 'confirming' && pendingPlan) {
        setGenerationState('planning');
        const plan = await planDeck(pendingPlan.userPrompt, pendingPlan, prompt);
        setPendingPlan(plan);
        setGenerationState('confirming');
        const planText = `Okay, how about this revised plan for "${plan.title}":\n\n${plan.outline.map(item => `• ${item}`).join('\n')}\n\nShall I proceed?`;
        setMessageHistory(prev => [...prev, { role: 'model', text: planText, plan }]);

      // Otherwise, we are editing an existing deck
      } else {
        const currentDeck: Deck = { slides };
        const responseDeck = await refineDeck(prompt, currentDeck, currentSlideIndex, allTemplates);
        
        // Handle AI-triggered actions first
        if (responseDeck.action) {
          switch (responseDeck.action.type) {
            case 'PROMPT_FOR_LAYOUT_CHOICE':
              const topic = responseDeck.action.topic || 'the requested topic';
              const tempPlan: DeckPlan = { type: 'slide', title: topic, outline: [topic], userPrompt: prompt };
              setPendingPlan(tempPlan);
              setGenerationState('awaiting_layout_choice');
              setMessageHistory(prev => [...prev, { role: 'model', text: `Sure, I can create a slide about "${topic}". I can automatically pick the best layout for you, or you can choose one yourself.` }]);
              setIsLoading(false);
              return; // Exit early
            case 'SHOW_TEMPLATE_SELECTOR':
              const targetIndex = responseDeck.action.targetSlideIndex ?? currentSlideIndex;
              setTemplateSelector({ isOpen: true, targetSlideIndex: targetIndex });
              break;
            case 'ADD_SLIDE':
               setTemplateSelector({ isOpen: true, targetSlideIndex: undefined });
               break;
          }
        }
        
        updateSlidesWithHistory(responseDeck.slides);
        const responseText = responseDeck.responseMessage || "Done! I've updated the presentation for you. What's next?";
        setMessageHistory(prev => [...prev, { role: 'model', text: responseText }]);
        setGenerationState('editing');
      }

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(errorMessage);
      setMessageHistory(prev => [...prev, { role: 'model', text: `I encountered an error: ${errorMessage}` }]);
      setGenerationState(slides.length > 0 ? 'editing' : 'idle');
    } finally {
      setIsLoading(false);
    }
  }, [slides, currentSlideIndex, generationState, pendingPlan, handleUndo, updateSlidesWithHistory, allTemplates]);

  const handleUpdateElement = (updatedElement: SlideElement) => {
    setSlides(prevSlides => prevSlides.map(slide => {
      const elementIndex = slide.elements.findIndex(el => el.id === updatedElement.id);
      if (elementIndex > -1) {
        const newElements = [...slide.elements];
        newElements[elementIndex] = updatedElement;
        return { ...slide, elements: newElements };
      }
      return slide;
    }));
  };
  
  const handleAddElement = (type: AddElementType, options?: { shapeType?: 'rectangle' | 'ellipse' | 'triangle' }) => {
    if (slides.length === 0) return;

    let newElement: SlideElement;
    const baseId = getUniqueId();

    if (type === 'text') {
        newElement = {
            id: baseId, type: 'text', content: 'New Text Box',
            style: { top: 30, left: 35, width: 30, height: 10, fontSize: 18, color: '#000000', fontFamily: 'Inter' },
        };
    } else if (type === 'shape' && options?.shapeType) {
        newElement = {
            id: baseId, type: 'shape', shapeType: options.shapeType,
            style: { top: 30, left: 35, width: 30, height: 20, backgroundColor: '#cccccc' },
        };
    } else {
        return;
    }

    const newSlides = [...slides];
    const slideToUpdate = newSlides[currentSlideIndex];
    newSlides[currentSlideIndex] = {
        ...slideToUpdate,
        elements: [...slideToUpdate.elements, newElement],
    };
    
    updateSlidesWithHistory(newSlides);
    setSelectedElementId(newElement.id);
  };

  const handleDeleteSlide = (slideId: string) => {
    const newSlides = slides.filter((slide) => slide.id !== slideId);
    updateSlidesWithHistory(newSlides);
    setSelectedElementId(null);
    if (currentSlideIndex >= newSlides.length) {
      setCurrentSlideIndex(Math.max(0, newSlides.length - 1));
    }
    if (newSlides.length === 0) {
        setGenerationState('idle');
        setMessageHistory(prev => [...prev, { role: 'model', text: "Looks like you've cleared the deck. What would you like to create next?"}]);
    }
  };

  const handleReorderElement = (elementId: string, direction: 'front' | 'back' | 'forward' | 'backward') => {
    const slideToUpdate = slides[currentSlideIndex];
    if (!slideToUpdate) return;
    
    const elements = [...slideToUpdate.elements];
    const index = elements.findIndex(el => el.id === elementId);
    if (index === -1) return;

    const [element] = elements.splice(index, 1);

    switch (direction) {
        case 'front': elements.push(element); break;
        case 'back': elements.unshift(element); break;
        case 'forward': elements.splice(Math.min(index + 1, elements.length), 0, element); break;
        case 'backward': elements.splice(Math.max(index - 1, 0), 0, element); break;
    }

    const newSlides = [...slides];
    newSlides[currentSlideIndex] = { ...slideToUpdate, elements: elements };
    updateSlidesWithHistory(newSlides);
  };

  const handleActiveSlideChange = (index: number) => {
    if (index !== currentSlideIndex) {
      setCurrentSlideIndex(index);
      setSelectedElementId(null);
    }
  };

  const handleApplyTemplate = useCallback(async (template: SlideTemplate) => {
    setTemplateSelector({ isOpen: false });
    setIsLoading(true);
    setError(null);

    // Handle AI-driven single slide creation for a NEW slide
    if (generationState === 'awaiting_template' && pendingPlan) {
        try {
            const newSlide = await generateSlideContentForTemplate(pendingPlan, template);
            const insertAtIndex = currentSlideIndex + 1;
            const newSlides = [...slides.slice(0, insertAtIndex), newSlide, ...slides.slice(insertAtIndex)];
            
            updateSlidesWithHistory(newSlides);
            setCurrentSlideIndex(insertAtIndex);
            setPendingPlan(null);
            setGenerationState('editing');
            setMessageHistory(prev => [...prev, { role: 'model', text: "Here is the slide you requested. What's next?" }]);
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
            setError(errorMessage);
            setMessageHistory(prev => [...prev, { role: 'model', text: `I encountered an error: ${errorMessage}` }]);
            setGenerationState(slides.length > 0 ? 'editing' : 'idle');
        } finally {
            setIsLoading(false);
        }
        return; // Exit early
    }

    // Handle manual template application (for existing or new slides)
    try {
        const { targetSlideIndex } = templateSelector;
        let newSlides;

        if (targetSlideIndex === undefined) { // Add new blank slide with selected template
            const templateElements = template.elements;
            const newElements = templateElements.map(el => ({ ...el, id: getUniqueId() }));
            const newSlide: Slide = { id: getUniqueId(), elements: newElements, backgroundColor: '#FFFFFF' };
            const insertAtIndex = currentSlideIndex + 1;
            newSlides = [...slides.slice(0, insertAtIndex), newSlide, ...slides.slice(insertAtIndex)];
            setCurrentSlideIndex(insertAtIndex);
            setMessageHistory(prev => [...prev, { role: 'model', text: "I've added a new slide with that layout." }]);
        } else { // Change existing slide layout and port content
            const oldSlide = slides[targetSlideIndex];
            if (!oldSlide) throw new Error("Could not find the slide to update.");
            
            const repopulatedSlide = await reapplyTemplate(oldSlide, template);

            newSlides = [...slides];
            // Preserve the original slide's ID and background color, but use the new elements from the AI
            newSlides[targetSlideIndex] = { 
                ...repopulatedSlide, 
                id: oldSlide.id, 
                backgroundColor: oldSlide.backgroundColor || '#FFFFFF' 
            };
            setMessageHistory(prev => [...prev, { role: 'model', text: "Okay, I've updated the layout and moved your content over."}]);
        }
        updateSlidesWithHistory(newSlides);
        setSelectedElementId(null);
    } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
        setError(errorMessage);
        setMessageHistory(prev => [...prev, { role: 'model', text: `I encountered an error: ${errorMessage}` }]);
    } finally {
        setIsLoading(false);
    }
  }, [generationState, pendingPlan, slides, currentSlideIndex, templateSelector, updateSlidesWithHistory]);

  const handleApplyTheme = (theme: Theme) => {
    const newSlides = slides.map(slide => {
        const newElements = slide.elements.map(el => {
            if (el.type === 'text') {
                const isTitle = (el.style.fontSize || 0) >= 40;
                return {
                    ...el,
                    style: {
                        ...el.style,
                        fontFamily: isTitle ? theme.fonts.title : theme.fonts.body,
                        color: isTitle ? theme.styles.titleColor : theme.styles.bodyColor,
                    }
                };
            }
            if (el.type === 'shape') {
                 return {
                    ...el,
                    style: {
                        ...el.style,
                        backgroundColor: theme.styles.accentColor,
                    }
                };
            }
            return el;
        });
        return { ...slide, elements: newElements, backgroundColor: theme.styles.backgroundColor };
    });
    updateSlidesWithHistory(newSlides);
    setThemeSelectorOpen(false);
  };

  const handleApplyColorPalette = (palette: ColorPalette) => {
    const newSlides = slides.map(slide => {
        const newElements = slide.elements.map(el => {
            if (el.type === 'text') {
                const isTitle = (el.style.fontSize || 0) >= 40;
                return {
                    ...el,
                    style: {
                        ...el.style,
                        color: isTitle ? palette.colors.primary : palette.colors.text,
                    }
                };
            }
             if (el.type === 'shape') {
                 return {
                    ...el,
                    style: {
                        ...el.style,
                        backgroundColor: palette.colors.accent,
                    }
                };
            }
            return el;
        });
        return { ...slide, elements: newElements, backgroundColor: palette.colors.background };
    });
    updateSlidesWithHistory(newSlides);
    setColorSelectorOpen(false);
  };

  const handleDownloadPDF = useCallback(async () => {
    if (slides.length === 0 || !slideRefs.current) return;
    setIsDownloading(true);
    setError(null);

    try {
        const { jsPDF } = (window as any).jspdf;
        const html2canvas = (window as any).html2canvas;
        
        if (!jsPDF || !html2canvas) {
            throw new Error("PDF generation library not loaded. Please try again.");
        }

        const pdf = new jsPDF({
            orientation: 'landscape',
            unit: 'px',
            format: [1280, 720],
            putOnlyUsedFonts: true,
            floatPrecision: 16
        });
        
        for (let i = 0; i < slideRefs.current.length; i++) {
            const slideEl = slideRefs.current[i];
            if (slideEl) {
                await new Promise(resolve => setTimeout(resolve, 50));

                const canvas = await html2canvas(slideEl, {
                    scale: 2,
                    useCORS: true,
                    allowTaint: true,
                    backgroundColor: slides[i].backgroundColor || '#FFFFFF',
                });

                const imgData = canvas.toDataURL('image/png');
                if (i > 0) {
                    pdf.addPage([1280, 720], 'landscape');
                }
                pdf.addImage(imgData, 'PNG', 0, 0, 1280, 720);
            }
        }
        
        pdf.save('presentation.pdf');
    } catch (e: any) {
        console.error("Error generating PDF:", e);
        setError(`Could not generate PDF. ${e.message || 'An unknown error occurred.'}`);
    } finally {
        setIsDownloading(false);
    }
  }, [slides]);

  const handleDownloadPPTX = useCallback(async (fileName: string = 'presentation.pptx') => {
    if (slides.length === 0) return;
    setIsDownloading(true);
    setError(null);

    try {
        const PptxGenJS = (window as any).PptxGenJS;
        if (!PptxGenJS) {
            throw new Error("PPTX generation library not loaded. Please try again.");
        }

        const pptx = new PptxGenJS();
        pptx.layout = 'LAYOUT_16x9';

        slides.forEach(slide => {
            const pptxSlide = pptx.addSlide();
            pptxSlide.background = { color: (slide.backgroundColor || '#FFFFFF').substring(1) };
            
            slide.elements.forEach(el => {
                const options: any = {
                    x: `${el.style.left}%`,
                    y: `${el.style.top}%`,
                    w: `${el.style.width}%`,
                    h: `${el.style.height}%`,
                };
                
                if (el.type === 'text') {
                    options.color = (el.style.color || '#000000').substring(1);
                    options.fontFace = el.style.fontFamily || 'Inter';
                    options.fontSize = el.style.fontSize || 18;
                    options.bold = el.style.fontWeight === 'bold';
                    options.italic = el.style.fontStyle === 'italic';
                    options.underline = el.style.textDecoration === 'underline';
                    options.align = el.style.textAlign || 'left';
                    options.valign = 'middle';
                    
                    if (el.content && el.content.trim()) {
                        const textContent = stripHtml(el.content);
                        if (textContent) {
                           pptxSlide.addText(textContent, options);
                        }
                    }
                } else if (el.type === 'shape') {
                     options.fill = { color: (el.style.backgroundColor || '#cccccc').substring(1) };
                     
                     let shapeType;
                     switch(el.shapeType) {
                        case 'rectangle': shapeType = pptx.shapes.RECTANGLE; break;
                        case 'ellipse': shapeType = pptx.shapes.OVAL; break;
                        case 'triangle': shapeType = pptx.shapes.ISOSCELES_TRIANGLE; break;
                        default: shapeType = pptx.shapes.RECTANGLE;
                     }
                     pptxSlide.addShape(shapeType, options);
                }
            });
        });
        
        await pptx.writeFile({ fileName });

    } catch(e: any) {
        console.error("Error generating PPTX:", e);
        setError(`Could not generate PPTX. ${e.message || 'There might be an issue with the slide content.'}`);
    } finally {
        setIsDownloading(false);
    }
  }, [slides]);

  const handleOpenInGoogleSlides = useCallback(async () => {
    await handleDownloadPPTX('presentation-for-google-slides.pptx');
    alert("Your presentation has been downloaded as a PPTX file.\n\nPlease open Google Slides, create a new presentation, and use 'File > Import slides' to upload it.");
  }, [handleDownloadPPTX]);


  const openModal = (modalType: ModalType) => setActiveModal(modalType);
  const ModalContent = () => {
    switch(activeModal) {
      case 'collage-maker': return <div><h2 className="text-xl font-bold mb-4">Collage Maker</h2><p>This feature is coming soon!</p></div>;
      case 'word-cloud': return <div><h2 className="text-xl font-bold mb-4">Word Cloud Generator</h2><p>This feature is coming soon!</p></div>;
      default: return null;
    }
  }

  const currentSlide = slides[currentSlideIndex];
  const selectedElement = currentSlide?.elements.find(el => el.id === selectedElementId);

  return (
    <>
      <div className="flex flex-col h-screen font-sans bg-gray-100 text-gray-900">
        <Header 
          onOpenThemeSelector={() => setThemeSelectorOpen(true)}
          onOpenColorSelector={() => setColorSelectorOpen(true)}
          onDownloadPDF={handleDownloadPDF}
          onDownloadPPTX={handleDownloadPPTX}
          onOpenInGoogleSlides={handleOpenInGoogleSlides}
          isDownloading={isDownloading}
          onUndo={handleUndo}
          isUndoDisabled={historyIndex <= 0}
        />
        
        <div className="flex flex-1 min-h-0 relative">
          {isLoading && slides.length === 0 && <LoadingOverlay />}
          
          <MessagingPanel 
            messages={messageHistory}
            onSubmit={handleSendMessage} 
            isLoading={isLoading} 
            onNavigateToAdmin={onNavigateToAdmin}
            onConfirmPlan={handleConfirmPlan}
            isConfirming={generationState === 'confirming'}
            generationState={generationState}
            onAutoSelectLayout={handleAutoSelectLayout}
            onManualSelectLayout={handleManualSelectLayout}
          />

          <Workspace
            slides={slides}
            currentSlideIndex={currentSlideIndex}
            selectedElement={selectedElement}
            selectedElementId={selectedElementId}
            onSelectElement={setSelectedElementId}
            onUpdateElement={handleUpdateElement}
            onActiveSlideChange={handleActiveSlideChange}
            onDeleteSlide={handleDeleteSlide}
            onAddElement={handleAddElement}
            onReorderElement={handleReorderElement}
            onOpenModal={openModal}
            error={error}
            isLoading={isLoading && slides.length > 0}
            slideRefs={slideRefs}
          />
        </div>
      </div>
      <Modal isOpen={!!activeModal} onClose={() => setActiveModal(null)}>
          <ModalContent />
      </Modal>
      <TemplateSelector 
        isOpen={templateSelector.isOpen}
        onClose={() => setTemplateSelector({ isOpen: false })}
        onSelectTemplate={handleApplyTemplate}
        templates={templates}
      />
      <ThemeSelector
        isOpen={isThemeSelectorOpen}
        onClose={() => setThemeSelectorOpen(false)}
        onSelectTheme={handleApplyTheme}
      />
      <ColorSelector
        isOpen={isColorSelectorOpen}
        onClose={() => setColorSelectorOpen(false)}
        onSelectColorPalette={handleApplyColorPalette}
      />
    </>
  );
};

export default App;