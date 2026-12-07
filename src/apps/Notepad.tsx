import React, { useState, useEffect } from 'react';
import styled from 'styled-components';

const STORAGE_KEY = 'hysere:notepad-content';

const Container = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  background: #141b29;
`;

const Toolbar = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 12px;
  border-bottom: 1px solid var(--border-color);
  background: rgba(15, 23, 42, 0.55);
  flex-shrink: 0;
`;

const ToolButton = styled.button<{ $active?: boolean }>`
  background: ${({ $active }) => ($active ? 'rgba(56, 189, 248, 0.18)' : 'rgba(255, 255, 255, 0.05)')};
  color: ${({ $active }) => ($active ? 'var(--accent-color)' : 'var(--text-color)')};
  border: 1px solid
    ${({ $active }) => ($active ? 'var(--accent-color)' : 'rgba(255, 255, 255, 0.08)')};
  border-radius: 6px;
  padding: 4px 10px;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.12s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.12);
  }
`;

const Spacer = styled.div`
  flex: 1;
`;

const TextArea = styled.textarea<{ $mono: boolean }>`
  flex: 1;
  width: 100%;
  padding: 14px 16px;
  background: transparent;
  color: var(--text-color);
  border: none;
  outline: none;
  resize: none;
  font-family: ${({ $mono }) => ($mono ? 'var(--font-mono)' : 'var(--font-sans)')};
  font-size: 13.5px;
  line-height: 1.65;

  &::placeholder {
    color: var(--text-color-light);
    opacity: 0.6;
  }
`;

const StatusBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 12px;
  border-top: 1px solid var(--border-color);
  background: rgba(15, 23, 42, 0.55);
  font-size: 11px;
  color: var(--text-color-light);
  font-variant-numeric: tabular-nums;
`;

const Notepad: React.FC = () => {
  const [content, setContent] = useState<string>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) ?? '';
    } catch {
      return '';
    }
  });
  const [isMono, setIsMono] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, content);
    } catch {
      // Ignore storage errors
    }
  }, [content]);

  const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;
  const charCount = content.length;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleDownload = () => {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'hysere-note.txt';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Container>
      <Toolbar>
        <ToolButton onClick={handleDownload}>Download .txt</ToolButton>
        <ToolButton onClick={handleCopy}>{copied ? 'Copied' : 'Copy'}</ToolButton>
        <ToolButton onClick={() => setContent('')}>Clear</ToolButton>
        <Spacer />
        <ToolButton $active={isMono} onClick={() => setIsMono((prev) => !prev)}>
          {isMono ? 'Mono' : 'Sans'}
        </ToolButton>
      </Toolbar>
      <TextArea
        $mono={isMono}
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Start typing... Notes are saved automatically in your browser."
        spellCheck={false}
      />
      <StatusBar>
        <span>Auto-saved locally</span>
        <span>
          {wordCount} {wordCount === 1 ? 'word' : 'words'} · {charCount} chars
        </span>
      </StatusBar>
    </Container>
  );
};

export default Notepad;
