import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import Header from '../Header/Header';
import {
  Container, Card, Title, FormGroup, InputWrapper, Input, Placeholder, Star,
  SubmitButton, SwitchText, QuestionText, LinkText, GlobalErrorText,
} from './AuthForm.styles';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const AuthForm = ({ type }) => {
  const navigate = useNavigate();
  const { login, register } = useAppContext();
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const isRegister = type === 'register';

  const isValidName = formData.name.trim().length > 0;
  const isValidEmail = EMAIL_RE.test(formData.email);
  const isValidPassword = formData.password.length >= 6;

  const validate = () => {
    const newErrors = {};
    if (isRegister && !isValidName) newErrors.name = 'Введите имя';
    if (!isValidEmail) newErrors.email = 'Введите корректный email';
    if (!isValidPassword) newErrors.password = 'Пароль должен быть не менее 6 символов';
    return newErrors;
  };

  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
    if (errors[field]) setErrors({ ...errors, [field]: '' });
    if (serverError) setServerError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setServerError('');

    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setIsLoading(true);
    try {
      if (isRegister) {
        await register(formData.name, formData.email, formData.password);
      } else {
        await login(formData.email, formData.password);
      }
      navigate('/expenses');
    } catch (err) {
      setServerError(err.message || 'Ошибка авторизации');
    } finally {
      setIsLoading(false);
    }
  };

  const hasErrors = Object.keys(errors).length > 0;
  const showGlobalError = (isSubmitted && hasErrors) || Boolean(serverError);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header />

      <Container style={{ flex: 1 }}>
        <Card>
          <Title>{isRegister ? 'Регистрация' : 'Вход'}</Title>
          <form onSubmit={handleSubmit} noValidate autoComplete="off">

            {isRegister && (
              <FormGroup>
                <InputWrapper $hasError={!!errors.name} $isValid={isValidName}>
                  <Placeholder $isVisible={!formData.name} $hasError={!!errors.name} $isValid={isValidName}>
                    Имя<Star $showError={!!errors.name}>*</Star>
                  </Placeholder>
                  <Input
                    type="text" autoComplete="off"
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                  />
                </InputWrapper>
              </FormGroup>
            )}

            <FormGroup>
              <InputWrapper $hasError={!!errors.email} $isValid={isValidEmail}>
                <Placeholder $isVisible={!formData.email} $hasError={!!errors.email} $isValid={isValidEmail}>
                  Эл. почта<Star $showError={!!errors.email}>*</Star>
                </Placeholder>
                <Input
                  type="email" autoComplete="off"
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                />
              </InputWrapper>
            </FormGroup>

            <FormGroup>
              <InputWrapper $hasError={!!errors.password} $isValid={isValidPassword}>
                <Placeholder $isVisible={!formData.password} $hasError={!!errors.password} $isValid={isValidPassword}>
                  Пароль<Star $showError={!!errors.password}>*</Star>
                </Placeholder>
                <Input
                  type="password" autoComplete="new-password"
                  value={formData.password}
                  onChange={(e) => handleChange('password', e.target.value)}
                />
              </InputWrapper>
            </FormGroup>

            {showGlobalError && (
              <GlobalErrorText>
                {serverError || (
                  <>Упс! Введенные вами данные некорректны.<br/>Введите данные корректно и повторите попытку</>
                )}
              </GlobalErrorText>
            )}

            <SubmitButton
              type="submit"
              disabled={isLoading}
              $isInvalid={(isSubmitted && hasErrors) || isLoading}
            >
              {isLoading ? 'Подождите...' : (isRegister ? 'Зарегистрироваться' : 'Войти')}
            </SubmitButton>
          </form>

          <SwitchText>
            {isRegister ? (
              <>
                <QuestionText>Уже есть аккаунт?</QuestionText>
                <LinkText onClick={() => navigate('/login')}>Войдите здесь</LinkText>
              </>
            ) : (
              <>
                <QuestionText>Нужно зарегистрироваться?</QuestionText>
                <LinkText onClick={() => navigate('/register')}>Регистрируйтесь здесь</LinkText>
              </>
            )}
          </SwitchText>
        </Card>
      </Container>
    </div>
  );
};

export default AuthForm;