import React, { useState, useRef, useEffect } from 'react';
import styled from 'styled-components';
import useWindowsStore from '../store/useWindowsStore';
import { apps } from './index';
import type { WallpaperId } from '../types';

interface HistoryEntry {
  id: number;
  command?: string;
  output: string;
}

const Container = styled.div`
  flex: 1;
  height: 100%;
  background: #0b101b;
  color: #e2e8f0;
  font-family: var(--font-mono);
  font-size: 13px;
  line-height: 1.55;
  padding: 14px 16px;
  overflow-y: auto;
  cursor: text;
`;

const EntryBlock = styled.div`
  margin-bottom: 8px;
  white-space: pre-wrap;
  word-break: break-word;
`;

const PromptLine = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const PromptLabel = styled.span`
  color: #34d399;
  font-weight: 600;
  flex-shrink: 0;
`;

const CommandText = styled.span`
  color: #f8fafc;
`;

const OutputText = styled.div`
  color: #94a3b8;
  margin-top: 2px;
`;

const InputForm = styled.form`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const CommandInput = styled.input`
  flex: 1;
  background: transparent;
  border: none;
  outline: none;
  color: #f8fafc;
  font-family: var(--font-mono);
  font-size: 13px;
  padding: 0;
`;

const VALID_THEMES: WallpaperId[] = ['obsidian', 'aurora', 'amber', 'nordic'];

const Terminal: React.FC = () => {
  const { openWindow, setWallpaper, wallpaper, windows } = useWindowsStore();
  const [entries, setEntries] = useState<HistoryEntry[]>([
    {
      id: 0,
      output: 'Hysere Shell v0.2.0 — Type "help" to see available commands.',
    },
  ]);
  const [input, setInput] = useState('');
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [entries]);

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    const [cmd, ...args] = trimmed.split(/\s+/);
    const lowerCmd = (cmd ?? '').toLowerCase();

    if (!trimmed) {
      setEntries((prev) => [...prev, { id: Date.now() + Math.random(), command: '', output: '' }]);
      return;
    }

    setCmdHistory((prev) => [trimmed, ...prev]);
    setHistoryIndex(-1);

    let output = '';

    switch (lowerCmd) {
      case 'help':
        output = [
          'Available commands:',
          '  help              Show this help message',
          '  neofetch          Display system information',
          '  ls                List installed applications',
          '  open <app>        Launch an application (e.g. open notepad)',
          '  theme <name>      Switch wallpaper (obsidian, aurora, amber, nordic)',
          '  date              Show current date and time',
          '  whoami            Print current user',
          '  echo <text>       Print text to terminal',
          '  clear             Clear terminal output',
        ].join('\n');
        break;
      case 'clear':
        setEntries([]);
        return;
      case 'whoami':
        output = 'guest@hysere';
        break;
      case 'date':
        output = new Date().toString();
        break;
      case 'echo':
        output = args.join(' ');
        break;
      case 'ls':
        output = apps.map((a) => `${a.id.padEnd(12)} ${a.title} — ${a.description}`).join('\n');
        break;
      case 'open': {
        const targetName = args.join(' ').toLowerCase();
        if (!targetName) {
          output = 'Usage: open <app-id or title>';
          break;
        }
        const match = apps.find(
          (a) => a.id.toLowerCase() === targetName || a.title.toLowerCase() === targetName
        );
        if (match) {
          openWindow(match);
          output = `Launched ${match.title}.`;
        } else {
          output = `Application "${targetName}" not found. Run "ls" to list apps.`;
        }
        break;
      }
      case 'theme': {
        const themeName = args[0]?.toLowerCase() as WallpaperId | undefined;
        if (!themeName || !VALID_THEMES.includes(themeName)) {
          output = `Current theme: ${wallpaper}\nAvailable: ${VALID_THEMES.join(', ')}`;
        } else {
          setWallpaper(themeName);
          output = `Wallpaper changed to "${themeName}".`;
        }
        break;
      }
      case 'neofetch':
        output = [
          '  _  _                          ',
          ' | || |_  _ ___ ___ _ _ ___     guest@hysere',
          ' | __ | || (_-</ -_) \'_/ -_)    ------------',
          ' |_||_|\\_, /__/\\___|_| \\___|    OS: Hysere WebOS v0.2.0',
          '       |__/                     Stack: React 19 + TypeScript + Zustand',
          `                                Theme: ${wallpaper}`,
          `                                Windows: ${windows.length} open`,
          `                                Resolution: ${window.innerWidth}x${window.innerHeight}`,
        ].join('\n');
        break;
      default:
        output = `Command not found: ${cmd}. Type "help" for a list of commands.`;
    }

    setEntries((prev) => [
      ...prev,
      { id: Date.now() + Math.random(), command: trimmed, output },
    ]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      const nextIdx = Math.min(historyIndex + 1, cmdHistory.length - 1);
      if (cmdHistory[nextIdx] !== undefined) {
        setHistoryIndex(nextIdx);
        setInput(cmdHistory[nextIdx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const nextIdx = historyIndex - 1;
      if (nextIdx < 0) {
        setHistoryIndex(-1);
        setInput('');
      } else if (cmdHistory[nextIdx] !== undefined) {
        setHistoryIndex(nextIdx);
        setInput(cmdHistory[nextIdx]);
      }
    }
  };

  return (
    <Container onClick={() => inputRef.current?.focus()}>
      {entries.map((entry) => (
        <EntryBlock key={entry.id}>
          {entry.command !== undefined && (
            <PromptLine>
              <PromptLabel>guest@hysere ~$</PromptLabel>
              <CommandText>{entry.command}</CommandText>
            </PromptLine>
          )}
          {entry.output && <OutputText>{entry.output}</OutputText>}
        </EntryBlock>
      ))}
      <InputForm onSubmit={handleSubmit}>
        <PromptLabel>guest@hysere ~$</PromptLabel>
        <CommandInput
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          autoFocus
          spellCheck={false}
          aria-label="Terminal command input"
        />
      </InputForm>
      <div ref={bottomRef} />
    </Container>
  );
};

export default Terminal;
