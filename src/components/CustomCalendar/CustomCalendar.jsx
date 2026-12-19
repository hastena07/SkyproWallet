import { useRef, useEffect, useState } from 'react';
import {
  CalendarBox, HeaderBox, Title,
  WeekDaysRow, DayName, ScrollArea, MonthTitle, Grid, Day,
} from './CustomCalendar.styles';

const DAY_NAMES = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
const MONTH_NAMES = [
  'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
  'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь',
];

const CustomCalendar = ({
  range,
  onRangeChange,
  selectedDate,
  onDateSelect,
  mode = 'range',
}) => {
  const scrollRef = useRef(null);
  const [pendingStart, setPendingStart] = useState(null);

  useEffect(() => {
    if (!scrollRef.current) return;
    const target = mode === 'single' ? selectedDate : range?.start;
    if (!target) return;
    const monthEl = scrollRef.current.querySelector(
      `[data-month="${target.getMonth()}-${target.getFullYear()}"]`
    );
    if (monthEl) {
      monthEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [mode, selectedDate, range?.start]);

  const handleDayClick = (day, month, year) => {
    if (!day) return;
    const clicked = new Date(year, month, day);

    if (mode === 'single') {
      onDateSelect && onDateSelect(clicked);
      return;
    }

    if (!pendingStart) {
      setPendingStart(clicked);
      onRangeChange && onRangeChange({ start: clicked, end: clicked });
    } else {
      const start = clicked < pendingStart ? clicked : pendingStart;
      const end = clicked < pendingStart ? pendingStart : clicked;
      onRangeChange && onRangeChange({ start, end });
      setPendingStart(null);
    }
  };

  const isStart = (day, month, year) => {
    const target = mode === 'single' ? selectedDate : range?.start;
    if (!day || !target) return false;
    return (
      target.getDate() === day &&
      target.getMonth() === month &&
      target.getFullYear() === year
    );
  };

  const isEnd = (day, month, year) => {
    if (mode === 'single' || !day || !range?.end) return false;
    return (
      range.end.getDate() === day &&
      range.end.getMonth() === month &&
      range.end.getFullYear() === year
    );
  };

  const isInRange = (day, month, year) => {
    if (mode === 'single' || !day || !range?.start || !range?.end) return false;
    const date = new Date(year, month, day).setHours(0, 0, 0, 0);
    const start = new Date(range.start).setHours(0, 0, 0, 0);
    const end = new Date(range.end).setHours(0, 0, 0, 0);
    return date > start && date < end;
  };

  const now = new Date();
  const startYear = now.getFullYear();
  const startMonth = now.getMonth();

  const months = [];
  for (let i = 0; i < 12; i++) {
    const month = (startMonth + i) % 12;
    const year = startYear + Math.floor((startMonth + i) / 12);
    months.push({ month, year });
  }

  return (
    <CalendarBox>
      <HeaderBox>
        <Title>Период</Title>
      </HeaderBox>

      <WeekDaysRow>
        {DAY_NAMES.map((d) => (
          <DayName key={d}>{d}</DayName>
        ))}
      </WeekDaysRow>

      <ScrollArea ref={scrollRef}>
        {months.map(({ month, year }) => {
          const firstDay = new Date(year, month, 1);
          let startOffset = firstDay.getDay() - 1;
          if (startOffset < 0) startOffset = 6;

          const daysInMonth = new Date(year, month + 1, 0).getDate();
          const days = [];
          for (let i = 0; i < startOffset; i++) days.push(null);
          for (let d = 1; d <= daysInMonth; d++) days.push(d);

          return (
            <div key={`${month}-${year}`} data-month={`${month}-${year}`}>
              <MonthTitle>
                {MONTH_NAMES[month]} {year}
              </MonthTitle>
              <Grid>
                {days.map((day, idx) => {
                  const startSelected = isStart(day, month, year);
                  const endSelected = isEnd(day, month, year);
                  const inRange = isInRange(day, month, year);
                  const selected = startSelected || endSelected || inRange;

                  return (
                    <Day
                      key={idx}
                      $selected={selected}
                      $edge={startSelected || endSelected}
                      $inactive={!day}
                      onClick={() => handleDayClick(day, month, year)}
                    >
                      {day || ''}
                    </Day>
                  );
                })}
              </Grid>
            </div>
          );
        })}
      </ScrollArea>
    </CalendarBox>
  );
};

export default CustomCalendar;