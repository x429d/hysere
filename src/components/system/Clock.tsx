import React, { useState, useEffect } from 'react';
import styled from 'styled-components';

const ClockContainer = styled.div`
  color: var(--text-color);
  font-size: 13px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  line-height: 1;
`;

const Clock: React.FC = () => {
  const [time, setTime] = useState(() => new Date());

  useEffect(() => {
    const timerId = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => {
      clearInterval(timerId);
    };
  }, []);

  return (
    <ClockContainer>
      {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
    </ClockContainer>
  );
};

export default Clock;
