import React, { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';
import { apps } from '../../apps';
import useWindowsStore, { TASKBAR_HEIGHT } from '../../store/useWindowsStore';

const StartMenuContainer = styled.div`
  position: fixed;
  bottom: ${TASKBAR_HEIGHT + 10}px;
  left: 10px;
  width: 340px;
  max-height: 480px;
  background: var(--surface-elevated);
  backdrop-filter: blur(20px);
  border: 1px solid var(--border-color);
  border-radius: 12px;
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.5);
  z-index: 99999;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  color: var(--text-color);
`;

const SearchWrap = styled.div`
  padding: 12px;
  border-bottom: 1px solid var(--border-color);
`;

const SearchInput = styled.input`
  width: 100%;
  padding: 9px 12px;
  border: 1px solid var(--border-color);
  border-radius: 8px;
  background: rgba(15, 23, 42, 0.65);
  color: var(--text-color);
  font-size: 13px;
  outline: none;
  transition: border-color 0.15s ease;

  &:focus {
    border-color: var(--accent-color);
  }

  &::placeholder {
    color: var(--text-color-light);
  }
`;

const AppList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 8px;
  flex-grow: 1;
  overflow-y: auto;
`;

const AppListItem = styled.li`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 9px 10px;
  cursor: pointer;
  border-radius: 8px;
  transition: background-color 0.12s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.08);
  }

  img {
    width: 32px;
    height: 32px;
    flex-shrink: 0;
  }
`;

const AppInfo = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
`;

const AppTitle = styled.span`
  font-size: 13px;
  font-weight: 600;
  color: var(--text-color);
`;

const AppDesc = styled.span`
  font-size: 11px;
  color: var(--text-color-light);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const EmptyState = styled.div`
  padding: 24px 12px;
  text-align: center;
  font-size: 13px;
  color: var(--text-color-light);
`;

const Footer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 12px;
  border-top: 1px solid var(--border-color);
  background: rgba(15, 23, 42, 0.5);
`;

const FooterButton = styled.button`
  background: transparent;
  border: 1px solid transparent;
  color: var(--text-color-light);
  font-size: 12px;
  padding: 5px 8px;
  border-radius: 6px;
  cursor: pointer;
  transition: color 0.12s ease, background-color 0.12s ease;

  &:hover {
    color: var(--text-color);
    background: rgba(255, 255, 255, 0.08);
  }
`;

interface StartMenuProps {
  onClose: () => void;
}

const StartMenu: React.FC<StartMenuProps> = ({ onClose }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const { openWindow, closeAllWindows, windows } = useWindowsStore();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const filteredApps = apps.filter(
    (app) =>
      app.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAppClick = (app: (typeof apps)[0]) => {
    openWindow(app);
    onClose();
  };

  return (
    <StartMenuContainer>
      <SearchWrap>
        <SearchInput
          ref={inputRef}
          type="text"
          placeholder="Search applications..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </SearchWrap>
      <AppList>
        {filteredApps.length > 0 ? (
          filteredApps.map((app) => (
            <AppListItem key={app.id} onClick={() => handleAppClick(app)}>
              <img src={app.icon} alt="" />
              <AppInfo>
                <AppTitle>{app.title}</AppTitle>
                <AppDesc>{app.description}</AppDesc>
              </AppInfo>
            </AppListItem>
          ))
        ) : (
          <EmptyState>No applications match &ldquo;{searchTerm}&rdquo;</EmptyState>
        )}
      </AppList>
      <Footer>
        <FooterButton
          onClick={() => {
            const settings = apps.find((a) => a.id === 'settings');
            if (settings) handleAppClick(settings);
          }}
        >
          Settings
        </FooterButton>
        {windows.length > 0 && (
          <FooterButton
            onClick={() => {
              closeAllWindows();
              onClose();
            }}
          >
            Close all ({windows.length})
          </FooterButton>
        )}
      </Footer>
    </StartMenuContainer>
  );
};

export default StartMenu;
