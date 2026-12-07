import { createGlobalStyle } from 'styled-components';
import type { WallpaperId } from '../types';

export const WALLPAPERS: Record<
  WallpaperId,
  { name: string; preview: string; background: string }
> = {
  obsidian: {
    name: 'Obsidian Slate',
    preview: 'linear-gradient(135deg, #0d1117 0%, #162235 60%, #1e1b4b 100%)',
    background: `
      radial-gradient(circle at 18% 20%, rgba(56, 189, 248, 0.16) 0%, transparent 45%),
      radial-gradient(circle at 82% 75%, rgba(167, 139, 250, 0.14) 0%, transparent 48%)
    `,
  },
  aurora: {
    name: 'Aurora Night',
    preview: 'linear-gradient(135deg, #071318 0%, #0d3b3e 55%, #1e1b4b 100%)',
    background: `
      radial-gradient(ellipse at 25% 15%, rgba(52, 211, 153, 0.2) 0%, transparent 50%),
      radial-gradient(ellipse at 75% 30%, rgba(56, 189, 248, 0.16) 0%, transparent 48%),
      radial-gradient(ellipse at 50% 90%, rgba(139, 92, 246, 0.16) 0%, transparent 50%)
    `,
  },
  amber: {
    name: 'Midnight Ember',
    preview: 'linear-gradient(135deg, #141013 0%, #2a1822 55%, #3b2316 100%)',
    background: `
      radial-gradient(circle at 22% 78%, rgba(251, 146, 60, 0.16) 0%, transparent 46%),
      radial-gradient(circle at 78% 22%, rgba(244, 63, 94, 0.14) 0%, transparent 48%)
    `,
  },
  nordic: {
    name: 'Nordic Deep',
    preview: 'linear-gradient(135deg, #0b1120 0%, #1e293b 60%, #0f172a 100%)',
    background: `
      radial-gradient(circle at 50% 0%, rgba(96, 165, 250, 0.18) 0%, transparent 55%),
      radial-gradient(circle at 85% 85%, rgba(45, 212, 191, 0.1) 0%, transparent 45%)
    `,
  },
};

interface GlobalStyleProps {
  $wallpaper: WallpaperId;
  $accentColor: string;
}

export const GlobalStyle = createGlobalStyle<GlobalStyleProps>`
  :root {
    --primary-bg: #111827;
    --secondary-bg: #1a2232;
    --surface-glass: rgba(17, 24, 39, 0.78);
    --surface-elevated: rgba(30, 41, 59, 0.88);
    --accent-color: ${({ $accentColor }) => $accentColor};
    --text-color: #f1f5f9;
    --text-color-light: #94a3b8;
    --border-color: rgba(148, 163, 184, 0.18);
    --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    --font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
  }

  * {
    box-sizing: border-box;
  }

  html,
  body,
  #root {
    height: 100%;
    width: 100%;
    margin: 0;
    padding: 0;
    overflow: hidden;
  }

  body {
    font-family: var(--font-sans);
    background-color: #0b1120;
    color: var(--text-color);
    background-image: ${({ $wallpaper }) => WALLPAPERS[$wallpaper].background};
    background-size: cover;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  h1, h2, h3, h4, h5, h6 {
    margin: 0;
    font-weight: 600;
  }

  button, input, textarea {
    font-family: inherit;
  }

  ::-webkit-scrollbar {
    width: 6px;
    height: 6px;
  }

  ::-webkit-scrollbar-track {
    background: transparent;
  }

  ::-webkit-scrollbar-thumb {
    background: rgba(148, 163, 184, 0.25);
    border-radius: 3px;
  }

  ::-webkit-scrollbar-thumb:hover {
    background: rgba(148, 163, 184, 0.45);
  }
`;
