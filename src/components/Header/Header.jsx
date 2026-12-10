import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import { 
  HeaderBar, 
  LogoLink, 
  LogoImage, 
  NavWrapper, 
  NavButton, 
  LogoutButton 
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
      {}
      <LogoLink to="/expenses">
        <LogoImage src="/logo.png" alt="Skypro.Wallet" />
      </LogoLink>

      {}
      {activePage && (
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
          <LogoutButton onClick={handleLogout}>Выйти</LogoutButton>
        </NavWrapper>
      )}
    </HeaderBar>
  );
};

export default Header;