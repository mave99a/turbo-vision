import React from 'react';
import { TuiButton } from '../components/TuiButton';

interface AboutProps {
  onClose: () => void;
}

export const AboutApp: React.FC<AboutProps> = ({ onClose }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full space-y-6 p-4 text-center">
      <div className="border-t-2 border-b-2 border-black w-full py-2 mb-2">
        <h1 className="text-2xl font-bold uppercase tracking-widest">Turbo Vision Web</h1>
        <p className="text-xs mt-1">React + TypeScript + Tailwind</p>
      </div>
      
      <div className="space-y-1 text-sm font-bold">
        <p>Version 1.0.0</p>
        <p>Copyright (c) 2024</p>
        <p>Borland International Tribute</p>
      </div>

      <div className="pt-4">
         <TuiButton label="OK" variant="success" onClick={onClose} />
      </div>
    </div>
  );
};