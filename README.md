# Hysere

[![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-7-646cff?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Zustand](https://img.shields.io/badge/Zustand-5-443e38)](https://zustand-demo.pmnd.rs/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

Hysere is a browser-based desktop operating system environment built with React, TypeScript, Zustand, and Styled Components. It provides a draggable, resizable window manager, persistent desktop layout, customizable themes, and a suite of built-in applications.

## Features

- **Window Manager:** Drag, resize, minimize, maximize/restore (double-click titlebar or use window controls), cascade new windows, and manage focus/z-index stacking.
- **Desktop & Context Menu:** Draggable grid-snapping desktop icons with `localStorage` persistence, optional dot-grid overlay, and right-click context menu for quick actions.
- **Taskbar & Start Menu:** Glassmorphic taskbar with active/minimized window indicators, click-to-toggle focus/minimize, searchable Start Menu, and `Esc` shortcut support.
- **Clock & Calendar Widget:** Live taskbar clock with an interactive monthly calendar popup and quick jump to today.
- **Personalization:** Four built-in wallpapers (*Obsidian Slate*, *Aurora Night*, *Midnight Ember*, *Nordic Deep*) and selectable accent colors persisted locally.

## Built-in Applications

| App | Description |
| --- | --- |
| **Terminal** | Interactive shell with `help`, `neofetch`, `ls`, `open <app>`, `theme <name>`, `date`, `whoami`, `echo`, `clear`, and command history (`↑`/`↓`). |
| **Notepad** | Text editor with `localStorage` auto-save, `.txt` download, clipboard copy, word/character count, and Mono/Sans font toggle. |
| **Calculator** | Arithmetic calculator with full keyboard input support when focused. |
| **Settings** | Wallpaper picker, accent color swatches, desktop dot-grid toggle, and icon layout reset. |
| **About** | System overview, runtime stack, and version details. |
| **React App / Vite App** | Interactive React 19 state sandbox and Vite environment card. |

## Tech Stack

- **UI & State:** React 19, TypeScript, Zustand
- **Styling:** Styled Components
- **Windowing & Drag:** `react-rnd`
- **Tooling:** Vite 7, ESLint 9

## Getting Started

```bash
git clone https://github.com/x429d/hysere.git
cd hysere
npm install
npm run dev
```

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check (`tsc -b`) and build for production |
| `npm run lint` | Run ESLint with `--max-warnings 0` |
| `npm run preview` | Preview the production build locally |

## Project Structure

```text
src/
├── apps/                 # Built-in desktop applications & app registry
├── components/system/    # Desktop, Window, Taskbar, StartMenu, Icon, Clock widgets
├── store/                # Zustand store for windows, icons, and theme persistence
├── styles/               # Global styles, CSS variables, and wallpaper presets
└── types/                # Shared TypeScript interfaces
```

## License

[MIT](LICENSE)
