import React from 'react';
import { WindowState } from '../types';

interface TuiWindowProps {
  windowData: WindowState;
  isActive: boolean;
  onClose: (id: string) => void;
  onFocus: (id: string) => void;
  onDragStart: (e: React.MouseEvent, id: string) => void;
}

export const TuiWindow: React.FC<TuiWindowProps> = ({
  windowData,
  isActive,
  onClose,
  onFocus,
  onDragStart,
}) => {
  // Frame Styles
  const borderColor = isActive ? 'border-tui-white' : 'border-tui-gray';
  const shadowClass = isActive ? 'shadow-retro' : 'shadow-retro-sm';
  
  // Double border simulation using Tailwind utilities is tricky, 
  // so we use a thick border with an inner ring effect or just nested divs.
  // Turbo Vision often used double line chars ╔═╗. We will use CSS double borders.

  return (
    <div
      className={`absolute flex flex-col bg-tui-bg ${shadowClass}`}
      style={{
        left: windowData.x,
        top: windowData.y,
        width: windowData.width,
        height: windowData.height || 'auto',
        zIndex: windowData.zIndex,
        borderStyle: 'double',
        borderWidth: '4px',
        borderColor: isActive ? '#FFFFFF' : '#888888',
      }}
      onMouseDown={(e) => {
        // Focus on mouse down
        onFocus(windowData.id);
      }}
    >
      {/* Title Bar */}
      <div
        className={`
          flex items-center justify-between px-2 py-0.5 cursor-move select-none
          ${isActive ? 'bg-tui-white text-black' : 'bg-tui-gray text-gray-600'}
        `}
        onMouseDown={(e) => onDragStart(e, windowData.id)}
      >
        {/* Close Box */}
        <div
          className="mr-2 cursor-pointer hover:text-tui-red font-bold"
          onClick={(e) => {
            e.stopPropagation();
            onClose(windowData.id);
          }}
        >
          [<span className={isActive ? 'text-tui-green' : ''}>■</span>]
        </div>

        {/* Title */}
        <div className="font-bold truncate mx-2 font-mono tracking-wide uppercase">
           {isActive ? `≡ ${windowData.title} ≡` : windowData.title}
        </div>

        {/* Resize/Maximize Box (Visual only) */}
        <div className="ml-2 font-bold">[<span className="text-tui-blue">▲</span>]</div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-hidden relative p-1 font-mono text-black">
        <div className="h-full w-full overflow-auto border border-gray-500 p-2 bg-tui-bg">
           {windowData.component}
        </div>
      </div>
    </div>
  );
};