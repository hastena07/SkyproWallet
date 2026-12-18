import styled from 'styled-components';

export const Container = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #f8f9fa;
  padding: 169px 120px  120px;
`;

export const Card = styled.div`
  background: white;
  width: 100%;
  max-width: 379px;
  min-height: 334px;
  padding: 32px;
  border-radius: 30px;
  box-shadow: 0px 20px 67px -12px #00000021;
  box-sizing: border-box;
`;

export const Title = styled.h2`
  font-family: 'Montserrat', sans-serif;
  font-weight: 700;
  font-size: 24px;
  line-height: 100%;
  text-align: center;
  color: #000000;
  margin-bottom: 24px;
`;

export const FormGroup = styled.div`
  margin-bottom: 12px;
  position: relative;
  width: 100%;
  max-width: 313px; 
  margin-left: auto;
  margin-right: auto;
`;

export const InputWrapper = styled.div`
  position: relative;
  width: 100%;
  border-radius: 6px;
  transition: all 0.2s ease;
  
  /* Базовое состояние: серая обводка #999999 */
  border: 0.5px solid #999999;
  background: white;

  /* Ошибка */
  ${({ $hasError }) => $hasError && `
    background: #FFEBEB;
    border: 0.5px solid #F25050;
  `}

  /* Успех */
  ${({ $isValid, $hasError }) => $isValid && !$hasError && `
    background: #F1EBFD;
    border: 0.5px solid #7334EA;
  `}
`;

export const Input = styled.input`
  width: 100%;
  padding: 12px;
  border: none;
  background: transparent;
  font-family: 'Montserrat', sans-serif;
  font-size: 12px;
  color: #000000; /* При вводе текст становится черным */
  outline: none;
  &::placeholder { color: transparent; }
`;

export const Placeholder = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 12px;
  font-family: 'Montserrat', sans-serif;
  font-weight: 400;
  font-size: 12px;
  line-height: 100%;
  pointer-events: none;
  display: ${({ $isVisible }) => ($isVisible ? 'flex' : 'none')};
  align-items: center;
  color: ${({ $hasError, $isValid }) =>
  $hasError ? '#F25050' : ($isValid ? '#7334EA' : '#999999')};
`;

export const Star = styled.span`
  display: ${({ $showError }) => ($showError ? 'inline' : 'none')};
  color: #F25050;
  margin-left: 4px;
`;

export const GlobalErrorText = styled.div`
  font-family: 'Montserrat', sans-serif;
  font-weight: 400;
  font-size: 12px;
  line-height: 150%;
  text-align: center;
  color: #F84D4D;
  margin-top: 16px;
  margin-bottom: 8px;
`;

export const SubmitButton = styled.button`
 
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 24px 0px 0px 0px;
  width: 313px;
  height: 39px;
  padding: 12px;
  gap: 12px;
  border-radius: 6px;
  border: none;
  background-color: ${({ $isInvalid }) => ($isInvalid ? '#999999' : '#7334EA')};
  color: #FFFFFF;
  cursor: ${({ $isInvalid }) => ($isInvalid ? 'not-allowed' : 'pointer')};
  transition: background-color 0.2s ease;
  font-family: 'Montserrat', sans-serif;
  font-weight: 600;
  font-size: 12px;
  line-height: 100%;
  letter-spacing: 0px;
  text-align: center;
`;

export const SwitchText = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 24px;
  gap: 4px;
`;

export const QuestionText = styled.span`
  font-family: 'Montserrat', sans-serif;
  font-weight: 400;
  font-size: 12px;
  line-height: 150%;
  text-align: center;
  color: #999999;
`;

export const LinkText = styled.span`
  font-family: 'Montserrat', sans-serif;
  font-weight: 400;
  font-size: 12px;
  line-height: 150%;
  text-align: center;
  color: #999999;
  cursor: pointer;
  text-decoration: underline; 
   text-underline-offset: 5px;
  &:hover { color: #7334EA; } 
`;
