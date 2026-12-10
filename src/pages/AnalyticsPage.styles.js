import styled from 'styled-components';

export const Layout = styled.div`
  display: grid;
  grid-template-columns: 320px 1fr;
  gap: 24px;
  align-items: start;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

export const ChartCard = styled.div`
  background: white;
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
`;

export const StatsHeader = styled.div`
  margin-bottom: 24px;
`;

export const TotalLabel = styled.div`
  font-size: 13px;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 4px;
`;

export const TotalSum = styled.div`
  font-size: 32px;
  font-weight: 700;
  color: #1f2937;
`;

export const PeriodText = styled.div`
  font-size: 13px;
  color: #9ca3af;
  margin-top: 4px;
`;

export const ChartContainer = styled.div`
  width: 100%;
  height: 350px;
`;

export const ResetButton = styled.button`
  margin-top: 12px;
  background: none;
  border: none;
  color: #7c3aed;
  cursor: pointer;
  font-weight: 500;
`;

export const NoData = styled.p`
  color: #9ca3af;
  text-align: center;
  padding: 60px 0;
`;