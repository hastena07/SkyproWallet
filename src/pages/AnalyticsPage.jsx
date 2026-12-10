import { useState, useMemo } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell,
} from 'recharts';
import Header from '../components/Header/Header';
import CustomCalendar from '../components/CustomCalendar/CustomCalendar';
import { useAppContext } from '../context/AppContext';
import { PageWrapper, PageTitle } from '../App.styles';
import {
  Layout, ChartCard, StatsHeader, TotalLabel, TotalSum,
  PeriodText, ChartContainer, ResetButton, NoData,
} from './AnalyticsPage.styles';

const COLORS = ['#a78bfa', '#fbbf24', '#60a5fa', '#f472b6', '#34d399', '#f87171', '#c084fc'];

const AnalyticsPage = () => {
  const { expenses } = useAppContext();
  const [selectedDate, setSelectedDate] = useState(null);

  const filteredExpenses = useMemo(() => {
    if (!selectedDate) return expenses;
    const day = String(selectedDate.getDate()).padStart(2, '0');
    const month = String(selectedDate.getMonth() + 1).padStart(2, '0');
    const formatted = `${day}.${month}.${selectedDate.getFullYear()}`;
    return expenses.filter((e) => e.date === formatted);
  }, [expenses, selectedDate]);

  const chartData = useMemo(() => {
    const map = {};
    filteredExpenses.forEach((exp) => {
      map[exp.category] = (map[exp.category] || 0) + exp.amount;
    });
    return Object.entries(map).map(([name, amount]) => ({ name, amount }));
  }, [filteredExpenses]);

  const total = filteredExpenses.reduce((sum, e) => sum + e.amount, 0);
  const formatAmount = (n) => new Intl.NumberFormat('ru-RU').format(n) + ' ₽';

  const periodLabel = selectedDate
    ? `${String(selectedDate.getDate()).padStart(2, '0')}.${String(selectedDate.getMonth() + 1).padStart(2, '0')}.${selectedDate.getFullYear()}`
    : 'за всё время';

  return (
    <PageWrapper>
      <Header activePage="analytics" />
      <PageTitle>Анализ расходов</PageTitle>

      <Layout>
        <div>
          <CustomCalendar
            selectedDate={selectedDate}
            onDateSelect={setSelectedDate}
          />
          {selectedDate && (
            <ResetButton onClick={() => setSelectedDate(null)}>
              Сбросить выбор
            </ResetButton>
          )}
        </div>

        <ChartCard>
          <StatsHeader>
            <TotalLabel>Общая сумма</TotalLabel>
            <TotalSum>{formatAmount(total)}</TotalSum>
            <PeriodText>Период: {periodLabel}</PeriodText>
          </StatsHeader>

          {chartData.length > 0 ? (
            <ChartContainer>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={chartData}
                  margin={{ top: 20, right: 20, left: 0, bottom: 0 }}
                >
                  <XAxis
                    dataKey="name"
                    tick={{ fontSize: 12, fill: '#6b7280' }}
                  />
                  <YAxis tick={{ fontSize: 12, fill: '#6b7280' }} />
                  <Tooltip formatter={(value) => formatAmount(value)} />
                  <Bar dataKey="amount" radius={[6, 6, 0, 0]}>
                    {chartData.map((_, index) => (
                      <Cell
                        key={index}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          ) : (
            <NoData>Нет данных за выбранный период</NoData>
          )}
        </ChartCard>
      </Layout>
    </PageWrapper>
  );
};

export default AnalyticsPage;