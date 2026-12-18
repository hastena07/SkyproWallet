import styled from 'styled-components';

export const Layout = styled.div`
  display: flex;
  gap: 32px;              
  align-items: flex-start;
  margin-left: 120px;
  margin-right: 120px;

  @media (max-width: 1100px) {
    flex-direction: column;
  }
`;

export const ChartCard = styled.div`
  width: 100%;
  min-height: 540px;
  background: #FFFFFF;
  border-radius: 30px;
  box-shadow: 0px 20px 67px -12px #00000021;
  padding: 32px;
  box-sizing: border-box;

  @media (max-width: 1100px) {
    width: 100%;
  }
`;

export const StatsHeader = styled.div`
  margin-bottom: 0;
`;

export const TotalSum = styled.div`
  font-family: 'Montserrat', sans-serif;
  font-weight: 700;
  font-size: 24px;
  line-height: 100%;
  letter-spacing: 0;
  color: #000000;
`;

export const PeriodText = styled.div`
  margin-top: 12px;
  font-family: 'Montserrat', sans-serif;
  font-weight: 400;
  font-size: 12px;
  line-height: 100%;
  color: #999999;
`;

export const ChartContainer = styled.div`
  width: 100%;
  height: 360px;
  margin-top: 24px;
`;

export const ResetButton = styled.button`
  margin-top: 12px;
  background: none;
  border: none;
  color: #7334EA;
  cursor: pointer;
  font-family: 'Montserrat', sans-serif;
  font-weight: 500;
  font-size: 12px;
`;

export const NoData = styled.p`
  color: #999999;
  text-align: center;
  padding: 60px 0;
  font-family: 'Montserrat', sans-serif;
`;