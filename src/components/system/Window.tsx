import React from 'react';
import styled from 'styled-components';
import { Rnd } from 'react-rnd';
import useWindowsStore from '../../store/useWindowsStore';
import type { WindowInstance } from '../../types';

interface WindowProps {
  window: WindowInstance;
}

const WindowContainer = styled.div<{ $isFocused: boolean; $isMaximized: boolean }>`
  background: var(--secondary-bg);
  border: 1px solid
    ${({ $isFocused }) => ($isFocused ? 'rgba(148, 163, 184, 0.34)' : 'var(--border-color)')};
  border-radius: ${({ $isMaximized }) => ($isMaximized ? '0px' : '10px')};
  box-shadow: ${({ $isFocused }) =>
    $isFocused
      ? '0 20px 50px rgba(0, 0, 0, 0.55), 0 0 0 1px rgba(255, 255, 255, 0.05) inset'
      : '0 8px 24px rgba(0, 0, 0, 0.3)'};
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  transition: box-shadow 0.15s ease, border-color 0.15s ease;
`;

const TitleBar = styled.div<{ $isFocused: boolean }>`
  height: 38px;
  background: ${({ $isFocused }) =>
    $isFocused ? 'rgba(15, 23, 42, 0.95)' : 'rgba(15, 23, 42, 0.75)'};
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 12px;
  cursor: move;
  flex-shrink: 0;
  border-bottom: 1px solid var(--border-color);
  user-select: none;
`;

const TitleGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
`;

const AppIcon = styled.img`
  width: 18px;
  height: 18px;
  flex-shrink: 0;
`;

const Title = styled.span<{ $isFocused: boolean }>`
  font-weight: 500;
  font-size: 13px;
  color: ${({ $isFocused }) => ($isFocused ? 'var(--text-color)' : 'var(--text-color-light)')};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const Controls = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const ControlButton = styled.button<{ $variant: 'minimize' | 'maximize' | 'close' }>`
  width: 13px;
  height: 13px;
  border-radius: 50%;
  border: none;
  padding: 0;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 9px;
  font-weight: 700;
  line-height: 1;
  color: transparent;
  transition: transform 0.12s ease, filter 0.12s ease, color 0.12s ease;
  background: ${({ $variant }) => {
    switch ($variant) {
      case 'close':
        return '#ff5f57';
      case 'minimize':
        return '#febc2e';
      case 'maximize':
        return '#28c840';
    }
  }};

  &:hover {
    filter: brightness(1.08);
    color: rgba(0, 0, 0, 0.65);
  }

  &:active {
    transform: scale(0.92);
  }
`;

const Content = styled.div`
  flex-grow: 1;
  overflow: auto;
  background: var(--secondary-bg);
  display: flex;
  flex-direction: column;
`;

const Window: React.FC<WindowProps> = ({ window: win }) => {
  const {
    focusedWindowId,
    closeWindow,
    focusWindow,
    minimizeWindow,
    toggleMaximizeWindow,
    updateWindowPosition,
    updateWindowSize,
  } = useWindowsStore();

  const isFocused = focusedWindowId === win.id;
  const AppContent = win.app.component;

  return (
    <Rnd
      size={{ width: win.width, height: win.height }}
      position={{ x: win.x, y: win.y }}
      onDragStop={(_e, d) => {
        updateWindowPosition(win.id, d.x, d.y);
      }}
      onResizeStop={(_e, _direction, ref, _delta, position) => {
        updateWindowSize(
          win.id,
          parseInt(ref.style.width, 10),
          parseInt(ref.style.height, 10)
        );
        updateWindowPosition(win.id, position.x, position.y);
      }}
      onMouseDown={() => focusWindow(win.id)}
      style={{ zIndex: win.zIndex, display: win.isMinimized ? 'none' : 'block' }}
      minWidth={win.app.minSize?.width ?? 280}
      minHeight={win.app.minSize?.height ?? 200}
      bounds="parent"
      dragHandleClassName="title-bar"
      disableDragging={win.isMaximized}
      enableResizing={!win.isMaximized}
    >
      <WindowContainer $isFocused={isFocused} $isMaximized={win.isMaximized}>
        <TitleBar
          className="title-bar"
          $isFocused={isFocused}
          onDoubleClick={() => toggleMaximizeWindow(win.id)}
        >
          <TitleGroup>
            <AppIcon src={win.app.icon} alt="" />
            <Title $isFocused={isFocused}>{win.app.title}</Title>
          </TitleGroup>
          <Controls onMouseDown={(e) => e.stopPropagation()}>
            <ControlButton
              $variant="minimize"
              title="Minimize"
              aria-label={`Minimize ${win.app.title}`}
              onClick={() => minimizeWindow(win.id)}
            >
              −
            </ControlButton>
            <ControlButton
              $variant="maximize"
              title={win.isMaximized ? 'Restore' : 'Maximize'}
              aria-label={`${win.isMaximized ? 'Restore' : 'Maximize'} ${win.app.title}`}
              onClick={() => toggleMaximizeWindow(win.id)}
            >
              +
            </ControlButton>
            <ControlButton
              $variant="close"
              title="Close"
              aria-label={`Close ${win.app.title}`}
              onClick={() => closeWindow(win.id)}
            >
              ×
            </ControlButton>
          </Controls>
        </TitleBar>
        <Content>
          <AppContent />
        </Content>
      </WindowContainer>
    </Rnd>
  );
};

export default Window;
