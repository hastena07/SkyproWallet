import styled from 'styled-components';

export const Card = styled.div`
  background: white;
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
  height: fit-content;
`;

export const Title = styled.h3`
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 20px;
  color: #1f2937;
`;

export const FormGroup = styled.div`
  margin-bottom: 16px;
`;

export const Label = styled.label`
  display: block;
  margin-bottom: 8px;
  font-size: 14px;
  color: #374151;
  font-weight: 500;
`;

export const Input = styled.input`
  width: 100%;
  padding: 10px 12px;
  border: 1px solid ${({ $hasError }) => ($hasError ? '#ef4444' : '#d1d5db')};
  background-color: ${({ $hasError }) => ($hasError ? '#fef2f2' : 'white')};
  border-radius: 8px;
  font-size: 14px;
  color: #1f2937;
  outline: none;

  &:focus { border-color: #7c3aed; }
`;

export const ChipsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

export const Chip = styled.button`
  padding: 6px 12px;
  border-radius: 16px;
  cursor: pointer;
  font-size: 13px;
  transition: all 0.2s;
  border: 1px solid ${({ $active }) => ($active ? '#7c3aed' : '#d1d5db')};
  background-color: ${({ $active }) => ($active ? '#f3e8ff' : 'white')};
  color: ${({ $active }) => ($active ? '#7c3aed' : '#4b5563')};
  font-weight: ${({ $active }) => ($active ? 500 : 400)};

  &:hover { border-color: #7c3aed; }
`;

export const SubmitButton = styled.button`
  width: 100%;
  background-color: #7c3aed;
  color: white;
  border: none;
  padding: 12px;
  border-radius: 8px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  margin-top: 12px;
  transition: background-color 0.2s;

  &:hover { background-color: #6d28d9; }
`;