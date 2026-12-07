import { create } from 'zustand';
import { type App, type WindowInstance, type IconPosition, type WallpaperId } from '../types';
import { apps } from '../apps';

export const TASKBAR_HEIGHT = 48;
export const ICON_GRID_X = 96;
export const ICON_GRID_Y = 104;
const ICON_PADDING = 16;

const STORAGE_KEYS = {
  icons: 'hysere:icon-positions',
  wallpaper: 'hysere:wallpaper',
  accent: 'hysere:accent-color',
  grid: 'hysere:show-grid',
} as const;

const loadJson = <T,>(key: string, fallback: T): T => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
};

const saveJson = (key: string, value: unknown) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota / privacy mode errors
  }
};

export const getDefaultIconPositions = (): Record<string, IconPosition> => {
  const positions: Record<string, IconPosition> = {};
  apps.forEach((app, index) => {
    positions[app.id] = {
      x: ICON_PADDING + Math.floor(index / 5) * ICON_GRID_X,
      y: ICON_PADDING + (index % 5) * ICON_GRID_Y,
    };
  });
  return positions;
};

const getInitialIconPositions = (): Record<string, IconPosition> => {
  const defaults = getDefaultIconPositions();
  const saved = loadJson<Record<string, IconPosition>>(STORAGE_KEYS.icons, {});
  return { ...defaults, ...saved };
};

const getNextTopWindowId = (windows: WindowInstance[], excludeId?: string): string | null => {
  const visible = windows
    .filter((w) => w.id !== excludeId && !w.isMinimized)
    .sort((a, b) => b.zIndex - a.zIndex);
  return visible[0]?.id ?? null;
};

interface WindowsStore {
  windows: WindowInstance[];
  focusedWindowId: string | null;
  iconPositions: Record<string, IconPosition>;
  wallpaper: WallpaperId;
  accentColor: string;
  showGrid: boolean;
  openWindow: (app: App) => void;
  closeWindow: (id: string) => void;
  closeAllWindows: () => void;
  focusWindow: (id: string) => void;
  blurWindows: () => void;
  minimizeWindow: (id: string) => void;
  toggleMaximizeWindow: (id: string) => void;
  toggleTaskbarWindow: (id: string) => void;
  updateWindowPosition: (id: string, x: number, y: number) => void;
  updateWindowSize: (id: string, width: number, height: number) => void;
  updateIconPosition: (id: string, x: number, y: number) => void;
  resetIconPositions: () => void;
  setWallpaper: (wallpaper: WallpaperId) => void;
  setAccentColor: (color: string) => void;
  setShowGrid: (show: boolean) => void;
}

const useWindowsStore = create<WindowsStore>((set, get) => ({
  windows: [],
  focusedWindowId: null,
  iconPositions: getInitialIconPositions(),
  wallpaper: loadJson<WallpaperId>(STORAGE_KEYS.wallpaper, 'obsidian'),
  accentColor: loadJson<string>(STORAGE_KEYS.accent, '#38bdf8'),
  showGrid: loadJson<boolean>(STORAGE_KEYS.grid, true),

  openWindow: (app) =>
    set((state) => {
      const existingWindow = state.windows.find((w) => w.id === app.id);
      const newZIndex = Math.max(...state.windows.map((w) => w.zIndex), 0) + 1;

      if (existingWindow) {
        return {
          windows: state.windows.map((w) =>
            w.id === app.id ? { ...w, isMinimized: false, zIndex: newZIndex } : w
          ),
          focusedWindowId: app.id,
        };
      }

      const defaultWidth = app.defaultSize?.width ?? 640;
      const defaultHeight = app.defaultSize?.height ?? 480;
      const maxWidth = Math.max(320, window.innerWidth - 32);
      const maxHeight = Math.max(240, window.innerHeight - TASKBAR_HEIGHT - 32);
      const width = Math.min(defaultWidth, maxWidth);
      const height = Math.min(defaultHeight, maxHeight);

      const cascadeOffset = (state.windows.length % 6) * 28;
      const x = Math.min(80 + cascadeOffset, Math.max(16, window.innerWidth - width - 16));
      const y = Math.min(48 + cascadeOffset, Math.max(16, window.innerHeight - TASKBAR_HEIGHT - height - 16));

      return {
        windows: [
          ...state.windows,
          {
            id: app.id,
            app,
            x,
            y,
            width,
            height,
            isMinimized: false,
            isMaximized: false,
            zIndex: newZIndex,
          },
        ],
        focusedWindowId: app.id,
      };
    }),

  closeWindow: (id) =>
    set((state) => {
      const remaining = state.windows.filter((w) => w.id !== id);
      const nextFocused =
        state.focusedWindowId === id ? getNextTopWindowId(remaining) : state.focusedWindowId;
      return {
        windows: remaining,
        focusedWindowId: nextFocused,
      };
    }),

  closeAllWindows: () => set({ windows: [], focusedWindowId: null }),

  focusWindow: (id) =>
    set((state) => {
      const newZIndex = Math.max(...state.windows.map((w) => w.zIndex), 0) + 1;
      return {
        windows: state.windows.map((w) =>
          w.id === id ? { ...w, isMinimized: false, zIndex: newZIndex } : w
        ),
        focusedWindowId: id,
      };
    }),

  blurWindows: () => set({ focusedWindowId: null }),

  minimizeWindow: (id) =>
    set((state) => ({
      windows: state.windows.map((w) => (w.id === id ? { ...w, isMinimized: true } : w)),
      focusedWindowId:
        state.focusedWindowId === id ? getNextTopWindowId(state.windows, id) : state.focusedWindowId,
    })),

  toggleMaximizeWindow: (id) =>
    set((state) => {
      const newZIndex = Math.max(...state.windows.map((w) => w.zIndex), 0) + 1;
      return {
        windows: state.windows.map((w) => {
          if (w.id !== id) return w;
          if (w.isMaximized) {
            const restore = w.prevBounds ?? { x: 80, y: 48, width: 640, height: 480 };
            return {
              ...w,
              ...restore,
              isMaximized: false,
              prevBounds: undefined,
              zIndex: newZIndex,
            };
          }
          return {
            ...w,
            prevBounds: { x: w.x, y: w.y, width: w.width, height: w.height },
            x: 0,
            y: 0,
            width: window.innerWidth,
            height: window.innerHeight - TASKBAR_HEIGHT,
            isMaximized: true,
            zIndex: newZIndex,
          };
        }),
        focusedWindowId: id,
      };
    }),

  toggleTaskbarWindow: (id) => {
    const state = get();
    const target = state.windows.find((w) => w.id === id);
    if (!target) return;
    if (!target.isMinimized && state.focusedWindowId === id) {
      state.minimizeWindow(id);
    } else {
      state.focusWindow(id);
    }
  },

  updateWindowPosition: (id, x, y) =>
    set((state) => ({
      windows: state.windows.map((w) => (w.id === id ? { ...w, x, y } : w)),
    })),

  updateWindowSize: (id, width, height) =>
    set((state) => ({
      windows: state.windows.map((w) => (w.id === id ? { ...w, width, height } : w)),
    })),

  updateIconPosition: (id, x, y) =>
    set(() => {
      const currentPositions = get().iconPositions;
      const isOccupied = Object.entries(currentPositions).some(
        ([iconId, pos]) => iconId !== id && pos.x === x && pos.y === y
      );
      if (isOccupied) return {};

      const updated = {
        ...currentPositions,
        [id]: { x, y },
      };
      saveJson(STORAGE_KEYS.icons, updated);
      return { iconPositions: updated };
    }),

  resetIconPositions: () => {
    const defaults = getDefaultIconPositions();
    saveJson(STORAGE_KEYS.icons, defaults);
    set({ iconPositions: defaults });
  },

  setWallpaper: (wallpaper) => {
    saveJson(STORAGE_KEYS.wallpaper, wallpaper);
    set({ wallpaper });
  },

  setAccentColor: (accentColor) => {
    saveJson(STORAGE_KEYS.accent, accentColor);
    set({ accentColor });
  },

  setShowGrid: (showGrid) => {
    saveJson(STORAGE_KEYS.grid, showGrid);
    set({ showGrid });
  },
}));

export default useWindowsStore;
