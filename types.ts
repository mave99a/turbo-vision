export interface WindowState {
  id: string;
  title: string;
  x: number;
  y: number;
  width: number;
  height: number; // If 0, auto height
  zIndex: number;
  component: React.ReactNode;
  isModal?: boolean;
  isResizable?: boolean;
}

export type AppId = 'about' | 'puzzle' | 'calculator' | 'ai-term' | 'calendar';

export interface MenuItem {
  label: string;
  hotkey?: string;
  action?: () => void;
  items?: MenuItem[];
}