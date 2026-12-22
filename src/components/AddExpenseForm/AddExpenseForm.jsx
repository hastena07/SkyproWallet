import { useState, useRef, useEffect } from 'react';
import { useAppContext } from '../../context/AppContext';
import CustomCalendar from '../CustomCalendar/CustomCalendar';
import {
  Card, Title, FormGroup, Label, Input, InputWrapper, FieldPlaceholder, Star,
  ChipsContainer, Chip, ChipIcon, SubmitButton,
} from './AddExpenseForm.styles';

const CATEGORIES = [
  { name: 'Еда',         icon: '/icons/food.png' },
  { name: 'Транспорт',   icon: '/icons/transport.png' },
  { name: 'Жилье',       icon: '/icons/housing.png' },
  { name: 'Развлечения', icon: '/icons/entertainment.png' },
  { name: 'Образование', icon: '/icons/education.png' },
  { name: 'Другое',      icon: '/icons/other.png' },
];

const formatDateDisplay = (iso) => {
  if (!iso) return '';
  const [y, m, d] = iso.split('-');
  return `${d}.${m}.${y}`;
};

const AddExpenseForm = () => {
  const { addExpense } = useAppContext();
  const [formData, setFormData] = useState({
    description: '', category: 'Еда', date: '', amount: '',
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);
  const dateRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dateRef.current && !dateRef.current.contains(e.target)) {
        setShowCalendar(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
    if (errors[field]) setErrors({ ...errors, [field]: '' });
    if (serverError) setServerError('');
  };

  const handleDateSelect = (date) => {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    handleChange('date', `${y}-${m}-${d}`);
    setShowCalendar(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setServerError('');

    const newErrors = {};
    if (!formData.description.trim()) newErrors.description = 'Введите описание';
    if (!formData.amount || Number(formData.amount) <= 0) newErrors.amount = 'Введите сумму';
    if (!formData.date) newErrors.date = 'Выберите дату';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsLoading(true);
    try {
      await addExpense({
        description: formData.description.trim(),
        category: formData.category,
        date: formData.date,
        amount: Number(formData.amount),
      });
      setFormData({ description: '', category: 'Еда', date: '', amount: '' });
      setErrors({});
      setIsSubmitted(false);
    } catch (err) {
      setServerError(err.message || 'Не удалось добавить расход');
    } finally {
      setIsLoading(false);
    }
  };

  const hasErrors = Object.keys(errors).length > 0;

  return (
    <Card>
      <Title>Новый расход</Title>
      <form onSubmit={handleSubmit} noValidate>

        <FormGroup>
          <Label>Описание</Label>
          <InputWrapper $hasError={!!errors.description}>
            {!formData.description && (
              <FieldPlaceholder data-placeholder $hasError={!!errors.description}>
                Введите описание<Star $showError={!!errors.description}>*</Star>
              </FieldPlaceholder>
            )}
            <Input
              $hasError={!!errors.description}
              value={formData.description}
              onChange={(e) => handleChange('description', e.target.value)}
            />
          </InputWrapper>
        </FormGroup>

        <FormGroup>
          <Label>Категория</Label>
          <ChipsContainer>
            {CATEGORIES.map((cat) => (
              <Chip
                type="button"
                key={cat.name}
                $active={formData.category === cat.name}
                onClick={() => handleChange('category', cat.name)}
              >
                <ChipIcon src={cat.icon} alt={cat.name} />
                {cat.name}
              </Chip>
            ))}
          </ChipsContainer>
        </FormGroup>

        <FormGroup ref={dateRef} style={{ position: 'relative' }}>
          <Label>Дата</Label>
          <InputWrapper $hasError={!!errors.date}>
            {!formData.date && (
              <FieldPlaceholder data-placeholder $hasError={!!errors.date}>
                Введите дату<Star $showError={!!errors.date}>*</Star>
              </FieldPlaceholder>
            )}
            <Input
              readOnly
              $hasError={!!errors.date}
              value={formatDateDisplay(formData.date)}
              onClick={() => setShowCalendar((v) => !v)}
              style={{ cursor: 'pointer' }}
            />
          </InputWrapper>

          {showCalendar && (
            <div style={{ position: 'absolute', zIndex: 20, marginTop: 8 }}>
              <CustomCalendar
                mode="single"
                selectedDate={formData.date ? new Date(formData.date) : null}
                onDateSelect={handleDateSelect}
              />
            </div>
          )}
        </FormGroup>

        <FormGroup>
          <Label>Сумма</Label>
          <InputWrapper $hasError={!!errors.amount}>
            {!formData.amount && (
              <FieldPlaceholder data-placeholder $hasError={!!errors.amount}>
                Введите сумму<Star $showError={!!errors.amount}>*</Star>
              </FieldPlaceholder>
            )}
            <Input
              type="number"
              min="0"
              step="0.01"
              $hasError={!!errors.amount}
              value={formData.amount}
              onChange={(e) => handleChange('amount', e.target.value)}
            />
          </InputWrapper>
        </FormGroup>

        {serverError && (
          <div style={{ color: '#F84D4D', fontSize: 12, textAlign: 'center', marginTop: 12, fontFamily: 'Montserrat, sans-serif' }}>
            {serverError}
          </div>
        )}

        <SubmitButton type="submit" disabled={isLoading} $isInvalid={(isSubmitted && hasErrors) || isLoading}>
          {isLoading ? 'Добавление...' : 'Добавить новый расход'}
        </SubmitButton>
      </form>
    </Card>
  );
};

export default AddExpenseForm;