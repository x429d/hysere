import React from 'react';
import styled from 'styled-components';
import useWindowsStore from '../store/useWindowsStore';
import { WALLPAPERS } from '../styles/GlobalStyles';
import type { WallpaperId } from '../types';

const Container = styled.div`
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 22px;
`;

const Section = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const SectionTitle = styled.h2`
  font-size: 13px;
  font-weight: 600;
  color: var(--text-color-light);
`;

const WallpaperGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
`;

const WallpaperCard = styled.button<{ $preview: string; $active: boolean }>`
  height: 72px;
  border-radius: 10px;
  border: 2px solid ${({ $active }) => ($active ? 'var(--accent-color)' : 'var(--border-color)')};
  background: ${({ $preview }) => $preview};
  cursor: pointer;
  display: flex;
  align-items: flex-end;
  padding: 8px 10px;
  color: #f8fafc;
  font-size: 12px;
  font-weight: 600;
  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.8);
  transition: transform 0.12s ease, border-color 0.12s ease;

  &:hover {
    transform: translateY(-1px);
  }
`;

const SwatchRow = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

const Swatch = styled.button<{ $color: string; $active: boolean }>`
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 2px solid ${({ $active }) => ($active ? '#ffffff' : 'transparent')};
  background: ${({ $color }) => $color};
  cursor: pointer;
  box-shadow: ${({ $active }) => ($active ? '0 0 0 2px rgba(255,255,255,0.25)' : 'none')};
  transition: transform 0.12s ease;

  &:hover {
    transform: scale(1.1);
  }
`;

const Row = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 14px;
  border-radius: 10px;
  background: rgba(15, 23, 42, 0.45);
  border: 1px solid var(--border-color);
`;

const RowLabel = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;

  span {
    font-size: 13px;
    font-weight: 500;
  }

  small {
    font-size: 11px;
    color: var(--text-color-light);
  }
`;

const ActionButton = styled.button`
  background: rgba(255, 255, 255, 0.08);
  color: var(--text-color);
  border: 1px solid var(--border-color);
  border-radius: 8px;
  padding: 6px 12px;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.12s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.14);
  }
`;

const ACCENT_COLORS = ['#38bdf8', '#34d399', '#a78bfa', '#fb923c', '#f472b6'];

const Settings: React.FC = () => {
  const {
    wallpaper,
    setWallpaper,
    accentColor,
    setAccentColor,
    showGrid,
    setShowGrid,
    resetIconPositions,
  } = useWindowsStore();

  return (
    <Container>
      <Section>
        <SectionTitle>Wallpaper</SectionTitle>
        <WallpaperGrid>
          {(Object.keys(WALLPAPERS) as WallpaperId[]).map((id) => (
            <WallpaperCard
              key={id}
              $preview={WALLPAPERS[id].preview}
              $active={wallpaper === id}
              onClick={() => setWallpaper(id)}
            >
              {WALLPAPERS[id].name}
            </WallpaperCard>
          ))}
        </WallpaperGrid>
      </Section>

      <Section>
        <SectionTitle>Accent Color</SectionTitle>
        <SwatchRow>
          {ACCENT_COLORS.map((color) => (
            <Swatch
              key={color}
              $color={color}
              $active={accentColor === color}
              onClick={() => setAccentColor(color)}
              aria-label={`Select accent color ${color}`}
            />
          ))}
        </SwatchRow>
      </Section>

      <Section>
        <SectionTitle>Desktop</SectionTitle>
        <Row>
          <RowLabel>
            <span>Desktop dot grid</span>
            <small>Subtle alignment grid on the wallpaper</small>
          </RowLabel>
          <ActionButton onClick={() => setShowGrid(!showGrid)}>
            {showGrid ? 'Enabled' : 'Disabled'}
          </ActionButton>
        </Row>
        <Row>
          <RowLabel>
            <span>Icon layout</span>
            <small>Restore all desktop icons to default grid</small>
          </RowLabel>
          <ActionButton onClick={resetIconPositions}>Reset Layout</ActionButton>
        </Row>
      </Section>
    </Container>
  );
};

export default Settings;
