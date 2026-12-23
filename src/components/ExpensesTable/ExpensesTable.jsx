import { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { formatDisplay } from '../../api/dates';
import {
  Wrapper, TableHeader, TableTitle, Table,
  Th, Tr, Td, Actions, IconButton,
} from './ExpensesTable.styles';

const formatAmount = (amount) =>
  new Intl.NumberFormat('ru-RU').format(amount) + ' ₽';

const ExpensesTable = () => {
  const { expenses, deleteExpense, loading } = useAppContext();
  const [deletingId, setDeletingId] = useState(null);

  const handleDelete = async (id) => {
    if (!window.confirm('Удалить этот расход?')) return;
    setDeletingId(id);
    try {
      await deleteExpense(id);
    } catch (err) {
      alert(err.message || 'Не удалось удалить');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <Wrapper>
      <TableHeader>
        <TableTitle>Таблица расходов</TableTitle>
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
          {loading ? (
            <tr>
              <Td colSpan={5} style={{ textAlign: 'center', padding: '32px', color: '#999' }}>
                Загрузка...
              </Td>
            </tr>
          ) : expenses.length === 0 ? (
            <tr>
              <Td colSpan={5} style={{ textAlign: 'center', padding: '32px', color: '#999' }}>
                Расходов пока нет
              </Td>
            </tr>
          ) : (
            expenses.map((exp) => (
              <Tr key={exp.id}>
                <Td>{exp.description}</Td>
                <Td>{exp.category}</Td>
                <Td>{formatDisplay(exp.date)}</Td>
                <Td>{formatAmount(exp.amount)}</Td>
                <Td>
                  <Actions>
                    <IconButton
                      onClick={() => handleDelete(exp.id)}
                      disabled={deletingId === exp.id}
                      title="Удалить"
                    >
                      <img src="/icons/trash.png" alt="Удалить" width="18" height="18" />
                    </IconButton>
                  </Actions>
                </Td>
              </Tr>
            ))
          )}
        </tbody>
      </Table>
    </Wrapper>
  );
};

export default ExpensesTable;