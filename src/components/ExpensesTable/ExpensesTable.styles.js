import styled from 'styled-components';

export const Wrapper = styled.div`
  width: 100%;
  border-radius: 30px;
  background: #FFFFFF;
  box-shadow: 0px 20px 67px -12px #00000021;
  margin-left: 120px;
  overflow: hidden;
`;

export const TableHeader = styled.div`
  padding: 32px 32px 0;
  
`;

export const TableTitle = styled.h3`
  font-family: 'Montserrat', sans-serif;
  font-weight: 700;
  font-size: 24px;
  line-height: 100%;
  color: #000000;
  margin-bottom: 32px;
`;

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

export const Th = styled.th`
  text-align: left;
  padding: 0px 32px 6px 32px;
  font-family: 'Montserrat', sans-serif;
  font-weight: 400;
  font-size: 12px;
  color: #999999;
  line-height: 100%;
  letter-spacing: 0px;
  vertical-align: middle;
  border-bottom: 0.5px solid #999999; 
`;

export const Tr = styled.tr`
  td { transition: background-color 0.2s, color 0.2s; }
`;

export const Td = styled.td`
  padding-left: 32px;
  padding-top: 14px;
   color: #000000;
  font-family: 'Montserrat', sans-serif;
  font-size: 12px;
  text-align: left;
`;

export const Actions = styled.div`
  display: flex;
  gap: 8px;
`;

export const IconButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: opacity 0.2s;

  &:hover { opacity: 0.7; }
`;