import type { TemplateLibrary, SlideElement } from '../types';
import {
  CalendarIcon, ClockIcon, RoadmapIcon, ChatBubbleIcon, ChartBarIcon,
  BoltIcon, LightBulbIcon, DocumentTextIcon, CoffeeIcon, HeartIcon
} from '../components/Icons';
import { getUniqueId } from './utils';

const createTextElement = (
  overrides: Partial<SlideElement> & { style: Partial<SlideElement['style']> }
): SlideElement => {
  return {
    id: getUniqueId(),
    type: 'text',
    content: 'Placeholder Text',
    style: {
      top: 10,
      left: 10,
      width: 80,
      height: 15,
      color: '#333333',
      fontSize: 24,
      textAlign: 'left',
      ...overrides.style,
    },
    ...overrides,
  };
};

export const templates: TemplateLibrary = {
  title: {
    name: 'Title Slide',
    icon: DocumentTextIcon,
    templates: [
      {
        name: 'Classic Title',
        description: 'A large, centered title.',
        tags: ['intro', 'cover', 'start'],
        elements: [
          createTextElement({
            content: 'Presentation Title',
            style: { top: 35, left: 10, width: 80, height: 15, fontSize: 64, fontWeight: 'bold', textAlign: 'center' },
          }),
          createTextElement({
            content: 'Subtitle or author name',
            style: { top: 55, left: 10, width: 80, height: 10, fontSize: 24, textAlign: 'center' },
          }),
        ],
      },
      {
        name: 'Section Header',
        description: 'A bold slide to divide sections.',
        tags: ['divider', 'section'],
        elements: [
          createTextElement({
            content: 'Section Title',
            style: { top: 40, left: 8, width: 84, height: 20, fontSize: 56, fontWeight: 'bold', textAlign: 'left' },
          }),
        ],
      },
    ],
  },
  agenda: {
    name: 'Agenda',
    icon: CalendarIcon,
    templates: [
      {
        name: 'Simple Agenda',
        description: 'List of topics to be covered.',
        tags: ['agenda', 'topics', 'list'],
        nodeCount: 4,
        elements: [
          createTextElement({ content: 'Agenda', style: { top: 8, left: 8, width: 84, height: 15, fontSize: 48, fontWeight: 'bold' } }),
          createTextElement({ content: '1. Introduction', style: { top: 30, left: 8, width: 84, height: 10, fontSize: 24 } }),
          createTextElement({ content: '2. Main Topic A', style: { top: 42, left: 8, width: 84, height: 10, fontSize: 24 } }),
          createTextElement({ content: '3. Main Topic B', style: { top: 54, left: 8, width: 84, height: 10, fontSize: 24 } }),
          createTextElement({ content: '4. Conclusion & Q&A', style: { top: 66, left: 8, width: 84, height: 10, fontSize: 24 } }),
        ],
      },
    ],
  },
  timeline: {
    name: 'Timeline',
    icon: ClockIcon,
    templates: [
      {
        name: '3-Step Timeline',
        description: 'Show progress over three key dates.',
        tags: ['history', 'process', 'steps'],
        nodeCount: 3,
        elements: [
          createTextElement({ content: 'Project Timeline', style: { top: 8, left: 8, width: 84, height: 15, fontSize: 48, fontWeight: 'bold' } }),
          createTextElement({ content: 'Phase 1', style: { top: 30, left: 8, width: 25, height: 10, fontSize: 22, textAlign: 'center', fontWeight: 'bold' } }),
          createTextElement({ content: 'Phase 2', style: { top: 30, left: 37.5, width: 25, height: 10, fontSize: 22, textAlign: 'center', fontWeight: 'bold' } }),
          createTextElement({ content: 'Phase 3', style: { top: 30, left: 67, width: 25, height: 10, fontSize: 22, textAlign: 'center', fontWeight: 'bold' } }),
          createTextElement({ content: 'Description for the first phase.', style: { top: 42, left: 8, width: 25, height: 30, fontSize: 16, textAlign: 'center' } }),
          createTextElement({ content: 'Description for the second phase.', style: { top: 42, left: 37.5, width: 25, height: 30, fontSize: 16, textAlign: 'center' } }),
          createTextElement({ content: 'Description for the third phase.', style: { top: 42, left: 67, width: 25, height: 30, fontSize: 16, textAlign: 'center' } }),
        ],
      },
       {
        name: '5-Step Timeline',
        description: 'Detail a five-stage process.',
        tags: ['history', 'process', 'steps'],
        nodeCount: 5,
        elements: [
          createTextElement({ content: 'Detailed Timeline', style: { top: 5, left: 5, width: 90, height: 12, fontSize: 48, fontWeight: 'bold' } }),
          ...[...Array(5)].map((_, i) => createTextElement({
            content: `Step ${i+1}`,
            style: { top: 25, left: 5 + i * 18, width: 16, height: 10, fontSize: 20, textAlign: 'center', fontWeight: 'bold' }
          })),
           ...[...Array(5)].map((_, i) => createTextElement({
            content: `Details about step number ${i+1}.`,
            style: { top: 38, left: 5 + i * 18, width: 16, height: 40, fontSize: 14, textAlign: 'center' }
          }))
        ],
      },
    ],
  },
  roadmap: {
    name: 'Roadmap',
    icon: RoadmapIcon,
    templates: [
      {
        name: '4-Phase Roadmap',
        description: 'Outline four major project phases.',
        tags: ['planning', 'strategy', 'future'],
        nodeCount: 4,
        elements: [
          createTextElement({ content: 'Product Roadmap', style: { top: 8, left: 8, width: 84, height: 15, fontSize: 48, fontWeight: 'bold' } }),
           ...[...Array(4)].map((_, i) => createTextElement({
            content: `Q${i+1} 2024`,
            style: { top: 30, left: 8 + i * 22, width: 20, height: 10, fontSize: 22, textAlign: 'center', fontWeight: 'bold' }
          })),
           ...[...Array(4)].map((_, i) => createTextElement({
            content: `• Key goal 1\n• Key goal 2`,
            style: { top: 42, left: 8 + i * 22, width: 20, height: 40, fontSize: 16, textAlign: 'left' }
          }))
        ],
      },
    ],
  },
  testimonial: {
    name: 'Testimonial Slides',
    icon: ChatBubbleIcon,
    templates: [
      {
        name: 'Quote Slide',
        description: 'Highlight a powerful customer quote.',
        tags: ['quote', 'customer', 'social proof'],
        elements: [
          createTextElement({
            content: '"This product changed my life. It\'s the best investment I\'ve ever made!"',
            style: { top: 25, left: 10, width: 80, height: 50, fontSize: 36, fontStyle: 'italic', textAlign: 'center' },
          }),
           createTextElement({
            content: '- Happy Customer, CEO of Company',
            style: { top: 70, left: 10, width: 80, height: 10, fontSize: 20, textAlign: 'right' },
          }),
        ],
      },
    ],
  },
  prosCons: {
    name: 'Pros & Cons',
    icon: ChartBarIcon,
    templates: [
      {
        name: 'Two Columns',
        description: 'Compare advantages and disadvantages.',
        tags: ['comparison', 'list', 'pros', 'cons'],
        elements: [
           createTextElement({ content: 'Pros & Cons', style: { top: 8, left: 8, width: 84, height: 15, fontSize: 48, fontWeight: 'bold' } }),
           createTextElement({ content: 'Pros', style: { top: 25, left: 8, width: 40, height: 10, fontSize: 28, fontWeight: 'bold', color: '#22c55e' } }),
           createTextElement({ content: 'Cons', style: { top: 25, left: 52, width: 40, height: 10, fontSize: 28, fontWeight: 'bold', color: '#ef4444' } }),
          createTextElement({ content: '• Advantage 1\n• Advantage 2\n• Advantage 3', style: { top: 38, left: 8, width: 40, height: 50, fontSize: 18 } }),
          createTextElement({ content: '• Disadvantage 1\n• Disadvantage 2\n• Disadvantage 3', style: { top: 38, left: 52, width: 40, height: 50, fontSize: 18 } }),
        ],
      },
    ],
  },
  features: {
      name: 'Features & Benefits',
      icon: BoltIcon,
      templates: [
          {
            name: '3-Feature Highlight',
            description: 'Showcase three key features.',
            tags: ['features', 'product', 'benefits'],
            nodeCount: 3,
            elements: [
                createTextElement({ content: 'Key Features', style: { top: 8, left: 8, width: 84, height: 15, fontSize: 48, fontWeight: 'bold' } }),
                ...[...Array(3)].map((_, i) => createTextElement({ content: `Feature ${i+1}`, style: { top: 30, left: 8 + i * 30, width: 25, height: 10, fontSize: 22, fontWeight: 'bold' } })),
                ...[...Array(3)].map((_, i) => createTextElement({ content: 'Explain the benefit of this amazing feature here.', style: { top: 42, left: 8 + i * 30, width: 25, height: 40, fontSize: 16 } })),
            ]
          }
      ]
  },
  problemSolution: {
    name: 'Problem Solution',
    icon: LightBulbIcon,
    templates: [
       {
        name: 'Problem/Solution Layout',
        description: 'State a problem and present your solution.',
        tags: ['problem', 'solution', 'pitch'],
        elements: [
          createTextElement({ content: 'The Problem', style: { top: 15, left: 8, width: 40, height: 10, fontSize: 32, fontWeight: 'bold' } }),
          createTextElement({ content: 'A clear and concise description of the pain point you are addressing for your customers.', style: { top: 28, left: 8, width: 40, height: 50, fontSize: 18 } }),
          createTextElement({ content: 'Our Solution', style: { top: 15, left: 52, width: 40, height: 10, fontSize: 32, fontWeight: 'bold' } }),
          createTextElement({ content: 'How your product or service elegantly solves the problem described on the left.', style: { top: 28, left: 52, width: 40, height: 50, fontSize: 18 } }),
        ],
      },
    ]
  },
  closing: {
    name: 'Closing Slides',
    icon: HeartIcon,
    templates: [
      {
        name: 'Thank You',
        description: 'A simple, elegant closing slide.',
        tags: ['thank you', 'end', 'contact'],
        elements: [
          createTextElement({ content: 'Thank You', style: { top: 35, left: 10, width: 80, height: 20, fontSize: 64, fontWeight: 'bold', textAlign: 'center' } }),
          createTextElement({ content: 'yourname@example.com | www.example.com', style: { top: 55, left: 10, width: 80, height: 10, fontSize: 22, textAlign: 'center' } }),
        ],
      },
      {
        name: 'Break Slide',
        description: 'For a short break during the presentation.',
        tags: ['break', 'coffee', 'pause'],
        elements: [
           createTextElement({ content: 'Coffee Break', style: { top: 35, left: 10, width: 80, height: 20, fontSize: 56, fontWeight: 'bold', textAlign: 'center' } }),
           createTextElement({ content: 'We\'ll be back in 15 minutes', style: { top: 55, left: 10, width: 80, height: 10, fontSize: 22, textAlign: 'center' } }),
        ],
      },
    ],
  },
   general: {
    name: 'General Content',
    icon: DocumentTextIcon,
    templates: [
      {
        name: 'Title and Content',
        description: 'A standard title and body slide.',
        tags: ['general', 'content', 'list'],
        elements: [
          createTextElement({ content: 'Slide Title', style: { top: 8, left: 8, width: 84, height: 15, fontSize: 48, fontWeight: 'bold' } }),
          createTextElement({ content: '• Point one\n• Point two\n• Point three', style: { top: 30, left: 8, width: 84, height: 60, fontSize: 22 } }),
        ],
      },
      {
        name: 'Two Columns',
        description: 'Content side-by-side.',
        tags: ['general', 'comparison', 'columns'],
        elements: [
           createTextElement({ content: 'Slide Title', style: { top: 8, left: 8, width: 84, height: 15, fontSize: 48, fontWeight: 'bold' } }),
          createTextElement({ content: '• Left column content', style: { top: 30, left: 8, width: 40, height: 60, fontSize: 18 } }),
          createTextElement({ content: '• Right column content', style: { top: 30, left: 52, width: 40, height: 60, fontSize: 18 } }),
        ],
      },
      {
        name: 'Blank',
        description: 'Start with a clean slate.',
        tags: ['blank', 'empty', 'custom'],
        elements: [],
      },
    ],
  }
};