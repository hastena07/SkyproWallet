import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import {
  HeaderBar,
  HeaderContent,
  LogoLink,
  LogoImage,
  NavWrapper,
  RightBlock,
  NavButton,
  LogoutButton,
} from './Header.styles';

const Header = ({ activePage }) => {
  const navigate = useNavigate();
  const { setIsAuth } = useAppContext();

  const handleLogout = () => {
    setIsAuth(false);
    navigate('/login');
  };

  return (
    <HeaderBar>
      <HeaderContent>
        <LogoLink to="/expenses">
          <LogoImage src="/logo.png" alt="Skypro.Wallet" />
        </LogoLink>

        {/* Навигация и "Выйти" — только если activePage передан */}
        {activePage && (
          <>
            <NavWrapper>
              <NavButton
                $active={activePage === 'expenses'}
                onClick={() => navigate('/expenses')}
              >
                Мои расходы
              </NavButton>
              <NavButton
                $active={activePage === 'analytics'}
                onClick={() => navigate('/analytics')}
              >
                Анализ расходов
              </NavButton>
            </NavWrapper>

            <RightBlock>
              <LogoutButton onClick={handleLogout}>Выйти</LogoutButton>
            </RightBlock>
          </>
        )}
      </HeaderContent>
    </HeaderBar>
  );
};

export default Header;