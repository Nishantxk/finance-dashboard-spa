import type { FormEvent } from 'react';
import { useEffect, useMemo, useState } from 'react';
import { incomeCategories, expenseCategories } from '../types';
import type { Transaction } from '../types';

interface TransactionModalProps {
  open: boolean;
  mode: 'add' | 'edit';
  initialValue?: Transaction | null;
  onClose: () => void;
  onSubmit: (payload: Omit<Transaction, 'id'>) => void;
}

interface FormState {
  date: string;
  description: string;
  amount: string;
  category: string;
  type: 'income' | 'expense';
}

const defaultState: FormState = {
  date: new Date().toISOString().slice(0, 10),
  description: '',
  amount: '',
  category: 'Food',
  type: 'expense',
};

const TransactionModal = ({ open, mode, initialValue, onClose, onSubmit }: TransactionModalProps) => {
  const [form, setForm] = useState<FormState>(defaultState);

  useEffect(() => {
    if (mode === 'edit' && initialValue) {
      setForm({
        date: initialValue.date.slice(0, 10),
        description: initialValue.description,
        amount: String(initialValue.amount),
        category: initialValue.category,
        type: initialValue.type,
      });
      return;
    }
    setForm(defaultState);
  }, [initialValue, mode, open]);

  const categories = useMemo(
    () => (form.type === 'income' ? incomeCategories : expenseCategories),
    [form.type]
  );

  useEffect(() => {
    if (!categories.includes(form.category as never)) {
      setForm((prev) => ({ ...prev, category: categories[0] }));
    }
  }, [categories, form.category]);

  if (!open) return null;

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const amount = Number(form.amount);
    if (!form.description.trim() || Number.isNaN(amount) || amount <= 0) return;

    onSubmit({
      date: new Date(form.date).toISOString(),
      description: form.description.trim(),
      amount,
      category: form.category as Transaction['category'],
      type: form.type,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[70] grid place-items-center bg-slate-900/50 p-4 backdrop-blur-sm">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl dark:border-slate-700 dark:bg-slate-900"
      >
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
          {mode === 'add' ? 'Add Transaction' : 'Edit Transaction'}
        </h3>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <label className="text-sm text-slate-600 dark:text-slate-300">
            Date
            <input
              type="date"
              value={form.date}
              onChange={(event) => setForm((prev) => ({ ...prev, date: event.target.value }))}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 outline-none ring-amber-400 focus:ring-2 dark:border-slate-700 dark:bg-slate-950"
              required
            />
          </label>

          <label className="text-sm text-slate-600 dark:text-slate-300">
            Type
            <select
              value={form.type}
              onChange={(event) => setForm((prev) => ({ ...prev, type: event.target.value as 'income' | 'expense' }))}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 outline-none ring-amber-400 focus:ring-2 dark:border-slate-700 dark:bg-slate-950"
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
          </label>

          <label className="text-sm text-slate-600 dark:text-slate-300 sm:col-span-2">
            Description
            <input
              type="text"
              value={form.description}
              onChange={(event) => setForm((prev) => ({ ...prev, description: event.target.value }))}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 outline-none ring-amber-400 focus:ring-2 dark:border-slate-700 dark:bg-slate-950"
              placeholder="Description"
              required
            />
          </label>

          <label className="text-sm text-slate-600 dark:text-slate-300">
            Amount (INR)
            <input
              type="number"
              min="1"
              step="1"
              value={form.amount}
              onChange={(event) => setForm((prev) => ({ ...prev, amount: event.target.value }))}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 outline-none ring-amber-400 focus:ring-2 dark:border-slate-700 dark:bg-slate-950"
              placeholder="Enter amount"
              required
            />
          </label>

          <label className="text-sm text-slate-600 dark:text-slate-300">
            Category
            <select
              value={form.category}
              onChange={(event) => setForm((prev) => ({ ...prev, category: event.target.value }))}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 outline-none ring-amber-400 focus:ring-2 dark:border-slate-700 dark:bg-slate-950"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-5 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-amber-400"
          >
            {mode === 'add' ? 'Add' : 'Save'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default TransactionModal;
