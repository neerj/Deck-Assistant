
import type { Theme, ColorPalette } from '../types';

export const themes: Theme[] = [
  {
    name: 'Modern',
    fonts: { title: 'Poppins', body: 'Inter' },
    styles: {
      backgroundColor: '#FFFFFF',
      titleColor: '#111827',
      bodyColor: '#374151',
      accentColor: '#3B82F6',
    },
  },
  {
    name: 'Elegant',
    fonts: { title: 'Playfair Display', body: 'Lato' },
    styles: {
      backgroundColor: '#FDFBF6',
      titleColor: '#3A3A3A',
      bodyColor: '#5A5A5A',
      accentColor: '#A88B79',
    },
  },
  {
    name: 'Professional',
    fonts: { title: 'Roboto', body: 'Roboto' },
    styles: {
      backgroundColor: '#F8F9FA',
      titleColor: '#212529',
      bodyColor: '#495057',
      accentColor: '#007BFF',
    },
  },
  {
    name: 'Creative',
    fonts: { title: 'Montserrat', body: 'Lato' },
    styles: {
      backgroundColor: '#1E1E1E',
      titleColor: '#FFFFFF',
      bodyColor: '#E0E0E0',
      accentColor: '#BB86FC',
    },
  },
];

export const colorPalettes: ColorPalette[] = [
  {
    name: 'Corporate Blue',
    colors: {
      background: '#F0F4F8',
      text: '#334E68',
      primary: '#0062B2',
      secondary: '#107EBE',
      accent: '#29B6F6',
    },
  },
  {
    name: 'Warm Sunset',
    colors: {
      background: '#FFF4E6',
      text: '#5D4037',
      primary: '#FF7043',
      secondary: '#FFA726',
      accent: '#FFCA28',
    },
  },
  {
    name: 'Minty Fresh',
    colors: {
      background: '#F1F8F5',
      text: '#37474F',
      primary: '#00897B',
      secondary: '#4DB6AC',
      accent: '#81C784',
    },
  },
  {
    name: 'Monochrome',
    colors: {
      background: '#F5F5F5',
      text: '#212121',
      primary: '#424242',
      secondary: '#757575',
      accent: '#BDBDBD',
    },
  },
];
