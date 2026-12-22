import styled from 'styled-components';

export const Layout = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 34px;
  margin: 0 120px;

  @media (max-width: 1100px) {
    flex-direction: column;
    margin: 0 20px;
  }
`;