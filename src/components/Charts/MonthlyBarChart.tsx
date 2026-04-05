import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { formatCurrencyINR } from '../../utils/format';

interface MonthlyPoint {
  month: string;
  income: number;
  expense: number;
}

interface MonthlyBarChartProps {
  data: MonthlyPoint[];
}

const MonthlyBarChart = ({ data }: MonthlyBarChartProps) => {
  return (
    <div className="h-80 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <p className="mb-4 text-sm font-medium text-slate-700 dark:text-slate-300">Monthly Income vs Expenses</p>
      <ResponsiveContainer width="100%" height="86%">
        <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#94a3b833" />
          <XAxis dataKey="month" tickLine={false} axisLine={false} />
          <YAxis tickLine={false} axisLine={false} tickFormatter={(value) => `₹${(value / 1000).toFixed(0)}k`} />
          <Tooltip formatter={(value) => formatCurrencyINR(Number(value ?? 0))} />
          <Legend />
          <Bar dataKey="income" fill="#16a34a" radius={[5, 5, 0, 0]} />
          <Bar dataKey="expense" fill="#dc2626" radius={[5, 5, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default MonthlyBarChart;
