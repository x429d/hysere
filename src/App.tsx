import React from 'react';
import styled from 'styled-components';
import Desktop from './components/system/Desktop';
import Taskbar from './components/system/Taskbar';
import { GlobalStyle } from './styles/GlobalStyles';
import useWindowsStore from './store/useWindowsStore';

const Shell = styled.div`
  display: flex;
  flex-direction: column;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  position: relative;
`;

const App: React.FC = () => {
  const wallpaper = useWindowsStore((s) => s.wallpaper);
  const accentColor = useWindowsStore((s) => s.accentColor);

  return (
    <Shell>
      <GlobalStyle $wallpaper={wallpaper} $accentColor={accentColor} />
      <Desktop />
      <Taskbar />
    </Shell>
  );
};

export default App;
