import { useState, useMemo } from 'react';
import { FaEdit, FaTrash, FaCheck, FaTimes } from 'react-icons/fa';
import { useAppContext } from '../../context/AppContext';
import {
  Wrapper, TableHeader, TableTitle, Controls, Select, Table,
  Th, Tr, Td, EditInput, Actions, IconButton, TotalRow, EmptyMsg,
} from './ExpensesTable.styles';

const CATEGORIES = ['Еда', 'Транспорт', 'Жилье', 'Здоровье', 'Развлечения', 'Образование', 'Другое'];

const ExpensesTable = () => {
  const { expenses, setExpenses } = useAppContext();
  const [editingId, setEditingId] = useState(null);
  const [editFormData, setEditFormData] = useState({});
  const [filterCategory, setFilterCategory] = useState('Все');
  const [sortBy, setSortBy] = useState('date');

  const processedExpenses = useMemo(() => {
    let result = [...expenses];

    if (filterCategory !== 'Все') {
      result = result.filter((exp) => exp.category === filterCategory);
    }

    result.sort((a, b) => {
      if (sortBy === 'amount') return b.amount - a.amount;
      const [dA, mA, yA] = a.date.split('.');
      const [dB, mB, yB] = b.date.split('.');
      return new Date(`${yB}-${mB}-${dB}`) - new Date(`${yA}-${mA}-${dA}`);
    });

    return result;
  }, [expenses, filterCategory, sortBy]);

  const total = processedExpenses.reduce((sum, exp) => sum + exp.amount, 0);

  const startEditing = (expense) => {
    setEditingId(expense.id);
    setEditFormData({ ...expense });
  };

  const saveEdit = () => {
    setExpenses(
      expenses.map((exp) =>
        exp.id === editingId
          ? { ...editFormData, amount: Number(editFormData.amount) }
          : exp
      )
    );
    setEditingId(null);
    setEditFormData({});
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditFormData({});
  };

  const deleteExpense = (id) => {
    if (window.confirm('Удалить этот расход?')) {
      setExpenses(expenses.filter((exp) => exp.id !== id));
    }
  };

  const formatAmount = (amount) =>
    new Intl.NumberFormat('ru-RU').format(amount) + ' ₽';

  return (
    <Wrapper>
      <TableHeader>
        <TableTitle>Таблица расходов</TableTitle>
        <Controls>
          <Select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
          >
            <option value="Все">Все категории</option>
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </Select>
          <Select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="date">По дате</option>
            <option value="amount">По сумме</option>
          </Select>
        </Controls>
      </TableHeader>

      <Table>
        <thead>
          <tr>
            <Th>Описание</Th>
            <Th>Категория</Th>
            <Th>Дата</Th>
            <Th>Сумма</Th>
            <Th></Th>
          </tr>
        </thead>
        <tbody>
          {processedExpenses.map((exp) => {
            const isEditing = editingId === exp.id;
            return (
              <Tr key={exp.id} $editing={isEditing}>
                {isEditing ? (
                  <>
                    <Td>
                      <EditInput
                        value={editFormData.description}
                        onChange={(e) => setEditFormData({ ...editFormData, description: e.target.value })}
                      />
                    </Td>
                    <Td>
                      <EditInput
                        as="select"
                        value={editFormData.category}
                        onChange={(e) => setEditFormData({ ...editFormData, category: e.target.value })}
                      >
                        {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                      </EditInput>
                    </Td>
                    <Td>
                      <EditInput
                        value={editFormData.date}
                        onChange={(e) => setEditFormData({ ...editFormData, date: e.target.value })}
                      />
                    </Td>
                    <Td>
                      <EditInput
                        type="number"
                        value={editFormData.amount}
                        onChange={(e) => setEditFormData({ ...editFormData, amount: e.target.value })}
                      />
                    </Td>
                    <Td>
                      <Actions>
                        <IconButton $variant="save" onClick={saveEdit}><FaCheck /></IconButton>
                        <IconButton $variant="cancel" onClick={cancelEdit}><FaTimes /></IconButton>
                      </Actions>
                    </Td>
                  </>
                ) : (
                  <>
                    <Td>{exp.description}</Td>
                    <Td>{exp.category}</Td>
                    <Td>{exp.date}</Td>
                    <Td>{formatAmount(exp.amount)}</Td>
                    <Td>
                      <Actions>
                        <IconButton onClick={() => startEditing(exp)}><FaEdit /></IconButton>
                        <IconButton onClick={() => deleteExpense(exp.id)}><FaTrash /></IconButton>
                      </Actions>
                    </Td>
                  </>
                )}
              </Tr>
            );
          })}
        </tbody>
      </Table>

      {processedExpenses.length === 0 && (
        <EmptyMsg>Нет расходов за выбранный период</EmptyMsg>
      )}

      <TotalRow>
        <span>Итого:</span>
        <span>{formatAmount(total)}</span>
      </TotalRow>
    </Wrapper>
  );
};

export default ExpensesTable;