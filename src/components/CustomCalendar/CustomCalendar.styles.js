import styled from 'styled-components';

export const CalendarBox = styled.div`
  background: white;
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
`;

export const HeaderBox = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
`;

export const MonthTitle = styled.span`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
`;

export const NavBtn = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  color: #6b7280;
  font-size: 18px;
  padding: 4px 8px;
  border-radius: 4px;

  &:hover { background-color: #f3f4f6; }
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 4px;
  text-align: center;
`;

export const DayName = styled.div`
  font-size: 12px;
  color: #9ca3af;
  padding: 4px 0;
  font-weight: 500;
`;

export const Day = styled.div`
  padding: 8px 0;
  border-radius: 6px;
  cursor: ${({ $inactive }) => ($inactive ? 'default' : 'pointer')};
  font-size: 14px;
  color: ${({ $selected, $inactive }) =>
    $selected ? 'white' : $inactive ? '#d1d5db' : '#1f2937'};
  background-color: ${({ $selected }) => ($selected ? '#7c3aed' : 'transparent')};
  font-weight: ${({ $selected }) => ($selected ? 600 : 400)};
  transition: background-color 0.2s;

  &:hover {
    background-color: ${({ $selected, $inactive }) =>
      $selected ? '#6d28d9' : $inactive ? 'transparent' : '#f3f4f6'};
  }
`;