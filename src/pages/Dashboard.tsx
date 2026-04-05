import { useMemo } from 'react';
import BalanceTrendChart from '../components/Charts/BalanceTrendChart';
import MonthlyBarChart from '../components/Charts/MonthlyBarChart';
import SpendingPieChart from '../components/Charts/SpendingPieChart';
import SummaryCard from '../components/SummaryCard';
import { useAppContext } from '../context/AppContext';
import { expenseCategories } from '../types';

const getRecentMonths = () => {
  const result: { key: string; label: string }[] = [];
  const now = new Date();
  for (let i = 5; i >= 0; i -= 1) {
    const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    const label = date.toLocaleDateString('en-IN', { month: 'short' });
    result.push({ key, label });
  }
  return result;
};

const Dashboard = () => {
  const { transactions } = useAppContext();

  const {
    totalIncome,
    totalExpense,
    balance,
    savingsRate,
    spendingPieData,
    monthlyBarData,
    balanceTrendData,
  } = useMemo(() => {
    const totalIncomeValue = transactions
      .filter((transaction) => transaction.type === 'income')
      .reduce((sum, transaction) => sum + transaction.amount, 0);

    const totalExpenseValue = transactions
      .filter((transaction) => transaction.type === 'expense')
      .reduce((sum, transaction) => sum + transaction.amount, 0);

    const balanceValue = totalIncomeValue - totalExpenseValue;
    const savingsRateValue = totalIncomeValue === 0 ? 0 : (balanceValue / totalIncomeValue) * 100;

    const byCategory = expenseCategories.map((category) => {
      const value = transactions
        .filter((transaction) => transaction.type === 'expense' && transaction.category === category)
        .reduce((sum, transaction) => sum + transaction.amount, 0);
      return { name: category, value };
    });

    const months = getRecentMonths();

    const monthlyData = months.map((month) => {
      const monthlyTransactions = transactions.filter((transaction) => {
        const date = new Date(transaction.date);
        const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
        return key === month.key;
      });

      const income = monthlyTransactions
        .filter((transaction) => transaction.type === 'income')
        .reduce((sum, transaction) => sum + transaction.amount, 0);

      const expense = monthlyTransactions
        .filter((transaction) => transaction.type === 'expense')
        .reduce((sum, transaction) => sum + transaction.amount, 0);

      return { month: month.label, income, expense };
    });

    let runningBalance = 0;
    const trend = monthlyData.map((month) => {
      runningBalance += month.income - month.expense;
      return { month: month.month, balance: runningBalance };
    });

    return {
      totalIncome: totalIncomeValue,
      totalExpense: totalExpenseValue,
      balance: balanceValue,
      savingsRate: savingsRateValue,
      spendingPieData: byCategory,
      monthlyBarData: monthlyData,
      balanceTrendData: trend,
    };
  }, [transactions]);

  return (
    <div className="space-y-4">
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard title="Total Balance" value={balance} accent="balance" />
        <SummaryCard title="Total Income" value={totalIncome} accent="income" />
        <SummaryCard title="Total Expenses" value={totalExpense} accent="expense" />
        <SummaryCard
          title="Savings Rate"
          value={Math.max(0, savingsRate)}
          isCurrency={false}
          suffix="%"
          accent="savings"
          celebrate={savingsRate > 30}
        />
      </section>

      <section className="grid gap-4 xl:grid-cols-2">
        <BalanceTrendChart data={balanceTrendData} />
        <SpendingPieChart data={spendingPieData.filter((entry) => entry.value > 0)} />
      </section>

      <section>
        <MonthlyBarChart data={monthlyBarData} />
      </section>
    </div>
  );
};

export default Dashboard;
