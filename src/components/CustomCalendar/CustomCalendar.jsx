import { useState } from 'react';
import {
  CalendarBox, HeaderBox, MonthTitle, NavBtn, Grid, DayName, Day,
} from './CustomCalendar.styles';

const DAY_NAMES = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
const MONTH_NAMES = [
  'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
  'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь',
];

const CustomCalendar = ({ selectedDate, onDateSelect }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDay = new Date(year, month, 1);
  let startOffset = firstDay.getDay() - 1;
  if (startOffset < 0) startOffset = 6;

  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  const days = [];
  for (let i = 0; i < startOffset; i++) days.push(null);
  for (let d = 1; d <= daysInMonth; d++) days.push(d);

  const handleDayClick = (day) => {
    if (!day) return;
    onDateSelect && onDateSelect(new Date(year, month, day));
  };

  const isSelected = (day) => {
    if (!day || !selectedDate) return false;
    return (
      selectedDate.getDate() === day &&
      selectedDate.getMonth() === month &&
      selectedDate.getFullYear() === year
    );
  };

  return (
    <CalendarBox>
      <HeaderBox>
        <NavBtn onClick={prevMonth}>‹</NavBtn>
        <MonthTitle>{MONTH_NAMES[month]} {year}</MonthTitle>
        <NavBtn onClick={nextMonth}>›</NavBtn>
      </HeaderBox>
      <Grid>
        {DAY_NAMES.map((d) => <DayName key={d}>{d}</DayName>)}
        {days.map((day, idx) => (
          <Day
            key={idx}
            $selected={isSelected(day)}
            $inactive={!day}
            onClick={() => handleDayClick(day)}
          >
            {day || ''}
          </Day>
        ))}
      </Grid>
    </CalendarBox>
  );
};

export default CustomCalendar;