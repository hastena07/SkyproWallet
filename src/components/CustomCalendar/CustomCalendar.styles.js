import styled from 'styled-components';

export const CalendarBox = styled.div`
  width: 379px;
  min-height: 540px;
  background: #FFFFFF;
  border-radius: 30px;
  box-shadow: 0px 20px 67px -12px #00000021;
  padding: 32px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
`;

export const HeaderBox = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  margin-bottom: 24px;
`;

export const Title = styled.h2`
  font-family: 'Montserrat', sans-serif;
  font-weight: 700;
  font-size: 24px;
  line-height: 100%;
  letter-spacing: 0;
  color: #000000;
  margin: 0;
`;

export const WeekDaysRow = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 6px;
  text-align: center;
  padding-bottom: 1px;
  border-bottom: 0.5px solid #999999;
  margin-bottom: 24px;
  position: sticky;
  top: 0;
  background: #FFFFFF;
  z-index: 2;
`;

export const DayName = styled.div`
  font-family: 'Montserrat', sans-serif;
  font-weight: 400;
  font-size: 12px;
  line-height: 100%;
  letter-spacing: 0;
  text-align: center;
  color: #999999;
`;

export const ScrollArea = styled.div`
  flex: 1;
  overflow-y: auto;
  max-height: 360px;
  &::-webkit-scrollbar { display: none; }
  scrollbar-width: none;
  -ms-overflow-style: none;
`;

export const MonthTitle = styled.div`
  font-family: 'Montserrat', sans-serif;
  font-weight: 600;
  font-size: 16px;
  line-height: 100%;
  letter-spacing: 0;
  color: #000000;
  margin-bottom: 16px;
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 6px;
  text-align: center;
  margin-bottom: 24px;
`;

export const Day = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 60px;
  padding: 10px 15px;
  gap: 10px;
  box-sizing: border-box;
  cursor: ${({ $inactive }) => ($inactive ? 'default' : 'pointer')};

  font-family: 'Montserrat', sans-serif;
  font-weight: 400;
  font-size: 12px;
  line-height: 100%;
  letter-spacing: 0;
  text-align: center;

    color: ${({ $selected, $edge, $inactive }) =>
    $inactive ? '#d1d5db'
    : $edge ? '#7334EA'
    : $selected ? '#7334EA'
    : '#000000'};

  background-color: ${({ $selected }) => ($selected ? '#F1EBFD' : 'transparent')};

  transition: background-color 0.2s;

  &:hover {
    background-color: ${({ $selected, $inactive }) =>
      $selected ? '#F1EBFD' : $inactive ? 'transparent' : '#f3f4f6'};
  }
`;