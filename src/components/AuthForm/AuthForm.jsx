import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import Header from '../Header/Header';
import {
  Container, Card, Title, FormGroup, InputWrapper, Input, Placeholder, Star,
  SubmitButton, SwitchText, QuestionText, LinkText, GlobalErrorText
} from './AuthForm.styles';

const AuthForm = ({ type }) => {
  const navigate = useNavigate();
  const { setIsAuth } = useAppContext();
  // Изначально поля пустые
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const isRegister = type === 'register';

  const validate = () => {
    const newErrors = {};
    if (!formData.email.includes('@')) {
      newErrors.email = 'Введите корректный email';
    }
    if (formData.password.length < 6) {
      newErrors.password = 'Пароль должен быть не менее 6 символов';
    }
    return newErrors;
  };

  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
    if (errors[field]) setErrors({ ...errors, [field]: '' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    
    const newErrors = validate();
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setIsAuth(true);
      navigate('/expenses');
    }
  };

  const hasErrors = Object.keys(errors).length > 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header />
      
      <Container style={{ flex: 1 }}>
        <Card>
          <Title>{isRegister ? 'Регистрация' : 'Вход'}</Title>
          {/* Добавляем autoComplete="off" в форму */}
          <form onSubmit={handleSubmit} noValidate autoComplete="off">

            <FormGroup>
              <InputWrapper>
                <Placeholder $isVisible={!formData.email}>
                  Эл. почта 
                  <Star $showError={!!errors.email}>*</Star>
                </Placeholder>
                <Input
                  type="email"
                  // Отключаем автозаполнение для конкретного поля
                  autoComplete="off" 
                  $hasError={!!errors.email}
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                />
              </InputWrapper>
            </FormGroup>

            <FormGroup>
              <InputWrapper>
                <Placeholder $isVisible={!formData.password}>
                  Пароль 
                  <Star $showError={!!errors.password}>*</Star>
                </Placeholder>
                <Input
                  type="password"
                  // Для паролей используем "new-password", чтобы браузер не подставлял старые
                  autoComplete="new-password" 
                  $hasError={!!errors.password}
                  value={formData.password}
                  onChange={(e) => handleChange('password', e.target.value)}
                />
              </InputWrapper>
            </FormGroup>

            {isSubmitted && hasErrors && (
              <GlobalErrorText>
                Упс! Введенные вами данные некорректны.<br/>
                Введите данные корректно и повторите попытку
              </GlobalErrorText>
            )}

            <SubmitButton type="submit" $isInvalid={isSubmitted && hasErrors}>
              Войти
            </SubmitButton>
          </form>

          <SwitchText>
            <QuestionText>Нужно зарегистрироваться?</QuestionText>
            <LinkText onClick={() => navigate('/register')}>Регистрируйтесь здесь</LinkText>
          </SwitchText>
        </Card>
      </Container>
    </div>
  );
};

export default AuthForm;