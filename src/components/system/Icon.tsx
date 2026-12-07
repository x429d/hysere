import React from 'react';
import styled from 'styled-components';
import { Rnd } from 'react-rnd';
import { type App, type IconPosition } from '../../types';

interface IconProps {
  app: App;
  onDoubleClick: () => void;
  position: IconPosition;
  onDragStop: (id: string, x: number, y: number) => void;
}

const IconContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  width: 84px;
  height: 92px;
  padding: 8px 6px;
  cursor: pointer;
  text-align: center;
  color: var(--text-color);
  border-radius: 10px;
  border: 1px solid transparent;
  transition: background-color 0.15s ease, border-color 0.15s ease, transform 0.12s ease;
  user-select: none;
  -webkit-user-drag: none;

  &:hover {
    background: rgba(255, 255, 255, 0.08);
    border-color: rgba(255, 255, 255, 0.12);
  }

  &:active {
    transform: scale(0.97);
  }

  img {
    width: 44px;
    height: 44px;
    margin-bottom: 6px;
    user-select: none;
    -webkit-user-drag: none;
    pointer-events: none;
    filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.35));
  }

  span {
    font-size: 12px;
    font-weight: 500;
    line-height: 1.25;
    text-shadow: 0 1px 4px rgba(0, 0, 0, 0.8);
    word-break: break-word;
  }
`;

const Icon: React.FC<IconProps> = ({ app, onDoubleClick, position, onDragStop }) => {
  return (
    <Rnd
      size={{ width: 84, height: 92 }}
      position={{ x: position.x, y: position.y }}
      onDragStop={(_, d) => onDragStop(app.id, d.x, d.y)}
      enableResizing={false}
      bounds="parent"
    >
      <IconContainer onDoubleClick={onDoubleClick} title={`Double-click to open ${app.title}`}>
        <img src={app.icon} alt={app.title} />
        <span>{app.title}</span>
      </IconContainer>
    </Rnd>
  );
};

export default Icon;
