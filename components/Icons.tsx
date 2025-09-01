import React from 'react';

type IconProps = React.SVGProps<SVGSVGElement>;

const IconWrapper: React.FC<IconProps> = ({ children, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
    {...props}
  >
    {children}
  </svg>
);

// General Icons
export const ComputerDesktopIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6Z" /><path strokeLinecap="round" strokeLinejoin="round" d="M14 16v4h-4v-4m-4 0h12" /></IconWrapper>
);
export const SparklesIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.75 12.75h.008v.008h-.008v-.008ZM12 21h.008v.008H12V21Zm-7.5 0h.008v.008H4.5V21Z" /></IconWrapper>
);
export const SendIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L6 12Zm0 0h7.5" /></IconWrapper>
);
export const TrashIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props}><path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" /></IconWrapper>
);
export const ArrowUturnLeftIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M9 15 3 9m0 0 6-6M3 9h12a6 6 0 0 1 0 12h-3" /></IconWrapper>
);

// Toolbar Icons
export const BoldIcon: React.FC<IconProps> = (props) => <IconWrapper {...props} strokeWidth={2.2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 4h8a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z M6 12h9a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z" /></IconWrapper>;
export const ItalicIcon: React.FC<IconProps> = (props) => <IconWrapper {...props} strokeWidth={2.2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 4h-9M14 20H5M15 4l-6 16" /></IconWrapper>;
export const UnderlineIcon: React.FC<IconProps> = (props) => <IconWrapper {...props} strokeWidth={2.2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 3v7a6 6 0 0 0 6 6 6 6 0 0 0 6-6V3" /><path d="M4 21h16" /></IconWrapper>;
export const AlignLeftIcon: React.FC<IconProps> = (props) => <IconWrapper {...props} strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12" /></IconWrapper>;
export const AlignCenterIcon: React.FC<IconProps> = (props) => <IconWrapper {...props} strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" /></IconWrapper>;
export const AlignRightIcon: React.FC<IconProps> = (props) => <IconWrapper {...props} strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" /></IconWrapper>;
export const TextColorIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props} strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 0 0-5.78 1.128 2.25 2.25 0 0 1-2.475 2.118 2.25 2.25 0 0 1-2.475-2.118c0-.926.39-1.788 1.026-2.403.738-1.178 1.944-2.583 3.483-4.125a25.334 25.334 0 0 0 5.78-8.917c.552-1.42.923-2.903 1.128-4.426.205-1.523.41-3.046.615-4.569a1 1 0 0 1 1.94.498c-.205 1.523-.41 3.046-.615 4.569a27.143 27.143 0 0 1-1.128 4.426 23.332 23.332 0 0 1-5.78 8.917c-1.539 1.542-2.745 2.947-3.483 4.125-.636.615-1.026 1.477-1.026 2.403 0 1.164.936 2.118 2.099 2.118.618 0 1.18-.21 1.624-.572a3.003 3.003 0 0 0 2.376-2.658 3 3 0 0 0-5.78-1.128Z" />
    <path d="M21.75 12.75a.75.75 0 0 1-.75.75H3a.75.75 0 0 1 0-1.5h18a.75.75 0 0 1 .75.75Z" fill="currentColor" />
  </IconWrapper>
);
export const FillColorIcon: React.FC<IconProps> = (props) => (
 <IconWrapper {...props} strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="m15.75 10.5 4.72-4.72a.75.75 0 0 1 1.28.53v11.38a.75.75 0 0 1-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25h-9A2.25 2.25 0 0 0 2.25 7.5v9A2.25 2.25 0 0 0 4.5 18.75Z" />
  </IconWrapper>
);

// Layering Icons
export const LayerToFrontIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 8.25V6ZM13.5 15.75A2.25 2.25 0 0 1 15.75 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z" />
  </IconWrapper>
);
export const LayerToBackIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6A2.25 2.25 0 0 1 15.75 3.75h2.25A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25A2.25 2.25 0 0 1 13.5 8.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 8.25 20.25H6A2.25 2.25 0 0 1 3.75 18v-2.25Z" />
  </IconWrapper>
);
export const LayerForwardIcon: React.FC<IconProps> = (props) => <IconWrapper {...props}><path strokeLinecap="round" strokeLinejoin="round" d="m4.5 15.75 7.5-7.5 7.5 7.5" /></IconWrapper>;
export const LayerBackwardIcon: React.FC<IconProps> = (props) => <IconWrapper {...props}><path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" /></IconWrapper>;

// Add Element Panel Icons
export const ObjectsIcon: React.FC<IconProps> = (props) => <IconWrapper {...props}><path strokeLinecap="round" strokeLinejoin="round" d="m21 7.5-9-5.25L3 7.5m18 0-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25m0 0v9l9-5.25M3 7.5v9l9 5.25" /></IconWrapper>;
export const ShapesIcon: React.FC<IconProps> = (props) => <IconWrapper {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75v4.5m0-4.5h-4.5m4.5 0L15 9m5.25 11.25v-4.5m0 4.5h-4.5m4.5 0L15 15" /></IconWrapper>;
export const TextIcon: React.FC<IconProps> = (props) => <IconWrapper {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M4 7V4h16v3M9 20h6M12 4v16" /></IconWrapper>;

// Shape Icons
export const RectangleIcon: React.FC<IconProps> = (props) => <IconWrapper {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5v10.5H3.75z" /></IconWrapper>;
export const EllipseIcon: React.FC<IconProps> = (props) => <IconWrapper {...props}><path d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" /></IconWrapper>;
export const TriangleIcon: React.FC<IconProps> = (props) => <IconWrapper {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /></IconWrapper>;

// Slide Controls Icons
export const AddElementIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v6m3-3H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" /></IconWrapper>
);
export const ChangeLayoutIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 8.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 8.25 20.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25A2.25 2.25 0 0 1 13.5 8.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25h-2.25a2.25 2.25 0 0 1-2.25-2.25v-2.25Z" /></IconWrapper>
);

// Header Icons
export const AddSlideIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></IconWrapper>
);
export const DownloadIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" /></IconWrapper>
);
export const ThemeIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 0 0-5.78 1.128 2.25 2.25 0 0 1-2.475 2.118 2.25 2.25 0 0 1-2.475-2.118c0-.926.39-1.788 1.026-2.403.738-1.178 1.944-2.583 3.483-4.125a25.334 25.334 0 0 0 5.78-8.917c.552-1.42.923-2.903 1.128-4.426.205-1.523.41-3.046.615-4.569a1 1 0 0 1 1.94.498c-.205 1.523-.41 3.046-.615 4.569a27.143 27.143 0 0 1-1.128 4.426 23.332 23.332 0 0 1-5.78 8.917c-1.539 1.542-2.745 2.947-3.483 4.125-.636.615-1.026 1.477-1.026 2.403 0 1.164.936 2.118 2.099 2.118.618 0 1.18-.21 1.624-.572a3.003 3.003 0 0 0 2.376-2.658 3 3 0 0 0-5.78-1.128Z" /></IconWrapper>
);
export const ColorPaletteIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M12.75 3.03v.568c0 .334.148.65.405.864l1.068.89c.442.369.535 1.01.216 1.49l-.51.766a2.25 2.25 0 0 1-1.161.886l-.143.048c-1.171.39-1.966 1.39-1.966 2.599v.081c0 .281.216.509.486.509h.082c.269 0 .486-.228.486-.509v-.081c0-.814.653-1.487 1.487-1.487l.143-.048c.533-.178.849-.743.849-1.332l.51-.766c.318-.48.225-1.121-.216-1.49l-1.068-.89a1.125 1.125 0 0 1-.405-.864v-.568c0-1.299-1.05-2.349-2.349-2.349H15.1c-1.299 0-2.349 1.05-2.349 2.349Z" /></IconWrapper>
);
export const ChevronDownIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props}><path strokeLinecap="round" strokeLinejoin="round" d="m19.9 5.7-7.9 7.9-7.9-7.9" /></IconWrapper>
);
export const PdfFileIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" /></IconWrapper>
);
export const PptxFileIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m9.75 4.5-4.5 4.5m0-4.5v4.5h4.5m-4.5 0-2.625 2.625m-4.5-4.5-2.625 2.625" /></IconWrapper>
);
export const GoogleSlidesIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5V18a1.5 1.5 0 0 1-1.5 1.5H4.5A1.5 1.5 0 0 1 3 18V6A1.5 1.5 0 0 1 4.5 4.5h10.5a1.5 1.5 0 0 1 1.5 1.5v.105a1.5 1.5 0 0 0 1.395 1.395H21Z" /></IconWrapper>
);


// Sidebar and GuidelineDisplay Icons
export const PlusIcon: React.FC<IconProps> = (props) => (
  <IconWrapper {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></IconWrapper>
);

// Template Category Icons
export const CalendarIcon: React.FC<IconProps> = (props) => (
    <IconWrapper {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0h18M12 12.75h.008v.008H12v-.008Zm0 3h.008v.008H12v-.008Zm.008-3h.008v.008h-.008v-.008Zm-3 3h.008v.008h-.008v-.008Zm0-3h.008v.008h-.008v-.008Zm-3 3h.008v.008H9v-.008Zm0-3h.008v.008H9v-.008Zm6 3h.008v.008h-.008v-.008Z" /></IconWrapper>
);
export const ClockIcon: React.FC<IconProps> = (props) => (
    <IconWrapper {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" /></IconWrapper>
);
export const RoadmapIcon: React.FC<IconProps> = (props) => (
    <IconWrapper {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" /></IconWrapper>
);
export const ChatBubbleIcon: React.FC<IconProps> = (props) => (
    <IconWrapper {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.76 9.76 0 0 1-2.555-.337A5.972 5.972 0 0 1 5.41 20.97a5.969 5.969 0 0 1-.474-.065 4.48 4.48 0 0 0 .978-2.025c.09-.455.09-.934.09-1.423V12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25Z" /></IconWrapper>
);
export const ChartBarIcon: React.FC<IconProps> = (props) => (
    <IconWrapper {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" /></IconWrapper>
);
export const BoltIcon: React.FC<IconProps> = (props) => (
    <IconWrapper {...props}><path strokeLinecap="round" strokeLinejoin="round" d="m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z" /></IconWrapper>
);
export const LightBulbIcon: React.FC<IconProps> = (props) => (
    <IconWrapper {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M12 18a.75.75 0 0 0 .75-.75V11.318a6.375 6.375 0 0 0-3.32-5.462 1.125 1.125 0 0 0-1.312 1.958 3.84 3.84 0 0 1 .533 4.537 3.84 3.84 0 0 1-1.12 1.032.75.75 0 0 0-.549 1.106A5.25 5.25 0 0 0 12 18Z" /><path strokeLinecap="round" strokeLinejoin="round" d="M12 21a.75.75 0 0 1-.75-.75v-2.25a.75.75 0 0 1 1.5 0v2.25A.75.75 0 0 1 12 21Z" /></IconWrapper>
);
export const DocumentTextIcon: React.FC<IconProps> = (props) => (
    <IconWrapper {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5.586a1 1 0 0 1 .707.293l5.414 5.414a1 1 0 0 1 .293.707V19a2 2 0 0 1-2 2Z" /></IconWrapper>
);
export const CoffeeIcon: React.FC<IconProps> = (props) => (
    <IconWrapper {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 0 0 6 3.75v16.5a2.25 2.25 0 0 0 2.25 2.25h7.5A2.25 2.25 0 0 0 18 20.25V3.75a2.25 2.25 0 0 0-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" /></IconWrapper>
);
export const HeartIcon: React.FC<IconProps> = (props) => (
    <IconWrapper {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" /></IconWrapper>
);