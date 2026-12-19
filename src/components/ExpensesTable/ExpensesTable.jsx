import { useAppContext } from '../../context/AppContext';
import {
  Wrapper, TableHeader, TableTitle, Table,
  Th, Tr, Td, Actions, IconButton,
} from './ExpensesTable.styles';

const ExpensesTable = () => {
  const { expenses, setExpenses } = useAppContext();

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
          {expenses.map((exp) => (
            <Tr key={exp.id}>
              <Td>{exp.description}</Td>
              <Td>{exp.category}</Td>
              <Td>{exp.date}</Td>
              <Td>{formatAmount(exp.amount)}</Td>
              <Td>
                <Actions>
                  <IconButton onClick={() => deleteExpense(exp.id)}>
                    <img
                      src="/icons/trash.png"
                      alt="Удалить"
                      width="18"
                      height="18"
                    />
                  </IconButton>
                </Actions>
              </Td>
            </Tr>
          ))}
        </tbody>
      </Table>
    </Wrapper>
  );
};

export default ExpensesTable;