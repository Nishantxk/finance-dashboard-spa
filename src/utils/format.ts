export const formatCurrencyINR = (value: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);

export const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

export const getMonthKey = (dateString: string) => {
  const date = new Date(dateString);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
};

export const getMonthLabel = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-IN', { month: 'short', year: 'numeric' });
};

export const sortByDateAsc = <T extends { date: string }>(items: T[]) =>
  [...items].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
