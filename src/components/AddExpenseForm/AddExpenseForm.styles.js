import styled from 'styled-components';

export const Card = styled.div`
  margin-right: 120px;
  border-radius: 30px;
  background: #FFFFFF;
  box-shadow: 0px 20px 67px -12px #00000021;
  padding: 32px;
`;

export const Title = styled.h3`
 font-family: Montserrat;
 font-weight: 700;
 font-style: Bold;
 font-size: 24px;
 color: #000000;
 margin-bottom: 24px;
 vertical-align: middle;

`;

export const FormGroup = styled.div`
  margin-bottom: 24px;
  position: relative;
`;

export const Label = styled.label`
  display: block;
  margin-bottom: 16px;
  font-family: 'Montserrat', sans-serif;
  font-weight: 600;
  font-size: 16px;
  line-height: 100%;
  letter-spacing: 0px;
  color: #000000;
`;

export const InputWrapper = styled.div`
  position: relative;
  width: 100%;
  border-radius: 8px;
  transition: all 0.2s ease;

  ${({ $hasError }) => $hasError && `
    background: #F4F5F6;
    border-radius: 8px;
  `}

  &:focus-within > div[data-placeholder] {
    display: none;
  }
`;

export const Input = styled.input`
  width: 100%;
  padding: 10px 12px;
  border: 1px solid ${({ $hasError }) => ($hasError ? '#F25050' : '#999999')};
  background-color: ${({ $hasError }) => ($hasError ? '#FFEBEB' : 'white')};
  border-radius: 8px;
  font-size: 12px;
  color: #000000;
  outline: none;
  font-family: 'Montserrat', sans-serif;
  box-sizing: border-box;
  cursor: pointer;

  &:focus {
    border-color: ${({ $hasError }) => ($hasError ? '#F25050' : '#7c3aed')};
    cursor: text;
  }

    &[type='date']::-webkit-calendar-picker-indicator {
    opacity: 0;
    transition: opacity 0.2s;
    cursor: pointer;
  }

  &[type='date']::-webkit-datetime-edit {
    color: transparent;
  }

  &[type='date']:focus::-webkit-calendar-picker-indicator {
    opacity: 1;
  }

  &[type='date']:focus::-webkit-datetime-edit {
    color: #000000;
  }

  ${({ $hasValue }) =>
    $hasValue &&
    `
    &[type='date']::-webkit-datetime-edit {
      color: #000000;
    }
  `}
`;

export const FieldPlaceholder = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 10px 12px;
  font-family: 'Montserrat', sans-serif;
  font-size: 12px;
  pointer-events: none;
  display: flex;
  align-items: center;
  color: ${({ $hasError }) => ($hasError ? '#F25050' : '#999999')};
`;

export const Star = styled.span`
  display: ${({ $showError }) => ($showError ? 'inline' : 'none')};
  color: #F25050;
  margin-left: 4px;
`;

export const ChipsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

export const Chip = styled.button`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 16px;
  cursor: pointer;
  font-size: 13px;
  transition: background-color 0.2s, color 0.2s;
  border: none;

  background-color: ${({ $active }) => ($active ? '#F1EBFD' : '#F4F5F6')};
  color: ${({ $active }) => ($active ? '#7334EA' : '#4b5563')};
  font-weight: ${({ $active }) => ($active ? 500 : 400)};

  &:hover {
    background-color: #F1EBFD;
    color: #7334EA;
  }
`;

export const ChipIcon = styled.img`
  width: 16px;
  height: 16px;
  object-fit: contain;
  flex-shrink: 0;
`;

export const SubmitButton = styled.button`
  width: 100%;
  background-color: ${({ $isInvalid }) => ($isInvalid ? '#999999' : '#7c3aed')};
  color: white;
  border: none;
  padding: 12px;
  border-radius: 8px;
  font-size: 15px;
  font-weight: 600;
  cursor: ${({ $isInvalid }) => ($isInvalid ? 'not-allowed' : 'pointer')};
   transition: background-color 0.2s;

  &:hover {
    background-color: ${({ $isInvalid }) => ($isInvalid ? '#999999' : '#7334EA')};
  }
`;