import { useState, useMemo, useEffect } from 'react';
import {
  BarChart, Bar, XAxis, ResponsiveContainer, Cell, LabelList,
} from 'recharts';
import Header from '../components/Header/Header';
import CustomCalendar from '../components/CustomCalendar/CustomCalendar';
import { useAppContext } from '../context/AppContext';
import { transactionsApi } from '../api/transactions';
import { CATEGORY_ORDER_RU } from '../api/categories';
import { toISO, formatPeriodLabel } from '../api/dates';
import { PageWrapper, PageTitle } from '../App.styles';
import {
  Layout, ChartCard, StatsHeader, TotalSum, PeriodText,
  ChartContainer, ResetButton, NoData,
} from './AnalyticsPage.styles';

const CATEGORY_COLORS = {
  'Еда': '#D9B6FF',
  'Транспорт': '#FFB53D',
  'Жилье': '#6EE4FE',
  'Развлечения': '#B0AEFF',
  'Образование': '#BCEC30',
  'Другое': '#FFB9B8',
};

const AnalyticsPage = () => {
  const { expenses } = useAppContext();
  const [range, setRange] = useState({ start: null, end: null });
  const [filteredExpenses, setFilteredExpenses] = useState(expenses);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!range.start || !range.end) {
      setFilteredExpenses(expenses);
      return;
    }
    setIsLoading(true);
    transactionsApi
      .getByPeriod(toISO(range.start), toISO(range.end))
      .then(setFilteredExpenses)
      .catch((e) => console.error(e))
      .finally(() => setIsLoading(false));
  }, [range, expenses]);

  const chartData = useMemo(() => {
    const map = {};
    filteredExpenses.forEach((exp) => {
      map[exp.category] = (map[exp.category] || 0) + exp.amount;
    });
    return CATEGORY_ORDER_RU
      .filter((cat) => map[cat] !== undefined)
      .map((name) => ({
        name,
        amount: map[name],
        fill: CATEGORY_COLORS[name] || '#D9B6FF',
      }));
  }, [filteredExpenses]);

  const total = filteredExpenses.reduce((sum, e) => sum + e.amount, 0);
  const formatAmount = (n) => new Intl.NumberFormat('ru-RU').format(n) + ' ₽';

  const periodLabel = formatPeriodLabel(range.start, range.end);

  return (
    <PageWrapper>
      <Header activePage="analytics" />
      <PageTitle>Анализ расходов</PageTitle>

      <Layout>
        <div>
          <CustomCalendar range={range} onRangeChange={setRange} />
          {range.start && (
            <ResetButton onClick={() => setRange({ start: null, end: null })}>
              Сбросить выбор
            </ResetButton>
          )}
        </div>

        <ChartCard>
          <StatsHeader>
            <TotalSum>{formatAmount(total)}</TotalSum>
            <PeriodText>
              {periodLabel === 'за всё время'
                ? 'Расходы за всё время'
                : `Расходы за ${periodLabel}`}
            </PeriodText>
          </StatsHeader>

          {isLoading ? (
            <NoData>Загрузка...</NoData>
          ) : chartData.length > 0 ? (
            <ChartContainer>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={chartData}
                  margin={{ top: 32, right: 16, left: 0, bottom: 0 }}
                  barCategoryGap="12"
                >
                  <XAxis
                    dataKey="name"
                    tick={{ fontSize: 12, fill: '#000000' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Bar dataKey="amount" barSize={94} radius={[12, 12, 12, 12]}>
                    <LabelList
                      dataKey="amount"
                      position="top"
                      formatter={(v) => new Intl.NumberFormat('ru-RU').format(v) + ' ₽'}
                      style={{
                        fontFamily: 'Montserrat, sans-serif',
                        fontWeight: 600,
                        fontSize: 16,
                        fill: '#000000',
                      }}
                    />
                    {chartData.map((entry) => (
                      <Cell key={entry.name} fill={entry.fill} />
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