import React, { useState, useEffect, useCallback } from 'react';
import styled from 'styled-components';
import useWindowsStore from '../store/useWindowsStore';

const Container = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 14px;
  gap: 12px;
  background: #111827;
  user-select: none;
`;

const Display = styled.div`
  background: rgba(15, 23, 42, 0.85);
  border: 1px solid var(--border-color);
  border-radius: 10px;
  padding: 12px 14px;
  text-align: right;
  font-family: var(--font-mono);
`;

const Expression = styled.div`
  font-size: 12px;
  min-height: 18px;
  color: var(--text-color-light);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const Value = styled.div`
  font-size: 28px;
  font-weight: 600;
  color: var(--text-color);
  font-variant-numeric: tabular-nums;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const Keypad = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
  flex: 1;
`;

const Key = styled.button<{ $variant?: 'op' | 'accent' | 'muted'; $span?: number }>`
  grid-column: span ${({ $span }) => $span ?? 1};
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.12s ease, transform 0.08s ease;
  background: ${({ $variant }) => {
    if ($variant === 'accent') return 'var(--accent-color)';
    if ($variant === 'op') return 'rgba(56, 189, 248, 0.16)';
    if ($variant === 'muted') return 'rgba(148, 163, 184, 0.14)';
    return 'rgba(255, 255, 255, 0.06)';
  }};
  color: ${({ $variant }) => ($variant === 'accent' ? '#0b1120' : 'var(--text-color)')};

  &:hover {
    filter: brightness(1.15);
  }

  &:active {
    transform: scale(0.96);
  }
`;

type Operator = '+' | '-' | '×' | '÷';

const calculate = (a: number, b: number, op: Operator): number => {
  switch (op) {
    case '+':
      return a + b;
    case '-':
      return a - b;
    case '×':
      return a * b;
    case '÷':
      return b === 0 ? NaN : a / b;
  }
};

const formatResult = (num: number): string => {
  if (Number.isNaN(num) || !Number.isFinite(num)) return 'Error';
  const rounded = Math.round(num * 1e10) / 1e10;
  return String(rounded);
};

const Calculator: React.FC = () => {
  const isFocused = useWindowsStore((s) => s.focusedWindowId === 'calculator');
  const [display, setDisplay] = useState('0');
  const [storedValue, setStoredValue] = useState<number | null>(null);
  const [operator, setOperator] = useState<Operator | null>(null);
  const [waitingForNext, setWaitingForNext] = useState(false);

  const inputDigit = useCallback(
    (digit: string) => {
      if (waitingForNext) {
        setDisplay(digit);
        setWaitingForNext(false);
      } else {
        setDisplay((prev) => (prev === '0' || prev === 'Error' ? digit : prev + digit));
      }
    },
    [waitingForNext]
  );

  const inputDecimal = useCallback(() => {
    if (waitingForNext) {
      setDisplay('0.');
      setWaitingForNext(false);
      return;
    }
    if (!display.includes('.')) {
      setDisplay((prev) => (prev === 'Error' ? '0.' : prev + '.'));
    }
  }, [display, waitingForNext]);

  const clearAll = useCallback(() => {
    setDisplay('0');
    setStoredValue(null);
    setOperator(null);
    setWaitingForNext(false);
  }, []);

  const handleOperator = useCallback(
    (nextOp: Operator) => {
      const current = parseFloat(display);
      if (Number.isNaN(current)) {
        clearAll();
        return;
      }

      if (storedValue !== null && operator && !waitingForNext) {
        const result = calculate(storedValue, current, operator);
        setDisplay(formatResult(result));
        setStoredValue(result);
      } else {
        setStoredValue(current);
      }

      setOperator(nextOp);
      setWaitingForNext(true);
    },
    [display, storedValue, operator, waitingForNext, clearAll]
  );

  const handleEquals = useCallback(() => {
    if (storedValue === null || !operator) return;
    const current = parseFloat(display);
    const result = calculate(storedValue, current, operator);
    setDisplay(formatResult(result));
    setStoredValue(null);
    setOperator(null);
    setWaitingForNext(true);
  }, [display, storedValue, operator]);

  const handleBackspace = useCallback(() => {
    if (waitingForNext) return;
    setDisplay((prev) => (prev.length > 1 ? prev.slice(0, -1) : '0'));
  }, [waitingForNext]);

  const handlePercent = () => {
    const val = parseFloat(display);
    if (!Number.isNaN(val)) setDisplay(formatResult(val / 100));
  };

  const toggleSign = () => {
    const val = parseFloat(display);
    if (!Number.isNaN(val) && val !== 0) setDisplay(formatResult(-val));
  };

  useEffect(() => {
    if (!isFocused) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (e.key >= '0' && e.key <= '9') inputDigit(e.key);
      else if (e.key === '.') inputDecimal();
      else if (e.key === '+') handleOperator('+');
      else if (e.key === '-') handleOperator('-');
      else if (e.key === '*') handleOperator('×');
      else if (e.key === '/') {
        e.preventDefault();
        handleOperator('÷');
      } else if (e.key === 'Enter' || e.key === '=') handleEquals();
      else if (e.key === 'Backspace') handleBackspace();
      else if (e.key === 'Escape') clearAll();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isFocused, inputDigit, inputDecimal, handleOperator, handleEquals, handleBackspace, clearAll]);

  return (
    <Container>
      <Display>
        <Expression>
          {storedValue !== null && operator ? `${formatResult(storedValue)} ${operator}` : ''}
        </Expression>
        <Value>{display}</Value>
      </Display>
      <Keypad>
        <Key $variant="muted" onClick={clearAll}>
          C
        </Key>
        <Key $variant="muted" onClick={toggleSign}>
          ±
        </Key>
        <Key $variant="muted" onClick={handlePercent}>
          %
        </Key>
        <Key $variant="op" onClick={() => handleOperator('÷')}>
          ÷
        </Key>

        <Key onClick={() => inputDigit('7')}>7</Key>
        <Key onClick={() => inputDigit('8')}>8</Key>
        <Key onClick={() => inputDigit('9')}>9</Key>
        <Key $variant="op" onClick={() => handleOperator('×')}>
          ×
        </Key>

        <Key onClick={() => inputDigit('4')}>4</Key>
        <Key onClick={() => inputDigit('5')}>5</Key>
        <Key onClick={() => inputDigit('6')}>6</Key>
        <Key $variant="op" onClick={() => handleOperator('-')}>
          −
        </Key>

        <Key onClick={() => inputDigit('1')}>1</Key>
        <Key onClick={() => inputDigit('2')}>2</Key>
        <Key onClick={() => inputDigit('3')}>3</Key>
        <Key $variant="op" onClick={() => handleOperator('+')}>
          +
        </Key>

        <Key $span={2} onClick={() => inputDigit('0')}>
          0
        </Key>
        <Key onClick={inputDecimal}>.</Key>
        <Key $variant="accent" onClick={handleEquals}>
          =
        </Key>
      </Keypad>
    </Container>
  );
};

export default Calculator;
