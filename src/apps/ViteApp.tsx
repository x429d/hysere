import React from 'react';
import styled from 'styled-components';

const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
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
  max-width: 280px;
  line-height: 1.5;
`;

const ModeBadge = styled.span`
  font-family: var(--font-mono);
  font-size: 12px;
  padding: 4px 10px;
  border-radius: 999px;
  background: rgba(167, 139, 250, 0.15);
  border: 1px solid rgba(167, 139, 250, 0.4);
  color: #c4b5fd;
`;

const ViteApp: React.FC = () => {
  return (
    <Container>
      <Logo src="/icons/vite.svg" alt="Vite Logo" />
      <Title>Powered by Vite</Title>
      <Subtitle>Fast native ESM dev server and optimized production bundling for Hysere OS.</Subtitle>
      <ModeBadge>mode: {import.meta.env.MODE}</ModeBadge>
    </Container>
  );
};

export default ViteApp;
