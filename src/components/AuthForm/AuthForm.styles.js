import styled from 'styled-components';

export const Container = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #f8f9fa;
  padding: 20px;
`;

export const Card = styled.div`
  background: white;
  padding: 40px;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
  width: 100%;
  max-width: 420px;
`;

export const Title = styled.h2`
  font-size: 24px;
  font-weight: 600;
  margin-bottom: 28px;
  text-align: center;
  color: #1f2937;
`;

export const FormGroup = styled.div`
  margin-bottom: 18px;
  position: relative;
`;

export const InputWrapper = styled.div`
  position: relative;
  width: 100%;
`;

export const Input = styled.input`
  width: 100%;
  padding: 12px 16px;
  border: 1px solid ${({ $hasError }) => ($hasError ? '#F84D4D' : '#d1d5db')};
  background-color: white;
  border-radius: 8px;
  font-size: 15px;
  color: #1f2937;
  outline: none;
  transition: border-color 0.2s;
  &::placeholder { color: transparent; }
  &:focus { border-color: ${({ $hasError }) => ($hasError ? '#F84D4D' : '#7c3aed')}; }
`;

export const Placeholder = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 12px 16px;
  font-size: 15px;
  color: #9ca3af;
  pointer-events: none;
  display: ${({ $isVisible }) => ($isVisible ? 'block' : 'none')};
`;


export const Star = styled.span`
  display: ${({ $showError }) => ($showError ? 'inline' : 'none')};
  color: #F84D4D;
  margin-left: 4px;
`;

export const ErrorText = styled.span`
  color: #F84D4D;
  font-size: 12px;
  margin-top: 6px;
  display: block;
`;

export const GlobalErrorText = styled.div`
  font-family: 'Montserrat', sans-serif;
  font-weight: 400;
  font-size: 12px;
  line-height: 150%;
  letter-spacing: 0%;
  text-align: center;
  color: #F84D4D;
  margin-top: 16px;
  margin-bottom: 8px;
`;

export const SubmitButton = styled.button`
  width: 100%;
  background-color: ${({ $isInvalid }) => ($isInvalid ? '#999999' : '#7c3aed')};
  color: white;
  border: none;
  padding: 14px;
  border-radius: 8px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  margin-top: 12px;
  transition: background-color 0.2s;

  &:hover { 
    background-color: ${({ $isInvalid }) => ($isInvalid ? '#999999' : '#6d28d9')}; 
  }
`;

export const SwitchText = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 20px;
  gap: 4px;
`;


export const QuestionText = styled.span`
  color: #999999;
  font-size: 12px;
`;


export const LinkText = styled.span`
  color: #999999;
  font-size: 12px;
  cursor: pointer;
  text-decoration: none;
  
  &:hover {
    text-decoration: underline;
  }
`;