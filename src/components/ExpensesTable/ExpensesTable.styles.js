import styled from 'styled-components';

export const Wrapper = styled.div`
  background: white;
  border-radius: 12px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
  overflow: hidden;
`;

export const TableHeader = styled.div`
  padding: 20px 24px;
  border-bottom: 1px solid #e5e7eb;
`;

export const TableTitle = styled.h3`
  font-size: 18px;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 16px;
`;

export const Controls = styled.div`
  display: flex;
  gap: 12px;
`;

export const Select = styled.select`
  padding: 8px 12px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  background-color: #f9fafb;
  color: #374151;
  outline: none;
  cursor: pointer;
  font-size: 14px;
`;

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

export const Th = styled.th`
  text-align: left;
  padding: 14px 24px;
  background-color: #f9fafb;
  color: #6b7280;
  font-weight: 500;
  font-size: 13px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  border-bottom: 1px solid #e5e7eb;
`;

export const Tr = styled.tr`
  td { transition: background-color 0.2s, color 0.2s; }

  ${({ $editing }) =>
    $editing &&
    `
    td {
      background-color: #ecfdf5 !important;
      color: #065f46 !important;
    }
  `}
`;

export const Td = styled.td`
  padding: 14px 24px;
  border-bottom: 1px solid #f3f4f6;
  color: #1f2937;
  font-size: 14px;
`;

export const EditInput = styled.input`
  width: 100%;
  padding: 4px 8px;
  border: 1px solid #065f46;
  border-radius: 4px;
  background: white;
  color: #065f46;
  outline: none;
  font-size: 14px;
`;

export const Actions = styled.div`
  display: flex;
  gap: 8px;
`;

export const IconButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  color: ${({ $variant }) =>
    $variant === 'save' ? '#059669'
    : $variant === 'cancel' ? '#dc2626'
    : '#9ca3af'};
  font-size: 16px;
  padding: 4px;
  transition: opacity 0.2s;

  &:hover { opacity: 0.7; }
`;

export const TotalRow = styled.div`
  padding: 16px 24px;
  display: flex;
  justify-content: space-between;
  font-weight: 600;
  font-size: 16px;
  background-color: #f9fafb;
`;

export const EmptyMsg = styled.div`
  padding: 32px;
  text-align: center;
  color: #9ca3af;
  font-size: 14px;
`;