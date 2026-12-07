import React, { useState, useRef, useEffect } from 'react';
import styled from 'styled-components';
import useWindowsStore, { TASKBAR_HEIGHT } from '../../store/useWindowsStore';
import StartMenu from './StartMenu';
import Clock from './Clock';
import ClockWidget from './ClockWidget';

const TaskbarContainer = styled.footer`
  position: relative;
  width: 100%;
  height: ${TASKBAR_HEIGHT}px;
  flex-shrink: 0;
  background: var(--surface-glass);
  backdrop-filter: blur(18px);
  border-top: 1px solid var(--border-color);
  display: flex;
  align-items: center;
  padding: 0 10px;
  gap: 6px;
  z-index: 1000;
`;

const StartButton = styled.button<{ $isOpen: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: ${({ $isOpen }) =>
    $isOpen ? 'rgba(56, 189, 248, 0.22)' : 'rgba(255, 255, 255, 0.06)'};
  color: var(--text-color);
  border: 1px solid
    ${({ $isOpen }) => ($isOpen ? 'var(--accent-color)' : 'rgba(255, 255, 255, 0.08)')};
  padding: 6px 12px;
  height: 34px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  font-size: 13px;
  transition: background-color 0.15s ease, border-color 0.15s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.12);
  }

  img {
    width: 16px;
    height: 16px;
  }
`;

const WindowTabs = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  flex: 1;
  min-width: 0;
  overflow-x: auto;
`;

const TaskbarIcon = styled.button<{ $isActive: boolean; $isMinimized: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 34px;
  padding: 0 12px;
  background: ${({ $isActive }) =>
    $isActive ? 'rgba(255, 255, 255, 0.12)' : 'rgba(255, 255, 255, 0.03)'};
  color: ${({ $isMinimized }) =>
    $isMinimized ? 'var(--text-color-light)' : 'var(--text-color)'};
  border: 1px solid
    ${({ $isActive }) => ($isActive ? 'rgba(255, 255, 255, 0.16)' : 'transparent')};
  border-bottom: 2px solid
    ${({ $isActive, $isMinimized }) =>
      $isActive
        ? 'var(--accent-color)'
        : $isMinimized
          ? 'rgba(148, 163, 184, 0.3)'
          : 'transparent'};
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.15s ease, border-color 0.15s ease;
  max-width: 180px;
  flex-shrink: 0;

  &:hover {
    background: rgba(255, 255, 255, 0.1);
  }

  img {
    width: 18px;
    height: 18px;
    flex-shrink: 0;
  }

  span {
    font-size: 13px;
    font-weight: 500;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`;

const TrayGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
`;

const ClockTrigger = styled.button<{ $isOpen: boolean }>`
  background: ${({ $isOpen }) => ($isOpen ? 'rgba(255, 255, 255, 0.12)' : 'transparent')};
  border: 1px solid
    ${({ $isOpen }) => ($isOpen ? 'rgba(255, 255, 255, 0.16)' : 'transparent')};
  border-radius: 8px;
  padding: 5px 10px;
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.08);
  }
`;

const ClockWidgetContainer = styled.div`
  position: fixed;
  bottom: ${TASKBAR_HEIGHT + 10}px;
  right: 12px;
  z-index: 99999;
`;

const Taskbar: React.FC = () => {
  const { windows, toggleTaskbarWindow, focusedWindowId } = useWindowsStore();
  const [isStartMenuOpen, setStartMenuOpen] = useState(false);
  const [isClockWidgetOpen, setClockWidgetOpen] = useState(false);
  const startMenuRef = useRef<HTMLDivElement>(null);
  const startButtonRef = useRef<HTMLButtonElement>(null);
  const clockWidgetRef = useRef<HTMLDivElement>(null);
  const clockButtonRef = useRef<HTMLButtonElement>(null);

  const toggleStartMenu = () => {
    setStartMenuOpen((prev) => !prev);
    setClockWidgetOpen(false);
  };

  const toggleClockWidget = () => {
    setClockWidgetOpen((prev) => !prev);
    setStartMenuOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        startMenuRef.current &&
        !startMenuRef.current.contains(target) &&
        startButtonRef.current &&
        !startButtonRef.current.contains(target)
      ) {
        setStartMenuOpen(false);
      }
      if (
        clockWidgetRef.current &&
        !clockWidgetRef.current.contains(target) &&
        clockButtonRef.current &&
        !clockButtonRef.current.contains(target)
      ) {
        setClockWidgetOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setStartMenuOpen(false);
        setClockWidgetOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <>
      <TaskbarContainer>
        <StartButton
          ref={startButtonRef}
          $isOpen={isStartMenuOpen}
          onClick={toggleStartMenu}
          aria-label="Open Start Menu"
        >
          <img src="/favicon.svg" alt="" />
          <span>Hysere</span>
        </StartButton>

        <WindowTabs>
          {windows.map((win) => (
            <TaskbarIcon
              key={win.id}
              onClick={() => toggleTaskbarWindow(win.id)}
              $isActive={win.id === focusedWindowId && !win.isMinimized}
              $isMinimized={win.isMinimized}
              title={win.app.title}
            >
              <img src={win.app.icon} alt="" />
              <span>{win.app.title}</span>
            </TaskbarIcon>
          ))}
        </WindowTabs>

        <TrayGroup>
          <ClockTrigger
            ref={clockButtonRef}
            $isOpen={isClockWidgetOpen}
            onClick={toggleClockWidget}
            aria-label="Toggle Clock and Calendar"
          >
            <Clock />
          </ClockTrigger>
        </TrayGroup>
      </TaskbarContainer>

      {isStartMenuOpen && (
        <div ref={startMenuRef}>
          <StartMenu onClose={() => setStartMenuOpen(false)} />
        </div>
      )}

      {isClockWidgetOpen && (
        <ClockWidgetContainer ref={clockWidgetRef}>
          <ClockWidget />
        </ClockWidgetContainer>
      )}
    </>
  );
};

export default Taskbar;
