import type { ReactNode } from 'react';

interface InsightCardProps {
  title: string;
  value: string;
  helper?: string;
  icon?: ReactNode;
}

const InsightCard = ({ title, value, helper, icon }: InsightCardProps) => {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-start justify-between gap-2">
        <p className="text-sm text-slate-500 dark:text-slate-400">{title}</p>
        {icon ? <span className="text-amber-500">{icon}</span> : null}
      </div>
      <p className="mt-2 text-xl font-semibold text-slate-900 dark:text-slate-50">{value}</p>
      {helper ? <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{helper}</p> : null}
    </article>
  );
};

export default InsightCard;
