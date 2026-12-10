import { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import {
  Card, Title, FormGroup, Label, Input,
  ChipsContainer, Chip, SubmitButton,
} from './AddExpenseForm.styles';

const CATEGORIES = ['Еда', 'Транспорт', 'Жилье', 'Здоровье', 'Развлечения', 'Образование', 'Другое'];

const AddExpenseForm = () => {
  const { setExpenses } = useAppContext();
  const [formData, setFormData] = useState({
    description: '', category: 'Еда', date: '', amount: '',
  });
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};
    if (!formData.description.trim()) newErrors.description = 'Введите описание';
    if (!formData.amount || Number(formData.amount) <= 0) newErrors.amount = 'Введите сумму';
    if (!formData.date) newErrors.date = 'Выберите дату';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const [y, m, d] = formData.date.split('-');
    const newExpense = {
      id: Date.now(),
      description: formData.description,
      category: formData.category,
      date: `${d}.${m}.${y}`,
      amount: Number(formData.amount),
    };

    setExpenses((prev) => [newExpense, ...prev]);
    setFormData({ description: '', category: 'Еда', date: '', amount: '' });
    setErrors({});
  };

  return (
    <Card>
      <Title>Новый расход</Title>
      <form onSubmit={handleSubmit} noValidate>
        <FormGroup>
          <Label>Описание</Label>
          <Input
            placeholder="Введите описание"
            $hasError={!!errors.description}
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          />
        </FormGroup>

        <FormGroup>
          <Label>Категория</Label>
          <ChipsContainer>
            {CATEGORIES.map((cat) => (
              <Chip
                type="button"
                key={cat}
                $active={formData.category === cat}
                onClick={() => setFormData({ ...formData, category: cat })}
              >
                {cat}
              </Chip>
            ))}
          </ChipsContainer>
        </FormGroup>

        <FormGroup>
          <Label>Дата</Label>
          <Input
            type="date"
            $hasError={!!errors.date}
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
          />
        </FormGroup>

        <FormGroup>
          <Label>Сумма</Label>
          <Input
            type="number"
            placeholder="Введите сумму"
            $hasError={!!errors.amount}
            value={formData.amount}
            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
          />
        </FormGroup>

        <SubmitButton type="submit">Добавить новый расход</SubmitButton>
      </form>
    </Card>
  );
};

export default AddExpenseForm;