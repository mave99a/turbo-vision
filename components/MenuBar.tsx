import React, { useState } from 'react';
import { AppId } from '../types';

interface MenuBarProps {
  onOpenApp: (appId: AppId) => void;
  onCloseAll: () => void;
}

export const MenuBar: React.FC<MenuBarProps> = ({ onOpenApp, onCloseAll }) => {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  const menus = [
    { 
      label: '≡', 
      items: [
        { label: 'About', action: () => onOpenApp('about') },
        { label: 'Shutdown', action: () => window.location.reload() } // Simulates exit
      ] 
    },
    {
      label: 'Apps',
      items: [
        { label: 'Puzzle', action: () => onOpenApp('puzzle') },
        { label: 'Calculator', action: () => onOpenApp('calculator') },
        { label: 'AI Terminal', action: () => onOpenApp('ai-term') },
      ]
    },
    {
      label: 'Windows',
      items: [
        { label: 'Close All', action: onCloseAll },
        { label: 'Cascade', action: () => {} }, // Visual only for now
        { label: 'Tile', action: () => {} }, // Visual only for now
      ]
    }
  ];

  return (
    <div className="bg-tui-gray text-black h-7 flex items-center px-2 select-none relative z-50 border-b-2 border-black">
      {menus.map((menu) => (
        <div 
            key={menu.label}
            className="relative"
            onMouseEnter={() => activeMenu && setActiveMenu(menu.label)}
        >
          <div
            onClick={() => setActiveMenu(activeMenu === menu.label ? null : menu.label)}
            className={`
                px-3 py-1 cursor-pointer hover:bg-black hover:text-white transition-colors
                ${activeMenu === menu.label ? 'bg-black text-white' : ''}
            `}
          >
            <span className="font-bold first-letter:text-red-600 first-letter:underline">{menu.label}</span>
          </div>

          {/* Dropdown */}
          {activeMenu === menu.label && (
            <div className="absolute top-full left-0 bg-tui-bg border-2 border-white shadow-retro min-w-[160px] flex flex-col">
              {menu.items.map((item, idx) => (
                <div
                  key={idx}
                  onClick={() => {
                    item.action?.();
                    setActiveMenu(null);
                  }}
                  className="px-4 py-1 hover:bg-tui-green hover:text-black cursor-pointer text-sm font-mono"
                >
                  {item.label}
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
      <div className="ml-auto font-mono text-sm font-bold hidden sm:block">
        {new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
      </div>
      {/* Click outside closer */}
      {activeMenu && (
        <div className="fixed inset-0 z-[-1]" onClick={() => setActiveMenu(null)}></div>
      )}
    </div>
  );
};