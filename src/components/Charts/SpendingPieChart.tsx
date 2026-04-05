import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { formatCurrencyINR } from '../../utils/format';

interface PiePoint {
  name: string;
  value: number;
}

interface SpendingPieChartProps {
  data: PiePoint[];
}

const COLORS = ['#f97316', '#fb7185', '#0ea5e9', '#22c55e', '#a855f7', '#eab308'];

const SpendingPieChart = ({ data }: SpendingPieChartProps) => {
  return (
    <div className="h-72 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <p className="mb-4 text-sm font-medium text-slate-700 dark:text-slate-300">Spending by Category</p>
      <ResponsiveContainer width="100%" height="85%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            innerRadius={52}
            outerRadius={82}
            paddingAngle={4}
          >
            {data.map((entry, index) => (
              <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip formatter={(value) => formatCurrencyINR(Number(value ?? 0))} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SpendingPieChart;
