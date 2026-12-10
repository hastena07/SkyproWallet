import Header from '../components/Header/Header';
import ExpensesTable from '../components/ExpensesTable/ExpensesTable';
import AddExpenseForm from '../components/AddExpenseForm/AddExpenseForm';
import { PageWrapper, PageTitle } from '../App.styles';
import { Layout } from './ExpensesPage.styles';

const ExpensesPage = () => (
  <PageWrapper>
    <Header activePage="expenses" />
    <PageTitle>Мои расходы</PageTitle>
    <Layout>
      <ExpensesTable />
      <AddExpenseForm />
    </Layout>
  </PageWrapper>
);

export default ExpensesPage;