import React from 'react';

export type FontWeight = 'normal' | 'bold';
export type FontStyle = 'normal' | 'italic';
export type TextDecoration = 'none' | 'underline';
export type TextAlign = 'left' | 'center' | 'right';

export interface ElementStyle {
  top: number; // %
  left: number; // %
  width: number; // %
  height: number; // %
  backgroundColor?: string;
  // Font properties
  color?: string;
  fontSize?: number; // px
  fontWeight?: FontWeight;
  fontStyle?: FontStyle;
  textDecoration?: TextDecoration;
  textAlign?: TextAlign;
  fontFamily?: string;
}

export interface SlideElement {
  id: string;
  type: 'text' | 'shape';
  content?: string;
  shapeType?: 'rectangle' | 'ellipse' | 'triangle';
  style: ElementStyle;
}

export interface Slide {
  id: string;
  elements: SlideElement[];
  backgroundColor?: string;
}

interface AiAction {
  type: 'SHOW_TEMPLATE_SELECTOR' | 'ADD_SLIDE' | 'PROMPT_FOR_LAYOUT_CHOICE';
  targetSlideIndex?: number;
  topic?: string;
}


export interface Deck {
  slides: Slide[];
  action?: AiAction;
  responseMessage?: string;
}

export interface DeckPlan {
  type: 'deck' | 'slide';
  title: string;
  outline: string[];
  userPrompt: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  plan?: DeckPlan;
}

export type AddElementType = 'text' | 'shape';

export type GenerationState = 'idle' | 'planning' | 'confirming' | 'generating' | 'editing' | 'awaiting_template' | 'awaiting_layout_choice';

export interface SlideTemplate {
  name: string;
  description: string;
  tags: string[];
  nodeCount?: number;
  elements: SlideElement[];
}

export interface TemplateCategory {
    name:string;
    icon: React.FC<React.SVGProps<SVGSVGElement>>;
    templates: SlideTemplate[];
}

export type TemplateLibrary = Record<string, TemplateCategory>;

export interface Theme {
  name: string;
  fonts: {
    title: string;
    body: string;
  };
  styles: {
    backgroundColor: string;
    titleColor: string;
    bodyColor: string;
    accentColor: string;
  };
}

export interface ColorPalette {
  name: string;
  colors: {
    background: string;
    text: string;
    primary: string;
    secondary: string;
    accent: string;
  };
}
