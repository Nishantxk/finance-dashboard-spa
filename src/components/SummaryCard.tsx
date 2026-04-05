import { useEffect, useMemo, useState } from 'react';
import { formatCurrencyINR } from '../utils/format';

interface SummaryCardProps {
  title: string;
  value: number;
  isCurrency?: boolean;
  suffix?: string;
  accent?: 'income' | 'expense' | 'balance' | 'savings';
  celebrate?: boolean;
}

const accentStyles = {
  income: 'from-emerald-500/20 to-emerald-100 text-emerald-700 dark:from-emerald-500/10 dark:to-slate-900 dark:text-emerald-300',
  expense: 'from-rose-500/20 to-rose-100 text-rose-700 dark:from-rose-500/10 dark:to-slate-900 dark:text-rose-300',
  balance: 'from-sky-500/20 to-sky-100 text-sky-700 dark:from-sky-500/10 dark:to-slate-900 dark:text-sky-300',
  savings: 'from-amber-500/25 to-amber-100 text-amber-700 dark:from-amber-500/10 dark:to-slate-900 dark:text-amber-300',
};

const SummaryCard = ({
  title,
  value,
  isCurrency = true,
  suffix = '',
  accent = 'balance',
  celebrate = false,
}: SummaryCardProps) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const duration = 900;
    const start = performance.now();

    let raf = 0;
    const tick = (now: number) => {
      const elapsed = Math.min((now - start) / duration, 1);
      setDisplayValue(value * elapsed);
      if (elapsed < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);

  const renderedValue = useMemo(() => {
    if (isCurrency) return formatCurrencyINR(Math.round(displayValue));
    return `${displayValue.toFixed(1)}${suffix}`;
  }, [displayValue, isCurrency, suffix]);

  return (
    <article className={`relative overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br p-4 shadow-sm dark:border-slate-800 ${accentStyles[accent]}`}>
      {celebrate && (
        <>
          <div className="sparkle animate-ping-slow" />
          <div className="sparkle sparkle-delayed animate-ping-slow" />
        </>
      )}
      <p className="text-sm font-medium opacity-80">{title}</p>
      <p className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">{renderedValue}</p>
    </article>
  );
};

export default SummaryCard;
