import React, { useState } from 'react';
import styled from 'styled-components';

const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  height: 100%;
  padding: 24px;
  text-align: center;
`;

const Logo = styled.img`
  width: 72px;
  height: 72px;
`;

const Title = styled.h2`
  font-size: 18px;
`;

const Subtitle = styled.p`
  margin: 0;
  font-size: 13px;
  color: var(--text-color-light);
`;

const CounterButton = styled.button`
  background: rgba(56, 189, 248, 0.16);
  color: var(--accent-color);
  border: 1px solid var(--accent-color);
  border-radius: 8px;
  padding: 8px 18px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(56, 189, 248, 0.25);
  }
`;

const ReactApp: React.FC = () => {
  const [count, setCount] = useState(0);

  return (
    <Container>
      <Logo src="/icons/react.svg" alt="React Logo" />
      <Title>React 19 Sandbox</Title>
      <Subtitle>Interactive component state inside a Hysere window.</Subtitle>
      <CounterButton onClick={() => setCount((c) => c + 1)}>
        Count is {count}
      </CounterButton>
    </Container>
  );
};

export default ReactApp;
