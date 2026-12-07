import React, { useState } from 'react';
import styled from 'styled-components';
import useWindowsStore, { ICON_GRID_X, ICON_GRID_Y } from '../../store/useWindowsStore';
import Window from './Window';
import Icon from './Icon';
import { apps } from '../../apps';

const DesktopContainer = styled.div<{ $showGrid: boolean }>`
  flex: 1;
  width: 100%;
  overflow: hidden;
  position: relative;
  background-image: ${({ $showGrid }) =>
    $showGrid ? 'radial-gradient(rgba(148, 163, 184, 0.14) 1px, transparent 0)' : 'none'};
  background-size: 32px 32px;
`;

const ContextMenu = styled.div<{ $x: number; $y: number }>`
  position: fixed;
  top: ${({ $y }) => $y}px;
  left: ${({ $x }) => $x}px;
  min-width: 196px;
  background: var(--surface-elevated);
  backdrop-filter: blur(18px);
  border: 1px solid var(--border-color);
  border-radius: 10px;
  padding: 6px;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45);
  z-index: 99998;
`;

const MenuItem = styled.button`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: transparent;
  border: none;
  color: var(--text-color);
  font-size: 13px;
  padding: 8px 10px;
  border-radius: 6px;
  cursor: pointer;
  text-align: left;
  transition: background-color 0.12s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.1);
  }
`;

const MenuDivider = styled.div`
  height: 1px;
  background: var(--border-color);
  margin: 4px 6px;
`;

const Desktop: React.FC = () => {
  const {
    windows,
    openWindow,
    blurWindows,
    iconPositions,
    updateIconPosition,
    resetIconPositions,
    showGrid,
  } = useWindowsStore();

  const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null);

  const handleIconDragStop = (id: string, x: number, y: number) => {
    const snappedX = Math.max(16, Math.round((x - 16) / ICON_GRID_X) * ICON_GRID_X + 16);
    const snappedY = Math.max(16, Math.round((y - 16) / ICON_GRID_Y) * ICON_GRID_Y + 16);
    updateIconPosition(id, snappedX, snappedY);
  };

  const handleContextMenu = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return;
    e.preventDefault();
    const menuWidth = 200;
    const menuHeight = 190;
    const x = Math.min(e.clientX, window.innerWidth - menuWidth - 8);
    const y = Math.min(e.clientY, window.innerHeight - menuHeight - 56);
    setContextMenu({ x, y });
  };

  const openAppById = (id: string) => {
    const target = apps.find((a) => a.id === id);
    if (target) openWindow(target);
    setContextMenu(null);
  };

  return (
    <DesktopContainer
      $showGrid={showGrid}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) {
          blurWindows();
        }
        setContextMenu(null);
      }}
      onContextMenu={handleContextMenu}
    >
      {apps.map((app) => (
        <Icon
          key={app.id}
          app={app}
          onDoubleClick={() => openWindow(app)}
          position={iconPositions[app.id] ?? { x: 16, y: 16 }}
          onDragStop={handleIconDragStop}
        />
      ))}

      {windows.map((win) => (
        <Window key={win.id} window={win} />
      ))}

      {contextMenu && (
        <ContextMenu
          $x={contextMenu.x}
          $y={contextMenu.y}
          onMouseDown={(e) => e.stopPropagation()}
        >
          <MenuItem onClick={() => openAppById('terminal')}>Open Terminal</MenuItem>
          <MenuItem onClick={() => openAppById('notepad')}>New Note</MenuItem>
          <MenuDivider />
          <MenuItem
            onClick={() => {
              resetIconPositions();
              setContextMenu(null);
            }}
          >
            Arrange Icons
          </MenuItem>
          <MenuItem onClick={() => openAppById('settings')}>Personalize</MenuItem>
          <MenuDivider />
          <MenuItem onClick={() => openAppById('about')}>About Hysere</MenuItem>
        </ContextMenu>
      )}
    </DesktopContainer>
  );
};

export default Desktop;
