import React, { useState, useEffect } from 'react';
import styled from 'styled-components';

const ClockWidgetContainer = styled.div`
  width: 316px;
  padding: 20px;
  background: var(--surface-elevated);
  backdrop-filter: blur(20px);
  border-radius: 12px;
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.5);
  border: 1px solid var(--border-color);
  color: var(--text-color);
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const TimeDisplay = styled.div`
  font-size: 2.25rem;
  font-weight: 700;
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
  color: var(--accent-color);
  margin-bottom: 4px;
  letter-spacing: -0.02em;
`;

const DateDisplay = styled.div`
  font-size: 13px;
  color: var(--text-color-light);
  margin-bottom: 16px;
`;

const CalendarContainer = styled.div`
  width: 100%;
  border-top: 1px solid var(--border-color);
  padding-top: 14px;
`;

const CalendarHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  font-size: 13px;
  font-weight: 600;
`;

const HeaderNav = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
`;

const NavButton = styled.button`
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid transparent;
  color: var(--text-color);
  font-size: 13px;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 6px;
  transition: background-color 0.12s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.12);
  }
`;

const DaysOfWeek = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  margin-bottom: 6px;
`;

const DayName = styled.div`
  text-align: center;
  padding: 4px 0;
  font-size: 11px;
  font-weight: 600;
  color: var(--text-color-light);
`;

const CalendarGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 4px;
`;

const CalendarDay = styled.button<{
  $isCurrentMonth: boolean;
  $isToday: boolean;
  $isSelected: boolean;
}>`
  padding: 6px 0;
  text-align: center;
  border-radius: 6px;
  border: 1px solid
    ${({ $isSelected, $isToday }) =>
      $isSelected && !$isToday ? 'var(--accent-color)' : 'transparent'};
  background: ${({ $isToday }) => ($isToday ? 'var(--accent-color)' : 'transparent')};
  color: ${({ $isToday }) => ($isToday ? '#0b1120' : 'var(--text-color)')};
  opacity: ${({ $isCurrentMonth }) => ($isCurrentMonth ? 1 : 0)};
  pointer-events: ${({ $isCurrentMonth }) => ($isCurrentMonth ? 'auto' : 'none')};
  font-size: 12px;
  font-weight: ${({ $isToday }) => ($isToday ? 700 : 400)};
  cursor: pointer;
  transition: background-color 0.12s ease;

  &:hover {
    background: ${({ $isToday }) =>
      $isToday ? 'var(--accent-color)' : 'rgba(255, 255, 255, 0.08)'};
  }
`;

const daysOfWeek = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const monthNames = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const ClockWidget: React.FC = () => {
  const [time, setTime] = useState(() => new Date());
  const [currentMonth, setCurrentMonth] = useState(() => new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(() => new Date().getFullYear());
  const [selectedDay, setSelectedDay] = useState<number | null>(null);

  useEffect(() => {
    const timerId = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(timerId);
  }, []);

  const formattedTime = time.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
  const formattedDate = time.toLocaleDateString([], {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  const generateCalendarDays = (year: number, month: number) => {
    const firstDayOfMonth = new Date(year, month, 1);
    const lastDayOfMonth = new Date(year, month + 1, 0);
    const numDaysInMonth = lastDayOfMonth.getDate();
    const firstDayOfWeek = firstDayOfMonth.getDay();

    const days: Array<number | null> = [];
    for (let i = 0; i < firstDayOfWeek; i++) days.push(null);
    for (let i = 1; i <= numDaysInMonth; i++) days.push(i);
    while (days.length < 42) days.push(null);
    return days;
  };

  const goToPreviousMonth = () => {
    setSelectedDay(null);
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear((y) => y - 1);
    } else {
      setCurrentMonth((m) => m - 1);
    }
  };

  const goToNextMonth = () => {
    setSelectedDay(null);
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear((y) => y + 1);
    } else {
      setCurrentMonth((m) => m + 1);
    }
  };

  const jumpToToday = () => {
    const now = new Date();
    setCurrentMonth(now.getMonth());
    setCurrentYear(now.getFullYear());
    setSelectedDay(now.getDate());
  };

  const calendarDays = generateCalendarDays(currentYear, currentMonth);
  const today = new Date();
  const isCurrentMonthAndYear =
    today.getMonth() === currentMonth && today.getFullYear() === currentYear;

  return (
    <ClockWidgetContainer>
      <TimeDisplay>{formattedTime}</TimeDisplay>
      <DateDisplay>{formattedDate}</DateDisplay>

      <CalendarContainer>
        <CalendarHeader>
          <span>
            {monthNames[currentMonth]} {currentYear}
          </span>
          <HeaderNav>
            {!isCurrentMonthAndYear && (
              <NavButton onClick={jumpToToday} title="Jump to today">
                Today
              </NavButton>
            )}
            <NavButton onClick={goToPreviousMonth} aria-label="Previous month">
              ‹
            </NavButton>
            <NavButton onClick={goToNextMonth} aria-label="Next month">
              ›
            </NavButton>
          </HeaderNav>
        </CalendarHeader>
        <DaysOfWeek>
          {daysOfWeek.map((day) => (
            <DayName key={day}>{day}</DayName>
          ))}
        </DaysOfWeek>
        <CalendarGrid>
          {calendarDays.map((day, index) => (
            <CalendarDay
              key={index}
              $isCurrentMonth={day !== null}
              $isToday={isCurrentMonthAndYear && day === today.getDate()}
              $isSelected={day !== null && selectedDay === day}
              onClick={() => day && setSelectedDay(day)}
            >
              {day ?? ''}
            </CalendarDay>
          ))}
        </CalendarGrid>
      </CalendarContainer>
    </ClockWidgetContainer>
  );
};

export default ClockWidget;
