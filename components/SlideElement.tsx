import React, { useCallback } from 'react';
import type { SlideElement } from '../types';

interface SlideElementProps {
    element: SlideElement;
    isSelected: boolean;
    onSelect: (id: string) => void;
    onUpdate: (updatedElement: SlideElement) => void;
}

const SlideElementComponent: React.FC<SlideElementProps> = ({ element, isSelected, onSelect, onUpdate }) => {
    
    const handleMouseDown = useCallback((e: React.MouseEvent<HTMLDivElement>, action: 'drag' | 'resize', cursor?: string) => {
        e.preventDefault();
        e.stopPropagation();

        const slideContainer = (e.target as HTMLElement).closest('[data-slide-background="true"]');
        if (!slideContainer) return;
        const slideRect = slideContainer.getBoundingClientRect();

        const startX = e.clientX;
        const startY = e.clientY;
        const startTop = element.style.top;
        const startLeft = element.style.left;
        const startWidth = element.style.width;
        const startHeight = element.style.height;

        const handleMouseMove = (moveEvent: MouseEvent) => {
            const dx = (moveEvent.clientX - startX) / slideRect.width * 100;
            const dy = (moveEvent.clientY - startY) / slideRect.height * 100;
            let newStyle = { ...element.style };

            if (action === 'drag') {
                newStyle.top = startTop + dy;
                newStyle.left = startLeft + dx;
            } else if (action === 'resize' && cursor) {
                 if (cursor.includes('s')) newStyle.height = startHeight + dy;
                 if (cursor.includes('n')) {
                    newStyle.height = startHeight - dy;
                    newStyle.top = startTop + dy;
                 }
                 if (cursor.includes('e')) newStyle.width = startWidth + dx;
                 if (cursor.includes('w')) {
                    newStyle.width = startWidth - dx;
                    newStyle.left = startLeft + dx;
                 }
            }
            // Clamp values to prevent element from going off-canvas
            newStyle.top = Math.max(0, Math.min(100 - newStyle.height, newStyle.top));
            newStyle.left = Math.max(0, Math.min(100 - newStyle.width, newStyle.left));
            newStyle.width = Math.max(5, newStyle.width);
            newStyle.height = Math.max(5, newStyle.height);

            onUpdate({ ...element, style: newStyle });
        };

        const handleMouseUp = () => {
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseup', handleMouseUp);
        };

        document.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseup', handleMouseUp);

    }, [element, onUpdate]);

    const containerStyle: React.CSSProperties = {
        position: 'absolute',
        top: `${element.style.top}%`,
        left: `${element.style.left}%`,
        width: `${element.style.width}%`,
        height: `${element.style.height}%`,
        cursor: isSelected ? 'move' : 'pointer',
        boxSizing: 'border-box',
    };

    const elementStyle: React.CSSProperties = {
        width: '100%',
        height: '100%',
        backgroundColor: element.style.backgroundColor || 'transparent',
        color: element.style.color || '#000000',
        fontSize: element.style.fontSize ? `${element.style.fontSize}px` : '16px',
        fontWeight: element.style.fontWeight || 'normal',
        fontStyle: element.style.fontStyle || 'normal',
        textDecoration: element.style.textDecoration || 'none',
        textAlign: element.style.textAlign || 'left',
        boxSizing: 'border-box',
        display: 'flex',
        alignItems: 'center',
        justifyContent: element.style.textAlign || 'left',
    };
    
    if (element.type === 'shape') {
        if (element.shapeType === 'ellipse') {
            elementStyle.borderRadius = '50%';
        } else if (element.shapeType === 'triangle') {
            elementStyle.backgroundColor = 'transparent';
            elementStyle.borderLeft = '50% solid transparent';
            elementStyle.borderRight = '50% solid transparent';
            elementStyle.borderBottom = `100% solid ${element.style.backgroundColor || '#cccccc'}`;
            elementStyle.width = '100%';
            elementStyle.height = '100%';
        }
    }
    
    const handleTextChange = (e: React.FocusEvent<HTMLDivElement>) => {
        onUpdate({ ...element, content: e.currentTarget.innerHTML || '' });
    };

    const handleClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        onSelect(element.id);
    };

    const handleElementMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
        e.stopPropagation();
        onSelect(element.id);
        if (isSelected) {
            handleMouseDown(e, 'drag');
        }
    }

    const resizeHandles = ['nw', 'n', 'ne', 'w', 'e', 'sw', 's', 'se'];

    return (
        <div style={containerStyle} onClick={handleClick} onMouseDown={handleElementMouseDown} className={isSelected ? 'outline outline-2 outline-blue-500 outline-offset-2' : 'hover:outline outline-1 outline-blue-300/50'}>
            {element.type === 'text' ? (
                <div
                    contentEditable={isSelected}
                    suppressContentEditableWarning={true}
                    onBlur={handleTextChange}
                    style={elementStyle}
                    className="outline-none p-2"
                    dangerouslySetInnerHTML={{ __html: element.content || ''}}
                />
            ) : (
                <div style={elementStyle}></div>
            )}
            {isSelected && resizeHandles.map(handle => (
                <div
                    key={handle}
                    onMouseDown={(e) => handleMouseDown(e, 'resize', handle)}
                    className={`absolute w-3 h-3 bg-white border border-blue-500 rounded-full`}
                    style={{
                        top: handle.includes('n') ? '-6px' : handle.includes('s') ? 'calc(100% - 6px)' : 'calc(50% - 6px)',
                        left: handle.includes('w') ? '-6px' : handle.includes('e') ? 'calc(100% - 6px)' : 'calc(50% - 6px)',
                        cursor: `${handle}-resize`
                    }}
                />
            ))}
        </div>
    );
};

export default SlideElementComponent;