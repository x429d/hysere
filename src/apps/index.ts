import { type App } from '../types';
import About from './About';
import Notepad from './Notepad';
import Terminal from './Terminal';
import Calculator from './Calculator';
import Settings from './Settings';
import ViteApp from './ViteApp';
import ReactApp from './ReactApp';

export const apps: App[] = [
  {
    id: 'terminal',
    title: 'Terminal',
    description: 'Interactive Hysere command shell',
    icon: '/icons/terminal.svg',
    component: Terminal,
    defaultSize: {
      width: 620,
      height: 400,
    },
    minSize: {
      width: 360,
      height: 240,
    },
  },
  {
    id: 'notepad',
    title: 'Notepad',
    description: 'Local auto-saved text editor',
    icon: '/icons/notepad.svg',
    component: Notepad,
    defaultSize: {
      width: 520,
      height: 440,
    },
    minSize: {
      width: 320,
      height: 240,
    },
  },
  {
    id: 'calculator',
    title: 'Calculator',
    description: 'Arithmetic calculator with keyboard input',
    icon: '/icons/calculator.svg',
    component: Calculator,
    defaultSize: {
      width: 300,
      height: 410,
    },
    minSize: {
      width: 260,
      height: 360,
    },
  },
  {
    id: 'settings',
    title: 'Settings',
    description: 'Wallpapers, accent colors, and desktop grid',
    icon: '/icons/settings.svg',
    component: Settings,
    defaultSize: {
      width: 460,
      height: 500,
    },
    minSize: {
      width: 360,
      height: 360,
    },
  },
  {
    id: 'about',
    title: 'About',
    description: 'System information and version details',
    icon: '/icons/info.svg',
    component: About,
    defaultSize: {
      width: 440,
      height: 390,
    },
  },
  {
    id: 'react',
    title: 'React App',
    description: 'React 19 interactive sandbox',
    icon: '/icons/react.svg',
    component: ReactApp,
    defaultSize: {
      width: 380,
      height: 320,
    },
  },
  {
    id: 'vite',
    title: 'Vite App',
    description: 'Vite environment and bundler info',
    icon: '/icons/vite.svg',
    component: ViteApp,
    defaultSize: {
      width: 380,
      height: 320,
    },
  },
];
