import React from 'react';
import styled from 'styled-components';

const AboutContainer = styled.div`
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 18px;
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
`;

const BrandIcon = styled.img`
  width: 48px;
  height: 48px;
`;

const TitleBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

const Title = styled.h1`
  font-size: 20px;
  font-weight: 700;
`;

const Version = styled.span`
  font-size: 12px;
  font-family: var(--font-mono);
  color: var(--accent-color);
`;

const Text = styled.p`
  margin: 0;
  font-size: 13.5px;
  line-height: 1.65;
  color: var(--text-color-light);
`;

const InfoCard = styled.div`
  background: rgba(15, 23, 42, 0.5);
  border: 1px solid var(--border-color);
  border-radius: 10px;
  padding: 12px 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const InfoRow = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 12.5px;

  span:first-child {
    color: var(--text-color-light);
  }

  span:last-child {
    font-family: var(--font-mono);
    color: var(--text-color);
  }
`;

const RepoLink = styled.a`
  color: var(--accent-color);
  font-size: 13px;
  font-weight: 500;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;

const About: React.FC = () => {
  return (
    <AboutContainer>
      <Header>
        <BrandIcon src="/favicon.svg" alt="Hysere OS" />
        <TitleBlock>
          <Title>Hysere OS</Title>
          <Version>v0.2.0 · Web Desktop Environment</Version>
        </TitleBlock>
      </Header>

      <Text>
        A browser-based desktop operating system built with React, TypeScript, Zustand, and
        Styled Components. Drag, resize, minimize, or maximize windows, customize your workspace,
        and use built-in utilities directly in the browser.
      </Text>

      <InfoCard>
        <InfoRow>
          <span>Window Manager</span>
          <span>react-rnd + Zustand</span>
        </InfoRow>
        <InfoRow>
          <span>Runtime</span>
          <span>React 19 + TypeScript</span>
        </InfoRow>
        <InfoRow>
          <span>Bundler</span>
          <span>Vite 7</span>
        </InfoRow>
        <InfoRow>
          <span>License</span>
          <span>MIT</span>
        </InfoRow>
      </InfoCard>

      <RepoLink href="https://github.com/x429d/hysere" target="_blank" rel="noreferrer">
        github.com/x429d/hysere
      </RepoLink>
    </AboutContainer>
  );
};

export default About;
