import React from 'react';

interface TuiButtonProps {
  label: string;
  onClick?: () => void;
  variant?: 'default' | 'success' | 'danger';
  className?: string;
}

export const TuiButton: React.FC<TuiButtonProps> = ({ label, onClick, variant = 'default', className = '' }) => {
  let bgClass = 'bg-tui-gray';
  let textClass = 'text-black';
  const shadowClass = 'shadow-[4px_4px_0px_0px_rgba(0,0,0,0.5)]';

  if (variant === 'success') {
    bgClass = 'bg-[#00A800]'; // Classic Borland Green
    textClass = 'text-black font-bold';
  } else if (variant === 'danger') {
    bgClass = 'bg-tui-red';
    textClass = 'text-white';
  }

  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        onClick?.();
      }}
      className={`
        ${bgClass} ${textClass} ${shadowClass}
        px-6 py-1 font-mono text-sm border border-black active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-transform
        ${className}
      `}
    >
      <span className="drop-shadow-sm">{label}</span>
    </button>
  );
};