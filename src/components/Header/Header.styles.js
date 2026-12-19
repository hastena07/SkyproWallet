import styled from 'styled-components';
import { Link } from 'react-router-dom';

export const HeaderBar = styled.header`
  background: #FFFFFF;
  width: 100%;
  height: 64px;
  display: flex;
  align-items: center;
  border-bottom: 1px solid #e5e7eb;
`;

export const HeaderContent = styled.div`
  width: 100%;
  margin: 0 auto;
  padding: 0 120px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-sizing: border-box;

  @media (max-width: 768px) {
    padding: 0 20px;
  }
`;

export const LogoLink = styled(Link)`
  display: flex;
  align-items: center;
  height: 19px;
  width: 143px;
  text-decoration: none;
  flex-shrink: 0;
`;

export const LogoImage = styled.img`
  width: 143px;
  height: 19px;
  object-fit: contain;
`;

export const NavWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 48px;
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
`;

export const RightBlock = styled.div`
  display: flex;
  align-items: center;
  margin-left: auto;
`;

export const NavButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  font-family: 'Montserrat', sans-serif;
  font-size: 14px;
  line-height: 170%;
  letter-spacing: 0px;
  text-align: center;
  transition: color 0.2s ease, font-weight 0.2s ease;
  color: #000000;
  font-weight: 400;
  text-decoration: none;

  ${({ $active }) => $active && `
    color: #7334EA;
    font-weight: 600;
    text-decoration: underline;
    text-underline-offset: 4px;
  `}

  &:hover {
    color: #7334EA;
    font-weight: 600;
  }
`;

export const LogoutButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  font-family: 'Montserrat', sans-serif;
  font-weight: 600;       
  font-size: 14px;
  line-height: 170%;
  letter-spacing: 0px;
  text-align: center;
  color: #000000;
  transition: color 0.2s ease;
  &:hover {
    color: #7334EA;
  }
`;