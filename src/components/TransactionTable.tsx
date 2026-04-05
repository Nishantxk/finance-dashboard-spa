import { useMemo, useState } from 'react';
import { FaDownload, FaEdit, FaPlus, FaTrash } from 'react-icons/fa';
import { useAppContext } from '../context/AppContext';
import { allCategories } from '../types';
import type { Transaction } from '../types';
import { formatCurrencyINR, formatDate, getMonthKey, sortByDateAsc } from '../utils/format';
import TransactionModal from './TransactionModal';

type SortField = 'date' | 'amount';
type SortOrder = 'asc' | 'desc';

const PAGE_SIZE = 10;

const TransactionTable = () => {
  const {
    transactions,
    role,
    filters,
    setFilters,
    clearFilter,
    clearAllFilters,
    addTransaction,
    editTransaction,
    deleteTransaction,
  } = useAppContext();

  const [sortField, setSortField] = useState<SortField>('date');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');
  const [page, setPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);

  const monthOptions = useMemo(() => {
    const unique = [...new Set(sortByDateAsc(transactions).map((item) => getMonthKey(item.date)))];
    return unique.reverse();
  }, [transactions]);

  const filtered = useMemo(() => {
    const term = filters.search.trim().toLowerCase();
    return transactions.filter((item) => {
      const matchesSearch = !term || item.description.toLowerCase().includes(term);
      const matchesCategory = !filters.category || item.category === filters.category;
      const matchesType = !filters.type || item.type === filters.type;
      const matchesMonth = !filters.month || getMonthKey(item.date) === filters.month;
      return matchesSearch && matchesCategory && matchesType && matchesMonth;
    });
  }, [filters.category, filters.month, filters.search, filters.type, transactions]);

  const sortedTransactions = useMemo(() => {
    const result = [...filtered].sort((a, b) => {
      if (sortField === 'date') {
        return new Date(a.date).getTime() - new Date(b.date).getTime();
      }
      return a.amount - b.amount;
    });

    if (sortOrder === 'desc') result.reverse();
    return result;
  }, [filtered, sortField, sortOrder]);

  const totalPages = Math.max(1, Math.ceil(sortedTransactions.length / PAGE_SIZE));

  const paginated = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return sortedTransactions.slice(start, start + PAGE_SIZE);
  }, [page, sortedTransactions]);

  const activeFilterEntries = Object.entries(filters).filter(([, value]) => Boolean(value));

  const changeSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'));
      return;
    }
    setSortField(field);
    setSortOrder('desc');
  };

  const handleExportCsv = () => {
    const header = ['Date', 'Description', 'Category', 'Type', 'Amount'];
    const rows = sortedTransactions.map((item) => [
      formatDate(item.date),
      item.description,
      item.category,
      item.type,
      String(item.amount),
    ]);

    const csvContent = [header, ...rows]
      .map((row) => row.map((cell) => `"${cell.replaceAll('"', '""')}"`).join(','))
      .join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'transactions.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleModalSubmit = (payload: Omit<Transaction, 'id'>) => {
    if (editingTransaction) {
      editTransaction(editingTransaction.id, payload);
      setEditingTransaction(null);
      return;
    }
    addTransaction(payload);
  };

  return (
    <section className="space-y-4">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="grid flex-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <label className="text-sm text-slate-600 dark:text-slate-300">
              Search
              <input
                value={filters.search}
                onChange={(event) => {
                  setPage(1);
                  setFilters({ search: event.target.value });
                }}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 outline-none ring-amber-400 focus:ring-2 dark:border-slate-700 dark:bg-slate-950"
                placeholder="Find by description"
              />
            </label>

            <label className="text-sm text-slate-600 dark:text-slate-300">
              Category
              <select
                value={filters.category}
                onChange={(event) => {
                  setPage(1);
                  setFilters({ category: event.target.value });
                }}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 outline-none ring-amber-400 focus:ring-2 dark:border-slate-700 dark:bg-slate-950"
              >
                <option value="">All categories</option>
                {allCategories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </label>

            <label className="text-sm text-slate-600 dark:text-slate-300">
              Type
              <select
                value={filters.type}
                onChange={(event) => {
                  setPage(1);
                  setFilters({ type: event.target.value as '' | 'income' | 'expense' });
                }}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 outline-none ring-amber-400 focus:ring-2 dark:border-slate-700 dark:bg-slate-950"
              >
                <option value="">All types</option>
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>
            </label>

            <label className="text-sm text-slate-600 dark:text-slate-300">
              Month
              <select
                value={filters.month}
                onChange={(event) => {
                  setPage(1);
                  setFilters({ month: event.target.value });
                }}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 outline-none ring-amber-400 focus:ring-2 dark:border-slate-700 dark:bg-slate-950"
              >
                <option value="">All months</option>
                {monthOptions.map((month) => (
                  <option key={month} value={month}>
                    {month}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {role === 'admin' && (
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-3 py-2 text-sm font-semibold text-slate-900 transition hover:bg-amber-400"
              >
                <FaPlus />
                Add Transaction
              </button>
              <button
                type="button"
                onClick={handleExportCsv}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <FaDownload />
                Export CSV
              </button>
            </div>
          )}
        </div>

        {activeFilterEntries.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {activeFilterEntries.map(([key, value]) => (
              <button
                type="button"
                key={key}
                onClick={() => clearFilter(key as keyof typeof filters)}
                className="rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700 transition hover:bg-amber-100 dark:border-amber-500/40 dark:bg-amber-500/20 dark:text-amber-200"
              >
                {key}: {value} ×
              </button>
            ))}
            <button
              type="button"
              onClick={() => clearAllFilters()}
              className="rounded-full border border-slate-300 px-3 py-1 text-xs text-slate-600 dark:border-slate-700 dark:text-slate-300"
            >
              Clear all
            </button>
          </div>
        )}
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left">
            <thead className="bg-slate-50 dark:bg-slate-800/70">
              <tr>
                <th className="px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
                  <button type="button" onClick={() => changeSort('date')}>
                    Date {sortField === 'date' ? (sortOrder === 'asc' ? '↑' : '↓') : ''}
                  </button>
                </th>
                <th className="px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Description</th>
                <th className="px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Category</th>
                <th className="px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Type</th>
                <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
                  <button type="button" onClick={() => changeSort('amount')}>
                    Amount {sortField === 'amount' ? (sortOrder === 'asc' ? '↑' : '↓') : ''}
                  </button>
                </th>
                {role === 'admin' && <th className="px-4 py-3" />}
              </tr>
            </thead>
            <tbody>
              {paginated.map((item) => (
                <tr key={item.id} className="border-t border-slate-100 dark:border-slate-800">
                  <td className="px-4 py-3 text-sm text-slate-700 dark:text-slate-200">{formatDate(item.date)}</td>
                  <td className="px-4 py-3 text-sm text-slate-700 dark:text-slate-200">{item.description}</td>
                  <td className="px-4 py-3 text-sm text-slate-700 dark:text-slate-200">{item.category}</td>
                  <td className={`px-4 py-3 text-sm font-medium ${item.type === 'income' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                    {item.type}
                  </td>
                  <td className={`px-4 py-3 text-right text-sm font-semibold ${item.type === 'income' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                    {item.type === 'income' ? '+' : '-'}{formatCurrencyINR(item.amount)}
                  </td>
                  {role === 'admin' && (
                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingTransaction(item);
                            setModalOpen(true);
                          }}
                          className="rounded-md border border-slate-300 p-2 text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                          aria-label="Edit"
                        >
                          <FaEdit />
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteTransaction(item.id)}
                          className="rounded-md border border-rose-300 p-2 text-rose-600 transition hover:bg-rose-50 dark:border-rose-500/40 dark:text-rose-300 dark:hover:bg-rose-500/10"
                          aria-label="Delete"
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {sortedTransactions.length === 0 && (
          <div className="px-4 py-10 text-center text-sm text-slate-500 dark:text-slate-400">
            No transactions match your filters right now. Try adjusting or clearing filters.
          </div>
        )}

        {sortedTransactions.length > 0 && (
          <div className="flex items-center justify-between border-t border-slate-200 px-4 py-3 text-sm dark:border-slate-800">
            <p className="text-slate-500 dark:text-slate-400">
              Page {page} of {totalPages}
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                disabled={page === 1}
                onClick={() => setPage((prev) => Math.max(1, prev - 1))}
                className="rounded-lg border border-slate-300 px-3 py-1 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700"
              >
                Prev
              </button>
              <button
                type="button"
                disabled={page >= totalPages}
                onClick={() => setPage((prev) => Math.min(totalPages, prev + 1))}
                className="rounded-lg border border-slate-300 px-3 py-1 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      <TransactionModal
        open={modalOpen}
        mode={editingTransaction ? 'edit' : 'add'}
        initialValue={editingTransaction}
        onClose={() => {
          setModalOpen(false);
          setEditingTransaction(null);
        }}
        onSubmit={handleModalSubmit}
      />
    </section>
  );
};

export default TransactionTable;
