import React, { useState, useEffect, useRef } from 'react';
import { MenuBar } from './components/MenuBar';
import { TuiWindow } from './components/TuiWindow';
import { WindowState, AppId } from './types';

// Apps
import { AboutApp } from './apps/About';
import { PuzzleApp } from './apps/Puzzle';
import { AiChatApp } from './apps/AiChat';
import { CalculatorApp } from './apps/Calculator';

// Constants
const STATUS_BAR_TEXT = "F1 Help  Alt-X Exit  Alt-F3 Close  F10 Menu";

export default function App() {
  const [windows, setWindows] = useState<WindowState[]>([]);
  const [activeWindowId, setActiveWindowId] = useState<string | null>(null);
  const [nextZIndex, setNextZIndex] = useState(10);
  
  // Dragging State
  const dragRef = useRef<{ id: string, startX: number, startY: number, initialX: number, initialY: number } | null>(null);

  const openApp = (appId: AppId) => {
    const existing = windows.find(w => w.id === appId);
    if (existing) {
      focusWindow(appId);
      return;
    }

    let component: React.ReactNode;
    let title = 'Untitled';
    let width = 400;
    let height = 300;

    switch (appId) {
      case 'about':
        title = 'About';
        component = <AboutApp onClose={() => closeWindow(appId)} />;
        width = 320;
        height = 220;
        break;
      case 'puzzle':
        title = 'Puzzle';
        component = <PuzzleApp />;
        width = 300;
        height = 380;
        break;
      case 'calculator':
        title = 'Pocket Calculator';
        component = <CalculatorApp />;
        width = 280;
        height = 320;
        break;
      case 'ai-term':
        title = 'AI Terminal';
        component = <AiChatApp />;
        width = 500;
        height = 400;
        break;
      default:
        return;
    }

    // Cascade position
    const offset = windows.length * 20;
    const newWindow: WindowState = {
      id: appId,
      title,
      x: 100 + offset,
      y: 80 + offset,
      width,
      height,
      zIndex: nextZIndex,
      component
    };

    setWindows([...windows, newWindow]);
    setActiveWindowId(appId);
    setNextZIndex(prev => prev + 1);
  };

  const closeWindow = (id: string) => {
    setWindows(prev => prev.filter(w => w.id !== id));
    if (activeWindowId === id) {
      setActiveWindowId(null);
    }
  };

  const focusWindow = (id: string) => {
    setActiveWindowId(id);
    setWindows(prev => prev.map(w => {
      if (w.id === id) {
        return { ...w, zIndex: nextZIndex };
      }
      return w;
    }));
    setNextZIndex(prev => prev + 1);
  };

  const handleDragStart = (e: React.MouseEvent, id: string) => {
    const win = windows.find(w => w.id === id);
    if (!win) return;
    
    focusWindow(id);
    dragRef.current = {
      id,
      startX: e.clientX,
      startY: e.clientY,
      initialX: win.x,
      initialY: win.y
    };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!dragRef.current) return;

    const { id, startX, startY, initialX, initialY } = dragRef.current;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;

    setWindows(prev => prev.map(w => {
      if (w.id === id) {
        return { ...w, x: initialX + dx, y: initialY + dy };
      }
      return w;
    }));
  };

  const handleMouseUp = () => {
    dragRef.current = null;
  };

  // Initialize with About screen
  useEffect(() => {
    openApp('about');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div 
      className="h-screen w-screen flex flex-col font-mono text-sm overflow-hidden tui-pattern select-none"
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
    >
      <MenuBar 
        onOpenApp={openApp} 
        onCloseAll={() => setWindows([])}
      />

      {/* Desktop Area */}
      <div className="flex-1 relative overflow-hidden">
        {/* Background ASCII Text (Optional decoration like original Turbo C++) */}
        <div className="absolute inset-0 pointer-events-none opacity-20 text-white/20 text-[10px] overflow-hidden whitespace-pre font-mono z-0 p-4 hidden md:block">
             {/* Just some noise to look like code in background */}
             {Array(40).fill("void interrupt (*oldhandler)(...); // Turbo Vision Memory Dump\n").join('')}
        </div>

        {windows.map(win => (
          <TuiWindow
            key={win.id}
            windowData={win}
            isActive={activeWindowId === win.id}
            onClose={closeWindow}
            onFocus={focusWindow}
            onDragStart={handleDragStart}
          />
        ))}
      </div>

      {/* Status Bar */}
      <div className="bg-tui-gray text-black px-4 py-1 text-sm font-bold border-t-2 border-black flex justify-between relative z-50">
        <span>{STATUS_BAR_TEXT}</span>
        <span className="hidden sm:block">RAM: 640K</span>
      </div>
    </div>
  );
}