import styled from 'styled-components';
import { Link } from 'react-router-dom'; // Обязательно импортируем Link

export const HeaderBar = styled.header`
  background: #FFFFFF;
  width: 100%;
  height: 64px;
  opacity: 1;
  display: flex;
  align-items: center;
  border-bottom: 1px solid #e5e7eb; /* Тонкая линия снизу */
  padding-left: 120px;
  padding-right: 120px;
  box-sizing: border-box;
`;


export const LogoLink = styled(Link)`
  display: flex;
  align-items: center;
  height: 19px;
  width: 143px;
  opacity: 1;
  text-decoration: none; /* Убираем подчеркивание ссылки */
`;


export const LogoImage = styled.img`
  width: 143px;
  height: 19px;
  object-fit: contain;
`;

export const NavWrapper = styled.div`
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 32px;
`;

export const NavButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  font-size: 16px;
  font-weight: 500;
  color: ${({ $active }) => ($active ? '#1f2937' : '#6b7280')};
  transition: color 0.2s;
  padding: 0;

  &:hover { color: #1f2937; }
`;

export const LogoutButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  font-size: 16px;
  font-weight: 500;
  color: #6b7280;
  transition: color 0.2s;
  padding: 0;

  &:hover { color: #ef4444; }
`;