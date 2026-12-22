import styled from 'styled-components';

export const PageWrapper = styled.div`
  max-width: 100%;
  margin: 0 auto;
`;

export const PageTitle = styled.h1`
  font-family: 'Montserrat', sans-serif;
  font-weight: 700;
  font-size: 32px;
  line-height: 150%;
  letter-spacing: 0;
  margin: 36px 120px 32px;
  color: #000000;

  @media (max-width: 768px) {
    margin: 24px 20px 20px;
    font-size: 24px;
  }
`;