import { useMemo } from 'react';
import { FaArrowDown, FaArrowUp, FaChartLine, FaWallet } from 'react-icons/fa';
import InsightCard from '../components/InsightCard';
import { useAppContext } from '../context/AppContext';
import { expenseCategories } from '../types';
import { formatCurrencyINR, getMonthLabel, getMonthKey } from '../utils/format';

const Insights = () => {
  const { transactions } = useAppContext();

  const insightData = useMemo(() => {
    const expenses = transactions.filter((transaction) => transaction.type === 'expense');

    const categoryTotals = expenseCategories.map((category) => {
      const amount = expenses
        .filter((transaction) => transaction.category === category)
        .reduce((sum, transaction) => sum + transaction.amount, 0);
      return { category, amount };
    });

    const highestCategory = [...categoryTotals].sort((a, b) => b.amount - a.amount)[0];

    const byMonth = new Map<string, { label: string; amount: number }>();
    expenses.forEach((transaction) => {
      const key = getMonthKey(transaction.date);
      const label = getMonthLabel(transaction.date);
      const current = byMonth.get(key) ?? { label, amount: 0 };
      byMonth.set(key, { label, amount: current.amount + transaction.amount });
    });

    const monthEntries = [...byMonth.entries()].sort((a, b) => a[0].localeCompare(b[0]));
    const highestMonth = [...monthEntries].sort((a, b) => b[1].amount - a[1].amount)[0];

    const last = monthEntries[monthEntries.length - 1]?.[1].amount ?? 0;
    const previous = monthEntries[monthEntries.length - 2]?.[1].amount ?? 0;
    const mom = previous === 0 ? 0 : ((last - previous) / previous) * 100;

    const avgMonthly =
      monthEntries.length === 0
        ? 0
        : monthEntries.reduce((sum, [, item]) => sum + item.amount, 0) / monthEntries.length;

    const topThree = [...categoryTotals].sort((a, b) => b.amount - a.amount).slice(0, 3);
    const topBase = topThree[0]?.amount || 1;

    const summary = `${highestCategory?.category ?? 'N/A'} leads your spending at ${formatCurrencyINR(
      highestCategory?.amount ?? 0
    )}. Highest monthly expenses were in ${highestMonth?.[1].label ?? 'N/A'}. Month-over-month expenses ${
      mom >= 0 ? 'increased' : 'decreased'
    } by ${Math.abs(mom).toFixed(1)}%.`;

    return {
      highestCategory,
      highestMonth,
      mom,
      avgMonthly,
      topThree,
      topBase,
      summary,
    };
  }, [transactions]);

  return (
    <div className="space-y-4">
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <InsightCard
          title="Highest Spending Category"
          value={`${insightData.highestCategory?.category ?? 'N/A'} (${formatCurrencyINR(
            insightData.highestCategory?.amount ?? 0
          )})`}
          icon={<FaWallet />}
        />

        <InsightCard
          title="Month with Highest Expenses"
          value={`${insightData.highestMonth?.[1].label ?? 'N/A'} (${formatCurrencyINR(
            insightData.highestMonth?.[1].amount ?? 0
          )})`}
          icon={<FaChartLine />}
        />

        <InsightCard
          title="MoM Expense Change"
          value={`${insightData.mom >= 0 ? '+' : '-'}${Math.abs(insightData.mom).toFixed(1)}%`}
          helper="Compared to previous month"
          icon={insightData.mom >= 0 ? <FaArrowUp /> : <FaArrowDown />}
        />

        <InsightCard
          title="Average Monthly Spending"
          value={formatCurrencyINR(insightData.avgMonthly)}
          icon={<FaWallet />}
        />
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50">Top Expense Categories</h3>
        <div className="mt-4 space-y-3">
          {insightData.topThree.map((item) => (
            <div key={item.category}>
              <div className="mb-1 flex items-center justify-between text-sm text-slate-600 dark:text-slate-300">
                <span>{item.category}</span>
                <span>{formatCurrencyINR(item.amount)}</span>
              </div>
              <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-amber-500 transition-all"
                  style={{ width: `${(item.amount / insightData.topBase) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-gradient-to-r from-amber-50 to-rose-50 p-5 text-slate-700 shadow-sm dark:border-slate-800 dark:from-slate-900 dark:to-slate-800 dark:text-slate-200">
        <h3 className="text-lg font-semibold">Auto Summary</h3>
        <p className="mt-2 text-sm leading-6">{insightData.summary}</p>
      </section>
    </div>
  );
};

export default Insights;
